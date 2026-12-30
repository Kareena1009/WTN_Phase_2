package com.wtn.student.service;

import com.wtn.student.dto.StudentRequestDto;
import com.wtn.student.dto.StudentResponseDto;
import com.wtn.student.entity.Student;
import com.wtn.student.exception.ResourceNotFoundException;
import com.wtn.student.repository.StudentRepository;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
public class StudentService {

    private final StudentRepository studentRepository;

    public StudentService(StudentRepository studentRepository) {
        this.studentRepository = studentRepository;
    }

    public List<StudentResponseDto> getAllStudents() {
        return studentRepository.findAll().stream().map(this::toDto).toList();
    }

    public StudentResponseDto getStudentById(Long id) {
        return toDto(findOrThrow(id));
    }

    public List<StudentResponseDto> getByDepartment(String department) {
        return studentRepository.findByDepartmentIgnoreCase(department).stream().map(this::toDto).toList();
    }

    public StudentResponseDto createStudent(StudentRequestDto request) {
        Student student = new Student(null, request.getStudentName(), request.getDepartment(),
                request.getEmail(), request.getMarks());
        return toDto(studentRepository.save(student));
    }

    public StudentResponseDto updateStudent(Long id, StudentRequestDto request) {
        Student existing = findOrThrow(id);
        existing.setStudentName(request.getStudentName());
        existing.setDepartment(request.getDepartment());
        existing.setEmail(request.getEmail());
        existing.setMarks(request.getMarks());
        return toDto(studentRepository.save(existing));
    }

    public void deleteStudent(Long id) {
        studentRepository.delete(findOrThrow(id));
    }

    private Student findOrThrow(Long id) {
        return studentRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Student not found with id: " + id));
    }

    private StudentResponseDto toDto(Student s) {
        return new StudentResponseDto(s.getStudentId(), s.getStudentName(), s.getDepartment(),
                s.getEmail(), s.getMarks());
    }
}
