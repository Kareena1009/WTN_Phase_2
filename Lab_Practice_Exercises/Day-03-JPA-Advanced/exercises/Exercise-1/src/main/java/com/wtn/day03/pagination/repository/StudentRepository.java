package com.wtn.day03.pagination.repository;

import com.wtn.day03.pagination.entity.Student;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.data.domain.Sort;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.List;

@Repository
public interface StudentRepository extends JpaRepository<Student, Long> {

    /**
     * Retrieve students belonging to a department with pagination and sorting.
     */
    Page<Student> findByDepartmentIgnoreCase(String department, Pageable pageable);

    /**
     * Retrieve all students in a department sorted without paging.
     */
    List<Student> findByDepartmentIgnoreCase(String department, Sort sort);
}
