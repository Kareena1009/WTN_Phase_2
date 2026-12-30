package com.wtn.miniproject.student.service;

import com.wtn.miniproject.student.client.CourseClient;
import com.wtn.miniproject.student.entity.Student;
import com.wtn.miniproject.student.repository.StudentRepository;
import io.github.resilience4j.circuitbreaker.annotation.CircuitBreaker;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.beans.factory.ObjectProvider;
import org.springframework.http.HttpStatus;
import org.springframework.kafka.core.KafkaTemplate;
import org.springframework.stereotype.Service;
import org.springframework.web.server.ResponseStatusException;

import java.util.LinkedHashMap;
import java.util.List;
import java.util.Map;

@Service
public class StudentService {

    private static final Logger log = LoggerFactory.getLogger(StudentService.class);
    private final StudentRepository repository;
    private final CourseClient courseClient;
    private final KafkaTemplate<String, Object> kafkaTemplate;

    public StudentService(
            StudentRepository repository,
            CourseClient courseClient,
            ObjectProvider<KafkaTemplate<String, Object>> kafkaTemplateProvider) {
        this.repository = repository;
        this.courseClient = courseClient;
        this.kafkaTemplate = kafkaTemplateProvider.getIfAvailable();
    }

    public List<Student> getAll() {
        return repository.findAll();
    }

    public Student getById(Long id) {
        return repository.findById(id)
                .orElseThrow(() -> new ResponseStatusException(HttpStatus.NOT_FOUND, "Student not found: " + id));
    }

    public Student create(Student student) {
        if (repository.existsByEmail(student.getEmail())) {
            throw new ResponseStatusException(HttpStatus.CONFLICT, "Email already registered: " + student.getEmail());
        }
        Student saved = repository.save(student);
        publishStudentRegisteredEvent(saved);
        return saved;
    }

    public Student update(Long id, Student updated) {
        Student existing = getById(id);
        existing.setStudentName(updated.getStudentName());
        existing.setDepartment(updated.getDepartment());
        existing.setEmail(updated.getEmail());
        existing.setMarks(updated.getMarks());
        return repository.save(existing);
    }

    public void delete(Long id) {
        if (!repository.existsById(id)) {
            throw new ResponseStatusException(HttpStatus.NOT_FOUND, "Student not found: " + id);
        }
        repository.deleteById(id);
    }

    @CircuitBreaker(name = "courseServiceCb", fallbackMethod = "courseFallback")
    public Map<String, Object> getStudentWithCourses(Long id) {
        Student student = getById(id);
        List<Map<String, Object>> courses = courseClient.getCoursesByDepartment(student.getDepartment());
        Map<String, Object> result = new LinkedHashMap<>();
        result.put("student", student);
        result.put("recommendedCourses", courses);
        result.put("fallbackUsed", false);
        return result;
    }

    public Map<String, Object> courseFallback(Long id, Throwable ex) {
        log.warn("Course Service unavailable for student {}: {}", id, ex.getMessage());
        Student student = getById(id);
        Map<String, Object> result = new LinkedHashMap<>();
        result.put("student", student);
        result.put("recommendedCourses", List.of());
        result.put("fallbackUsed", true);
        result.put("message", "Course Service is temporarily unavailable. Showing cached student profile.");
        return result;
    }

    private void publishStudentRegisteredEvent(Student saved) {
        if (kafkaTemplate == null) return;
        try {
            Map<String, Object> event = Map.of(
                    "studentId", saved.getStudentId(),
                    "studentName", saved.getStudentName(),
                    "department", saved.getDepartment(),
                    "marks", saved.getMarks()
            );
            kafkaTemplate.send("student-events", String.valueOf(saved.getStudentId()), event);
        } catch (Exception ex) {
            // Do not fail student registration if Kafka broker is offline during local testing
            log.warn("Kafka broker unreachable, skipped event publish for student {}: {}", saved.getStudentId(), ex.getMessage());
        }
    }
}
