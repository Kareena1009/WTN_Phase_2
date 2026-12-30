package com.wtn.day05.ex2.service;

import com.wtn.day05.ex2.exception.StudentNotFoundException;
import com.wtn.day05.ex2.model.Student;
import org.springframework.stereotype.Service;

import java.util.*;
import java.util.concurrent.ConcurrentHashMap;
import java.util.concurrent.atomic.AtomicLong;

@Service
public class StudentService {
    private final Map<Long, Student> store = new ConcurrentHashMap<>();
    private final AtomicLong idSeq = new AtomicLong(1);

    public Student createStudent(Student student) {
        long id = idSeq.getAndIncrement();
        student.setStudentId(id);
        store.put(id, student);
        return student;
    }

    public Student getStudentById(Long id) {
        Student student = store.get(id);
        if (student == null) throw new StudentNotFoundException(id);
        return student;
    }

    public List<Student> getAllStudents() {
        return new ArrayList<>(store.values());
    }

    public void deleteStudent(Long id) {
        if (store.remove(id) == null) throw new StudentNotFoundException(id);
    }
}
