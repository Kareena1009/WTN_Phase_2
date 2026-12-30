package com.wtn.miniproject.student.client;

import org.springframework.cloud.openfeign.FeignClient;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestParam;

import java.util.List;
import java.util.Map;

@FeignClient(name = "COURSE-SERVICE")
public interface CourseClient {
    @GetMapping("/api/courses")
    List<Map<String, Object>> getCoursesByDepartment(@RequestParam(required = false) String department);
}
