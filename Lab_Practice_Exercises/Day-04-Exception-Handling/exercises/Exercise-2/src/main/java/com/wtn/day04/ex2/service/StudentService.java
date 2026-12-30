package com.wtn.day04.ex2.service;

import com.wtn.day04.ex2.exception.DuplicateStudentException;
import com.wtn.day04.ex2.exception.InvalidMarksException;
import com.wtn.day04.ex2.exception.StudentNotFoundException;
import com.wtn.day04.ex2.model.Student;
import org.springframework.stereotype.Service;

import java.util.*;
import java.util.concurrent.ConcurrentHashMap;
import java.util.concurrent.atomic.AtomicLong;

@Service
public class StudentService {
    private final Map<Long, Student> store = new ConcurrentHashMap<>();
    private final AtomicLong idSeq = new AtomicLong(1);

    public StudentService() {
        saveSeed(new Student(null, "Aarav Sharma", "Computer Science", "aarav.sharma@college.edu", 88.5));
        saveSeed(new Student(null, "Priya Nair", "Electronics", "priya.nair@college.edu", 92.0));
        saveSeed(new Student(null, "Rohan Verma", "Information Technology", "rohan.verma@college.edu", 76.0));
        saveSeed(new Student(null, "Ananya Iyer", "Data Science", "ananya.iyer@college.edu", 95.5));
        saveSeed(new Student(null, "Karthik Reddy", "Mechanical", "karthik.reddy@college.edu", 64.0));
    }

    private void saveSeed(Student s) {
        long id = idSeq.getAndIncrement();
        s.setStudentId(id);
        store.put(id, s);
    }

    public List<Student> getAll() {
        return new ArrayList<>(store.values());
    }

    public Student getById(Long id) {
        Student student = store.get(id);
        if (student == null) throw new StudentNotFoundException(id);
        return student;
    }

    public Student create(Student student) {
        if (student.getMarks() == null || student.getMarks() < 0 || student.getMarks() > 100) {
            throw new InvalidMarksException(student.getMarks());
        }
        boolean duplicate = store.values().stream()
                .anyMatch(s -> s.getEmail().equalsIgnoreCase(student.getEmail()));
        if (duplicate) throw new DuplicateStudentException(student.getEmail());

        long id = idSeq.getAndIncrement();
        student.setStudentId(id);
        store.put(id, student);
        return student;
    }

    public void delete(Long id) {
        if (store.remove(id) == null) throw new StudentNotFoundException(id);
    }
}
