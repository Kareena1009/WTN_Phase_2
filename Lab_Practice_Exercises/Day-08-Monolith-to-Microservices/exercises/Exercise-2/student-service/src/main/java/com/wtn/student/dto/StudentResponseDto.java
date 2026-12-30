package com.wtn.student.dto;

public class StudentResponseDto {

    private Long studentId;
    private String studentName;
    private String department;
    private String email;
    private Double marks;

    public StudentResponseDto(Long studentId, String studentName, String department, String email, Double marks) {
        this.studentId = studentId;
        this.studentName = studentName;
        this.department = department;
        this.email = email;
        this.marks = marks;
    }

    public Long getStudentId() { return studentId; }
    public String getStudentName() { return studentName; }
    public String getDepartment() { return department; }
    public String getEmail() { return email; }
    public Double getMarks() { return marks; }
}
