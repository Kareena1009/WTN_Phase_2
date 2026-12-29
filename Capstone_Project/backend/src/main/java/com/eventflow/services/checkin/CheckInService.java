package com.eventflow.services.checkin;

import com.eventflow.common.ApiException;
import com.eventflow.services.notification.Notification;
import com.eventflow.services.notification.NotificationService;
import com.eventflow.services.organizer.Organizer;
import com.eventflow.services.organizer.OrganizerService;
import com.eventflow.services.payment.Payment;
import com.eventflow.services.payment.PaymentRepository;
import com.eventflow.services.ticket.Booking;
import com.eventflow.services.ticket.QrCodeUtil;
import com.eventflow.services.ticket.Ticket;
import com.eventflow.services.ticket.TicketRepository;
import com.fasterxml.jackson.databind.JsonNode;
import com.fasterxml.jackson.databind.ObjectMapper;
import jakarta.validation.constraints.NotBlank;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.time.Instant;
import java.util.List;

@Service
public class CheckInService {

    public record CheckInRequest(
            @NotBlank(message = "QR payload, ticket code, or verification token is required")
            String qrData,
            Long eventId,
            String remarks
    ) {}

    public record ValidationResult(
            boolean valid,
            boolean alreadyCheckedIn,
            String outcome, // VALID, ALREADY_CHECKED_IN, INVALID
            String message,
            Long ticketId,
            String ticketCode,
            String bookingCode,
            Long eventId,
            String eventTitle,
            String studentName,
            String studentEmail,
            String bookingStatus,
            String paymentStatus,
            Instant checkedInAt
    ) {}

    public record CheckInLogResponse(
            Long id,
            Long ticketId,
            String ticketCode,
            String bookingCode,
            Long eventId,
            String eventTitle,
            String studentName,
            String studentEmail,
            String organizerName,
            String status,
            String remarks,
            Instant checkedInAt
    ) {}

    private final CheckInRepository checkInRepository;
    private final TicketRepository ticketRepository;
    private final PaymentRepository paymentRepository;
    private final OrganizerService organizerService;
    private final NotificationService notificationService;
    private final QrCodeUtil qrCodeUtil;
    private final ObjectMapper objectMapper;

    public CheckInService(CheckInRepository checkInRepository,
                          TicketRepository ticketRepository,
                          PaymentRepository paymentRepository,
                          OrganizerService organizerService,
                          NotificationService notificationService,
                          QrCodeUtil qrCodeUtil,
                          ObjectMapper objectMapper) {
        this.checkInRepository = checkInRepository;
        this.ticketRepository = ticketRepository;
        this.paymentRepository = paymentRepository;
        this.organizerService = organizerService;
        this.notificationService = notificationService;
        this.qrCodeUtil = qrCodeUtil;
        this.objectMapper = objectMapper;
    }

    public ValidationResult validateQr(Long organizerUserId, CheckInRequest req) {
        Organizer organizer = organizerService.getByUserId(organizerUserId);
        return performValidation(organizer, req.qrData(), req.eventId());
    }

    @Transactional
    public ValidationResult confirmCheckIn(Long organizerUserId, CheckInRequest req) {
        Organizer organizer = organizerService.getByUserId(organizerUserId);
        ValidationResult validation = performValidation(organizer, req.qrData(), req.eventId());

        if (!validation.valid()) {
            return validation;
        }
        if (validation.alreadyCheckedIn()) {
            return validation;
        }

        Ticket ticket = ticketRepository.findById(validation.ticketId())
                .orElseThrow(() -> ApiException.notFound("Ticket not found."));

        // Double-check DB uniqueness to prevent race-condition duplicate check-ins
        if (checkInRepository.existsByTicketId(ticket.getId())) {
            CheckIn existing = checkInRepository.findByTicketId(ticket.getId()).orElse(null);
            return new ValidationResult(
                    true, true, "ALREADY_CHECKED_IN",
                    "Duplicate Check-in Blocked: Ticket " + ticket.getTicketCode() + " was already checked in.",
                    ticket.getId(), ticket.getTicketCode(), ticket.getBooking().getBookingCode(),
                    ticket.getEvent().getId(), ticket.getEvent().getTitle(),
                    ticket.getUser().getFullName(), ticket.getUser().getEmail(),
                    ticket.getBooking().getStatus().name(), "SUCCESS",
                    existing != null ? existing.getCheckedInAt() : ticket.getCheckedInAt()
            );
        }

        CheckIn checkIn = new CheckIn();
        checkIn.setTicket(ticket);
        checkIn.setBooking(ticket.getBooking());
        checkIn.setEvent(ticket.getEvent());
        checkIn.setCheckedInBy(organizer);
        checkIn.setStatus(CheckIn.Status.CHECKED_IN);
        checkIn.setRemarks(req.remarks() != null && !req.remarks().isBlank()
                ? req.remarks().trim() : "Verified via QR scanner");
        checkIn = checkInRepository.save(checkIn);

        ticket.setStatus(Ticket.Status.CHECKED_IN);
        ticket.setCheckedInAt(checkIn.getCheckedInAt());
        ticketRepository.save(ticket);

        notificationService.send(
                ticket.getUser(),
                "Check-in Successful: " + ticket.getEvent().getTitle(),
                "Welcome! Ticket " + ticket.getTicketCode() + " has been verified and checked in at "
                        + ticket.getEvent().getVenue() + ".",
                Notification.Type.CHECK_IN
        );

        return new ValidationResult(
                true, false, "VALID",
                "Check-in Successful! Welcome, " + ticket.getUser().getFullName() + ".",
                ticket.getId(), ticket.getTicketCode(), ticket.getBooking().getBookingCode(),
                ticket.getEvent().getId(), ticket.getEvent().getTitle(),
                ticket.getUser().getFullName(), ticket.getUser().getEmail(),
                ticket.getBooking().getStatus().name(), "SUCCESS",
                checkIn.getCheckedInAt()
        );
    }

    public List<CheckInLogResponse> getRecentCheckIns(Long organizerUserId, Long eventId) {
        Organizer organizer = organizerService.getByUserId(organizerUserId);
        List<CheckIn> list = eventId != null
                ? checkInRepository.findByEventIdOrderByCheckedInAtDesc(eventId).stream()
                        .filter(c -> c.getEvent().getOrganizer().getId().equals(organizer.getId()))
                        .toList()
                : checkInRepository.findByEventOrganizerIdOrderByCheckedInAtDesc(organizer.getId());

        return list.stream()
                .map(c -> new CheckInLogResponse(
                        c.getId(),
                        c.getTicket().getId(),
                        c.getTicket().getTicketCode(),
                        c.getBooking().getBookingCode(),
                        c.getEvent().getId(),
                        c.getEvent().getTitle(),
                        c.getTicket().getUser().getFullName(),
                        c.getTicket().getUser().getEmail(),
                        c.getCheckedInBy().getUser().getFullName(),
                        c.getStatus().name(),
                        c.getRemarks(),
                        c.getCheckedInAt()
                ))
                .toList();
    }

    private ValidationResult performValidation(Organizer organizer, String rawQrData, Long selectedEventId) {
        String trimmed = rawQrData == null ? "" : rawQrData.trim();
        if (trimmed.isEmpty()) {
            return invalid("Empty QR code data.");
        }

        String ticketCode = null;
        String suppliedToken = null;
        String suppliedBookingCode = null;

        // Parse JSON QR payload if present
        if (trimmed.startsWith("{") && trimmed.endsWith("}")) {
            try {
                JsonNode node = objectMapper.readTree(trimmed);
                ticketCode = node.has("ticketCode") ? node.get("ticketCode").asText() : null;
                suppliedToken = node.has("token") ? node.get("token").asText() : null;
                suppliedBookingCode = node.has("bookingCode") ? node.get("bookingCode").asText() : null;
            } catch (Exception ex) {
                return invalid("Malformed QR code payload. Unable to read ticket JSON.");
            }
        } else {
            // Allow manual entry by Ticket Code or Verification Token
            ticketCode = trimmed;
        }

        Ticket ticket = null;
        if (ticketCode != null && !ticketCode.isBlank()) {
            ticket = ticketRepository.findByTicketCodeIgnoreCase(ticketCode).orElse(null);
        }
        if (ticket == null && suppliedToken != null && !suppliedToken.isBlank()) {
            ticket = ticketRepository.findByVerificationToken(suppliedToken).orElse(null);
        }
        if (ticket == null) {
            ticket = ticketRepository.findByVerificationToken(trimmed).orElse(null);
        }
        if (ticket == null) {
            return invalid("Invalid Ticket: No ticket matched code or token '" + (ticketCode != null ? ticketCode : trimmed) + "'.");
        }

        // Verify ownership by organizer
        if (!ticket.getEvent().getOrganizer().getId().equals(organizer.getId())) {
            return invalid("Unauthorized Event: This ticket belongs to another organizer's event.");
        }

        // Optional event filter check
        if (selectedEventId != null && !ticket.getEvent().getId().equals(selectedEventId)) {
            return invalid("Wrong Event: This ticket is for '" + ticket.getEvent().getTitle() + "'.");
        }

        // Verify cryptographic HMAC token if JSON QR payload supplied
        if (suppliedToken != null && !suppliedToken.isBlank()) {
            String expected = qrCodeUtil.signToken(
                    ticket.getTicketCode(), ticket.getBooking().getBookingCode(), ticket.getEvent().getId());
            if (!suppliedToken.equals(ticket.getVerificationToken()) || !suppliedToken.equals(expected)) {
                return invalid("Tampered QR Ticket: Verification signature mismatch.");
            }
        }
        if (suppliedBookingCode != null && !suppliedBookingCode.equalsIgnoreCase(ticket.getBooking().getBookingCode())) {
            return invalid("Tampered QR Ticket: Booking code mismatch.");
        }

        if (ticket.getStatus() == Ticket.Status.CANCELLED || ticket.getBooking().getStatus() != Booking.Status.CONFIRMED) {
            return new ValidationResult(
                    false, false, "INVALID",
                    "Invalid Ticket: Booking status is " + ticket.getBooking().getStatus().name() + ".",
                    ticket.getId(), ticket.getTicketCode(), ticket.getBooking().getBookingCode(),
                    ticket.getEvent().getId(), ticket.getEvent().getTitle(),
                    ticket.getUser().getFullName(), ticket.getUser().getEmail(),
                    ticket.getBooking().getStatus().name(), "UNPAID", null
            );
        }

        boolean paid = paymentRepository.existsByBookingIdAndStatus(
                ticket.getBooking().getId(), Payment.Status.SUCCESS);
        if (!paid) {
            return new ValidationResult(
                    false, false, "INVALID",
                    "Payment Not Verified: No successful payment found for booking " + ticket.getBooking().getBookingCode() + ".",
                    ticket.getId(), ticket.getTicketCode(), ticket.getBooking().getBookingCode(),
                    ticket.getEvent().getId(), ticket.getEvent().getTitle(),
                    ticket.getUser().getFullName(), ticket.getUser().getEmail(),
                    ticket.getBooking().getStatus().name(), "FAILED", null
            );
        }

        // Check duplicate check-in
        CheckIn existing = checkInRepository.findByTicketId(ticket.getId()).orElse(null);
        if (existing != null || ticket.getStatus() == Ticket.Status.CHECKED_IN) {
            return new ValidationResult(
                    true, true, "ALREADY_CHECKED_IN",
                    "Already Checked In: Ticket " + ticket.getTicketCode() + " was already scanned earlier.",
                    ticket.getId(), ticket.getTicketCode(), ticket.getBooking().getBookingCode(),
                    ticket.getEvent().getId(), ticket.getEvent().getTitle(),
                    ticket.getUser().getFullName(), ticket.getUser().getEmail(),
                    ticket.getBooking().getStatus().name(), "SUCCESS",
                    existing != null ? existing.getCheckedInAt() : ticket.getCheckedInAt()
            );
        }

        return new ValidationResult(
                true, false, "VALID",
                "Valid Ticket! Ready for check-in.",
                ticket.getId(), ticket.getTicketCode(), ticket.getBooking().getBookingCode(),
                ticket.getEvent().getId(), ticket.getEvent().getTitle(),
                ticket.getUser().getFullName(), ticket.getUser().getEmail(),
                ticket.getBooking().getStatus().name(), "SUCCESS", null
        );
    }

    private ValidationResult invalid(String message) {
        return new ValidationResult(false, false, "INVALID", message,
                null, null, null, null, null, null, null, null, null, null);
    }
}
