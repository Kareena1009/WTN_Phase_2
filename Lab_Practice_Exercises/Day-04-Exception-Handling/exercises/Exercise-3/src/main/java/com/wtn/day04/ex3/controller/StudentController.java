package com.wtn.day04.ex3.controller;

import com.wtn.day04.ex3.exception.DuplicateStudentException;
import com.wtn.day04.ex3.exception.StudentNotFoundException;
import com.wtn.day04.ex3.model.Student;
import jakarta.validation.Valid;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.*;
import java.util.concurrent.ConcurrentHashMap;
import java.util.concurrent.atomic.AtomicLong;

@RestController
@RequestMapping("/students")
public class StudentController {

    private final Map<Long, Student> store = new ConcurrentHashMap<>();
    private final AtomicLong idSeq = new AtomicLong(1);

    public StudentController() {
        seed(new Student(null, "Aarav Sharma", "Computer Science", "aarav.sharma@college.edu", 88.5));
        seed(new Student(null, "Priya Nair", "Electronics", "priya.nair@college.edu", 92.0));
        seed(new Student(null, "Rohan Verma", "Information Technology", "rohan.verma@college.edu", 76.0));
        seed(new Student(null, "Ananya Iyer", "Data Science", "ananya.iyer@college.edu", 95.5));
        seed(new Student(null, "Karthik Reddy", "Mechanical", "karthik.reddy@college.edu", 64.0));
    }

    private void seed(Student s) {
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
        if (student == null) throw new StudentNotFoundException(id);
        return student;
    }

    @PostMapping
    public ResponseEntity<Student> create(@Valid @RequestBody Student student) {
        boolean exists = store.values().stream()
                .anyMatch(s -> s.getEmail().equalsIgnoreCase(student.getEmail()));
        if (exists) throw new DuplicateStudentException(student.getEmail());

        long id = idSeq.getAndIncrement();
        student.setStudentId(id);
        store.put(id, student);
        return ResponseEntity.status(HttpStatus.CREATED).body(student);
    }

    @PutMapping("/{id}")
    public Student update(@PathVariable Long id, @Valid @RequestBody Student updated) {
        Student existing = store.get(id);
        if (existing == null) throw new StudentNotFoundException(id);

        existing.setStudentName(updated.getStudentName());
        existing.setDepartment(updated.getDepartment());
        existing.setEmail(updated.getEmail());
        existing.setMarks(updated.getMarks());
        return existing;
    }
}
