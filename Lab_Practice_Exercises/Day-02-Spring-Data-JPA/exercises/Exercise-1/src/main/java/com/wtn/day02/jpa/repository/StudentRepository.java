package com.wtn.day02.jpa.repository;

import com.wtn.day02.jpa.entity.Student;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

/**
 * Spring Data JPA repository providing built-in CRUD operations
 * (save, findAll, findById, deleteById, count, existsById, etc.).
 */
@Repository
public interface StudentRepository extends JpaRepository<Student, Long> {
}
