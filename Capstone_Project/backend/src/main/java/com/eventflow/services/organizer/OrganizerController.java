package com.eventflow.services.organizer;

import com.eventflow.common.ApiResponse;
import com.eventflow.common.SecurityUser;
import jakarta.validation.Valid;
import org.springframework.security.core.annotation.AuthenticationPrincipal;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/organizers")
public class OrganizerController {

    private final OrganizerService organizerService;

    public OrganizerController(OrganizerService organizerService) {
        this.organizerService = organizerService;
    }

    @GetMapping("/me")
    public ApiResponse<OrganizerService.OrganizerProfileResponse> getMyProfile(
            @AuthenticationPrincipal SecurityUser currentUser) {
        return ApiResponse.ok(organizerService.getProfileByUserId(currentUser.getId()));
    }

    @PutMapping("/me")
    public ApiResponse<OrganizerService.OrganizerProfileResponse> updateMyProfile(
            @AuthenticationPrincipal SecurityUser currentUser,
            @Valid @RequestBody OrganizerService.UpdateOrganizerRequest req) {
        return ApiResponse.ok("Organizer profile updated.",
                organizerService.updateProfile(currentUser.getId(), req));
    }
}
