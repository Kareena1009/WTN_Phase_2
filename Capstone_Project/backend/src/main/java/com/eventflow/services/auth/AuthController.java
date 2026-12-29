package com.eventflow.services.auth;

import com.eventflow.common.ApiResponse;
import com.eventflow.common.SecurityUser;
import com.eventflow.services.auth.AuthDtos.*;
import jakarta.validation.Valid;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.annotation.AuthenticationPrincipal;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/auth")
public class AuthController {

    private final AuthService authService;

    public AuthController(AuthService authService) {
        this.authService = authService;
    }

    @PostMapping("/register")
    public ResponseEntity<ApiResponse<AuthResponse>> register(@Valid @RequestBody RegisterRequest req) {
        AuthResponse response = authService.register(req);
        return ResponseEntity.status(HttpStatus.CREATED)
                .body(ApiResponse.ok("Registration successful.", response));
    }

    @PostMapping("/login")
    public ApiResponse<AuthResponse> login(@Valid @RequestBody LoginRequest req) {
        return ApiResponse.ok("Login successful.", authService.login(req));
    }

    @PostMapping("/logout")
    public ApiResponse<Void> logout() {
        // Stateless JWT logout; client removes token from localStorage
        return ApiResponse.ok("Logged out successfully.", null);
    }

    @GetMapping("/me")
    public ApiResponse<UserResponse> getMe(@AuthenticationPrincipal SecurityUser currentUser) {
        return ApiResponse.ok(authService.getProfile(currentUser.getId()));
    }

    @PutMapping("/profile")
    public ApiResponse<UserResponse> updateProfile(
            @AuthenticationPrincipal SecurityUser currentUser,
            @Valid @RequestBody UpdateProfileRequest req) {
        return ApiResponse.ok("Profile updated successfully.",
                authService.updateProfile(currentUser.getId(), req));
    }

    @PutMapping("/change-password")
    public ApiResponse<Void> changePassword(
            @AuthenticationPrincipal SecurityUser currentUser,
            @Valid @RequestBody ChangePasswordRequest req) {
        authService.changePassword(currentUser.getId(), req);
        return ApiResponse.ok("Password changed successfully.", null);
    }
}
