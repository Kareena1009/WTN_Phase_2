package com.wtn.day05.ex1.service;

import com.wtn.day05.ex1.model.Student;
import org.springframework.stereotype.Service;

import java.util.*;
import java.util.concurrent.ConcurrentHashMap;
import java.util.concurrent.atomic.AtomicLong;

@Service
public class StudentService {
    private final Map<Long, Student> store = new ConcurrentHashMap<>();
    private final AtomicLong idSeq = new AtomicLong(1);

    public Student addStudent(Student student) {
        if (student.getMarks() == null || student.getMarks() < 0 || student.getMarks() > 100) {
            throw new IllegalArgumentException("Marks must be between 0 and 100");
        }
        long id = idSeq.getAndIncrement();
        student.setStudentId(id);
        store.put(id, student);
        return student;
    }

    public Student getStudentById(Long id) {
        Student s = store.get(id);
        if (s == null) throw new NoSuchElementException("Student not found: " + id);
        return s;
    }

    public List<Student> getAllStudents() {
        return new ArrayList<>(store.values());
    }

    public String calculateGrade(Double marks) {
        if (marks >= 90) return "A+";
        if (marks >= 80) return "A";
        if (marks >= 70) return "B";
        if (marks >= 50) return "C";
        return "F";
    }
}
