package com.eventflow.services.report;

import com.eventflow.services.auth.User;
import com.eventflow.services.auth.UserRepository;
import com.eventflow.services.checkin.CheckInRepository;
import com.eventflow.services.event.Event;
import com.eventflow.services.event.EventRepository;
import com.eventflow.services.organizer.Organizer;
import com.eventflow.services.organizer.OrganizerService;
import com.eventflow.services.payment.PaymentRepository;
import com.eventflow.services.ticket.BookingRepository;
import org.springframework.stereotype.Service;

import java.math.BigDecimal;
import java.math.RoundingMode;
import java.time.LocalDate;
import java.util.*;

@Service
public class ReportService {

    public record PublicStatsResponse(
            long totalEvents,
            long upcomingEvents,
            long totalStudents,
            long totalTicketsSold
    ) {}

    public record EventReportRow(
            Long eventId,
            String title,
            String categoryName,
            String categoryColor,
            LocalDate eventDate,
            String venue,
            String status,
            BigDecimal price,
            int totalSeats,
            int availableSeats,
            long ticketsSold,
            long checkedInCount,
            BigDecimal revenue,
            double attendancePercentage,
            double occupancyPercentage
    ) {}

    public record CategoryBreakdownRow(
            String categoryName,
            String colorHex,
            long eventCount,
            long ticketsSold,
            BigDecimal revenue
    ) {}

    public record PaymentMethodRow(
            String method,
            long count,
            BigDecimal amount
    ) {}

    public record OrganizerReportResponse(
            long totalEvents,
            long upcomingEvents,
            long completedEvents,
            long totalRegistrations,
            long totalTicketsSold,
            BigDecimal totalRevenue,
            long totalCheckedIn,
            double attendancePercentage,
            List<EventReportRow> eventReports,
            List<CategoryBreakdownRow> categoryBreakdown,
            List<PaymentMethodRow> paymentBreakdown
    ) {}

    private final EventRepository eventRepository;
    private final UserRepository userRepository;
    private final BookingRepository bookingRepository;
    private final PaymentRepository paymentRepository;
    private final CheckInRepository checkInRepository;
    private final OrganizerService organizerService;

    public ReportService(EventRepository eventRepository,
                         UserRepository userRepository,
                         BookingRepository bookingRepository,
                         PaymentRepository paymentRepository,
                         CheckInRepository checkInRepository,
                         OrganizerService organizerService) {
        this.eventRepository = eventRepository;
        this.userRepository = userRepository;
        this.bookingRepository = bookingRepository;
        this.paymentRepository = paymentRepository;
        this.checkInRepository = checkInRepository;
        this.organizerService = organizerService;
    }

    public PublicStatsResponse getPublicStats() {
        return new PublicStatsResponse(
                eventRepository.count(),
                eventRepository.countByStatus(Event.Status.UPCOMING),
                userRepository.countByRole(User.Role.STUDENT),
                bookingRepository.sumAllConfirmedTickets()
        );
    }

    public OrganizerReportResponse getOrganizerReport(Long userId) {
        Organizer organizer = organizerService.getByUserId(userId);
        List<Event> events = eventRepository.findByOrganizerIdOrderByEventDateAsc(organizer.getId());

        long upcoming = events.stream().filter(e -> e.getStatus() == Event.Status.UPCOMING).count();
        long completed = events.stream().filter(e -> e.getStatus() == Event.Status.COMPLETED).count();
        long totalRegistrations = bookingRepository.countDistinctConfirmedStudentsByOrganizer(organizer.getId());
        long totalTicketsSold = bookingRepository.sumConfirmedTicketsByOrganizer(organizer.getId());
        BigDecimal totalRevenue = paymentRepository.sumRevenueByOrganizer(organizer.getId());
        long totalCheckedIn = checkInRepository.countByEventOrganizerId(organizer.getId());
        double overallAttendance = totalTicketsSold > 0
                ? round2((totalCheckedIn * 100.0) / totalTicketsSold) : 0.0;

        List<EventReportRow> eventRows = new ArrayList<>();
        Map<String, CategoryAgg> catMap = new LinkedHashMap<>();

        for (Event e : events) {
            long sold = bookingRepository.sumConfirmedTicketsByEvent(e.getId());
            long checkedIn = checkInRepository.countByEventId(e.getId());
            BigDecimal revenue = paymentRepository.sumRevenueByEvent(e.getId());
            double attPct = sold > 0 ? round2((checkedIn * 100.0) / sold) : 0.0;
            double occPct = e.getTotalSeats() > 0 ? round2((sold * 100.0) / e.getTotalSeats()) : 0.0;

            eventRows.add(new EventReportRow(
                    e.getId(), e.getTitle(), e.getCategory().getName(), e.getCategory().getColorHex(),
                    e.getEventDate(), e.getVenue(), e.getStatus().name(), e.getPrice(),
                    e.getTotalSeats(), e.getAvailableSeats(), sold, checkedIn, revenue, attPct, occPct
            ));

            String catKey = e.getCategory().getName();
            CategoryAgg agg = catMap.computeIfAbsent(catKey,
                    k -> new CategoryAgg(catKey, e.getCategory().getColorHex()));
            agg.eventCount++;
            agg.ticketsSold += sold;
            agg.revenue = agg.revenue.add(revenue);
        }

        List<CategoryBreakdownRow> categoryBreakdown = catMap.values().stream()
                .map(a -> new CategoryBreakdownRow(a.name, a.colorHex, a.eventCount, a.ticketsSold, a.revenue))
                .toList();

        List<PaymentMethodRow> paymentBreakdown = paymentRepository
                .getPaymentBreakdownByOrganizer(organizer.getId()).stream()
                .map(row -> new PaymentMethodRow(
                        row[0].toString(),
                        ((Number) row[1]).longValue(),
                        (BigDecimal) row[2]
                ))
                .toList();

        return new OrganizerReportResponse(
                events.size(), upcoming, completed, totalRegistrations,
                totalTicketsSold, totalRevenue, totalCheckedIn, overallAttendance,
                eventRows, categoryBreakdown, paymentBreakdown
        );
    }

    private double round2(double value) {
        return BigDecimal.valueOf(value).setScale(2, RoundingMode.HALF_UP).doubleValue();
    }

    private static class CategoryAgg {
        String name;
        String colorHex;
        long eventCount;
        long ticketsSold;
        BigDecimal revenue = BigDecimal.ZERO;

        CategoryAgg(String name, String colorHex) {
            this.name = name;
            this.colorHex = colorHex;
        }
    }
}
