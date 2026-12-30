package com.wtn.day09.feign.client;

import org.springframework.cloud.openfeign.FeignClient;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;

import java.util.Map;

/**
 * Declarative Feign client resolved dynamically via Eureka + Spring Cloud LoadBalancer.
 */
@FeignClient(name = "COURSE-SERVICE")
public interface CourseFeignClient {
    @GetMapping("/api/courses/student/{studentId}")
    Map<String, Object> getCourseForStudent(@PathVariable("studentId") int studentId);
}
