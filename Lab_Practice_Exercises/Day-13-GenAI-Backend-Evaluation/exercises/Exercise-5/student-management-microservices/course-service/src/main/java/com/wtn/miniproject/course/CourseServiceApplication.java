package com.wtn.miniproject.course;

import jakarta.persistence.*;
import org.springframework.boot.CommandLineRunner;
import org.springframework.boot.SpringApplication;
import org.springframework.boot.autoconfigure.SpringBootApplication;
import org.springframework.context.annotation.Bean;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@SpringBootApplication
public class CourseServiceApplication {
    public static void main(String[] args) {
        SpringApplication.run(CourseServiceApplication.class, args);
    }

    @Bean
    CommandLineRunner seedCourses(CourseRepository repo) {
        return args -> {
            if (repo.count() == 0) {
                repo.saveAll(List.of(
                        new Course("CS301", "Spring Boot & Microservices", "Computer Science", 4),
                        new Course("EC204", "Digital Signal Processing", "Electronics", 4),
                        new Course("IT305", "Cloud Native Architecture", "Information Technology", 3),
                        new Course("DS401", "Applied Machine Learning", "Data Science", 4),
                        new Course("ME202", "Thermodynamics", "Mechanical", 3)
                ));
            }
        };
    }
}

@Entity
@Table(name = "courses")
class Course {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long courseId;
    private String courseCode;
    private String courseName;
    private String department;
    private Integer credits;

    public Course() {}
    public Course(String courseCode, String courseName, String department, Integer credits) {
        this.courseCode = courseCode;
        this.courseName = courseName;
        this.department = department;
        this.credits = credits;
    }

    public Long getCourseId() { return courseId; }
    public void setCourseId(Long courseId) { this.courseId = courseId; }
    public String getCourseCode() { return courseCode; }
    public void setCourseCode(String courseCode) { this.courseCode = courseCode; }
    public String getCourseName() { return courseName; }
    public void setCourseName(String courseName) { this.courseName = courseName; }
    public String getDepartment() { return department; }
    public void setDepartment(String department) { this.department = department; }
    public Integer getCredits() { return credits; }
    public void setCredits(Integer credits) { this.credits = credits; }
}

interface CourseRepository extends JpaRepository<Course, Long> {
    List<Course> findByDepartmentIgnoreCase(String department);
}

@RestController
@RequestMapping("/api/courses")
@CrossOrigin(origins = {"http://localhost:5173", "http://localhost:4200"})
class CourseController {
    private final CourseRepository repo;
    CourseController(CourseRepository repo) { this.repo = repo; }

    @GetMapping
    public List<Course> getCourses(@RequestParam(required = false) String department) {
        if (department != null && !department.isBlank()) {
            return repo.findByDepartmentIgnoreCase(department);
        }
        return repo.findAll();
    }

    @PostMapping
    public Course createCourse(@RequestBody Course course) {
        return repo.save(course);
    }
}
