package com.wtn.monolith.course;

import com.wtn.monolith.department.Department;
import com.wtn.monolith.department.DepartmentService;
import com.wtn.monolith.exception.ResourceNotFoundException;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
public class CourseService {

    private final CourseRepository courseRepository;
    // Direct in-process coupling to Department Module
    private final DepartmentService departmentService;

    public CourseService(CourseRepository courseRepository, DepartmentService departmentService) {
        this.courseRepository = courseRepository;
        this.departmentService = departmentService;
    }

    public List<Course> getAllCourses() {
        return courseRepository.findAll();
    }

    public Course getCourseById(Long id) {
        return courseRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Course not found with id: " + id));
    }

    public List<Course> getCoursesByDepartment(Long departmentId) {
        return courseRepository.findByDepartment_DepartmentId(departmentId);
    }

    public Course createCourse(Course course) {
        if (course.getDepartment() == null || course.getDepartment().getDepartmentId() == null) {
            throw new IllegalArgumentException("Valid department.departmentId is required");
        }
        Department dept = departmentService.getDepartmentById(course.getDepartment().getDepartmentId());
        course.setDepartment(dept);
        return courseRepository.save(course);
    }

    public Course updateCourse(Long id, Course updated) {
        Course existing = getCourseById(id);
        existing.setCourseCode(updated.getCourseCode());
        existing.setCourseName(updated.getCourseName());
        existing.setCredits(updated.getCredits());
        if (updated.getDepartment() != null && updated.getDepartment().getDepartmentId() != null) {
            Department dept = departmentService.getDepartmentById(updated.getDepartment().getDepartmentId());
            existing.setDepartment(dept);
        }
        return courseRepository.save(existing);
    }

    public void deleteCourse(Long id) {
        Course existing = getCourseById(id);
        courseRepository.delete(existing);
    }
}
