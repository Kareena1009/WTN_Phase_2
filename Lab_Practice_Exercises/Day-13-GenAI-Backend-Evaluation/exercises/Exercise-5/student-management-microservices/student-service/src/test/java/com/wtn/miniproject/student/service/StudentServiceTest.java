package com.wtn.miniproject.student.service;

import com.wtn.miniproject.student.client.CourseClient;
import com.wtn.miniproject.student.entity.Student;
import com.wtn.miniproject.student.repository.StudentRepository;
import org.junit.jupiter.api.Test;
import org.junit.jupiter.api.extension.ExtendWith;
import org.mockito.InjectMocks;
import org.mockito.Mock;
import org.mockito.junit.jupiter.MockitoExtension;
import org.springframework.beans.factory.ObjectProvider;
import org.springframework.kafka.core.KafkaTemplate;

import java.util.Optional;

import static org.junit.jupiter.api.Assertions.*;
import static org.mockito.Mockito.*;

@ExtendWith(MockitoExtension.class)
class StudentServiceTest {

    @Mock
    private StudentRepository repository;
    @Mock
    private CourseClient courseClient;
    @Mock
    private ObjectProvider<KafkaTemplate<String, Object>> kafkaProvider;

    @InjectMocks
    private StudentService service;

    @Test
    void getById_ReturnsStudent() {
        Student s = new Student("Aarav Sharma", "Computer Science", "aarav.sharma@college.edu", 88.5);
        s.setStudentId(1L);
        when(repository.findById(1L)).thenReturn(Optional.of(s));

        Student result = service.getById(1L);
        assertEquals("Aarav Sharma", result.getStudentName());
        verify(repository).findById(1L);
    }
}
