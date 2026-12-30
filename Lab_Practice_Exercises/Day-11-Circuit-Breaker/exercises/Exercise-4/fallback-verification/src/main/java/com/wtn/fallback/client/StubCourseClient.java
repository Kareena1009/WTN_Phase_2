package com.wtn.fallback.client;

import com.wtn.fallback.dto.CourseDto;
import org.springframework.stereotype.Component;

import java.util.Map;

@Component
public class StubCourseClient implements CourseClient {

    private static final Map<String, CourseDto> COURSES = Map.of(
            "Computer Science", new CourseDto(101L, "CS301", "Data Structures and Algorithms", "Computer Science", 4),
            "Electronics", new CourseDto(102L, "EC302", "Digital Signal Processing", "Electronics", 4),
            "Information Technology", new CourseDto(103L, "IT303", "Cloud Computing Fundamentals", "Information Technology", 3),
            "Data Science", new CourseDto(104L, "DS304", "Machine Learning Systems", "Data Science", 4),
            "Mechanical", new CourseDto(105L, "ME305", "Thermodynamics", "Mechanical", 3)
    );

    @Override
    public CourseDto getCourseByDepartment(String department) {
        return COURSES.getOrDefault(department,
                new CourseDto(199L, "GEN101", "General Engineering", department, 2));
    }
}
