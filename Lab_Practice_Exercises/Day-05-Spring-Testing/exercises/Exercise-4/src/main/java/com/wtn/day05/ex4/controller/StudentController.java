package com.wtn.day05.ex4.controller;

import com.wtn.day05.ex4.model.Student;
import jakarta.validation.Valid;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import org.springframework.web.server.ResponseStatusException;

import java.util.*;
import java.util.concurrent.ConcurrentHashMap;
import java.util.concurrent.atomic.AtomicLong;

@RestController
@RequestMapping("/api/students")
public class StudentController {

    private final Map<Long, Student> store = new ConcurrentHashMap<>();
    private final AtomicLong idSeq = new AtomicLong(1);

    public StudentController() {
        saveSeed(new Student(null, "Aarav Sharma", "Computer Science", "aarav.sharma@college.edu", 88.5));
        saveSeed(new Student(null, "Priya Nair", "Electronics", "priya.nair@college.edu", 92.0));
    }

    private void saveSeed(Student s) {
        long id = idSeq.getAndIncrement();
        s.setStudentId(id);
        store.put(id, s);
    }

    @GetMapping
    public List<Student> getAll() {
        return new ArrayList<>(store.values());
    }

    @GetMapping("/{id}")
    public Student getById(@PathVariable Long id) {
        Student student = store.get(id);
        if (student == null) {
            throw new ResponseStatusException(HttpStatus.NOT_FOUND, "Student not found: " + id);
        }
        return student;
    }

    @PostMapping
    public ResponseEntity<Student> create(@Valid @RequestBody Student student) {
        long id = idSeq.getAndIncrement();
        student.setStudentId(id);
        store.put(id, student);
        return ResponseEntity.status(HttpStatus.CREATED).body(student);
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<Void> delete(@PathVariable Long id) {
        if (store.remove(id) == null) {
            throw new ResponseStatusException(HttpStatus.NOT_FOUND, "Student not found: " + id);
        }
        return ResponseEntity.noContent().build();
    }
}
