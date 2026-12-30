package com.wtn.day06.ex3.controller;

import com.wtn.day06.ex3.model.ErrorResponse;
import com.wtn.day06.ex3.model.Student;
import io.swagger.v3.oas.annotations.Operation;
import io.swagger.v3.oas.annotations.Parameter;
import io.swagger.v3.oas.annotations.media.Content;
import io.swagger.v3.oas.annotations.media.Schema;
import io.swagger.v3.oas.annotations.responses.ApiResponse;
import io.swagger.v3.oas.annotations.responses.ApiResponses;
import io.swagger.v3.oas.annotations.tags.Tag;
import jakarta.validation.Valid;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.*;
import java.util.concurrent.ConcurrentHashMap;
import java.util.concurrent.atomic.AtomicLong;

@RestController
@RequestMapping("/api/students")
@Tag(name = "Students", description = "Full OpenAPI-documented Student Management endpoints")
public class StudentController {

    private final Map<Long, Student> store = new ConcurrentHashMap<>();
    private final AtomicLong idSeq = new AtomicLong(1);

    public StudentController() {
        seed(new Student(null, "Aarav Sharma", "Computer Science", "aarav.sharma@college.edu", 88.5));
        seed(new Student(null, "Priya Nair", "Electronics", "priya.nair@college.edu", 92.0));
        seed(new Student(null, "Ananya Iyer", "Data Science", "ananya.iyer@college.edu", 95.5));
    }

    private void seed(Student s) {
        long id = idSeq.getAndIncrement();
        s.setStudentId(id);
        store.put(id, s);
    }

    @GetMapping
    @Operation(summary = "List students", description = "Returns all students, optionally filtered by department.")
    @ApiResponse(responseCode = "200", description = "Students retrieved successfully")
    public List<Student> getStudents(
            @Parameter(description = "Optional department filter", example = "Computer Science")
            @RequestParam(required = false) String department) {
        if (department == null || department.isBlank()) {
            return new ArrayList<>(store.values());
        }
        return store.values().stream()
                .filter(s -> s.getDepartment().equalsIgnoreCase(department))
                .toList();
    }

    @GetMapping("/{id}")
    @Operation(summary = "Get student by ID")
    @ApiResponses({
        @ApiResponse(responseCode = "200", description = "Student found",
            content = @Content(schema = @Schema(implementation = Student.class))),
        @ApiResponse(responseCode = "404", description = "Student not found",
            content = @Content(schema = @Schema(implementation = ErrorResponse.class)))
    })
    public ResponseEntity<?> getById(
            @Parameter(description = "Numeric ID of the student", example = "1", required = true)
            @PathVariable Long id) {
        Student s = store.get(id);
        if (s == null) {
            return ResponseEntity.status(HttpStatus.NOT_FOUND)
                    .body(new ErrorResponse(404, "Not Found", "Student not found with ID: " + id));
        }
        return ResponseEntity.ok(s);
    }

    @PostMapping
    @Operation(summary = "Register new student")
    @ApiResponses({
        @ApiResponse(responseCode = "201", description = "Student created"),
        @ApiResponse(responseCode = "400", description = "Validation error",
            content = @Content(schema = @Schema(implementation = ErrorResponse.class)))
    })
    public ResponseEntity<Student> create(@Valid @RequestBody Student student) {
        long id = idSeq.getAndIncrement();
        student.setStudentId(id);
        store.put(id, student);
        return ResponseEntity.status(HttpStatus.CREATED).body(student);
    }

    @PutMapping("/{id}")
    @Operation(summary = "Update student")
    @ApiResponses({
        @ApiResponse(responseCode = "200", description = "Student updated"),
        @ApiResponse(responseCode = "404", description = "Student not found")
    })
    public ResponseEntity<?> update(
            @Parameter(description = "Student ID to update", example = "1") @PathVariable Long id,
            @Valid @RequestBody Student updated) {
        Student existing = store.get(id);
        if (existing == null) {
            return ResponseEntity.status(HttpStatus.NOT_FOUND)
                    .body(new ErrorResponse(404, "Not Found", "Student not found with ID: " + id));
        }
        existing.setStudentName(updated.getStudentName());
        existing.setDepartment(updated.getDepartment());
        existing.setEmail(updated.getEmail());
        existing.setMarks(updated.getMarks());
        return ResponseEntity.ok(existing);
    }

    @DeleteMapping("/{id}")
    @Operation(summary = "Delete student")
    @ApiResponses({
        @ApiResponse(responseCode = "204", description = "Student deleted"),
        @ApiResponse(responseCode = "404", description = "Student not found")
    })
    public ResponseEntity<?> delete(
            @Parameter(description = "Student ID to delete", example = "1") @PathVariable Long id) {
        if (store.remove(id) == null) {
            return ResponseEntity.status(HttpStatus.NOT_FOUND)
                    .body(new ErrorResponse(404, "Not Found", "Student not found with ID: " + id));
        }
        return ResponseEntity.noContent().build();
    }
}
