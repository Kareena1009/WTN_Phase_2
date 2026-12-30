package com.wtn.student.controller;

import com.wtn.student.dto.StudentCourseResponse;
import com.wtn.student.dto.StudentDto;
import com.wtn.student.service.StudentCourseService;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import java.util.List;

@RestController
@RequestMapping("/api/students")
public class StudentController {

    private final StudentCourseService studentCourseService;

    public StudentController(StudentCourseService studentCourseService) {
        this.studentCourseService = studentCourseService;
    }

    @GetMapping
    public ResponseEntity<List<StudentDto>> getAllStudents() {
        return ResponseEntity.ok(studentCourseService.getAllStudents());
    }

    @GetMapping("/{id}/with-course")
    public ResponseEntity<StudentCourseResponse> getStudentWithCourse(@PathVariable Long id) {
        return ResponseEntity.ok(studentCourseService.getStudentWithCourse(id));
    }
}
