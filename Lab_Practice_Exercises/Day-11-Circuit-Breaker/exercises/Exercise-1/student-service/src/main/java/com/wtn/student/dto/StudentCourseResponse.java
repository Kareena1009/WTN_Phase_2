package com.wtn.student.dto;

public record StudentCourseResponse(
        StudentDto student,
        CourseDto course,
        boolean fallback,
        String message
) {
}
