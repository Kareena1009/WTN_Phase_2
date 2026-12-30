package com.wtn.day03.relationships.repository;

import com.wtn.day03.relationships.entity.Department;
import org.springframework.data.jpa.repository.JpaRepository;

public interface DepartmentRepository extends JpaRepository<Department, Long> {
}
