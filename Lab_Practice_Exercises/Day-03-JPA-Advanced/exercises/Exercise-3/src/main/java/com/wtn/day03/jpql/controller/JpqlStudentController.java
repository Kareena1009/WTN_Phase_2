package com.wtn.day03.jpql.controller;

import com.wtn.day03.jpql.dto.DepartmentStatsDto;
import com.wtn.day03.jpql.entity.Student;
import com.wtn.day03.jpql.repository.StudentRepository;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.Map;

@RestController
@RequestMapping("/api/jpql/students")
public class JpqlStudentController {

    private final StudentRepository studentRepository;

    public JpqlStudentController(StudentRepository studentRepository) {
        this.studentRepository = studentRepository;
    }

    @GetMapping("/range")
    public List<Student> getByMarksRange(
            @RequestParam(defaultValue = "70") Double min,
            @RequestParam(defaultValue = "100") Double max) {
        return studentRepository.findStudentsInMarksRange(min, max);
    }

    @GetMapping("/search")
    public List<Student> searchByName(@RequestParam String keyword) {
        return studentRepository.searchByNameKeyword(keyword);
    }

    @GetMapping("/stats")
    public List<DepartmentStatsDto> getDepartmentStats() {
        return studentRepository.getDepartmentStatistics();
    }

    @PutMapping("/bonus")
    public Map<String, Object> applyBonus(
            @RequestParam String department,
            @RequestParam Double bonus) {
        int updated = studentRepository.addBonusMarksByDepartment(department, bonus);
        return Map.of("department", department, "bonusAdded", bonus, "studentsUpdated", updated);
    }

    @GetMapping("/top")
    public List<Student> getTopScorers(@RequestParam(defaultValue = "3") int limit) {
        return studentRepository.findTopScorersNative(limit);
    }
}
