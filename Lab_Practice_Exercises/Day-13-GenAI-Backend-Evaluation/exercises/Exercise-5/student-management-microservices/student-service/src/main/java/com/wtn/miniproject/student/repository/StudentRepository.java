package com.wtn.miniproject.student.repository;

import com.wtn.miniproject.student.entity.Student;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.List;

public interface StudentRepository extends JpaRepository<Student, Long> {
    boolean existsByEmail(String email);
    List<Student> findByDepartmentIgnoreCase(String department);
}
