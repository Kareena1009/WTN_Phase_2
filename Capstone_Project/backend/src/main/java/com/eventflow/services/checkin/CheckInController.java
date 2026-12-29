package com.eventflow.services.checkin;

import com.eventflow.common.ApiResponse;
import com.eventflow.common.SecurityUser;
import com.eventflow.services.checkin.CheckInService.CheckInLogResponse;
import com.eventflow.services.checkin.CheckInService.CheckInRequest;
import com.eventflow.services.checkin.CheckInService.ValidationResult;
import jakarta.validation.Valid;
import org.springframework.security.core.annotation.AuthenticationPrincipal;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/checkin")
public class CheckInController {

    private final CheckInService checkInService;

    public CheckInController(CheckInService checkInService) {
        this.checkInService = checkInService;
    }

    @PostMapping("/validate")
    public ApiResponse<ValidationResult> validate(
            @AuthenticationPrincipal SecurityUser currentUser,
            @Valid @RequestBody CheckInRequest req) {
        ValidationResult result = checkInService.validateQr(currentUser.getId(), req);
        return new ApiResponse<>(result.valid(), result.message(), result);
    }

    @PostMapping("/confirm")
    public ApiResponse<ValidationResult> confirm(
            @AuthenticationPrincipal SecurityUser currentUser,
            @Valid @RequestBody CheckInRequest req) {
        ValidationResult result = checkInService.confirmCheckIn(currentUser.getId(), req);
        boolean success = result.valid() && !result.alreadyCheckedIn();
        return new ApiResponse<>(success, result.message(), result);
    }

    @GetMapping("/logs")
    public ApiResponse<List<CheckInLogResponse>> getLogs(
            @AuthenticationPrincipal SecurityUser currentUser,
            @RequestParam(required = false) Long eventId) {
        return ApiResponse.ok(checkInService.getRecentCheckIns(currentUser.getId(), eventId));
    }
}
