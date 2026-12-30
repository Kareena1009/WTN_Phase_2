package com.wtn.day05.ex3.service;

import com.wtn.day05.ex3.model.Student;
import com.wtn.day05.ex3.repository.StudentRepository;
import org.junit.jupiter.api.DisplayName;
import org.junit.jupiter.api.Test;
import org.junit.jupiter.api.extension.ExtendWith;
import org.mockito.InjectMocks;
import org.mockito.Mock;
import org.mockito.junit.jupiter.MockitoExtension;

import java.util.List;
import java.util.NoSuchElementException;
import java.util.Optional;

import static org.junit.jupiter.api.Assertions.*;
import static org.mockito.Mockito.*;

@ExtendWith(MockitoExtension.class)
class StudentServiceMockitoTest {

    @Mock
    private StudentRepository studentRepository;

    @InjectMocks
    private StudentService studentService;

    @Test
    @DisplayName("Mockito: createStudent delegates to repository.save()")
    void createStudent_CallsSave() {
        Student input = new Student(null, "Aarav Sharma", "Computer Science", "aarav.sharma@college.edu", 88.5);
        Student saved = new Student(1L, "Aarav Sharma", "Computer Science", "aarav.sharma@college.edu", 88.5);

        when(studentRepository.save(input)).thenReturn(saved);

        Student result = studentService.createStudent(input);

        assertEquals(1L, result.getStudentId());
        assertEquals("Aarav Sharma", result.getStudentName());
        verify(studentRepository, times(1)).save(input);
    }

    @Test
    @DisplayName("Mockito: getStudentById returns mocked student when found")
    void getStudentById_Found() {
        Student ananya = new Student(4L, "Ananya Iyer", "Data Science", "ananya.iyer@college.edu", 95.5);
        when(studentRepository.findById(4L)).thenReturn(Optional.of(ananya));

        Student result = studentService.getStudentById(4L);

        assertEquals("Ananya Iyer", result.getStudentName());
        verify(studentRepository).findById(4L);
    }

    @Test
    @DisplayName("Mockito: getStudentById throws when repository returns empty")
    void getStudentById_NotFound() {
        when(studentRepository.findById(99L)).thenReturn(Optional.empty());

        assertThrows(NoSuchElementException.class, () -> studentService.getStudentById(99L));
        verify(studentRepository).findById(99L);
    }

    @Test
    @DisplayName("Mockito: deleteStudent verifies deleteById only when student exists")
    void deleteStudent_ExistingAndMissing() {
        when(studentRepository.existsById(1L)).thenReturn(true);
        when(studentRepository.existsById(50L)).thenReturn(false);

        studentService.deleteStudent(1L);
        verify(studentRepository, times(1)).deleteById(1L);

        assertThrows(NoSuchElementException.class, () -> studentService.deleteStudent(50L));
        verify(studentRepository, never()).deleteById(50L);
    }

    @Test
    @DisplayName("Mockito: getAllStudents returns mocked list")
    void getAllStudents_ReturnsList() {
        when(studentRepository.findAll()).thenReturn(List.of(
                new Student(1L, "Aarav Sharma", "Computer Science", "aarav.sharma@college.edu", 88.5),
                new Student(2L, "Priya Nair", "Electronics", "priya.nair@college.edu", 92.0)
        ));

        List<Student> list = studentService.getAllStudents();
        assertEquals(2, list.size());
        verify(studentRepository, times(1)).findAll();
    }
}
