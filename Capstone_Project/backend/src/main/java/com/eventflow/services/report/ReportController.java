package com.eventflow.services.report;

import com.eventflow.common.ApiResponse;
import com.eventflow.common.SecurityUser;
import com.eventflow.services.report.ReportService.OrganizerReportResponse;
import com.eventflow.services.report.ReportService.PublicStatsResponse;
import org.springframework.security.core.annotation.AuthenticationPrincipal;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

@RestController
@RequestMapping("/api/reports")
public class ReportController {

    private final ReportService reportService;

    public ReportController(ReportService reportService) {
        this.reportService = reportService;
    }

    @GetMapping("/public-stats")
    public ApiResponse<PublicStatsResponse> getPublicStats() {
        return ApiResponse.ok(reportService.getPublicStats());
    }

    @GetMapping("/organizer/summary")
    public ApiResponse<OrganizerReportResponse> getOrganizerSummary(
            @AuthenticationPrincipal SecurityUser currentUser) {
        return ApiResponse.ok(reportService.getOrganizerReport(currentUser.getId()));
    }
}
