package com.eventflow.services.checkin;

import org.springframework.data.jpa.repository.JpaRepository;
import java.util.List;
import java.util.Optional;

public interface CheckInRepository extends JpaRepository<CheckIn, Long> {
    boolean existsByTicketId(Long ticketId);
    Optional<CheckIn> findByTicketId(Long ticketId);
    long countByEventId(Long eventId);
    long countByEventOrganizerId(Long organizerId);
    List<CheckIn> findByEventOrganizerIdOrderByCheckedInAtDesc(Long organizerId);
    List<CheckIn> findByEventIdOrderByCheckedInAtDesc(Long eventId);
}
