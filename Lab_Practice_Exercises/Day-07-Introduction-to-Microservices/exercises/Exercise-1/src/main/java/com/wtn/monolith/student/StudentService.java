package com.wtn.monolith.student;

import com.wtn.monolith.department.Department;
import com.wtn.monolith.department.DepartmentService;
import com.wtn.monolith.exception.ResourceNotFoundException;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
public class StudentService {

    private final StudentRepository studentRepository;
    // Direct in-process coupling to Department Module
    private final DepartmentService departmentService;

    public StudentService(StudentRepository studentRepository, DepartmentService departmentService) {
        this.studentRepository = studentRepository;
        this.departmentService = departmentService;
    }

    public List<Student> getAllStudents() {
        return studentRepository.findAll();
    }

    public Student getStudentById(Long id) {
        return studentRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Student not found with id: " + id));
    }

    public List<Student> getStudentsByDepartment(String department) {
        return studentRepository.findByDepartmentIgnoreCase(department);
    }

    public Student createStudent(Student student) {
        Department dept = departmentService.getDepartmentByName(student.getDepartment());
        student.setDepartmentRef(dept);
        student.setDepartment(dept.getDepartmentName());
        return studentRepository.save(student);
    }

    public Student updateStudent(Long id, Student updated) {
        Student existing = getStudentById(id);
        Department dept = departmentService.getDepartmentByName(updated.getDepartment());
        existing.setStudentName(updated.getStudentName());
        existing.setDepartment(dept.getDepartmentName());
        existing.setDepartmentRef(dept);
        existing.setEmail(updated.getEmail());
        existing.setMarks(updated.getMarks());
        return studentRepository.save(existing);
    }

    public void deleteStudent(Long id) {
        Student existing = getStudentById(id);
        studentRepository.delete(existing);
    }
}
