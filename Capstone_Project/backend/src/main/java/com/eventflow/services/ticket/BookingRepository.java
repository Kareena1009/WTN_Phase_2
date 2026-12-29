package com.eventflow.services.ticket;

import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;
import java.util.List;
import java.util.Optional;

public interface BookingRepository extends JpaRepository<Booking, Long> {
    Optional<Booking> findByBookingCodeIgnoreCase(String bookingCode);
    List<Booking> findByUserIdOrderByCreatedAtDesc(Long userId);
    List<Booking> findByEventOrganizerIdOrderByCreatedAtDesc(Long organizerId);
    List<Booking> findByEventIdOrderByCreatedAtDesc(Long eventId);
    long countByStatus(Booking.Status status);

    @Query("SELECT COUNT(DISTINCT b.user.id) FROM Booking b WHERE b.status = 'CONFIRMED' AND b.event.organizer.id = :organizerId")
    long countDistinctConfirmedStudentsByOrganizer(@Param("organizerId") Long organizerId);

    @Query("SELECT COUNT(DISTINCT b.user.id) FROM Booking b WHERE b.status = 'CONFIRMED'")
    long countDistinctConfirmedStudents();

    @Query("SELECT COALESCE(SUM(b.quantity), 0) FROM Booking b WHERE b.status = 'CONFIRMED' AND b.event.id = :eventId")
    long sumConfirmedTicketsByEvent(@Param("eventId") Long eventId);

    @Query("SELECT COALESCE(SUM(b.quantity), 0) FROM Booking b WHERE b.status = 'CONFIRMED' AND b.event.organizer.id = :organizerId")
    long sumConfirmedTicketsByOrganizer(@Param("organizerId") Long organizerId);

    @Query("SELECT COALESCE(SUM(b.quantity), 0) FROM Booking b WHERE b.status = 'CONFIRMED'")
    long sumAllConfirmedTickets();
}
