package com.eventflow.services.payment;

import com.eventflow.common.ApiResponse;
import com.eventflow.common.SecurityUser;
import com.eventflow.services.payment.PaymentService.PaymentResponse;
import com.eventflow.services.payment.PaymentService.ProcessPaymentRequest;
import jakarta.validation.Valid;
import org.springframework.security.core.annotation.AuthenticationPrincipal;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/payments")
public class PaymentController {

    private final PaymentService paymentService;

    public PaymentController(PaymentService paymentService) {
        this.paymentService = paymentService;
    }

    @PostMapping("/process")
    public ApiResponse<PaymentResponse> processPayment(
            @AuthenticationPrincipal SecurityUser currentUser,
            @Valid @RequestBody ProcessPaymentRequest req) {
        PaymentResponse result = paymentService.processPayment(currentUser.getId(), req);
        String msg = "SUCCESS".equals(result.status())
                ? "Payment successful! Your QR ticket(s) have been generated."
                : "Payment failed (simulated). No amount was charged.";
        return new ApiResponse<>("SUCCESS".equals(result.status()), msg, result);
    }

    @GetMapping("/booking/{bookingId}")
    public ApiResponse<List<PaymentResponse>> getBookingPayments(
            @AuthenticationPrincipal SecurityUser currentUser,
            @PathVariable Long bookingId) {
        return ApiResponse.ok(paymentService.getPaymentsForBooking(
                currentUser.getId(), currentUser.getRole(), bookingId));
    }
}
