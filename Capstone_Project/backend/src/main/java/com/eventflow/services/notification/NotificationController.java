package com.eventflow.services.notification;

import com.eventflow.common.ApiResponse;
import com.eventflow.common.SecurityUser;
import org.springframework.security.core.annotation.AuthenticationPrincipal;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.Map;

@RestController
@RequestMapping("/api/notifications")
public class NotificationController {

    private final NotificationService notificationService;

    public NotificationController(NotificationService notificationService) {
        this.notificationService = notificationService;
    }

    @GetMapping
    public ApiResponse<List<NotificationService.NotificationResponse>> getMyNotifications(
            @AuthenticationPrincipal SecurityUser currentUser) {
        return ApiResponse.ok(notificationService.getForUser(currentUser.getId()));
    }

    @GetMapping("/unread-count")
    public ApiResponse<Map<String, Long>> getUnreadCount(@AuthenticationPrincipal SecurityUser currentUser) {
        return ApiResponse.ok(Map.of("count", notificationService.getUnreadCount(currentUser.getId())));
    }

    @PutMapping("/{id}/read")
    public ApiResponse<Void> markRead(
            @AuthenticationPrincipal SecurityUser currentUser,
            @PathVariable Long id) {
        notificationService.markRead(currentUser.getId(), id);
        return ApiResponse.ok("Notification marked as read.", null);
    }

    @PutMapping("/read-all")
    public ApiResponse<Void> markAllRead(@AuthenticationPrincipal SecurityUser currentUser) {
        notificationService.markAllRead(currentUser.getId());
        return ApiResponse.ok("All notifications marked as read.", null);
    }
}
