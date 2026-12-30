package com.wtn.day06.ex2.controller;

import com.wtn.day06.ex2.model.Student;
import io.swagger.v3.oas.annotations.Operation;
import io.swagger.v3.oas.annotations.tags.Tag;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import org.springframework.web.server.ResponseStatusException;

import java.util.*;
import java.util.concurrent.ConcurrentHashMap;
import java.util.concurrent.atomic.AtomicLong;

@RestController
@RequestMapping("/api/students")
@Tag(name = "Student CRUD APIs", description = "Documented GET, POST, PUT, and DELETE endpoints for Students")
public class StudentController {

    private final Map<Long, Student> store = new ConcurrentHashMap<>();
    private final AtomicLong idSeq = new AtomicLong(1);

    public StudentController() {
        seed(new Student(null, "Aarav Sharma", "Computer Science", "aarav.sharma@college.edu", 88.5));
        seed(new Student(null, "Priya Nair", "Electronics", "priya.nair@college.edu", 92.0));
        seed(new Student(null, "Rohan Verma", "Information Technology", "rohan.verma@college.edu", 76.0));
    }

    private void seed(Student s) {
        long id = idSeq.getAndIncrement();
        s.setStudentId(id);
        store.put(id, s);
    }

    @GetMapping
    @Operation(summary = "Get all students", description = "Retrieves the complete list of registered students.")
    public List<Student> getAllStudents() {
        return new ArrayList<>(store.values());
    }

    @GetMapping("/{id}")
    @Operation(summary = "Get student by ID", description = "Fetches a single student record by numeric ID.")
    public Student getStudentById(@PathVariable Long id) {
        Student s = store.get(id);
        if (s == null) throw new ResponseStatusException(HttpStatus.NOT_FOUND, "Student not found: " + id);
        return s;
    }

    @PostMapping
    @Operation(summary = "Create a new student", description = "Registers a new student and returns the created record.")
    public ResponseEntity<Student> createStudent(@RequestBody Student student) {
        long id = idSeq.getAndIncrement();
        student.setStudentId(id);
        store.put(id, student);
        return ResponseEntity.status(HttpStatus.CREATED).body(student);
    }

    @PutMapping("/{id}")
    @Operation(summary = "Update an existing student", description = "Updates all fields of a student matching the given ID.")
    public Student updateStudent(@PathVariable Long id, @RequestBody Student updated) {
        Student existing = store.get(id);
        if (existing == null) throw new ResponseStatusException(HttpStatus.NOT_FOUND, "Student not found: " + id);
        existing.setStudentName(updated.getStudentName());
        existing.setDepartment(updated.getDepartment());
        existing.setEmail(updated.getEmail());
        existing.setMarks(updated.getMarks());
        return existing;
    }

    @DeleteMapping("/{id}")
    @Operation(summary = "Delete a student", description = "Deletes the student record for the specified ID.")
    public ResponseEntity<Void> deleteStudent(@PathVariable Long id) {
        if (store.remove(id) == null) throw new ResponseStatusException(HttpStatus.NOT_FOUND, "Student not found: " + id);
        return ResponseEntity.noContent().build();
    }
}
