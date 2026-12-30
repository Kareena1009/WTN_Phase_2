package com.wtn.day03.pagination.controller;

import com.wtn.day03.pagination.dto.PagedResponse;
import com.wtn.day03.pagination.entity.Student;
import com.wtn.day03.pagination.service.StudentService;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RestController;

import java.util.List;

/**
 * REST endpoints demonstrating Spring Data JPA pagination and sorting.
 */
@RestController
@RequestMapping("/students")
public class StudentController {

    private final StudentService studentService;

    public StudentController(StudentService studentService) {
        this.studentService = studentService;
    }

    /**
     * 1. Display students page by page.
     * Example: GET /students?page=0&size=3&sortBy=studentId&direction=asc
     */
    @GetMapping
    public ResponseEntity<PagedResponse<Student>> getStudentsPaginated(
            @RequestParam(defaultValue = "0") int page,
            @RequestParam(defaultValue = "3") int size,
            @RequestParam(defaultValue = "studentId") String sortBy,
            @RequestParam(defaultValue = "asc") String direction) {
        return ResponseEntity.ok(studentService.getStudentsPaginated(page, size, sortBy, direction));
    }

    /**
     * 2. Sort students by name (ascending or descending).
     * Example: GET /students/sort/name?direction=asc
     */
    @GetMapping("/sort/name")
    public ResponseEntity<List<Student>> getStudentsSortedByName(
            @RequestParam(defaultValue = "asc") String direction) {
        return ResponseEntity.ok(studentService.getStudentsSortedByName(direction));
    }

    /**
     * 3. Sort students by marks (ascending or descending).
     * Example: GET /students/sort/marks?direction=desc
     */
    @GetMapping("/sort/marks")
    public ResponseEntity<List<Student>> getStudentsSortedByMarks(
            @RequestParam(defaultValue = "desc") String direction) {
        return ResponseEntity.ok(studentService.getStudentsSortedByMarks(direction));
    }

    /**
     * 4. Retrieve students belonging to a department (paginated & sorted).
     * Example: GET /students/department/Computer%20Science?page=0&size=2&sortBy=marks&direction=desc
     */
    @GetMapping("/department/{department}")
    public ResponseEntity<PagedResponse<Student>> getStudentsByDepartment(
            @PathVariable String department,
            @RequestParam(defaultValue = "0") int page,
            @RequestParam(defaultValue = "5") int size,
            @RequestParam(defaultValue = "marks") String sortBy,
            @RequestParam(defaultValue = "desc") String direction) {
        return ResponseEntity.ok(
                studentService.getStudentsByDepartment(department, page, size, sortBy, direction)
        );
    }
}
