package com.wtn.day05.ex2.service;

import com.wtn.day05.ex2.exception.StudentNotFoundException;
import com.wtn.day05.ex2.model.Student;
import org.junit.jupiter.api.BeforeEach;
import org.junit.jupiter.api.DisplayName;
import org.junit.jupiter.api.Test;

import static org.junit.jupiter.api.Assertions.*;

class StudentCrudTest {

    private StudentService studentService;

    @BeforeEach
    void setUp() {
        studentService = new StudentService();
    }

    @Test
    @DisplayName("1. Student creation assigns ID and persists data")
    void testStudentCreation() {
        Student created = studentService.createStudent(
                new Student(null, "Priya Nair", "Electronics", "priya.nair@college.edu", 92.0));

        assertNotNull(created.getStudentId());
        assertEquals("Priya Nair", created.getStudentName());
        assertEquals(92.0, created.getMarks());
    }

    @Test
    @DisplayName("2. Student retrieval returns existing record")
    void testStudentRetrieval() {
        Student created = studentService.createStudent(
                new Student(null, "Rohan Verma", "Information Technology", "rohan.verma@college.edu", 76.0));

        Student fetched = studentService.getStudentById(created.getStudentId());
        assertEquals("rohan.verma@college.edu", fetched.getEmail());
    }

    @Test
    @DisplayName("3. Student not found throws StudentNotFoundException")
    void testStudentNotFound() {
        StudentNotFoundException ex = assertThrows(
                StudentNotFoundException.class,
                () -> studentService.getStudentById(999L));
        assertTrue(ex.getMessage().contains("999"));
    }

    @Test
    @DisplayName("4. Student deletion removes record and subsequent lookup fails")
    void testStudentDeletion() {
        Student created = studentService.createStudent(
                new Student(null, "Karthik Reddy", "Mechanical", "karthik.reddy@college.edu", 64.0));

        studentService.deleteStudent(created.getStudentId());
        assertThrows(StudentNotFoundException.class, () -> studentService.getStudentById(created.getStudentId()));
    }
}
