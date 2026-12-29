package com.eventflow.services.payment;

import com.eventflow.common.ApiException;
import com.eventflow.services.event.Event;
import com.eventflow.services.event.EventRepository;
import com.eventflow.services.notification.Notification;
import com.eventflow.services.notification.NotificationService;
import com.eventflow.services.ticket.Booking;
import com.eventflow.services.ticket.BookingRepository;
import com.eventflow.services.ticket.Ticket;
import com.eventflow.services.ticket.TicketService;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotNull;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.math.BigDecimal;
import java.time.Instant;
import java.util.List;
import java.util.UUID;

@Service
public class PaymentService {

    public record ProcessPaymentRequest(
            @NotNull(message = "Booking ID is required")
            Long bookingId,

            @NotBlank(message = "Payment method is required")
            String paymentMethod, // UPI, CARD, NET_BANKING

            // Safe simulated reference only (e.g., UPI handle, bank code, or dummy last-4 label).
            // Never accept or store real card numbers or CVVs.
            String referenceLabel,

            // Allows demonstrating both success and failure flows in the simulated gateway.
            boolean simulateFailure
    ) {}

    public record PaymentResponse(
            Long id,
            Long bookingId,
            String bookingCode,
            String transactionId,
            String paymentMethod,
            BigDecimal amount,
            String status,
            String paymentReference,
            String failureReason,
            int ticketsIssued,
            Instant paidAt,
            Instant createdAt
    ) {}

    private final PaymentRepository paymentRepository;
    private final BookingRepository bookingRepository;
    private final EventRepository eventRepository;
    private final TicketService ticketService;
    private final NotificationService notificationService;

    public PaymentService(PaymentRepository paymentRepository,
                          BookingRepository bookingRepository,
                          EventRepository eventRepository,
                          TicketService ticketService,
                          NotificationService notificationService) {
        this.paymentRepository = paymentRepository;
        this.bookingRepository = bookingRepository;
        this.eventRepository = eventRepository;
        this.ticketService = ticketService;
        this.notificationService = notificationService;
    }

    @Transactional
    public PaymentResponse processPayment(Long userId, ProcessPaymentRequest req) {
        Booking booking = ticketService.findBookingEntity(req.bookingId());

        if (!booking.getUser().getId().equals(userId)) {
            throw ApiException.forbidden("You can only pay for your own booking.");
        }
        if (booking.getStatus() == Booking.Status.CONFIRMED) {
            throw ApiException.conflict("This booking is already paid and confirmed.");
        }
        if (booking.getStatus() == Booking.Status.CANCELLED) {
            throw ApiException.badRequest("Cannot process payment for a cancelled booking.");
        }

        Payment.Method method;
        try {
            method = Payment.Method.valueOf(req.paymentMethod().trim().toUpperCase());
        } catch (IllegalArgumentException ex) {
            throw ApiException.badRequest("Unsupported payment method. Use UPI, CARD, or NET_BANKING.");
        }

        // If retrying after a FAILED payment, re-reserve seats atomically
        if (booking.getStatus() == Booking.Status.FAILED) {
            Event event = eventRepository.findByIdForUpdate(booking.getEvent().getId())
                    .orElseThrow(() -> ApiException.notFound("Event not found."));
            if (event.getAvailableSeats() < booking.getQuantity()) {
                throw ApiException.conflict("Seats are no longer available to retry this booking.");
            }
            event.setAvailableSeats(event.getAvailableSeats() - booking.getQuantity());
            eventRepository.save(event);
            booking.setStatus(Booking.Status.PENDING);
        }

        Payment payment = new Payment();
        payment.setBooking(booking);
        payment.setUser(booking.getUser());
        payment.setTransactionId("TXN-" + UUID.randomUUID().toString().replace("-", "").substring(0, 12).toUpperCase());
        payment.setPaymentMethod(method);
        payment.setAmount(booking.getTotalAmount());
        payment.setPaymentReference(sanitizeSimulatedReference(method, req.referenceLabel()));

        if (req.simulateFailure()) {
            payment.setStatus(Payment.Status.FAILED);
            payment.setFailureReason("Simulated payment gateway decline (Demo Mode). No money was charged.");
            payment = paymentRepository.save(payment);

            // Release held seats when payment fails
            Event event = eventRepository.findByIdForUpdate(booking.getEvent().getId())
                    .orElseThrow(() -> ApiException.notFound("Event not found."));
            event.setAvailableSeats(Math.min(event.getTotalSeats(), event.getAvailableSeats() + booking.getQuantity()));
            eventRepository.save(event);

            booking.setStatus(Booking.Status.FAILED);
            bookingRepository.save(booking);

            notificationService.send(
                    booking.getUser(),
                    "Payment Failed: " + booking.getBookingCode(),
                    "Simulated payment (" + payment.getTransactionId() + ") for '"
                            + booking.getEvent().getTitle() + "' failed. Your reserved seats were released.",
                    Notification.Type.PAYMENT
            );
            return toResponse(payment, 0);
        }

        // Simulated Success -> Confirm Booking -> Generate QR Tickets
        payment.setStatus(Payment.Status.SUCCESS);
        payment.setPaidAt(Instant.now());
        payment = paymentRepository.save(payment);

        booking.setStatus(Booking.Status.CONFIRMED);
        bookingRepository.save(booking);

        List<Ticket> tickets = ticketService.issueTicketsForBooking(booking);

        notificationService.send(
                booking.getUser(),
                "Booking Confirmed: " + booking.getEvent().getTitle(),
                "Payment " + payment.getTransactionId() + " (₹" + payment.getAmount() + ") succeeded! "
                        + tickets.size() + " QR ticket(s) are now ready in My Tickets.",
                Notification.Type.PAYMENT
        );

        // Notify organizer too
        notificationService.send(
                booking.getEvent().getOrganizer().getUser(),
                "New Ticket Booking: " + booking.getEvent().getTitle(),
                booking.getUser().getFullName() + " booked " + booking.getQuantity()
                        + " ticket(s) (Booking " + booking.getBookingCode() + ", ₹" + booking.getTotalAmount() + ").",
                Notification.Type.BOOKING
        );

        return toResponse(payment, tickets.size());
    }

    public List<PaymentResponse> getPaymentsForBooking(Long userId, String role, Long bookingId) {
        Booking booking = ticketService.findBookingEntity(bookingId);
        boolean isOwner = booking.getUser().getId().equals(userId);
        boolean isOrganizer = "ORGANIZER".equals(role)
                && booking.getEvent().getOrganizer().getUser().getId().equals(userId);
        if (!isOwner && !isOrganizer) {
            throw ApiException.forbidden("You do not have permission to view these payments.");
        }
        return paymentRepository.findByBookingIdOrderByCreatedAtDesc(bookingId).stream()
                .map(p -> toResponse(p, 0))
                .toList();
    }

    private String sanitizeSimulatedReference(Payment.Method method, String raw) {
        String safe = (raw == null || raw.isBlank()) ? "DEMO" : raw.trim().replaceAll("[^a-zA-Z0-9@._\\- ]", "");
        if (safe.length() > 32) {
            safe = safe.substring(0, 32);
        }
        return switch (method) {
            case UPI -> "UPI-SIM • " + (safe.contains("@") ? safe : "student@demo");
            case CARD -> "CARD-SIM • **** DEMO-4242"; // Never store user-supplied card digits
            case NET_BANKING -> "NB-SIM • " + (safe.equals("DEMO") ? "KL-DEMO-BANK" : safe);
        };
    }

    private PaymentResponse toResponse(Payment p, int ticketsIssued) {
        return new PaymentResponse(
                p.getId(),
                p.getBooking().getId(),
                p.getBooking().getBookingCode(),
                p.getTransactionId(),
                p.getPaymentMethod().name(),
                p.getAmount(),
                p.getStatus().name(),
                p.getPaymentReference(),
                p.getFailureReason(),
                ticketsIssued,
                p.getPaidAt(),
                p.getCreatedAt()
        );
    }
}
