package com.eventflow.services.event;

import com.eventflow.common.ApiResponse;
import com.eventflow.common.SecurityUser;
import com.eventflow.services.event.EventDtos.EventRequest;
import com.eventflow.services.event.EventDtos.EventResponse;
import jakarta.validation.Valid;
import org.springframework.format.annotation.DateTimeFormat;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.annotation.AuthenticationPrincipal;
import org.springframework.web.bind.annotation.*;

import java.math.BigDecimal;
import java.time.LocalDate;
import java.util.List;

@RestController
@RequestMapping("/api/events")
public class EventController {

    private final EventService eventService;

    public EventController(EventService eventService) {
        this.eventService = eventService;
    }

    @GetMapping
    public ApiResponse<List<EventResponse>> searchEvents(
            @RequestParam(required = false) String keyword,
            @RequestParam(required = false) Long categoryId,
            @RequestParam(required = false) String location,
            @RequestParam(required = false) String status,
            @RequestParam(required = false) @DateTimeFormat(iso = DateTimeFormat.ISO.DATE) LocalDate date,
            @RequestParam(required = false) BigDecimal minPrice,
            @RequestParam(required = false) BigDecimal maxPrice) {
        return ApiResponse.ok(eventService.searchEvents(
                keyword, categoryId, location, status, date, minPrice, maxPrice));
    }

    @GetMapping("/organizer/mine")
    public ApiResponse<List<EventResponse>> getMyEvents(
            @AuthenticationPrincipal SecurityUser currentUser) {
        return ApiResponse.ok(eventService.getByOrganizerUser(currentUser.getId()));
    }

    @GetMapping("/{id}")
    public ApiResponse<EventResponse> getById(@PathVariable Long id) {
        return ApiResponse.ok(eventService.getById(id));
    }

    @PostMapping
    public ResponseEntity<ApiResponse<EventResponse>> create(
            @AuthenticationPrincipal SecurityUser currentUser,
            @Valid @RequestBody EventRequest req) {
        return ResponseEntity.status(HttpStatus.CREATED)
                .body(ApiResponse.ok("Event created successfully.",
                        eventService.create(currentUser.getId(), req)));
    }

    @PutMapping("/{id}")
    public ApiResponse<EventResponse> update(
            @AuthenticationPrincipal SecurityUser currentUser,
            @PathVariable Long id,
            @Valid @RequestBody EventRequest req) {
        return ApiResponse.ok("Event updated successfully.",
                eventService.update(currentUser.getId(), id, req));
    }

    @DeleteMapping("/{id}")
    public ApiResponse<Void> delete(
            @AuthenticationPrincipal SecurityUser currentUser,
            @PathVariable Long id) {
        eventService.delete(currentUser.getId(), id);
        return ApiResponse.ok("Event deleted successfully.", null);
    }
}
