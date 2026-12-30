package com.wtn.student.dto;

import java.time.Instant;

public record StudentCourseResponse(
        Long studentId,
        String studentName,
        String department,
        String email,
        double marks,
        CourseDto course,
        boolean fallback,
        String message,
        Instant timestamp
) {
}
