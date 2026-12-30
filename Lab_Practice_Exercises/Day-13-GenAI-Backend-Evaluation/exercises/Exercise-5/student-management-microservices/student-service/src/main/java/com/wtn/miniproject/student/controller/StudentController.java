package com.wtn.miniproject.student.controller;

import com.wtn.miniproject.student.entity.Student;
import com.wtn.miniproject.student.service.StudentService;
import io.swagger.v3.oas.annotations.Operation;
import io.swagger.v3.oas.annotations.tags.Tag;
import jakarta.validation.Valid;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.Map;

@RestController
@RequestMapping("/api/students")
@CrossOrigin(origins = {"http://localhost:5173", "http://localhost:4200"})
@Tag(name = "Student Service", description = "CRUD, OpenFeign + CircuitBreaker, and Kafka Event Producer")
public class StudentController {

    private final StudentService service;

    public StudentController(StudentService service) {
        this.service = service;
    }

    @GetMapping
    @Operation(summary = "Get all students")
    public List<Student> getAll() {
        return service.getAll();
    }

    @GetMapping("/{id}")
    @Operation(summary = "Get student by ID")
    public Student getById(@PathVariable Long id) {
        return service.getById(id);
    }

    @GetMapping("/{id}/details")
    @Operation(summary = "Get student profile + recommended courses via OpenFeign & Resilience4J")
    public Map<String, Object> getDetails(@PathVariable Long id) {
        return service.getStudentWithCourses(id);
    }

    @PostMapping
    @Operation(summary = "Register a new student and publish Kafka event")
    public ResponseEntity<Student> create(@Valid @RequestBody Student student) {
        return ResponseEntity.status(HttpStatus.CREATED).body(service.create(student));
    }

    @PutMapping("/{id}")
    @Operation(summary = "Update student")
    public Student update(@PathVariable Long id, @Valid @RequestBody Student student) {
        return service.update(id, student);
    }

    @DeleteMapping("/{id}")
    @Operation(summary = "Delete student")
    public ResponseEntity<Void> delete(@PathVariable Long id) {
        service.delete(id);
        return ResponseEntity.noContent().build();
    }
}
