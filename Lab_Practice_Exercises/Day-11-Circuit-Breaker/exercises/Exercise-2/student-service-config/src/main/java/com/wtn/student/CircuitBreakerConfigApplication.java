package com.wtn.student;

import org.springframework.boot.SpringApplication;
import org.springframework.boot.autoconfigure.SpringBootApplication;
import org.springframework.cloud.openfeign.EnableFeignClients;

@SpringBootApplication
@EnableFeignClients
public class CircuitBreakerConfigApplication {
    public static void main(String[] args) {
        SpringApplication.run(CircuitBreakerConfigApplication.class, args);
    }
}
