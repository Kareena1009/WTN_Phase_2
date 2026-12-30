package com.wtn.miniproject.student.config;

import com.wtn.miniproject.student.entity.Student;
import com.wtn.miniproject.student.repository.StudentRepository;
import org.springframework.boot.CommandLineRunner;
import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;

import java.util.List;

@Configuration
public class DataSeeder {

    @Bean
    CommandLineRunner seedStudents(StudentRepository repo) {
        return args -> {
            if (repo.count() == 0) {
                repo.saveAll(List.of(
                        new Student("Aarav Sharma", "Computer Science", "aarav.sharma@college.edu", 88.5),
                        new Student("Priya Nair", "Electronics", "priya.nair@college.edu", 92.0),
                        new Student("Rohan Verma", "Information Technology", "rohan.verma@college.edu", 76.0),
                        new Student("Ananya Iyer", "Data Science", "ananya.iyer@college.edu", 95.5),
                        new Student("Karthik Reddy", "Mechanical", "karthik.reddy@college.edu", 64.0)
                ));
            }
        };
    }
}
