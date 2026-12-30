package com.wtn.day03.relationships.config;

import com.wtn.day03.relationships.entity.Address;
import com.wtn.day03.relationships.entity.Course;
import com.wtn.day03.relationships.entity.Department;
import com.wtn.day03.relationships.entity.Student;
import com.wtn.day03.relationships.repository.CourseRepository;
import com.wtn.day03.relationships.repository.DepartmentRepository;
import com.wtn.day03.relationships.repository.StudentRepository;
import org.springframework.boot.CommandLineRunner;
import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;

@Configuration
public class DataInitializer {

    @Bean
    CommandLineRunner seedRelationships(
            DepartmentRepository departmentRepository,
            CourseRepository courseRepository,
            StudentRepository studentRepository) {
        return args -> {
            if (studentRepository.count() > 0) return;

            Department cs = departmentRepository.save(new Department("Computer Science", "Dr. Vikram Rao"));
            Department ece = departmentRepository.save(new Department("Electronics", "Dr. Meena Krishnan"));
            Department ds = departmentRepository.save(new Department("Data Science", "Dr. Arvind Kulkarni"));

            Course javaCourse = courseRepository.save(new Course("CS301", "Spring Boot & Microservices", 4));
            Course reactCourse = courseRepository.save(new Course("CS302", "Modern React & TypeScript", 3));
            Course mlCourse = courseRepository.save(new Course("DS401", "Applied Machine Learning", 4));

            Student s1 = new Student("Aarav Sharma", "aarav.sharma@college.edu", 88.5,
                    new Address("12 MG Road", "Bengaluru", "Karnataka", "560001"), cs);
            s1.getCourses().add(javaCourse);
            s1.getCourses().add(reactCourse);

            Student s2 = new Student("Priya Nair", "priya.nair@college.edu", 92.0,
                    new Address("45 Marine Drive", "Kochi", "Kerala", "682031"), ece);
            s2.getCourses().add(javaCourse);

            Student s3 = new Student("Rohan Verma", "rohan.verma@college.edu", 76.0,
                    new Address("88 Civil Lines", "Jaipur", "Rajasthan", "302006"), cs);
            s3.getCourses().add(reactCourse);

            Student s4 = new Student("Ananya Iyer", "ananya.iyer@college.edu", 95.5,
                    new Address("19 Adyar Main Rd", "Chennai", "Tamil Nadu", "600020"), ds);
            s4.getCourses().add(mlCourse);
            s4.getCourses().add(javaCourse);

            Student s5 = new Student("Karthik Reddy", "karthik.reddy@college.edu", 64.0,
                    new Address("7 Banjara Hills", "Hyderabad", "Telangana", "500034"), ece);
            s5.getCourses().add(reactCourse);

            studentRepository.save(s1);
            studentRepository.save(s2);
            studentRepository.save(s3);
            studentRepository.save(s4);
            studentRepository.save(s5);
        };
    }
}
