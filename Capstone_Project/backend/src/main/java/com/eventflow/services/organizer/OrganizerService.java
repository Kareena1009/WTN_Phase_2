package com.eventflow.services.organizer;

import com.eventflow.common.ApiException;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.Size;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.time.Instant;

@Service
public class OrganizerService {

    public record OrganizerProfileResponse(
            Long id,
            Long userId,
            String fullName,
            String email,
            String organizationName,
            String designation,
            String bio,
            String contactEmail,
            String contactPhone,
            boolean verified,
            Instant createdAt
    ) {}

    public record UpdateOrganizerRequest(
            @NotBlank(message = "Organization name is required")
            @Size(max = 160)
            String organizationName,
            String designation,
            String bio,
            String contactEmail,
            String contactPhone
    ) {}

    private final OrganizerRepository organizerRepository;

    public OrganizerService(OrganizerRepository organizerRepository) {
        this.organizerRepository = organizerRepository;
    }

    public Organizer getByUserId(Long userId) {
        return organizerRepository.findByUserId(userId)
                .orElseThrow(() -> ApiException.forbidden("Organizer profile not found for this account."));
    }

    public OrganizerProfileResponse getProfileByUserId(Long userId) {
        return toResponse(getByUserId(userId));
    }

    @Transactional
    public OrganizerProfileResponse updateProfile(Long userId, UpdateOrganizerRequest req) {
        Organizer org = getByUserId(userId);
        org.setOrganizationName(req.organizationName().trim());
        org.setDesignation(req.designation() != null ? req.designation().trim() : null);
        org.setBio(req.bio() != null ? req.bio().trim() : null);
        org.setContactEmail(req.contactEmail() != null ? req.contactEmail().trim() : org.getUser().getEmail());
        org.setContactPhone(req.contactPhone() != null ? req.contactPhone().trim() : org.getUser().getPhone());
        return toResponse(organizerRepository.save(org));
    }

    public OrganizerProfileResponse toResponse(Organizer org) {
        return new OrganizerProfileResponse(
                org.getId(),
                org.getUser().getId(),
                org.getUser().getFullName(),
                org.getUser().getEmail(),
                org.getOrganizationName(),
                org.getDesignation(),
                org.getBio(),
                org.getContactEmail(),
                org.getContactPhone(),
                org.isVerified(),
                org.getCreatedAt()
        );
    }
}
