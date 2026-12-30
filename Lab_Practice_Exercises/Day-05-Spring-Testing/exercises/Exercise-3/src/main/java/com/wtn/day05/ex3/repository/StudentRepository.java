package com.wtn.day05.ex3.repository;

import com.wtn.day05.ex3.model.Student;
import java.util.List;
import java.util.Optional;

public interface StudentRepository {
    Student save(Student student);
    Optional<Student> findById(Long id);
    List<Student> findAll();
    boolean existsById(Long id);
    void deleteById(Long id);
}
