package com.wtn.student.dto;

public record StudentDto(
        Long id,
        String name,
        String department,
        String email,
        double marks
) {
}
