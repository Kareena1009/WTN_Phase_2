package com.eventflow.config;

import com.eventflow.services.auth.User;
import com.eventflow.services.auth.UserRepository;
import com.eventflow.services.checkin.CheckIn;
import com.eventflow.services.checkin.CheckInRepository;
import com.eventflow.services.event.Event;
import com.eventflow.services.event.EventCategory;
import com.eventflow.services.event.EventCategoryRepository;
import com.eventflow.services.event.EventRepository;
import com.eventflow.services.notification.Notification;
import com.eventflow.services.notification.NotificationService;
import com.eventflow.services.organizer.Organizer;
import com.eventflow.services.organizer.OrganizerRepository;
import com.eventflow.services.payment.Payment;
import com.eventflow.services.payment.PaymentRepository;
import com.eventflow.services.ticket.Booking;
import com.eventflow.services.ticket.BookingRepository;
import com.eventflow.services.ticket.Ticket;
import com.eventflow.services.ticket.TicketService;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.boot.CommandLineRunner;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Component;
import org.springframework.transaction.annotation.Transactional;

import java.math.BigDecimal;
import java.time.Instant;
import java.time.LocalDate;
import java.time.LocalTime;
import java.util.List;
import java.util.UUID;

@Component
public class DataSeeder implements CommandLineRunner {

    private static final Logger log = LoggerFactory.getLogger(DataSeeder.class);

    @Value("${app.seed.enabled:true}")
    private boolean seedEnabled;

    private final UserRepository userRepository;
    private final OrganizerRepository organizerRepository;
    private final EventCategoryRepository categoryRepository;
    private final EventRepository eventRepository;
    private final BookingRepository bookingRepository;
    private final PaymentRepository paymentRepository;
    private final CheckInRepository checkInRepository;
    private final TicketService ticketService;
    private final NotificationService notificationService;
    private final PasswordEncoder passwordEncoder;

    public DataSeeder(UserRepository userRepository,
                      OrganizerRepository organizerRepository,
                      EventCategoryRepository categoryRepository,
                      EventRepository eventRepository,
                      BookingRepository bookingRepository,
                      PaymentRepository paymentRepository,
                      CheckInRepository checkInRepository,
                      TicketService ticketService,
                      NotificationService notificationService,
                      PasswordEncoder passwordEncoder) {
        this.userRepository = userRepository;
        this.organizerRepository = organizerRepository;
        this.categoryRepository = categoryRepository;
        this.eventRepository = eventRepository;
        this.bookingRepository = bookingRepository;
        this.paymentRepository = paymentRepository;
        this.checkInRepository = checkInRepository;
        this.ticketService = ticketService;
        this.notificationService = notificationService;
        this.passwordEncoder = passwordEncoder;
    }

    @Override
    @Transactional
    public void run(String... args) {
        if (!seedEnabled || userRepository.count() > 0) {
            return;
        }
        log.info("Seeding EventFlow sample data...");

        // 1. Users (1 Organizer + 3 Students)
        User orgUser = createUser("Dr. Rajesh Sharma", "organizer@kluniversity.in", "Organizer@123",
                "+91 9848011223", "KL Event Cell", User.Role.ORGANIZER);
        User arjun = createUser("Arjun Reddy", "arjun.student@kluniversity.in", "Student@123",
                "+91 9876543210", "Computer Science", User.Role.STUDENT);
        User priya = createUser("Priya Nair", "priya.student@kluniversity.in", "Student@123",
                "+91 9876543211", "AI & Data Science", User.Role.STUDENT);
        User rahul = createUser("Rahul Verma", "rahul.student@kluniversity.in", "Student@123",
                "+91 9876543212", "Electronics & Comm.", User.Role.STUDENT);

        // 2. Organizer Profile
        Organizer organizer = new Organizer();
        organizer.setUser(orgUser);
        organizer.setOrganizationName("KL University Innovation & Events Cell");
        organizer.setDesignation("Faculty Coordinator");
        organizer.setBio("Coordinating flagship technical conferences, workshops, hackathons, and cultural festivals across KL University.");
        organizer.setContactEmail("organizer@kluniversity.in");
        organizer.setContactPhone("+91 9848011223");
        organizer.setVerified(true);
        organizer = organizerRepository.save(organizer);

        // 3. Categories (6)
        EventCategory techConf = createCategory("Technical Conference",
                "Flagship technical conferences, keynotes, and industry panels.", "#4F46E5", "Cpu", organizer);
        EventCategory workshop = createCategory("Workshop",
                "Hands-on labs and practical skill-building sessions.", "#0891B2", "Wrench", organizer);
        EventCategory cultural = createCategory("Cultural",
                "Music, dance, drama, and campus cultural celebrations.", "#DB2777", "Sparkles", organizer);
        EventCategory sports = createCategory("Sports",
                "Tournaments, leagues, and athletic championships.", "#059669", "Trophy", organizer);
        EventCategory hackathon = createCategory("Hackathon",
                "Timed coding sprints and product innovation challenges.", "#D97706", "Code2", organizer);
        EventCategory entertainment = createCategory("Entertainment",
                "Concerts, comedy nights, and live campus shows.", "#7C3AED", "Music", organizer);

        // 4. Events (7 total: 6 upcoming + 1 completed)
        Event techConnect = createEvent(organizer, techConf,
                "TechConnect 2027",
                "A technical conference for students featuring AI, cloud computing and software development sessions. Join industry architects, live cloud demos, hands-on architecture talks, and networking with top engineering teams.",
                LocalDate.of(2027, 2, 15), LocalTime.of(9, 30), LocalTime.of(17, 30),
                "KL University", "Vijayawada", new BigDecimal("299.00"), 200,
                "https://images.unsplash.com/photo-1540575467063-178a50c2df87?auto=format&fit=crop&w=1200&q=80",
                Event.Status.UPCOMING, true);

        Event k8s = createEvent(organizer, workshop,
                "Cloud Native Kubernetes Bootcamp",
                "Intensive one-day hands-on workshop covering Docker containers, Kubernetes orchestration, Helm charts, observability, and CI/CD pipelines on modern cloud platforms.",
                LocalDate.of(2027, 2, 22), LocalTime.of(10, 0), LocalTime.of(16, 30),
                "KL University Innovation Lab", "Vijayawada", new BigDecimal("199.00"), 80,
                "https://images.unsplash.com/photo-1517245386807-bb43f82c33c4?auto=format&fit=crop&w=1200&q=80",
                Event.Status.UPCOMING, true);

        Event samyak = createEvent(organizer, cultural,
                "Samyak Cultural Fest 2027",
                "Annual national-level cultural extravaganza featuring battle of the bands, classical and contemporary dance showcases, fashion runway, and theatrical performances.",
                LocalDate.of(2027, 3, 5), LocalTime.of(17, 0), LocalTime.of(22, 0),
                "KL University Open Air Theatre", "Vijayawada", new BigDecimal("149.00"), 500,
                "https://images.unsplash.com/photo-1492684223066-81342ee5ff30?auto=format&fit=crop&w=1200&q=80",
                Event.Status.UPCOMING, true);

        Event genaiHack = createEvent(organizer, hackathon,
                "AI & GenAI Hackathon 2027",
                "A 24-hour product innovation sprint where student teams build real-world generative AI, RAG, and agentic workflow applications mentored by alumni engineers.",
                LocalDate.of(2027, 3, 14), LocalTime.of(9, 0), LocalTime.of(21, 0),
                "R&D Block Auditorium", "Vijayawada", new BigDecimal("250.00"), 120,
                "https://images.unsplash.com/photo-1504384308090-c894fdcc538d?auto=format&fit=crop&w=1200&q=80",
                Event.Status.UPCOMING, false);

        Event badminton = createEvent(organizer, sports,
                "Inter-University Badminton Championship",
                "Regional knockout tournament featuring singles, doubles, and mixed doubles categories across universities. Official umpires and live bracket updates.",
                LocalDate.of(2027, 3, 20), LocalTime.of(8, 0), LocalTime.of(18, 0),
                "Indoor Sports Complex", "Guntur", new BigDecimal("99.00"), 150,
                "https://images.unsplash.com/photo-1626224583764-f87db24ac4ea?auto=format&fit=crop&w=1200&q=80",
                Event.Status.UPCOMING, false);

        Event indieNight = createEvent(organizer, entertainment,
                "Indie Night Live Concert",
                "An unforgettable evening under the stars featuring top campus indie rock bands, acoustic sets, food stalls, and immersive lighting.",
                LocalDate.of(2027, 4, 2), LocalTime.of(18, 30), LocalTime.of(22, 30),
                "Campus Central Lawn", "Vijayawada", new BigDecimal("399.00"), 300,
                "https://images.unsplash.com/photo-1470229722913-7c0e2dbbafd3?auto=format&fit=crop&w=1200&q=80",
                Event.Status.UPCOMING, false);

        Event winterSprint = createEvent(organizer, techConf,
                "Winter Code Sprint 2026",
                "Completed flagship algorithmic programming summit and system design colloquium hosted with 100 student finalists.",
                LocalDate.of(2026, 11, 20), LocalTime.of(9, 30), LocalTime.of(17, 0),
                "Seminar Hall A", "Vijayawada", new BigDecimal("199.00"), 100,
                "https://images.unsplash.com/photo-1515187029135-18ee286d815b?auto=format&fit=crop&w=1200&q=80",
                Event.Status.COMPLETED, false);

        // 5. Sample Confirmed Bookings, Payments, QR Tickets & Check-ins
        seedConfirmedBooking(arjun, techConnect, 1, Payment.Method.UPI, "UPI-SIM • arjun@okaxis", organizer, false);
        seedConfirmedBooking(priya, techConnect, 2, Payment.Method.CARD, "CARD-SIM • **** DEMO-4242", organizer, true);
        seedConfirmedBooking(rahul, techConnect, 1, Payment.Method.NET_BANKING, "NB-SIM • SBI-DEMO", organizer, false);

        seedConfirmedBooking(arjun, k8s, 1, Payment.Method.UPI, "UPI-SIM • arjun@okaxis", organizer, false);
        seedConfirmedBooking(priya, k8s, 1, Payment.Method.UPI, "UPI-SIM • priya@ybl", organizer, false);

        seedConfirmedBooking(rahul, samyak, 2, Payment.Method.CARD, "CARD-SIM • **** DEMO-1111", organizer, false);
        seedConfirmedBooking(priya, genaiHack, 2, Payment.Method.NET_BANKING, "NB-SIM • HDFC-DEMO", organizer, false);
        seedConfirmedBooking(arjun, badminton, 1, Payment.Method.UPI, "UPI-SIM • arjun@okaxis", organizer, false);
        seedConfirmedBooking(rahul, indieNight, 1, Payment.Method.CARD, "CARD-SIM • **** DEMO-8899", organizer, false);

        // Completed event with high check-in attendance
        seedConfirmedBooking(arjun, winterSprint, 2, Payment.Method.UPI, "UPI-SIM • arjun@okaxis", organizer, true);
        seedConfirmedBooking(priya, winterSprint, 1, Payment.Method.NET_BANKING, "NB-SIM • ICICI-DEMO", organizer, true);
        seedConfirmedBooking(rahul, winterSprint, 1, Payment.Method.CARD, "CARD-SIM • **** DEMO-5555", organizer, true);

        // 6. Welcome Notifications
        notificationService.send(orgUser, "Welcome to EventFlow Organizer Studio",
                "Your sample events, bookings, QR tickets, and live analytics are ready. Start by checking TechConnect 2027!",
                Notification.Type.SYSTEM);
        notificationService.send(arjun, "Welcome to EventFlow!",
                "Explore upcoming campus events like TechConnect 2027 and access your QR passes anytime under My Tickets.",
                Notification.Type.SYSTEM);

        log.info("EventFlow sample data seeded successfully.");
    }

    private User createUser(String fullName, String email, String rawPass, String phone, String dept, User.Role role) {
        User u = new User();
        u.setFullName(fullName);
        u.setEmail(email);
        u.setPasswordHash(passwordEncoder.encode(rawPass));
        u.setPhone(phone);
        u.setDepartment(dept);
        u.setRole(role);
        u.setActive(true);
        return userRepository.save(u);
    }

    private EventCategory createCategory(String name, String desc, String color, String icon, Organizer org) {
        EventCategory c = new EventCategory();
        c.setName(name);
        c.setDescription(desc);
        c.setColorHex(color);
        c.setIconName(icon);
        c.setCreatedBy(org);
        return categoryRepository.save(c);
    }

    private Event createEvent(Organizer org, EventCategory cat, String title, String desc,
                              LocalDate date, LocalTime start, LocalTime end,
                              String venue, String city, BigDecimal price, int seats,
                              String img, Event.Status status, boolean featured) {
        Event e = new Event();
        e.setOrganizer(org);
        e.setCategory(cat);
        e.setTitle(title);
        e.setDescription(desc);
        e.setEventDate(date);
        e.setEventTime(start);
        e.setEndTime(end);
        e.setVenue(venue);
        e.setCity(city);
        e.setPrice(price);
        e.setTotalSeats(seats);
        e.setAvailableSeats(seats);
        e.setImageUrl(img);
        e.setStatus(status);
        e.setFeatured(featured);
        return eventRepository.save(e);
    }

    private void seedConfirmedBooking(User user, Event event, int qty,
                                      Payment.Method method, String ref,
                                      Organizer organizer, boolean checkInFirst) {
        event.setAvailableSeats(event.getAvailableSeats() - qty);
        eventRepository.save(event);

        Booking booking = new Booking();
        booking.setBookingCode("BK-" + event.getEventDate().getYear() + "-" +
                UUID.randomUUID().toString().replace("-", "").substring(0, 8).toUpperCase());
        booking.setUser(user);
        booking.setEvent(event);
        booking.setQuantity(qty);
        booking.setUnitPrice(event.getPrice());
        booking.setTotalAmount(event.getPrice().multiply(BigDecimal.valueOf(qty)));
        booking.setStatus(Booking.Status.CONFIRMED);
        booking = bookingRepository.save(booking);

        Payment payment = new Payment();
        payment.setBooking(booking);
        payment.setUser(user);
        payment.setTransactionId("TXN-" + UUID.randomUUID().toString().replace("-", "").substring(0, 12).toUpperCase());
        payment.setPaymentMethod(method);
        payment.setAmount(booking.getTotalAmount());
        payment.setStatus(Payment.Status.SUCCESS);
        payment.setPaymentReference(ref);
        payment.setPaidAt(Instant.now());
        paymentRepository.save(payment);

        List<Ticket> tickets = ticketService.issueTicketsForBooking(booking);

        if (checkInFirst && !tickets.isEmpty()) {
            Ticket t = tickets.get(0);
            CheckIn ci = new CheckIn();
            ci.setTicket(t);
            ci.setBooking(booking);
            ci.setEvent(event);
            ci.setCheckedInBy(organizer);
            ci.setStatus(CheckIn.Status.CHECKED_IN);
            ci.setRemarks("Pre-seeded sample check-in");
            ci = checkInRepository.save(ci);

            t.setStatus(Ticket.Status.CHECKED_IN);
            t.setCheckedInAt(ci.getCheckedInAt());
            // Save happens via persistence context flush
        }

        notificationService.send(
                user,
                "Booking Confirmed: " + event.getTitle(),
                "Your booking " + booking.getBookingCode() + " (" + qty + " ticket(s)) is confirmed.",
                Notification.Type.BOOKING
        );
    }
}
