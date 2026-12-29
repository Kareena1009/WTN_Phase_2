package com.eventflow.services.payment;

import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;
import java.math.BigDecimal;
import java.util.List;
import java.util.Optional;

public interface PaymentRepository extends JpaRepository<Payment, Long> {
    List<Payment> findByBookingIdOrderByCreatedAtDesc(Long bookingId);
    Optional<Payment> findTopByBookingIdAndStatusOrderByCreatedAtDesc(Long bookingId, Payment.Status status);
    Optional<Payment> findTopByBookingIdOrderByCreatedAtDesc(Long bookingId);
    boolean existsByBookingIdAndStatus(Long bookingId, Payment.Status status);

    @Query("SELECT COALESCE(SUM(p.amount), 0) FROM Payment p WHERE p.status = 'SUCCESS'")
    BigDecimal sumTotalRevenue();

    @Query("SELECT COALESCE(SUM(p.amount), 0) FROM Payment p WHERE p.status = 'SUCCESS' AND p.booking.event.organizer.id = :organizerId")
    BigDecimal sumRevenueByOrganizer(@Param("organizerId") Long organizerId);

    @Query("SELECT COALESCE(SUM(p.amount), 0) FROM Payment p WHERE p.status = 'SUCCESS' AND p.booking.event.id = :eventId")
    BigDecimal sumRevenueByEvent(@Param("eventId") Long eventId);

    @Query("SELECT p.paymentMethod, COUNT(p), COALESCE(SUM(p.amount), 0) FROM Payment p WHERE p.status = 'SUCCESS' AND p.booking.event.organizer.id = :organizerId GROUP BY p.paymentMethod")
    List<Object[]> getPaymentBreakdownByOrganizer(@Param("organizerId") Long organizerId);
}
