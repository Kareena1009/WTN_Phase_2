package com.wtn.day06.ex3.model;

import io.swagger.v3.oas.annotations.media.Schema;
import jakarta.validation.constraints.*;

@Schema(name = "Student", description = "Represents a university student record")
public class Student {

    @Schema(description = "Unique student identifier", example = "1", accessMode = Schema.AccessMode.READ_ONLY)
    private Long studentId;

    @NotBlank(message = "Student name is required")
    @Schema(description = "Full name of the student", example = "Aarav Sharma", requiredMode = Schema.RequiredMode.REQUIRED)
    private String studentName;

    @NotBlank(message = "Department is required")
    @Schema(description = "Academic department", example = "Computer Science", requiredMode = Schema.RequiredMode.REQUIRED)
    private String department;

    @Email
    @NotBlank
    @Schema(description = "Official college email address", example = "aarav.sharma@college.edu", format = "email")
    private String email;

    @NotNull
    @DecimalMin("0.0")
    @DecimalMax("100.0")
    @Schema(description = "Percentage marks scored (0 - 100)", example = "88.5", minimum = "0", maximum = "100")
    private Double marks;

    public Student() {}

    public Student(Long studentId, String studentName, String department, String email, Double marks) {
        this.studentId = studentId;
        this.studentName = studentName;
        this.department = department;
        this.email = email;
        this.marks = marks;
    }

    public Long getStudentId() { return studentId; }
    public void setStudentId(Long studentId) { this.studentId = studentId; }
    public String getStudentName() { return studentName; }
    public void setStudentName(String studentName) { this.studentName = studentName; }
    public String getDepartment() { return department; }
    public void setDepartment(String department) { this.department = department; }
    public String getEmail() { return email; }
    public void setEmail(String email) { this.email = email; }
    public Double getMarks() { return marks; }
    public void setMarks(Double marks) { this.marks = marks; }
}
