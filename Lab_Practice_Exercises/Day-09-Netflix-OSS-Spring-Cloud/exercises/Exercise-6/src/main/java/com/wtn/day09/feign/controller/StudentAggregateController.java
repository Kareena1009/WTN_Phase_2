package com.wtn.day09.feign.controller;

import com.wtn.day09.feign.client.CourseFeignClient;
import com.wtn.day09.feign.client.MarksFeignClient;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import java.util.LinkedHashMap;
import java.util.Map;

@RestController
@RequestMapping("/api/students")
public class StudentAggregateController {

    private final CourseFeignClient courseFeignClient;
    private final MarksFeignClient marksFeignClient;

    public StudentAggregateController(CourseFeignClient courseFeignClient, MarksFeignClient marksFeignClient) {
        this.courseFeignClient = courseFeignClient;
        this.marksFeignClient = marksFeignClient;
    }

    @GetMapping("/{id}/details")
    public Map<String, Object> getFullStudentDetails(@PathVariable int id) {
        Map<String, Object> response = new LinkedHashMap<>();
        response.put("studentId", id);
        response.put("studentName", id == 1 ? "Aarav Sharma" : "Priya Nair");
        response.put("department", id == 1 ? "Computer Science" : "Electronics");
        response.put("course", courseFeignClient.getCourseForStudent(id));
        response.put("marks", marksFeignClient.getMarksForStudent(id));
        return response;
    }
}
