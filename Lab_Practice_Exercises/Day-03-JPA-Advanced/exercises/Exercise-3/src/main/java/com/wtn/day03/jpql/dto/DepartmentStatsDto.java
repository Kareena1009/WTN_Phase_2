package com.wtn.day03.jpql.dto;

/**
 * Projection DTO populated directly via JPQL constructor expression.
 */
public class DepartmentStatsDto {
    private final String department;
    private final Long studentCount;
    private final Double averageMarks;

    public DepartmentStatsDto(String department, Long studentCount, Double averageMarks) {
        this.department = department;
        this.studentCount = studentCount;
        this.averageMarks = averageMarks;
    }

    public String getDepartment() { return department; }
    public Long getStudentCount() { return studentCount; }
    public Double getAverageMarks() { return averageMarks; }
}
