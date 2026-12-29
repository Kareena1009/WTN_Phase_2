package com.eventflow.services.ticket;

import org.springframework.data.jpa.repository.JpaRepository;
import java.util.List;
import java.util.Optional;

public interface TicketRepository extends JpaRepository<Ticket, Long> {
    Optional<Ticket> findByTicketCodeIgnoreCase(String ticketCode);
    Optional<Ticket> findByVerificationToken(String verificationToken);
    List<Ticket> findByUserIdOrderByIssuedAtDesc(Long userId);
    List<Ticket> findByBookingIdOrderByIdAsc(Long bookingId);
    List<Ticket> findByEventIdOrderByIssuedAtDesc(Long eventId);
    long countByEventIdAndStatus(Long eventId, Ticket.Status status);
    boolean existsByBookingId(Long bookingId);
}
