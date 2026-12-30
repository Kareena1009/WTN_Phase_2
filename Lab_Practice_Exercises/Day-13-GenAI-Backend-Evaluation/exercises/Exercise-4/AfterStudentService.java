package com.wtn.day13.ex4;

import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;
import java.util.Map;
import java.util.NoSuchElementException;
import java.util.Objects;

/**
 * AFTER: Refactored service applying GenAI review recommendations:
 * - Constructor injection (immutable, testable)
 * - SLF4J structured logging
 * - Explicit domain exception instead of null return
 * - @Transactional(readOnly = true) for read operations
 */
@Service
public class AfterStudentService {

    private static final Logger log = LoggerFactory.getLogger(AfterStudentService.class);
    private final Map<Long, String> studentStore;

    public AfterStudentService(Map<Long, String> studentStore) {
        this.studentStore = Objects.requireNonNull(studentStore, "studentStore must not be null");
    }

    @Transactional(readOnly = true)
    public String getStudent(Long id) {
        if (id == null || id <= 0) {
            throw new IllegalArgumentException("Student ID must be positive");
        }
        String student = studentStore.get(id);
        if (student == null) {
            log.warn("Student lookup failed for id={}", id);
            throw new NoSuchElementException("Student not found with ID: " + id);
        }
        return student;
    }

    @Transactional(readOnly = true)
    public List<String> getAll() {
        return List.copyOf(studentStore.values());
    }
}
