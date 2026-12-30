package com.wtn.day02.jpa.service;

import com.wtn.day02.jpa.entity.Student;
import com.wtn.day02.jpa.repository.StudentRepository;
import org.springframework.stereotype.Service;

import java.util.List;
import java.util.Optional;

/**
 * Service layer delegating persistence operations to StudentRepository.
 */
@Service
public class StudentService {

    private final StudentRepository studentRepository;

    public StudentService(StudentRepository studentRepository) {
        this.studentRepository = studentRepository;
    }

    public Student saveStudent(Student student) {
        return studentRepository.save(student);
    }

    public List<Student> getAllStudents() {
        return studentRepository.findAll();
    }

    public Optional<Student> getStudentById(Long id) {
        return studentRepository.findById(id);
    }

    public Optional<Student> updateStudent(Long id, Student updated) {
        return studentRepository.findById(id).map(existing -> {
            existing.setStudentName(updated.getStudentName());
            existing.setDepartment(updated.getDepartment());
            existing.setEmail(updated.getEmail());
            existing.setMarks(updated.getMarks());
            return studentRepository.save(existing);
        });
    }

    public boolean deleteStudentById(Long id) {
        if (!studentRepository.existsById(id)) {
            return false;
        }
        studentRepository.deleteById(id);
        return true;
    }
}
