package com.eventflow.services.auth;

import com.eventflow.common.ApiException;
import com.eventflow.common.JwtTokenProvider;
import com.eventflow.services.auth.AuthDtos.*;
import com.eventflow.services.organizer.Organizer;
import com.eventflow.services.organizer.OrganizerRepository;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

@Service
public class AuthService {

    private final UserRepository userRepository;
    private final OrganizerRepository organizerRepository;
    private final PasswordEncoder passwordEncoder;
    private final JwtTokenProvider jwtTokenProvider;

    public AuthService(UserRepository userRepository,
                       OrganizerRepository organizerRepository,
                       PasswordEncoder passwordEncoder,
                       JwtTokenProvider jwtTokenProvider) {
        this.userRepository = userRepository;
        this.organizerRepository = organizerRepository;
        this.passwordEncoder = passwordEncoder;
        this.jwtTokenProvider = jwtTokenProvider;
    }

    @Transactional
    public AuthResponse register(RegisterRequest req) {
        String email = req.email().trim().toLowerCase();
        if (userRepository.existsByEmailIgnoreCase(email)) {
            throw ApiException.conflict("An account with this email already exists.");
        }

        User.Role role = User.Role.STUDENT;
        if (req.role() != null && req.role().equalsIgnoreCase("ORGANIZER")) {
            role = User.Role.ORGANIZER;
        }

        User user = new User();
        user.setFullName(req.fullName().trim());
        user.setEmail(email);
        user.setPasswordHash(passwordEncoder.encode(req.password()));
        user.setPhone(req.phone() != null ? req.phone().trim() : null);
        user.setDepartment(req.department() != null ? req.department().trim() : null);
        user.setRole(role);
        user.setActive(true);
        user = userRepository.save(user);

        Organizer organizer = null;
        if (role == User.Role.ORGANIZER) {
            organizer = new Organizer();
            organizer.setUser(user);
            String orgName = (req.organizationName() != null && !req.organizationName().isBlank())
                    ? req.organizationName().trim()
                    : user.getFullName() + " Events";
            organizer.setOrganizationName(orgName);
            organizer.setDesignation(req.designation() != null ? req.designation().trim() : "Event Organizer");
            organizer.setContactEmail(email);
            organizer.setContactPhone(user.getPhone());
            organizer.setVerified(true);
            organizer = organizerRepository.save(organizer);
        }

        String token = jwtTokenProvider.generateToken(user.getId(), user.getEmail(), user.getRole().name());
        return new AuthResponse(token, "Bearer", toUserResponse(user, organizer));
    }

    public AuthResponse login(LoginRequest req) {
        User user = userRepository.findByEmailIgnoreCase(req.email().trim())
                .orElseThrow(() -> ApiException.unauthorized("Invalid email or password."));

        if (!user.isActive()) {
            throw ApiException.forbidden("Your account has been deactivated.");
        }

        if (!passwordEncoder.matches(req.password(), user.getPasswordHash())) {
            throw ApiException.unauthorized("Invalid email or password.");
        }

        Organizer organizer = organizerRepository.findByUserId(user.getId()).orElse(null);
        String token = jwtTokenProvider.generateToken(user.getId(), user.getEmail(), user.getRole().name());
        return new AuthResponse(token, "Bearer", toUserResponse(user, organizer));
    }

    public UserResponse getProfile(Long userId) {
        User user = findUserById(userId);
        Organizer organizer = organizerRepository.findByUserId(userId).orElse(null);
        return toUserResponse(user, organizer);
    }

    @Transactional
    public UserResponse updateProfile(Long userId, UpdateProfileRequest req) {
        User user = findUserById(userId);
        user.setFullName(req.fullName().trim());
        user.setPhone(req.phone() != null ? req.phone().trim() : null);
        user.setDepartment(req.department() != null ? req.department().trim() : null);
        if (req.avatarUrl() != null && !req.avatarUrl().isBlank()) {
            user.setAvatarUrl(req.avatarUrl().trim());
        }
        user = userRepository.save(user);
        Organizer organizer = organizerRepository.findByUserId(userId).orElse(null);
        return toUserResponse(user, organizer);
    }

    @Transactional
    public void changePassword(Long userId, ChangePasswordRequest req) {
        User user = findUserById(userId);
        if (!passwordEncoder.matches(req.currentPassword(), user.getPasswordHash())) {
            throw ApiException.badRequest("Current password is incorrect.");
        }
        user.setPasswordHash(passwordEncoder.encode(req.newPassword()));
        userRepository.save(user);
    }

    public User findUserById(Long userId) {
        return userRepository.findById(userId)
                .orElseThrow(() -> ApiException.notFound("User account not found."));
    }

    public UserResponse toUserResponse(User user, Organizer organizer) {
        return new UserResponse(
                user.getId(),
                user.getFullName(),
                user.getEmail(),
                user.getPhone(),
                user.getDepartment(),
                user.getRole().name(),
                user.getAvatarUrl(),
                organizer != null ? organizer.getId() : null,
                organizer != null ? organizer.getOrganizationName() : null,
                user.getCreatedAt()
        );
    }
}
