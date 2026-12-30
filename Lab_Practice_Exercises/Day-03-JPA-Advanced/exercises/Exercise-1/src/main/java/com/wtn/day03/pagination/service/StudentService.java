package com.wtn.day03.pagination.service;

import com.wtn.day03.pagination.dto.PagedResponse;
import com.wtn.day03.pagination.entity.Student;
import com.wtn.day03.pagination.repository.StudentRepository;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.PageRequest;
import org.springframework.data.domain.Pageable;
import org.springframework.data.domain.Sort;
import org.springframework.stereotype.Service;

import java.util.List;
import java.util.Set;

@Service
public class StudentService {

    private static final Set<String> ALLOWED_SORT_FIELDS =
            Set.of("studentId", "studentName", "department", "email", "marks");

    private final StudentRepository studentRepository;

    public StudentService(StudentRepository studentRepository) {
        this.studentRepository = studentRepository;
    }

    /**
     * Display students page by page with optional sorting.
     */
    public PagedResponse<Student> getStudentsPaginated(int page, int size, String sortBy, String direction) {
        Pageable pageable = buildPageable(page, size, sortBy, direction);
        Page<Student> studentPage = studentRepository.findAll(pageable);
        return PagedResponse.from(studentPage);
    }

    /**
     * Sort all students by studentName (asc or desc).
     */
    public List<Student> getStudentsSortedByName(String direction) {
        Sort sort = Sort.by(parseDirection(direction), "studentName");
        return studentRepository.findAll(sort);
    }

    /**
     * Sort all students by marks (asc or desc).
     */
    public List<Student> getStudentsSortedByMarks(String direction) {
        Sort sort = Sort.by(parseDirection(direction), "marks");
        return studentRepository.findAll(sort);
    }

    /**
     * Retrieve students belonging to a particular department with pagination and sorting.
     */
    public PagedResponse<Student> getStudentsByDepartment(String department, int page, int size,
                                                          String sortBy, String direction) {
        Pageable pageable = buildPageable(page, size, sortBy, direction);
        Page<Student> studentPage = studentRepository.findByDepartmentIgnoreCase(department, pageable);
        return PagedResponse.from(studentPage);
    }

    private Pageable buildPageable(int page, int size, String sortBy, String direction) {
        String safeField = ALLOWED_SORT_FIELDS.contains(sortBy) ? sortBy : "studentId";
        int safePage = Math.max(page, 0);
        int safeSize = Math.min(Math.max(size, 1), 100);
        return PageRequest.of(safePage, safeSize, Sort.by(parseDirection(direction), safeField));
    }

    private Sort.Direction parseDirection(String direction) {
        return "desc".equalsIgnoreCase(direction) ? Sort.Direction.DESC : Sort.Direction.ASC;
    }
}
