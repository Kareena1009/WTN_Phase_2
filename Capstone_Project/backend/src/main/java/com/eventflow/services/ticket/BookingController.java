package com.eventflow.services.ticket;

import com.eventflow.common.ApiResponse;
import com.eventflow.common.SecurityUser;
import com.eventflow.services.ticket.TicketService.BookingResponse;
import com.eventflow.services.ticket.TicketService.CreateBookingRequest;
import com.eventflow.services.ticket.TicketService.TicketResponse;
import jakarta.validation.Valid;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.security.core.annotation.AuthenticationPrincipal;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/bookings")
public class BookingController {

    private final TicketService ticketService;

    public BookingController(TicketService ticketService) {
        this.ticketService = ticketService;
    }

    @PostMapping
    public ResponseEntity<ApiResponse<BookingResponse>> createBooking(
            @AuthenticationPrincipal SecurityUser currentUser,
            @Valid @RequestBody CreateBookingRequest req) {
        return ResponseEntity.status(HttpStatus.CREATED)
                .body(ApiResponse.ok("Booking created. Proceed to payment to confirm tickets.",
                        ticketService.createBooking(currentUser.getId(), req)));
    }

    @GetMapping("/my")
    public ApiResponse<List<BookingResponse>> getMyBookings(
            @AuthenticationPrincipal SecurityUser currentUser) {
        return ApiResponse.ok(ticketService.getMyBookings(currentUser.getId()));
    }

    @GetMapping("/organizer")
    @PreAuthorize("hasRole('ORGANIZER')")
    public ApiResponse<List<BookingResponse>> getOrganizerBookings(
            @AuthenticationPrincipal SecurityUser currentUser) {
        return ApiResponse.ok(ticketService.getOrganizerBookings(currentUser.getId()));
    }

    @GetMapping("/{id}")
    public ApiResponse<BookingResponse> getById(
            @AuthenticationPrincipal SecurityUser currentUser,
            @PathVariable Long id) {
        return ApiResponse.ok(ticketService.getBookingById(currentUser.getId(), currentUser.getRole(), id));
    }

    @GetMapping("/{id}/tickets")
    public ApiResponse<List<TicketResponse>> getBookingTickets(
            @AuthenticationPrincipal SecurityUser currentUser,
            @PathVariable Long id) {
        return ApiResponse.ok(ticketService.getTicketsForBooking(currentUser.getId(), currentUser.getRole(), id));
    }

    @PostMapping("/{id}/cancel")
    public ApiResponse<BookingResponse> cancelBooking(
            @AuthenticationPrincipal SecurityUser currentUser,
            @PathVariable Long id) {
        return ApiResponse.ok("Booking cancelled successfully.",
                ticketService.cancelBooking(currentUser.getId(), id));
    }
}
