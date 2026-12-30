package com.wtn.marks.model;

import jakarta.persistence.*;

@Entity
@Table(name = "marks")
public class Marks {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    @Column(name = "mark_id")
    private Long markId;

    @Column(name = "student_id", nullable = false)
    private Long studentId;

    @Column(name = "course_id", nullable = false)
    private Long courseId;

    @Column(name = "score", nullable = false)
    private Double score;

    @Column(name = "grade", nullable = false, length = 5)
    private String grade;

    @Column(name = "semester", nullable = false, length = 20)
    private String semester;

    public Marks() {}

    public Marks(Long markId, Long studentId, Long courseId, Double score, String grade, String semester) {
        this.markId = markId;
        this.studentId = studentId;
        this.courseId = courseId;
        this.score = score;
        this.grade = grade;
        this.semester = semester;
    }

    public Long getMarkId() { return markId; }
    public void setMarkId(Long markId) { this.markId = markId; }

    public Long getStudentId() { return studentId; }
    public void setStudentId(Long studentId) { this.studentId = studentId; }

    public Long getCourseId() { return courseId; }
    public void setCourseId(Long courseId) { this.courseId = courseId; }

    public Double getScore() { return score; }
    public void setScore(Double score) { this.score = score; }

    public String getGrade() { return grade; }
    public void setGrade(String grade) { this.grade = grade; }

    public String getSemester() { return semester; }
    public void setSemester(String semester) { this.semester = semester; }
}
