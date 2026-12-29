package com.eventflow.services.event;

import jakarta.validation.constraints.*;
import java.math.BigDecimal;
import java.time.Instant;
import java.time.LocalDate;
import java.time.LocalTime;

public class EventDtos {

    public record CategoryRequest(
            @NotBlank(message = "Category name is required")
            @Size(min = 2, max = 80)
            String name,
            @Size(max = 300)
            String description,
            String colorHex,
            String iconName
    ) {}

    public record CategoryResponse(
            Long id,
            String name,
            String description,
            String colorHex,
            String iconName,
            long eventCount,
            Instant createdAt
    ) {}

    public record EventRequest(
            @NotBlank(message = "Event title is required")
            @Size(min = 3, max = 180)
            String title,

            @NotBlank(message = "Description is required")
            String description,

            @NotNull(message = "Category is required")
            Long categoryId,

            @NotNull(message = "Event date is required")
            LocalDate eventDate,

            @NotNull(message = "Start time is required")
            LocalTime eventTime,

            LocalTime endTime,

            @NotBlank(message = "Venue is required")
            @Size(max = 200)
            String venue,

            String city,

            @NotNull(message = "Ticket price is required")
            @DecimalMin(value = "0.0", inclusive = true, message = "Price cannot be negative")
            BigDecimal price,

            @NotNull(message = "Total seats is required")
            @Min(value = 1, message = "Total seats must be at least 1")
            @Max(value = 50000, message = "Total seats cannot exceed 50000")
            Integer totalSeats,

            String imageUrl,
            String status,
            Boolean featured
    ) {}

    public record EventResponse(
            Long id,
            String title,
            String description,
            Long categoryId,
            String categoryName,
            String categoryColor,
            Long organizerId,
            String organizerName,
            String organizationName,
            LocalDate eventDate,
            LocalTime eventTime,
            LocalTime endTime,
            String venue,
            String city,
            BigDecimal price,
            Integer totalSeats,
            Integer availableSeats,
            Integer bookedSeats,
            String imageUrl,
            String status,
            boolean featured,
            Instant createdAt
    ) {}
}
