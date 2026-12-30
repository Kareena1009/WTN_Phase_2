package com.wtn.fallback.service;

import com.wtn.fallback.client.CourseClient;
import com.wtn.fallback.dto.CourseDto;
import com.wtn.fallback.dto.FallbackResponse;
import io.github.resilience4j.circuitbreaker.annotation.CircuitBreaker;
import org.springframework.stereotype.Service;

import java.time.Instant;
import java.util.Map;

@Service
public class StudentCourseService {

    private record StudentRecord(Long id, String name, String department) {}

    private final CourseClient courseClient;
    private final Map<Long, StudentRecord> students = Map.of(
            1L, new StudentRecord(1L, "Aarav Sharma", "Computer Science"),
            2L, new StudentRecord(2L, "Priya Nair", "Electronics"),
            3L, new StudentRecord(3L, "Rohan Verma", "Information Technology"),
            4L, new StudentRecord(4L, "Ananya Iyer", "Data Science"),
            5L, new StudentRecord(5L, "Karthik Reddy", "Mechanical")
    );

    public StudentCourseService(CourseClient courseClient) {
        this.courseClient = courseClient;
    }

    @CircuitBreaker(name = "courseServiceCircuitBreaker", fallbackMethod = "getCourseFallback")
    public FallbackResponse getStudentCourseDetails(Long studentId) {
        StudentRecord student = students.get(studentId);
        if (student == null) {
            throw new IllegalArgumentException("Student not found: " + studentId);
        }
        CourseDto course = courseClient.getCourseByDepartment(student.department());
        return new FallbackResponse(
                student.id(), student.name(), student.department(),
                course, false, "OK",
                "Course details retrieved from Course Service.",
                null, Instant.now()
        );
    }

    public FallbackResponse getCourseFallback(Long studentId, Throwable throwable) {
        StudentRecord student = students.getOrDefault(
                studentId, new StudentRecord(studentId, "Unknown", "N/A"));
        CourseDto fallbackCourse = new CourseDto(0L, "N/A", "Unavailable (Cached Fallback)", student.department(), 0);
        return new FallbackResponse(
                student.id(), student.name(), student.department(),
                fallbackCourse, true, "DEGRADED",
                "Course Service is temporarily unavailable. Returning fallback data.",
                throwable.getClass().getSimpleName() + ": " + throwable.getMessage(),
                Instant.now()
        );
    }
}
