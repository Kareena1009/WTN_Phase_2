package com.eventflow.services.ticket;

import com.eventflow.common.ApiResponse;
import com.eventflow.common.SecurityUser;
import com.eventflow.services.ticket.TicketService.TicketResponse;
import org.springframework.http.HttpHeaders;
import org.springframework.http.MediaType;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.annotation.AuthenticationPrincipal;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/tickets")
public class TicketController {

    private final TicketService ticketService;

    public TicketController(TicketService ticketService) {
        this.ticketService = ticketService;
    }

    @GetMapping("/my")
    public ApiResponse<List<TicketResponse>> getMyTickets(
            @AuthenticationPrincipal SecurityUser currentUser) {
        return ApiResponse.ok(ticketService.getMyTickets(currentUser.getId()));
    }

    @GetMapping("/{id}")
    public ApiResponse<TicketResponse> getById(
            @AuthenticationPrincipal SecurityUser currentUser,
            @PathVariable Long id) {
        return ApiResponse.ok(ticketService.getTicketById(currentUser.getId(), currentUser.getRole(), id));
    }

    @GetMapping("/{id}/pdf")
    public ResponseEntity<byte[]> downloadPdf(
            @AuthenticationPrincipal SecurityUser currentUser,
            @PathVariable Long id) {
        TicketResponse ticket = ticketService.getTicketById(currentUser.getId(), currentUser.getRole(), id);
        byte[] pdf = ticketService.downloadTicketPdf(currentUser.getId(), currentUser.getRole(), id);

        return ResponseEntity.ok()
                .contentType(MediaType.APPLICATION_PDF)
                .header(HttpHeaders.CONTENT_DISPOSITION,
                        "attachment; filename=\"EventFlow-" + ticket.ticketCode() + ".pdf\"")
                .body(pdf);
    }
}
