package com.wtn.student.service;

import com.wtn.student.client.CourseClient;
import com.wtn.student.dto.CourseDto;
import com.wtn.student.dto.StudentCourseResponse;
import io.github.resilience4j.circuitbreaker.CallNotPermittedException;
import io.github.resilience4j.circuitbreaker.annotation.CircuitBreaker;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.stereotype.Service;

import java.time.Instant;
import java.util.Map;

@Service
public class StudentCourseService {

    private static final Logger log = LoggerFactory.getLogger(StudentCourseService.class);

    private record StudentRecord(Long id, String name, String department, String email, double marks) {}

    private final CourseClient courseClient;
    private final Map<Long, StudentRecord> students = Map.of(
            1L, new StudentRecord(1L, "Aarav Sharma", "Computer Science", "aarav.sharma@college.edu", 88.5),
            2L, new StudentRecord(2L, "Priya Nair", "Electronics", "priya.nair@college.edu", 92.0),
            3L, new StudentRecord(3L, "Rohan Verma", "Information Technology", "rohan.verma@college.edu", 76.0),
            4L, new StudentRecord(4L, "Ananya Iyer", "Data Science", "ananya.iyer@college.edu", 95.5),
            5L, new StudentRecord(5L, "Karthik Reddy", "Mechanical", "karthik.reddy@college.edu", 64.0)
    );

    public StudentCourseService(CourseClient courseClient) {
        this.courseClient = courseClient;
    }

    @CircuitBreaker(name = "courseServiceCircuitBreaker", fallbackMethod = "getCourseFallback")
    public StudentCourseResponse getStudentWithCourse(Long studentId) {
        StudentRecord student = students.get(studentId);
        if (student == null) {
            throw new IllegalArgumentException("Student not found with id: " + studentId);
        }
        log.info("Calling Course Service for student={} department={}", student.name(), student.department());
        CourseDto course = courseClient.getCourseByDepartment(student.department());
        return new StudentCourseResponse(
                student.id(), student.name(), student.department(), student.email(), student.marks(),
                course, false, "Course details retrieved successfully.", Instant.now()
        );
    }

    public StudentCourseResponse getCourseFallback(Long studentId, Throwable throwable) {
        boolean circuitOpen = throwable instanceof CallNotPermittedException;
        log.warn("Fallback triggered for studentId={} | circuitOpen={} | reason={}",
                studentId, circuitOpen, throwable.getMessage());

        StudentRecord student = students.getOrDefault(
                studentId,
                new StudentRecord(studentId, "Unknown", "N/A", "unknown@college.edu", 0.0)
        );
        CourseDto fallbackCourse = new CourseDto(0L, "FALLBACK", "Course Service Unavailable", student.department(), 0);
        String msg = circuitOpen
                ? "Circuit breaker is OPEN. Course Service is temporarily unavailable. Returning fallback data."
                : "Course Service is temporarily unavailable. Returning fallback data.";

        return new StudentCourseResponse(
                student.id(), student.name(), student.department(), student.email(), student.marks(),
                fallbackCourse, true, msg, Instant.now()
        );
    }
}
