package com.eventflow.services.event;

import com.eventflow.common.ApiException;
import com.eventflow.services.event.EventDtos.EventRequest;
import com.eventflow.services.event.EventDtos.EventResponse;
import com.eventflow.services.notification.Notification;
import com.eventflow.services.notification.NotificationService;
import com.eventflow.services.organizer.Organizer;
import com.eventflow.services.organizer.OrganizerService;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.math.BigDecimal;
import java.time.LocalDate;
import java.util.List;

@Service
public class EventService {

    private static final String DEFAULT_EVENT_IMAGE =
            "https://images.unsplash.com/photo-1540575467063-178a50c2df87?auto=format&fit=crop&w=1200&q=80";

    private final EventRepository eventRepository;
    private final CategoryService categoryService;
    private final OrganizerService organizerService;
    private final NotificationService notificationService;

    public EventService(EventRepository eventRepository,
                        CategoryService categoryService,
                        OrganizerService organizerService,
                        NotificationService notificationService) {
        this.eventRepository = eventRepository;
        this.categoryService = categoryService;
        this.organizerService = organizerService;
        this.notificationService = notificationService;
    }

    public List<EventResponse> searchEvents(String keyword,
                                            Long categoryId,
                                            String location,
                                            String status,
                                            LocalDate date,
                                            BigDecimal minPrice,
                                            BigDecimal maxPrice) {
        Event.Status parsedStatus = null;
        if (status != null && !status.isBlank() && !status.equalsIgnoreCase("ALL")) {
            try {
                parsedStatus = Event.Status.valueOf(status.trim().toUpperCase());
            } catch (IllegalArgumentException ex) {
                throw ApiException.badRequest("Invalid event status filter: " + status);
            }
        }
        return eventRepository.searchEvents(
                        emptyToNull(keyword),
                        categoryId,
                        emptyToNull(location),
                        parsedStatus,
                        date,
                        minPrice,
                        maxPrice)
                .stream()
                .map(this::toResponse)
                .toList();
    }

    public EventResponse getById(Long id) {
        return toResponse(findEntityById(id));
    }

    public Event findEntityById(Long id) {
        return eventRepository.findById(id)
                .orElseThrow(() -> ApiException.notFound("Event not found with id: " + id));
    }

    public List<EventResponse> getByOrganizerUser(Long userId) {
        Organizer organizer = organizerService.getByUserId(userId);
        return eventRepository.findByOrganizerIdOrderByEventDateAsc(organizer.getId()).stream()
                .map(this::toResponse)
                .toList();
    }

    @Transactional
    public EventResponse create(Long userId, EventRequest req) {
        Organizer organizer = organizerService.getByUserId(userId);
        EventCategory category = categoryService.findById(req.categoryId());

        Event event = new Event();
        event.setOrganizer(organizer);
        event.setCategory(category);
        applyRequestFields(event, req);
        event.setTotalSeats(req.totalSeats());
        event.setAvailableSeats(req.totalSeats());

        Event saved = eventRepository.save(event);
        notificationService.send(
                organizer.getUser(),
                "Event Published: " + saved.getTitle(),
                "Your event '" + saved.getTitle() + "' scheduled on " + saved.getEventDate() + " at " + saved.getVenue() + " is now live.",
                Notification.Type.EVENT
        );
        return toResponse(saved);
    }

    @Transactional
    public EventResponse update(Long userId, Long eventId, EventRequest req) {
        Organizer organizer = organizerService.getByUserId(userId);
        Event event = findEntityById(eventId);
        verifyOwnership(event, organizer);

        EventCategory category = categoryService.findById(req.categoryId());
        int bookedSeats = event.getTotalSeats() - event.getAvailableSeats();
        if (req.totalSeats() < bookedSeats) {
            throw ApiException.badRequest(
                    "Total seats cannot be reduced below already booked seats (" + bookedSeats + ").");
        }

        event.setCategory(category);
        applyRequestFields(event, req);
        event.setTotalSeats(req.totalSeats());
        event.setAvailableSeats(req.totalSeats() - bookedSeats);

        Event saved = eventRepository.save(event);
        return toResponse(saved);
    }

    @Transactional
    public void delete(Long userId, Long eventId) {
        Organizer organizer = organizerService.getByUserId(userId);
        Event event = findEntityById(eventId);
        verifyOwnership(event, organizer);
        eventRepository.delete(event);
    }

    private void applyRequestFields(Event event, EventRequest req) {
        event.setTitle(req.title().trim());
        event.setDescription(req.description().trim());
        event.setEventDate(req.eventDate());
        event.setEventTime(req.eventTime());
        event.setEndTime(req.endTime());
        event.setVenue(req.venue().trim());
        event.setCity(req.city() != null && !req.city().isBlank() ? req.city().trim() : "Vijayawada");
        event.setPrice(req.price());
        event.setImageUrl(req.imageUrl() != null && !req.imageUrl().isBlank()
                ? req.imageUrl().trim() : DEFAULT_EVENT_IMAGE);
        if (req.featured() != null) {
            event.setFeatured(req.featured());
        }
        if (req.status() != null && !req.status().isBlank()) {
            try {
                event.setStatus(Event.Status.valueOf(req.status().trim().toUpperCase()));
            } catch (IllegalArgumentException ex) {
                throw ApiException.badRequest("Invalid status: " + req.status());
            }
        }
    }

    public void verifyOwnership(Event event, Organizer organizer) {
        if (!event.getOrganizer().getId().equals(organizer.getId())) {
            throw ApiException.forbidden("You can only manage events created by your organizer account.");
        }
    }

    private String emptyToNull(String val) {
        return (val == null || val.isBlank()) ? null : val.trim();
    }

    public EventResponse toResponse(Event e) {
        int booked = Math.max(0, e.getTotalSeats() - e.getAvailableSeats());
        return new EventResponse(
                e.getId(),
                e.getTitle(),
                e.getDescription(),
                e.getCategory().getId(),
                e.getCategory().getName(),
                e.getCategory().getColorHex(),
                e.getOrganizer().getId(),
                e.getOrganizer().getUser().getFullName(),
                e.getOrganizer().getOrganizationName(),
                e.getEventDate(),
                e.getEventTime(),
                e.getEndTime(),
                e.getVenue(),
                e.getCity(),
                e.getPrice(),
                e.getTotalSeats(),
                e.getAvailableSeats(),
                booked,
                e.getImageUrl(),
                e.getStatus().name(),
                e.isFeatured(),
                e.getCreatedAt()
        );
    }
}
