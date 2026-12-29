# EventFlow — Event Management & Ticket Booking System

> **WTN Phase 2 Capstone Project**  
> A full-stack, responsive **Event Management and Ticket Booking System** built with **React + Vite + Tailwind CSS**, **Java 17 + Spring Boot + Spring Security (JWT) + Spring Data JPA**, **MySQL 8.0**, **ZXing** (QR codes), **OpenPDF** (downloadable PDF tickets), and **Recharts** (live analytics).

---

## 1. Project Overview

**EventFlow** enables university organizers to create, categorize, and manage campus events, track real-time ticket bookings and revenue, verify students at the venue entrance using QR codes, and view live attendance analytics.

Students can register, browse and filter upcoming events, book multiple tickets, complete a **simulated payment gateway** (UPI / Card / Net Banking — demo only), receive **HMAC-signed QR-code tickets**, download printable **PDF passes**, and track booking history and notifications.

---

## 2. Functional Modules (All 9 Implemented)

| # | Module | Key Capabilities |
|---|--------|------------------|
| 1 | **User Registration & Login** | Student/Organizer signup, JWT authentication, BCrypt password hashing, role-based access control (`STUDENT` / `ORGANIZER`), profile & password management |
| 2 | **Event Creation & Management** | Create, edit, delete events; title, description, date, start/end time, venue, city, price, seats, image URL presets, featured toggle, `UPCOMING`/`COMPLETED`/`CANCELLED` status |
| 3 | **Event Category Management** | Pre-seeded categories (Technical Conference, Workshop, Cultural, Sports, Hackathon, Entertainment), full CRUD with color badges & event counts |
| 4 | **Event Search & Filtering** | Search by keyword; filter by category, location/venue, date, max price, and status |
| 5 | **Online Ticket Booking** | Atomic seat reservation with pessimistic locking, quantity selector (1–10), auto total calculation, prevents overbooking, unique booking code (`BK-2027-XXXXXXXX`), cancellation & history |
| 6 | **Payment Processing (Simulated)** | Demo UPI, Card (masked — **never collects real card numbers or CVVs**), and Net Banking; supports testing **both Success and Failure** flows; stores transaction ID; restores seats on failure; generates QR tickets **only after successful payment** |
| 7 | **QR Code Ticket Generation** | ZXing generates unique QR PNGs containing booking ID, ticket code, event ID, and HMAC-SHA256 verification token; downloadable as styled A5 PDF via OpenPDF |
| 8 | **Event Check-in Management** | Live webcam QR scan (`html5-qrcode`), QR image file upload decode, and manual code/payload input; validates booking & payment status + HMAC signature; blocks duplicate check-ins at both service and DB unique-constraint levels |
| 9 | **Booking & Attendance Reports** | Live KPI cards (total events, registrations, tickets sold, revenue, checked-in, attendance %), interactive Recharts bar & pie charts, event-wise table, and CSV export |

---

## 3. Architecture Explanation (Honest Modular Monolith)

The backend is implemented as a **Modular Monolith** inside a single Spring Boot application (`com.eventflow`), cleanly divided along the **7 domain service boundaries** plus `report`:

```
com.eventflow.services
├── auth/          (AuthService)         — Registration, login, JWT tokens, BCrypt, profile
├── organizer/     (OrganizerService)    — Organizer profile & event ownership verification
├── event/         (EventService)        — Events CRUD, search/filtering, category management
├── ticket/        (TicketService)       — Bookings, seat locking, ZXing QR & OpenPDF tickets
├── payment/       (PaymentService)      — Simulated gateway transactions & failure rollback
├── checkin/       (CheckInService)      — QR validation, HMAC verification & duplicate-safe check-in
├── notification/  (NotificationService) — Booking, payment, event & check-in notifications
└── report/        (ReportService)       — Real-time SQL aggregations & attendance analytics
```

**Why Modular Monolith?**
- Easy to run locally as a single Spring Boot process without Docker Compose, service discovery, or message broker overhead.
- Explicit package boundaries, DTO records, controllers, and repositories allow straightforward extraction into independently deployed microservices if needed in the future.
- This project does **not** falsely claim to deploy separate network-isolated microservices.

---

## 4. Technology Stack

**Frontend**
- React.js 18 + Vite 6 (JavaScript)
- Tailwind CSS 3 (Dark Navy `#0B1220` & White SaaS theme)
- React Router DOM 6
- Axios (JWT interceptor)
- Lucide React Icons
- Recharts (Bar & Pie analytics charts)
- `html5-qrcode` (Webcam & QR image scanning)
- `react-hot-toast` (Notifications)

**Backend**
- Java 17
- Spring Boot 3.2.5
- Spring Web (REST APIs)
- Spring Data JPA / Hibernate
- Spring Security + JWT (`jjwt` 0.12.5)
- BCrypt Password Encoding
- Jakarta Bean Validation
- Google ZXing 3.5.3 (QR generation)
- OpenPDF 1.3.39 (PDF ticket export)
- Maven

**Database**
- **Primary:** MySQL 8.0 (`database/schema.sql` & `database/sample_data.sql`)
- **Optional Demo/Test Profile:** H2 in MySQL compatibility mode (`-Dspring-boot.run.profiles=demo`) for quick zero-setup testing when MySQL credentials aren't configured.

---

## 5. Folder Structure

```
event-management-system/
├── frontend/
│   ├── src/
│   │   ├── components/       (EventCard, PublicNavbar, ProtectedRoute, UI helpers)
│   │   ├── context/          (AuthContext - JWT session & role helpers)
│   │   ├── layouts/          (DashboardLayout - navy sidebar & notification bell)
│   │   ├── pages/
│   │   │   ├── student/      (MyBookingsPage, MyTicketsPage, NotificationsPage, ProfilePage)
│   │   │   ├── organizer/    (OrganizerDashboardPage, EventFormPage, ManageEventsPage,
│   │   │   │                  ManageCategoriesPage, ManageBookingsPage, QrCheckInPage, ReportsPage)
│   │   │   ├── LandingPage.jsx
│   │   │   ├── LoginPage.jsx
│   │   │   ├── RegisterPage.jsx
│   │   │   ├── BrowseEventsPage.jsx
│   │   │   ├── EventDetailPage.jsx
│   │   │   └── PaymentPage.jsx
│   │   ├── services/         (api.js - Axios REST API client)
│   │   ├── utils/            (format.js - currency, dates, SVG fallback, presets)
│   │   ├── App.jsx
│   │   ├── main.jsx
│   │   └── index.css
│   ├── package.json
│   ├── vite.config.js
│   └── tailwind.config.js
├── backend/
│   ├── src/main/java/com/eventflow/
│   │   ├── common/           (ApiResponse, ApiException, JwtTokenProvider, JwtAuthFilter, SecurityUser)
│   │   ├── config/           (SecurityConfig, GlobalExceptionHandler, HealthController, DataSeeder)
│   │   ├── services/         (auth, organizer, event, ticket, payment, checkin, notification, report)
│   │   └── EventFlowApplication.java
│   ├── src/main/resources/
│   │   ├── application.yml       (MySQL 8.0 default configuration)
│   │   └── application-demo.yml  (Optional H2 MySQL-mode demo/test profile)
│   ├── src/test/java/com/eventflow/
│   │   └── EventFlowIntegrationTest.java
│   └── pom.xml
├── database/
│   ├── schema.sql
│   └── sample_data.sql
├── screenshots/
├── .gitignore
└── README.md
```

---

## 6. Database Schema (9 Tables)

1. `users` — Students & organizers with BCrypt password hashes and roles.
2. `organizers` — Organization details linked 1:1 to `users`.
3. `event_categories` — Categories with badge color and creator reference.
4. `events` — Full event metadata, pricing, seat counts, and check constraints.
5. `bookings` — Unique booking code, quantity, total amount, booking status.
6. `payments` — Simulated payment transactions (UPI / Card / Net Banking — safe masked reference only).
7. `tickets` — Generated ONLY after successful payment; stores unique code, HMAC token, QR payload, and Base64 QR PNG.
8. `check_ins` — Enforces unique `ticket_id` at DB level so duplicate check-ins are impossible.
9. `notifications` — User alerts for bookings, payments, events, and check-ins.

---

## 7. Demo Login Credentials

Sample data is automatically seeded on startup (`DataSeeder.java`) whenever the database is empty — with genuine BCrypt password hashes and real ZXing QR PNG images:

| Role | Name | Email | Password |
|------|------|-------|----------|
| **Organizer** | Dr. Rajesh Sharma | `organizer@kluniversity.in` | `Organizer@123` |
| **Student 1** | Arjun Reddy | `arjun.student@kluniversity.in` | `Student@123` |
| **Student 2** | Priya Nair | `priya.student@kluniversity.in` | `Student@123` |
| **Student 3** | Rahul Verma | `rahul.student@kluniversity.in` | `Student@123` |

---

## 8. Setup & How to Run Locally

### Prerequisites
- **Java 17** (`java -version`)
- **Apache Maven 3.8+** (`mvn -version`)
- **Node.js 18+** & **npm** (`node -v`, `npm -v`)
- **MySQL 8.0** running on `localhost:3306`

### Step 1: Database Setup (MySQL 8.0)

1. Make sure your MySQL 8.0 service is running.
2. Create the schema (tables can also be auto-created by Hibernate on startup):
   ```powershell
   & "C:\Program Files\MySQL\MySQL Server 8.0\bin\mysql.exe" -u root -p < database/schema.sql
   ```
   *(You do NOT need to manually run `sample_data.sql` if `SEED_DATA=true`, because Spring Boot's `DataSeeder` automatically populates users, categories, 7 events, bookings, payments, QR tickets, check-ins, and notifications with live BCrypt hashes and QR PNGs.)*

### Step 2: Run Backend (Spring Boot)

Set environment variables for your MySQL credentials (PowerShell):
```powershell
cd backend
$env:DB_USERNAME="root"
$env:DB_PASSWORD="YOUR_MYSQL_PASSWORD"
$env:JWT_SECRET="YourSuperSecretJwtSigningKeyAtLeast32CharsLong"
mvn spring-boot:run
```

> **Optional Zero-Setup Demo Profile (H2 MySQL-mode):**  
> If you want to test immediately without configuring a MySQL password:
> ```powershell
> cd backend
> mvn spring-boot:run "-Dspring-boot.run.profiles=demo"
> ```

Backend starts at: `http://localhost:8080`  
Health check: `http://localhost:8080/api/health`

### Step 3: Run Frontend (React + Vite)

```powershell
cd frontend
npm install
npm run dev
```

Frontend starts at: `http://localhost:5173` (automatically proxies `/api` requests to `http://localhost:8080`).

### Step 4: Run Automated Integration Tests

```powershell
cd backend
mvn test
```

Runs `EventFlowIntegrationTest`, verifying the entire **TechConnect 2027** end-to-end flow: registration, event search, RBAC enforcement, seat reservation, simulated payment failure + seat rollback, payment success + QR ticket issuance, PDF export, organizer QR check-in, duplicate check-in blocking, and analytics reports.

---

## 9. REST API Documentation

### Authentication (`/api/auth`)
- `POST /api/auth/register` — Register student or organizer
- `POST /api/auth/login` — Login and receive JWT token
- `POST /api/auth/logout` — Stateless logout
- `GET /api/auth/me` — Get authenticated user profile
- `PUT /api/auth/profile` — Update profile details
- `PUT /api/auth/change-password` — Change password

### Organizer (`/api/organizers`) — *ORGANIZER role*
- `GET /api/organizers/me` — Fetch organizer profile
- `PUT /api/organizers/me` — Update organization details

### Categories (`/api/categories`)
- `GET /api/categories` — List categories with event counts (public)
- `POST /api/categories` — Create category (*ORGANIZER*)
- `PUT /api/categories/{id}` — Update category (*ORGANIZER*)
- `DELETE /api/categories/{id}` — Delete unused category (*ORGANIZER*)

### Events (`/api/events`)
- `GET /api/events` — Search & filter (`keyword`, `categoryId`, `location`, `date`, `minPrice`, `maxPrice`, `status`)
- `GET /api/events/{id}` — Get event details
- `GET /api/events/organizer/mine` — List organizer's own events (*ORGANIZER*)
- `POST /api/events` — Create event (*ORGANIZER*)
- `PUT /api/events/{id}` — Update event (*ORGANIZER*)
- `DELETE /api/events/{id}` — Delete event (*ORGANIZER*)

### Bookings & Tickets (`/api/bookings`, `/api/tickets`)
- `POST /api/bookings` — Reserve seats & create pending booking
- `GET /api/bookings/my` — Student's booking history
- `GET /api/bookings/organizer` — All bookings for organizer's events (*ORGANIZER*)
- `GET /api/bookings/{id}` — Booking details
- `GET /api/bookings/{id}/tickets` — Tickets issued for a booking
- `POST /api/bookings/{id}/cancel` — Cancel booking & restore seats
- `GET /api/tickets/my` — Student's QR tickets
- `GET /api/tickets/{id}` — Single ticket details
- `GET /api/tickets/{id}/pdf` — Download styled PDF ticket with QR code

### Payments (`/api/payments`)
- `POST /api/payments/process` — Process simulated payment (`UPI`, `CARD`, `NET_BANKING`; supports `simulateFailure`)
- `GET /api/payments/booking/{bookingId}` — List payment attempts for booking

### Check-in (`/api/checkin`) — *ORGANIZER role*
- `POST /api/checkin/validate` — Validate QR payload / ticket code without checking in
- `POST /api/checkin/confirm` — Validate and record check-in (blocks duplicates)
- `GET /api/checkin/logs` — Recent check-in activity log

### Notifications & Reports (`/api/notifications`, `/api/reports`)
- `GET /api/notifications` — List user notifications
- `GET /api/notifications/unread-count` — Unread badge count
- `PUT /api/notifications/{id}/read` — Mark single notification read
- `PUT /api/notifications/read-all` — Mark all read
- `GET /api/reports/public-stats` — Homepage live stats (public)
- `GET /api/reports/organizer/summary` — Complete organizer analytics & charts (*ORGANIZER*)

---

## 10. Case Study Walkthrough: TechConnect 2027

Pre-seeded event details:
- **Event:** TechConnect 2027
- **Category:** Technical Conference
- **Venue:** KL University, Vijayawada
- **Ticket Price:** ₹299
- **Total Seats:** 200 (196 available after 4 seeded demo tickets)
- **Description:** *A technical conference for students featuring AI, cloud computing and software development sessions.*

**Evaluation Steps:**
1. Open `http://localhost:5173` and click **Get Started** to register a new Student (or log in with `arjun.student@kluniversity.in` / `Student@123`).
2. Browse **TechConnect 2027**, inspect complete details, select quantity, and click **Book & Proceed to Payment**.
3. On the **Simulated Payment** page, optionally toggle **Simulate Payment Failure** to confirm failure handling & seat restoration.
4. Choose **UPI / Card (Sim) / Net Banking** and click **Pay** to complete payment.
5. Navigate to **My Tickets (QR)** — view the generated QR code, enlarge it, **Download PDF**, or click **Copy Code** / **Copy QR Data**.
6. Sign out and log in as **Organizer** (`organizer@kluniversity.in` / `Organizer@123`).
7. Go to **QR Check-in**, scan via webcam / upload QR image / paste the code, and click **Validate & Check In**.
8. Confirm green **VALID** check-in success! Scan the **same** ticket again to see amber **ALREADY CHECKED IN** duplicate protection.
9. Open **Reports & Analytics** to verify updated ticket counts, revenue, attendance percentage, charts, and CSV export.

---

## 11. Screenshots

*(Place captured screenshots of the running application inside the `screenshots/` folder.)*

- `screenshots/landing-page.png` — Public Hero & TechConnect 2027 Spotlight
- `screenshots/student-browse.png` — Student Event Discovery & Filters
- `screenshots/payment-gateway.png` — Simulated UPI / Card / Net Banking Checkout
- `screenshots/student-qr-ticket.png` — Scannable QR Ticket & PDF Export
- `screenshots/organizer-dashboard.png` — Organizer KPI Overview & Recharts Analytics
- `screenshots/organizer-qr-checkin.png` — QR Check-in Console & Live Activity Log
