package com.wtn.student.client;

import com.wtn.student.dto.CourseDto;
import org.springframework.cloud.openfeign.FeignClient;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;

@FeignClient(name = "course-service", url = "${course.service.url:http://localhost:8082}")
public interface CourseClient {

    @GetMapping("/api/courses/department/{department}")
    CourseDto getCourseByDepartment(@PathVariable("department") String department);
}
