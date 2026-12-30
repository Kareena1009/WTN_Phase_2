package com.wtn.monolith.marks;

import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.List;

@Repository
public interface MarksRepository extends JpaRepository<Marks, Long> {
    List<Marks> findByStudent_StudentId(Long studentId);
    List<Marks> findByCourse_CourseId(Long courseId);
}
