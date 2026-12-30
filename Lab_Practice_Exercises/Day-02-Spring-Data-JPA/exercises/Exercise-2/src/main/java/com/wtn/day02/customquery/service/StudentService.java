package com.wtn.day02.customquery.service;

import com.wtn.day02.customquery.entity.Student;
import com.wtn.day02.customquery.repository.StudentRepository;
import org.springframework.stereotype.Service;

import java.util.List;
import java.util.Optional;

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

    // --- Custom repository finder methods ---

    public List<Student> findByDepartment(String department) {
        return studentRepository.findByDepartment(department);
    }

    public List<Student> findByStudentName(String studentName) {
        return studentRepository.findByStudentName(studentName);
    }

    public List<Student> findByMarksGreaterThan(Double marks) {
        return studentRepository.findByMarksGreaterThan(marks);
    }
}
