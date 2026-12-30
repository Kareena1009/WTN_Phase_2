package com.wtn.day02.customquery.repository;

import com.wtn.day02.customquery.entity.Student;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.List;

/**
 * Custom derived query methods automatically translated into SQL by Spring Data JPA.
 */
@Repository
public interface StudentRepository extends JpaRepository<Student, Long> {

    /**
     * Generates: SELECT * FROM students WHERE department = ?
     */
    List<Student> findByDepartment(String department);

    /**
     * Generates: SELECT * FROM students WHERE student_name = ?
     */
    List<Student> findByStudentName(String studentName);

    /**
     * Generates: SELECT * FROM students WHERE marks > ?
     */
    List<Student> findByMarksGreaterThan(Double marks);
}
