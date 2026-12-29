package com.eventflow;

import com.fasterxml.jackson.databind.JsonNode;
import com.fasterxml.jackson.databind.ObjectMapper;
import org.junit.jupiter.api.Test;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.test.autoconfigure.web.servlet.AutoConfigureMockMvc;
import org.springframework.boot.test.context.SpringBootTest;
import org.springframework.http.MediaType;
import org.springframework.test.context.ActiveProfiles;
import org.springframework.test.web.servlet.MockMvc;
import org.springframework.test.web.servlet.MvcResult;

import static org.assertj.core.api.Assertions.assertThat;
import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.*;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.*;

@SpringBootTest
@AutoConfigureMockMvc
@ActiveProfiles("demo")
class EventFlowIntegrationTest {

    @Autowired
    private MockMvc mockMvc;

    @Autowired
    private ObjectMapper objectMapper;

    @Test
    void fullTechConnect2027CaseStudyWorkflow() throws Exception {
        // 1. Verify health endpoint
        mockMvc.perform(get("/api/health"))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$.success").value(true));

        // 2. Register a brand new student
        String registerJson = """
                {
                  "fullName": "Kiran Test Student",
                  "email": "kiran.case@kluniversity.in",
                  "password": "Password@123",
                  "phone": "9000011111",
                  "department": "CSE",
                  "role": "STUDENT"
                }
                """;
        MvcResult regRes = mockMvc.perform(post("/api/auth/register")
                        .contentType(MediaType.APPLICATION_JSON)
                        .content(registerJson))
                .andExpect(status().isCreated())
                .andExpect(jsonPath("$.data.token").isNotEmpty())
                .andReturn();
        String studentToken = objectMapper.readTree(regRes.getResponse().getContentAsString())
                .path("data").path("token").asText();

        // 3. Browse & locate TechConnect 2027
        MvcResult eventsRes = mockMvc.perform(get("/api/events?keyword=TechConnect"))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$.data[0].title").value("TechConnect 2027"))
                .andReturn();
        JsonNode tc = objectMapper.readTree(eventsRes.getResponse().getContentAsString())
                .path("data").get(0);
        long techConnectId = tc.path("id").asLong();
        int initialSeats = tc.path("availableSeats").asInt();
        assertThat(tc.path("price").asDouble()).isEqualTo(299.0);

        // 4. Student tries to access organizer report -> must be 403 Forbidden
        mockMvc.perform(get("/api/reports/organizer/summary")
                        .header("Authorization", "Bearer " + studentToken))
                .andExpect(status().isForbidden());

        // 5. Book 2 tickets for TechConnect 2027
        String bookingJson = "{\"eventId\":" + techConnectId + ",\"quantity\":2}";
        MvcResult bookRes = mockMvc.perform(post("/api/bookings")
                        .header("Authorization", "Bearer " + studentToken)
                        .contentType(MediaType.APPLICATION_JSON)
                        .content(bookingJson))
                .andExpect(status().isCreated())
                .andExpect(jsonPath("$.data.status").value("PENDING"))
                .andExpect(jsonPath("$.data.totalAmount").value(598.0))
                .andReturn();
        long bookingId = objectMapper.readTree(bookRes.getResponse().getContentAsString())
                .path("data").path("id").asLong();

        // 6. Test simulated payment FAILURE first (restores seats, no tickets generated)
        String failPayJson = """
                {"bookingId": %d, "paymentMethod": "UPI", "referenceLabel": "kiran@upi", "simulateFailure": true}
                """.formatted(bookingId);
        mockMvc.perform(post("/api/payments/process")
                        .header("Authorization", "Bearer " + studentToken)
                        .contentType(MediaType.APPLICATION_JSON)
                        .content(failPayJson))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$.success").value(false))
                .andExpect(jsonPath("$.data.status").value("FAILED"))
                .andExpect(jsonPath("$.data.ticketsIssued").value(0));

        // 7. Verify seats restored after failure
        mockMvc.perform(get("/api/events/" + techConnectId))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$.data.availableSeats").value(initialSeats));

        // 8. Retry payment with SUCCESS -> confirms booking & generates 2 QR tickets
        String successPayJson = """
                {"bookingId": %d, "paymentMethod": "CARD", "referenceLabel": "demo", "simulateFailure": false}
                """.formatted(bookingId);
        mockMvc.perform(post("/api/payments/process")
                        .header("Authorization", "Bearer " + studentToken)
                        .contentType(MediaType.APPLICATION_JSON)
                        .content(successPayJson))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$.success").value(true))
                .andExpect(jsonPath("$.data.status").value("SUCCESS"))
                .andExpect(jsonPath("$.data.ticketsIssued").value(2));

        // 9. Fetch generated QR tickets & download PDF
        MvcResult ticketsRes = mockMvc.perform(get("/api/bookings/" + bookingId + "/tickets")
                        .header("Authorization", "Bearer " + studentToken))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$.data.length()").value(2))
                .andReturn();
        JsonNode ticket0 = objectMapper.readTree(ticketsRes.getResponse().getContentAsString())
                .path("data").get(0);
        long ticketId = ticket0.path("id").asLong();
        String qrPayload = ticket0.path("qrPayload").asText();
        assertThat(ticket0.path("qrImageBase64").asText()).startsWith("data:image/png;base64,");

        mockMvc.perform(get("/api/tickets/" + ticketId + "/pdf")
                        .header("Authorization", "Bearer " + studentToken))
                .andExpect(status().isOk())
                .andExpect(content().contentType(MediaType.APPLICATION_PDF));

        // 10. Organizer logs in and scans the QR code
        String orgLoginJson = """
                {"email": "organizer@kluniversity.in", "password": "Organizer@123"}
                """;
        MvcResult orgRes = mockMvc.perform(post("/api/auth/login")
                        .contentType(MediaType.APPLICATION_JSON)
                        .content(orgLoginJson))
                .andExpect(status().isOk())
                .andReturn();
        String orgToken = objectMapper.readTree(orgRes.getResponse().getContentAsString())
                .path("data").path("token").asText();

        String checkInBody = objectMapper.writeValueAsString(
                java.util.Map.of("qrData", qrPayload, "eventId", techConnectId));

        // First check-in -> VALID & checked in
        mockMvc.perform(post("/api/checkin/confirm")
                        .header("Authorization", "Bearer " + orgToken)
                        .contentType(MediaType.APPLICATION_JSON)
                        .content(checkInBody))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$.success").value(true))
                .andExpect(jsonPath("$.data.outcome").value("VALID"));

        // Second check-in -> Duplicate blocked!
        mockMvc.perform(post("/api/checkin/confirm")
                        .header("Authorization", "Bearer " + orgToken)
                        .contentType(MediaType.APPLICATION_JSON)
                        .content(checkInBody))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$.success").value(false))
                .andExpect(jsonPath("$.data.alreadyCheckedIn").value(true))
                .andExpect(jsonPath("$.data.outcome").value("ALREADY_CHECKED_IN"));

        // 11. Organizer checks reports
        mockMvc.perform(get("/api/reports/organizer/summary")
                        .header("Authorization", "Bearer " + orgToken))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$.data.totalEvents").value(7))
                .andExpect(jsonPath("$.data.totalCheckedIn").isNumber());
    }
}
