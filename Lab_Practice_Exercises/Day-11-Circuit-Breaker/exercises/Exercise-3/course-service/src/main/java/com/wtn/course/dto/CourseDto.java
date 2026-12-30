package com.wtn.course.dto;

public record CourseDto(
        Long id,
        String code,
        String name,
        String department,
        int credits
) {
}
