package com.wtn.day03.relationships.repository;

import com.wtn.day03.relationships.entity.Student;
import org.springframework.data.jpa.repository.JpaRepository;

public interface StudentRepository extends JpaRepository<Student, Long> {
}
