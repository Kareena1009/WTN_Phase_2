package com.wtn.monolith.marks;

import com.wtn.monolith.course.Course;
import com.wtn.monolith.student.Student;
import jakarta.persistence.*;
import jakarta.validation.constraints.DecimalMax;
import jakarta.validation.constraints.DecimalMin;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotNull;

@Entity
@Table(name = "marks")
public class Marks {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    @Column(name = "mark_id")
    private Long markId;

    @ManyToOne(fetch = FetchType.EAGER)
    @JoinColumn(name = "student_id", nullable = false)
    private Student student;

    @ManyToOne(fetch = FetchType.EAGER)
    @JoinColumn(name = "course_id", nullable = false)
    private Course course;

    @NotNull(message = "Score is required")
    @DecimalMin(value = "0.0", message = "Score must be at least 0")
    @DecimalMax(value = "100.0", message = "Score must not exceed 100")
    @Column(name = "score", nullable = false)
    private Double score;

    @Column(name = "grade", nullable = false, length = 5)
    private String grade;

    @NotBlank(message = "Semester is required")
    @Column(name = "semester", nullable = false, length = 20)
    private String semester;

    public Marks() {}

    public Marks(Long markId, Student student, Course course, Double score, String grade, String semester) {
        this.markId = markId;
        this.student = student;
        this.course = course;
        this.score = score;
        this.grade = grade;
        this.semester = semester;
    }

    public Long getMarkId() { return markId; }
    public void setMarkId(Long markId) { this.markId = markId; }

    public Student getStudent() { return student; }
    public void setStudent(Student student) { this.student = student; }

    public Course getCourse() { return course; }
    public void setCourse(Course course) { this.course = course; }

    public Double getScore() { return score; }
    public void setScore(Double score) { this.score = score; }

    public String getGrade() { return grade; }
    public void setGrade(String grade) { this.grade = grade; }

    public String getSemester() { return semester; }
    public void setSemester(String semester) { this.semester = semester; }
}
