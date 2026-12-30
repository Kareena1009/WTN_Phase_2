package com.wtn.day03.jpql.repository;

import com.wtn.day03.jpql.dto.DepartmentStatsDto;
import com.wtn.day03.jpql.entity.Student;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Modifying;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;

public interface StudentRepository extends JpaRepository<Student, Long> {

    // 1. Named-parameter JPQL range query
    @Query("SELECT s FROM Student s WHERE s.marks BETWEEN :minMarks AND :maxMarks ORDER BY s.marks DESC")
    List<Student> findStudentsInMarksRange(@Param("minMarks") Double minMarks, @Param("maxMarks") Double maxMarks);

    // 2. Case-insensitive partial name search using LOWER + LIKE
    @Query("SELECT s FROM Student s WHERE LOWER(s.studentName) LIKE LOWER(CONCAT('%', :keyword, '%'))")
    List<Student> searchByNameKeyword(@Param("keyword") String keyword);

    // 3. Department-wise aggregation mapped directly to a DTO
    @Query("SELECT new com.wtn.day03.jpql.dto.DepartmentStatsDto(s.department, COUNT(s), AVG(s.marks)) " +
           "FROM Student s GROUP BY s.department ORDER BY AVG(s.marks) DESC")
    List<DepartmentStatsDto> getDepartmentStatistics();

    // 4. Bulk / targeted update query using @Modifying and @Transactional
    @Modifying
    @Transactional
    @Query("UPDATE Student s SET s.marks = s.marks + :bonus WHERE s.department = :department")
    int addBonusMarksByDepartment(@Param("department") String department, @Param("bonus") Double bonus);

    // 5. Native SQL query example for top N scorers
    @Query(value = "SELECT * FROM students ORDER BY marks DESC LIMIT :limitCount", nativeQuery = true)
    List<Student> findTopScorersNative(@Param("limitCount") int limitCount);
}
