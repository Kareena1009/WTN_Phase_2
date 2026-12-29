package com.eventflow.services.ticket;

import com.eventflow.common.ApiException;
import com.eventflow.services.auth.AuthService;
import com.eventflow.services.auth.User;
import com.eventflow.services.event.Event;
import com.eventflow.services.event.EventRepository;
import com.eventflow.services.notification.Notification;
import com.eventflow.services.notification.NotificationService;
import com.eventflow.services.organizer.Organizer;
import com.eventflow.services.organizer.OrganizerService;
import com.eventflow.services.payment.Payment;
import com.eventflow.services.payment.PaymentRepository;
import com.fasterxml.jackson.databind.ObjectMapper;
import jakarta.validation.constraints.Max;
import jakarta.validation.constraints.Min;
import jakarta.validation.constraints.NotNull;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.math.BigDecimal;
import java.time.Instant;
import java.time.LocalDate;
import java.time.LocalTime;
import java.util.*;

@Service
public class TicketService {

    public record CreateBookingRequest(
            @NotNull(message = "Event ID is required")
            Long eventId,
            @NotNull(message = "Quantity is required")
            @Min(value = 1, message = "Minimum 1 ticket must be selected")
            @Max(value = 10, message = "Maximum 10 tickets allowed per booking")
            Integer quantity
    ) {}

    public record BookingResponse(
            Long id,
            String bookingCode,
            Long userId,
            String studentName,
            String studentEmail,
            Long eventId,
            String eventTitle,
            String categoryName,
            LocalDate eventDate,
            LocalTime eventTime,
            String venue,
            String city,
            String imageUrl,
            Integer quantity,
            BigDecimal unitPrice,
            BigDecimal totalAmount,
            String status,
            String latestTransactionId,
            String latestPaymentMethod,
            String latestPaymentStatus,
            int ticketCount,
            Instant createdAt
    ) {}

    public record TicketResponse(
            Long id,
            Long bookingId,
            String bookingCode,
            Long eventId,
            String eventTitle,
            String categoryName,
            String categoryColor,
            LocalDate eventDate,
            LocalTime eventTime,
            String venue,
            String city,
            String imageUrl,
            String organizationName,
            Long userId,
            String studentName,
            String studentEmail,
            String ticketCode,
            String verificationToken,
            String qrPayload,
            String qrImageBase64,
            BigDecimal unitPrice,
            String status,
            Instant issuedAt,
            Instant checkedInAt
    ) {}

    private final BookingRepository bookingRepository;
    private final TicketRepository ticketRepository;
    private final EventRepository eventRepository;
    private final PaymentRepository paymentRepository;
    private final AuthService authService;
    private final OrganizerService organizerService;
    private final NotificationService notificationService;
    private final QrCodeUtil qrCodeUtil;
    private final PdfTicketGenerator pdfTicketGenerator;
    private final ObjectMapper objectMapper;

    public TicketService(BookingRepository bookingRepository,
                         TicketRepository ticketRepository,
                         EventRepository eventRepository,
                         PaymentRepository paymentRepository,
                         AuthService authService,
                         OrganizerService organizerService,
                         NotificationService notificationService,
                         QrCodeUtil qrCodeUtil,
                         PdfTicketGenerator pdfTicketGenerator,
                         ObjectMapper objectMapper) {
        this.bookingRepository = bookingRepository;
        this.ticketRepository = ticketRepository;
        this.eventRepository = eventRepository;
        this.paymentRepository = paymentRepository;
        this.authService = authService;
        this.organizerService = organizerService;
        this.notificationService = notificationService;
        this.qrCodeUtil = qrCodeUtil;
        this.pdfTicketGenerator = pdfTicketGenerator;
        this.objectMapper = objectMapper;
    }

    @Transactional
    public BookingResponse createBooking(Long userId, CreateBookingRequest req) {
        User user = authService.findUserById(userId);

        Event event = eventRepository.findByIdForUpdate(req.eventId())
                .orElseThrow(() -> ApiException.notFound("Event not found."));

        if (event.getStatus() != Event.Status.UPCOMING) {
            throw ApiException.badRequest("Bookings are only open for upcoming events.");
        }
        if (event.getAvailableSeats() < req.quantity()) {
            throw ApiException.conflict("Only " + event.getAvailableSeats() + " seat(s) left for this event.");
        }

        // Reserve seats atomically inside transaction
        event.setAvailableSeats(event.getAvailableSeats() - req.quantity());
        eventRepository.save(event);

        BigDecimal total = event.getPrice().multiply(BigDecimal.valueOf(req.quantity()));
        Booking booking = new Booking();
        booking.setBookingCode(generateCode("BK-" + event.getEventDate().getYear() + "-"));
        booking.setUser(user);
        booking.setEvent(event);
        booking.setQuantity(req.quantity());
        booking.setUnitPrice(event.getPrice());
        booking.setTotalAmount(total);
        booking.setStatus(Booking.Status.PENDING);
        booking = bookingRepository.save(booking);

        notificationService.send(
                user,
                "Booking Initiated: " + event.getTitle(),
                "Booking " + booking.getBookingCode() + " for " + booking.getQuantity()
                        + " ticket(s) (₹" + booking.getTotalAmount() + ") is awaiting payment confirmation.",
                Notification.Type.BOOKING
        );

        return toBookingResponse(booking);
    }

    @Transactional
    public List<Ticket> issueTicketsForBooking(Booking booking) {
        if (ticketRepository.existsByBookingId(booking.getId())) {
            return ticketRepository.findByBookingIdOrderByIdAsc(booking.getId());
        }
        List<Ticket> issued = new ArrayList<>();
        for (int i = 1; i <= booking.getQuantity(); i++) {
            String ticketCode = generateCode("TKT-" + booking.getEvent().getId() + "-");
            String verificationToken = qrCodeUtil.signToken(
                    ticketCode, booking.getBookingCode(), booking.getEvent().getId());

            Map<String, Object> payloadMap = new LinkedHashMap<>();
            payloadMap.put("ticketCode", ticketCode);
            payloadMap.put("bookingCode", booking.getBookingCode());
            payloadMap.put("eventId", booking.getEvent().getId());
            payloadMap.put("token", verificationToken);

            String qrPayload;
            try {
                qrPayload = objectMapper.writeValueAsString(payloadMap);
            } catch (Exception ex) {
                throw new IllegalStateException("Failed to serialize QR payload", ex);
            }

            String qrBase64 = qrCodeUtil.generateQrPngBase64(qrPayload, 280);

            Ticket ticket = new Ticket();
            ticket.setBooking(booking);
            ticket.setEvent(booking.getEvent());
            ticket.setUser(booking.getUser());
            ticket.setTicketCode(ticketCode);
            ticket.setVerificationToken(verificationToken);
            ticket.setQrPayload(qrPayload);
            ticket.setQrImageBase64(qrBase64);
            ticket.setStatus(Ticket.Status.ACTIVE);
            issued.add(ticketRepository.save(ticket));
        }
        return issued;
    }

    @Transactional
    public BookingResponse cancelBooking(Long userId, Long bookingId) {
        Booking booking = findBookingEntity(bookingId);
        if (!booking.getUser().getId().equals(userId)) {
            throw ApiException.forbidden("You can only cancel your own bookings.");
        }
        if (booking.getStatus() == Booking.Status.CANCELLED) {
            throw ApiException.badRequest("Booking is already cancelled.");
        }

        List<Ticket> existingTickets = ticketRepository.findByBookingIdOrderByIdAsc(booking.getId());
        boolean anyCheckedIn = existingTickets.stream().anyMatch(t -> t.getStatus() == Ticket.Status.CHECKED_IN);
        if (anyCheckedIn) {
            throw ApiException.conflict("Cannot cancel a booking after a ticket has been checked in.");
        }

        // Restore seats only if seats were previously held (PENDING or CONFIRMED)
        if (booking.getStatus() == Booking.Status.PENDING || booking.getStatus() == Booking.Status.CONFIRMED) {
            Event event = eventRepository.findByIdForUpdate(booking.getEvent().getId())
                    .orElseThrow(() -> ApiException.notFound("Event not found."));
            event.setAvailableSeats(Math.min(event.getTotalSeats(), event.getAvailableSeats() + booking.getQuantity()));
            eventRepository.save(event);
        }

        booking.setStatus(Booking.Status.CANCELLED);
        booking = bookingRepository.save(booking);

        for (Ticket t : existingTickets) {
            t.setStatus(Ticket.Status.CANCELLED);
            ticketRepository.save(t);
        }

        notificationService.send(
                booking.getUser(),
                "Booking Cancelled: " + booking.getBookingCode(),
                "Your booking for '" + booking.getEvent().getTitle() + "' has been cancelled and seats released.",
                Notification.Type.BOOKING
        );

        return toBookingResponse(booking);
    }

    public Booking findBookingEntity(Long bookingId) {
        return bookingRepository.findById(bookingId)
                .orElseThrow(() -> ApiException.notFound("Booking not found."));
    }

    public BookingResponse getBookingById(Long userId, String role, Long bookingId) {
        Booking booking = findBookingEntity(bookingId);
        boolean isOwner = booking.getUser().getId().equals(userId);
        boolean isEventOrganizer = "ORGANIZER".equals(role)
                && booking.getEvent().getOrganizer().getUser().getId().equals(userId);
        if (!isOwner && !isEventOrganizer) {
            throw ApiException.forbidden("You do not have permission to view this booking.");
        }
        return toBookingResponse(booking);
    }

    public List<BookingResponse> getMyBookings(Long userId) {
        return bookingRepository.findByUserIdOrderByCreatedAtDesc(userId).stream()
                .map(this::toBookingResponse)
                .toList();
    }

    public List<BookingResponse> getOrganizerBookings(Long userId) {
        Organizer organizer = organizerService.getByUserId(userId);
        return bookingRepository.findByEventOrganizerIdOrderByCreatedAtDesc(organizer.getId()).stream()
                .map(this::toBookingResponse)
                .toList();
    }

    public List<TicketResponse> getMyTickets(Long userId) {
        return ticketRepository.findByUserIdOrderByIssuedAtDesc(userId).stream()
                .map(this::toTicketResponse)
                .toList();
    }

    public List<TicketResponse> getTicketsForBooking(Long userId, String role, Long bookingId) {
        Booking booking = findBookingEntity(bookingId);
        boolean isOwner = booking.getUser().getId().equals(userId);
        boolean isEventOrganizer = "ORGANIZER".equals(role)
                && booking.getEvent().getOrganizer().getUser().getId().equals(userId);
        if (!isOwner && !isEventOrganizer) {
            throw ApiException.forbidden("You do not have permission to view these tickets.");
        }
        return ticketRepository.findByBookingIdOrderByIdAsc(bookingId).stream()
                .map(this::toTicketResponse)
                .toList();
    }

    public TicketResponse getTicketById(Long userId, String role, Long ticketId) {
        Ticket ticket = findTicketEntity(ticketId);
        authorizeTicketAccess(ticket, userId, role);
        return toTicketResponse(ticket);
    }

    public byte[] downloadTicketPdf(Long userId, String role, Long ticketId) {
        Ticket ticket = findTicketEntity(ticketId);
        authorizeTicketAccess(ticket, userId, role);
        return pdfTicketGenerator.generatePdf(ticket);
    }

    public Ticket findTicketEntity(Long ticketId) {
        return ticketRepository.findById(ticketId)
                .orElseThrow(() -> ApiException.notFound("Ticket not found."));
    }

    private void authorizeTicketAccess(Ticket ticket, Long userId, String role) {
        boolean isOwner = ticket.getUser().getId().equals(userId);
        boolean isOrganizer = "ORGANIZER".equals(role)
                && ticket.getEvent().getOrganizer().getUser().getId().equals(userId);
        if (!isOwner && !isOrganizer) {
            throw ApiException.forbidden("You do not have permission to access this ticket.");
        }
    }

    public BookingResponse toBookingResponse(Booking b) {
        Payment latest = paymentRepository.findTopByBookingIdOrderByCreatedAtDesc(b.getId()).orElse(null);
        int ticketCount = ticketRepository.findByBookingIdOrderByIdAsc(b.getId()).size();
        return new BookingResponse(
                b.getId(),
                b.getBookingCode(),
                b.getUser().getId(),
                b.getUser().getFullName(),
                b.getUser().getEmail(),
                b.getEvent().getId(),
                b.getEvent().getTitle(),
                b.getEvent().getCategory().getName(),
                b.getEvent().getEventDate(),
                b.getEvent().getEventTime(),
                b.getEvent().getVenue(),
                b.getEvent().getCity(),
                b.getEvent().getImageUrl(),
                b.getQuantity(),
                b.getUnitPrice(),
                b.getTotalAmount(),
                b.getStatus().name(),
                latest != null ? latest.getTransactionId() : null,
                latest != null ? latest.getPaymentMethod().name() : null,
                latest != null ? latest.getStatus().name() : null,
                ticketCount,
                b.getCreatedAt()
        );
    }

    public TicketResponse toTicketResponse(Ticket t) {
        return new TicketResponse(
                t.getId(),
                t.getBooking().getId(),
                t.getBooking().getBookingCode(),
                t.getEvent().getId(),
                t.getEvent().getTitle(),
                t.getEvent().getCategory().getName(),
                t.getEvent().getCategory().getColorHex(),
                t.getEvent().getEventDate(),
                t.getEvent().getEventTime(),
                t.getEvent().getVenue(),
                t.getEvent().getCity(),
                t.getEvent().getImageUrl(),
                t.getEvent().getOrganizer().getOrganizationName(),
                t.getUser().getId(),
                t.getUser().getFullName(),
                t.getUser().getEmail(),
                t.getTicketCode(),
                t.getVerificationToken(),
                t.getQrPayload(),
                t.getQrImageBase64(),
                t.getBooking().getUnitPrice(),
                t.getStatus().name(),
                t.getIssuedAt(),
                t.getCheckedInAt()
        );
    }

    private String generateCode(String prefix) {
        return prefix + UUID.randomUUID().toString().replace("-", "").substring(0, 8).toUpperCase();
    }
}
