package com.wtn.fallback.dto;

import java.time.Instant;

public record FallbackResponse(
        Long studentId,
        String studentName,
        String department,
        CourseDto course,
        boolean fallback,
        String status,
        String message,
        String errorReason,
        Instant timestamp
) {
}
