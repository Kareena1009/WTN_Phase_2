package com.eventflow.services.event;

import jakarta.persistence.LockModeType;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Lock;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;

import java.math.BigDecimal;
import java.time.LocalDate;
import java.util.List;
import java.util.Optional;

public interface EventRepository extends JpaRepository<Event, Long> {

    @Lock(LockModeType.PESSIMISTIC_WRITE)
    @Query("SELECT e FROM Event e WHERE e.id = :id")
    Optional<Event> findByIdForUpdate(@Param("id") Long id);

    List<Event> findByOrganizerIdOrderByEventDateAsc(Long organizerId);

    long countByCategoryId(Long categoryId);

    long countByStatus(Event.Status status);

    @Query("""
        SELECT e FROM Event e
        WHERE (:keyword IS NULL OR :keyword = ''
               OR LOWER(e.title) LIKE LOWER(CONCAT('%', :keyword, '%'))
               OR LOWER(e.description) LIKE LOWER(CONCAT('%', :keyword, '%'))
               OR LOWER(e.venue) LIKE LOWER(CONCAT('%', :keyword, '%'))
               OR LOWER(e.city) LIKE LOWER(CONCAT('%', :keyword, '%')))
          AND (:categoryId IS NULL OR e.category.id = :categoryId)
          AND (:location IS NULL OR :location = ''
               OR LOWER(e.venue) LIKE LOWER(CONCAT('%', :location, '%'))
               OR LOWER(e.city) LIKE LOWER(CONCAT('%', :location, '%')))
          AND (:status IS NULL OR e.status = :status)
          AND (:eventDate IS NULL OR e.eventDate = :eventDate)
          AND (:minPrice IS NULL OR e.price >= :minPrice)
          AND (:maxPrice IS NULL OR e.price <= :maxPrice)
        ORDER BY e.featured DESC, e.eventDate ASC
    """)
    List<Event> searchEvents(
            @Param("keyword") String keyword,
            @Param("categoryId") Long categoryId,
            @Param("location") String location,
            @Param("status") Event.Status status,
            @Param("eventDate") LocalDate eventDate,
            @Param("minPrice") BigDecimal minPrice,
            @Param("maxPrice") BigDecimal maxPrice
    );
}
