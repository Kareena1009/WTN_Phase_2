package com.wtn.day01.studentrest;

import org.springframework.boot.SpringApplication;
import org.springframework.boot.autoconfigure.SpringBootApplication;

/**
 * Entry point for the Day 01 Spring Boot Student REST API application.
 * Starts the embedded Tomcat server on port 8080 and exposes /students endpoints.
 */
@SpringBootApplication
public class StudentRestApplication {

    public static void main(String[] args) {
        SpringApplication.run(StudentRestApplication.class, args);
    }
}
