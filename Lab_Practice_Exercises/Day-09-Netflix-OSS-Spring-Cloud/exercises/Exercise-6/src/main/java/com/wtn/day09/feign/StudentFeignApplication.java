package com.wtn.day09.feign;

import org.springframework.boot.SpringApplication;
import org.springframework.boot.autoconfigure.SpringBootApplication;
import org.springframework.cloud.openfeign.EnableFeignClients;

@SpringBootApplication
@EnableFeignClients
public class StudentFeignApplication {
    public static void main(String[] args) {
        SpringApplication.run(StudentFeignApplication.class, args);
    }
}
