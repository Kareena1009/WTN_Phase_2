package com.wtn.day05.ex1.service;

import com.wtn.day05.ex1.model.Student;
import org.junit.jupiter.api.BeforeEach;
import org.junit.jupiter.api.DisplayName;
import org.junit.jupiter.api.Test;

import static org.junit.jupiter.api.Assertions.*;

class StudentServiceTest {

    private StudentService studentService;

    @BeforeEach
    void setUp() {
        studentService = new StudentService();
    }

    @Test
    @DisplayName("Should assign ID and store valid student")
    void addStudent_ValidInput_AssignsId() {
        Student saved = studentService.addStudent(
                new Student(null, "Aarav Sharma", "Computer Science", "aarav.sharma@college.edu", 88.5));

        assertNotNull(saved.getStudentId());
        assertEquals("Aarav Sharma", saved.getStudentName());
        assertEquals(1, studentService.getAllStudents().size());
    }

    @Test
    @DisplayName("Should reject marks outside 0-100 range")
    void addStudent_InvalidMarks_ThrowsException() {
        Student invalid = new Student(null, "Test", "CS", "test@college.edu", 110.0);
        assertThrows(IllegalArgumentException.class, () -> studentService.addStudent(invalid));
    }

    @Test
    @DisplayName("Should compute expected letter grades")
    void calculateGrade_ReturnsExpectedGrade() {
        assertEquals("A+", studentService.calculateGrade(95.5));
        assertEquals("A", studentService.calculateGrade(88.5));
        assertEquals("B", studentService.calculateGrade(76.0));
        assertEquals("C", studentService.calculateGrade(64.0));
        assertEquals("F", studentService.calculateGrade(40.0));
    }
}
