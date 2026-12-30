package com.wtn.day09.feign.client;

import org.springframework.cloud.openfeign.FeignClient;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;

import java.util.Map;

@FeignClient(name = "MARKS-SERVICE")
public interface MarksFeignClient {
    @GetMapping("/api/marks/student/{studentId}")
    Map<String, Object> getMarksForStudent(@PathVariable("studentId") int studentId);
}
