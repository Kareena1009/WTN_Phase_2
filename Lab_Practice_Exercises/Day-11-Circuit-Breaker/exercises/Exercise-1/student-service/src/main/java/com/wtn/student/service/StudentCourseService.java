package com.wtn.student.service;

import com.wtn.student.client.CourseClient;
import com.wtn.student.dto.CourseDto;
import com.wtn.student.dto.StudentCourseResponse;
import com.wtn.student.dto.StudentDto;
import io.github.resilience4j.circuitbreaker.annotation.CircuitBreaker;
import org.springframework.stereotype.Service;

import java.util.List;
import java.util.Map;
import java.util.stream.Collectors;

@Service
public class StudentCourseService {

    private final CourseClient courseClient;
    private final Map<Long, StudentDto> students;

    public StudentCourseService(CourseClient courseClient) {
        this.courseClient = courseClient;
        List<StudentDto> seed = List.of(
                new StudentDto(1L, "Aarav Sharma", "Computer Science", "aarav.sharma@college.edu", 88.5),
                new StudentDto(2L, "Priya Nair", "Electronics", "priya.nair@college.edu", 92.0),
                new StudentDto(3L, "Rohan Verma", "Information Technology", "rohan.verma@college.edu", 76.0),
                new StudentDto(4L, "Ananya Iyer", "Data Science", "ananya.iyer@college.edu", 95.5),
                new StudentDto(5L, "Karthik Reddy", "Mechanical", "karthik.reddy@college.edu", 64.0)
        );
        this.students = seed.stream().collect(Collectors.toMap(StudentDto::id, s -> s));
    }

    public List<StudentDto> getAllStudents() {
        return List.copyOf(students.values());
    }

    @CircuitBreaker(name = "courseServiceCircuitBreaker", fallbackMethod = "getCourseFallback")
    public StudentCourseResponse getStudentWithCourse(Long studentId) {
        StudentDto student = students.get(studentId);
        if (student == null) {
            throw new IllegalArgumentException("Student not found with id: " + studentId);
        }
        CourseDto course = courseClient.getCourseByDepartment(student.department());
        return new StudentCourseResponse(student, course, false, "Fetched course details from Course Service.");
    }

    public StudentCourseResponse getCourseFallback(Long studentId, Throwable throwable) {
        StudentDto student = students.getOrDefault(
                studentId,
                new StudentDto(studentId, "Unknown Student", "N/A", "unknown@college.edu", 0.0)
        );
        CourseDto fallbackCourse = new CourseDto(0L, "N/A", "Course Service Unavailable", student.department(), 0);
        return new StudentCourseResponse(
                student,
                fallbackCourse,
                true,
                "Course Service is temporarily unavailable. Returning fallback data."
        );
    }
}
