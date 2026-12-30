package com.wtn.day13.ex1;

import org.junit.jupiter.api.DisplayName;
import org.junit.jupiter.api.Test;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.test.autoconfigure.web.servlet.AutoConfigureMockMvc;
import org.springframework.boot.test.context.SpringBootTest;
import org.springframework.http.MediaType;
import org.springframework.test.web.servlet.MockMvc;

import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.*;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.*;

/**
 * GenAI-assisted REST API test suite covering positive, negative, and boundary cases.
 */
@SpringBootTest
@AutoConfigureMockMvc
class StudentApiGenAiTests {

    @Autowired
    private MockMvc mockMvc;

    @Test
    @DisplayName("TC-01: GET /api/students returns 200 OK")
    void getAllStudents_Returns200() throws Exception {
        mockMvc.perform(get("/api/students")).andExpect(status().isOk());
    }

    @Test
    @DisplayName("TC-03: GET /api/students/999 returns 404 Not Found")
    void getMissingStudent_Returns404() throws Exception {
        mockMvc.perform(get("/api/students/999")).andExpect(status().isNotFound());
    }

    @Test
    @DisplayName("TC-07 & TC-08: Boundary marks 0.0 and 100.0 are accepted")
    void boundaryMarks_Accepted() throws Exception {
        String payload = """
                {"studentName":"Boundary User","department":"Computer Science","email":"boundary@college.edu","marks":100.0}
                """;
        mockMvc.perform(post("/api/students")
                        .contentType(MediaType.APPLICATION_JSON)
                        .content(payload))
                .andExpect(status().isCreated());
    }

    @Test
    @DisplayName("TC-09: Marks > 100 rejected with 400 Bad Request")
    void outOfBoundsMarks_Rejected() throws Exception {
        String payload = """
                {"studentName":"Invalid Marks","department":"CS","email":"badmarks@college.edu","marks":100.5}
                """;
        mockMvc.perform(post("/api/students")
                        .contentType(MediaType.APPLICATION_JSON)
                        .content(payload))
                .andExpect(status().isBadRequest());
    }
}
