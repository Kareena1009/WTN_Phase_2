package com.wtn.day03.relationships.repository;

import com.wtn.day03.relationships.entity.Course;
import org.springframework.data.jpa.repository.JpaRepository;

public interface CourseRepository extends JpaRepository<Course, Long> {
}
