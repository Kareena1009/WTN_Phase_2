package com.wtn.day05.ex4.controller;

import com.fasterxml.jackson.databind.ObjectMapper;
import com.wtn.day05.ex4.model.Student;
import org.junit.jupiter.api.DisplayName;
import org.junit.jupiter.api.Test;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.test.autoconfigure.web.servlet.AutoConfigureMockMvc;
import org.springframework.boot.test.context.SpringBootTest;
import org.springframework.http.MediaType;
import org.springframework.test.web.servlet.MockMvc;

import static org.hamcrest.Matchers.*;
import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.*;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.*;

@SpringBootTest
@AutoConfigureMockMvc
class StudentControllerMockMvcTest {

    @Autowired
    private MockMvc mockMvc;

    @Autowired
    private ObjectMapper objectMapper;

    @Test
    @DisplayName("GET /api/students returns seeded students with HTTP 200")
    void getAllStudents_Returns200() throws Exception {
        mockMvc.perform(get("/api/students"))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$", hasSize(greaterThanOrEqualTo(2))))
                .andExpect(jsonPath("$[0].studentName", is("Aarav Sharma")));
    }

    @Test
    @DisplayName("GET /api/students/{id} returns 404 for unknown ID")
    void getStudentById_NotFound_Returns404() throws Exception {
        mockMvc.perform(get("/api/students/9999"))
                .andExpect(status().isNotFound());
    }

    @Test
    @DisplayName("POST /api/students creates valid student and returns 201")
    void createStudent_Valid_Returns201() throws Exception {
        Student newStudent = new Student(null, "Ananya Iyer", "Data Science", "ananya.iyer@college.edu", 95.5);

        mockMvc.perform(post("/api/students")
                        .contentType(MediaType.APPLICATION_JSON)
                        .content(objectMapper.writeValueAsString(newStudent)))
                .andExpect(status().isCreated())
                .andExpect(jsonPath("$.studentId", notNullValue()))
                .andExpect(jsonPath("$.studentName", is("Ananya Iyer")));
    }

    @Test
    @DisplayName("POST /api/students rejects invalid email and returns 400")
    void createStudent_InvalidEmail_Returns400() throws Exception {
        Student invalid = new Student(null, "Test Student", "CS", "invalid-email", 85.0);

        mockMvc.perform(post("/api/students")
                        .contentType(MediaType.APPLICATION_JSON)
                        .content(objectMapper.writeValueAsString(invalid)))
                .andExpect(status().isBadRequest());
    }
}
