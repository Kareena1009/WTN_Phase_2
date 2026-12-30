package com.wtn.fallback.service;

import com.wtn.fallback.client.CourseClient;
import com.wtn.fallback.dto.CourseDto;
import com.wtn.fallback.dto.FallbackResponse;
import io.github.resilience4j.circuitbreaker.CircuitBreaker;
import io.github.resilience4j.circuitbreaker.CircuitBreakerRegistry;
import org.junit.jupiter.api.BeforeEach;
import org.junit.jupiter.api.Test;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.test.context.SpringBootTest;
import org.springframework.boot.test.mock.mockito.MockBean;

import static org.assertj.core.api.Assertions.assertThat;
import static org.mockito.Mockito.when;

@SpringBootTest
class StudentCourseServiceFallbackTest {

    @Autowired
    private StudentCourseService studentCourseService;

    @Autowired
    private CircuitBreakerRegistry circuitBreakerRegistry;

    @MockBean
    private CourseClient courseClient;

    @BeforeEach
    void resetCircuitBreaker() {
        circuitBreakerRegistry.circuitBreaker("courseServiceCircuitBreaker").reset();
    }

    @Test
    void returnsLiveCourseWhenCourseServiceIsUp() {
        CourseDto live = new CourseDto(101L, "CS301", "Data Structures and Algorithms", "Computer Science", 4);
        when(courseClient.getCourseByDepartment("Computer Science")).thenReturn(live);

        FallbackResponse response = studentCourseService.getStudentCourseDetails(1L);

        assertThat(response.fallback()).isFalse();
        assertThat(response.status()).isEqualTo("OK");
        assertThat(response.course().code()).isEqualTo("CS301");
    }

    @Test
    void returnsFallbackResponseWhenCourseServiceFails() {
        when(courseClient.getCourseByDepartment("Electronics"))
                .thenThrow(new RuntimeException("Connection refused: port 8082"));

        FallbackResponse response = studentCourseService.getStudentCourseDetails(2L);

        assertThat(response.fallback()).isTrue();
        assertThat(response.status()).isEqualTo("DEGRADED");
        assertThat(response.message()).isEqualTo("Course Service is temporarily unavailable. Returning fallback data.");
        assertThat(response.studentName()).isEqualTo("Priya Nair");
        assertThat(response.course().code()).isEqualTo("N/A");
    }

    @Test
    void transitionsCircuitBreakerToOpenAfterThresholdReached() {
        when(courseClient.getCourseByDepartment("Computer Science"))
                .thenThrow(new RuntimeException("HTTP 500 Internal Server Error"));

        CircuitBreaker cb = circuitBreakerRegistry.circuitBreaker("courseServiceCircuitBreaker");
        assertThat(cb.getState()).isEqualTo(CircuitBreaker.State.CLOSED);

        for (int i = 0; i < 4; i++) {
            FallbackResponse response = studentCourseService.getStudentCourseDetails(1L);
            assertThat(response.fallback()).isTrue();
        }

        assertThat(cb.getState()).isEqualTo(CircuitBreaker.State.OPEN);

        FallbackResponse shortCircuited = studentCourseService.getStudentCourseDetails(1L);
        assertThat(shortCircuited.fallback()).isTrue();
        assertThat(shortCircuited.errorReason()).contains("CallNotPermittedException");
    }
}
