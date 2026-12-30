package com.wtn.day01.studentrest.service;

import com.wtn.day01.studentrest.model.Student;
import org.springframework.stereotype.Service;

import java.util.ArrayList;
import java.util.Comparator;
import java.util.List;
import java.util.Map;
import java.util.Optional;
import java.util.concurrent.ConcurrentHashMap;
import java.util.concurrent.atomic.AtomicLong;

/**
 * In-memory, thread-safe service managing Student records so the application
 * runs immediately without requiring an external database.
 */
@Service
public class StudentService {

    private final Map<Long, Student> studentStore = new ConcurrentHashMap<>();
    private final AtomicLong idGenerator = new AtomicLong(0);

    public StudentService() {
        // Preload 5 realistic student records at startup
        createStudent(new Student(null, "Aarav Sharma", "Computer Science", "aarav.sharma@college.edu", 88.5));
        createStudent(new Student(null, "Priya Nair", "Electronics", "priya.nair@college.edu", 92.0));
        createStudent(new Student(null, "Rohan Verma", "Information Technology", "rohan.verma@college.edu", 76.0));
        createStudent(new Student(null, "Ananya Iyer", "Data Science", "ananya.iyer@college.edu", 95.5));
        createStudent(new Student(null, "Karthik Reddy", "Mechanical", "karthik.reddy@college.edu", 64.0));
    }

    /**
     * Returns all students sorted by studentId in ascending order.
     */
    public List<Student> getAllStudents() {
        List<Student> students = new ArrayList<>(studentStore.values());
        students.sort(Comparator.comparing(Student::getStudentId));
        return students;
    }

    /**
     * Finds a single student by ID.
     */
    public Optional<Student> getStudentById(Long id) {
        return Optional.ofNullable(studentStore.get(id));
    }

    /**
     * Creates a new student with an auto-generated unique ID.
     */
    public Student createStudent(Student student) {
        Long newId = idGenerator.incrementAndGet();
        Student created = new Student(
                newId,
                student.getStudentName(),
                student.getDepartment(),
                student.getEmail(),
                student.getMarks()
        );
        studentStore.put(newId, created);
        return created;
    }

    /**
     * Updates an existing student record if the ID exists.
     */
    public Optional<Student> updateStudent(Long id, Student updatedDetails) {
        Student existing = studentStore.get(id);
        if (existing == null) {
            return Optional.empty();
        }
        Student updated = new Student(
                id,
                updatedDetails.getStudentName(),
                updatedDetails.getDepartment(),
                updatedDetails.getEmail(),
                updatedDetails.getMarks()
        );
        studentStore.put(id, updated);
        return Optional.of(updated);
    }

    /**
     * Deletes a student by ID. Returns true if removed, false if not found.
     */
    public boolean deleteStudent(Long id) {
        return studentStore.remove(id) != null;
    }
}
