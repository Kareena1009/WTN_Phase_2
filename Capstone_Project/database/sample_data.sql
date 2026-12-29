-- ============================================================================
-- EventFlow - Sample Seed Data (MySQL 8.0)
-- Note: The Spring Boot DataSeeder also automatically populates these records
--       (with freshly generated BCrypt password hashes and live ZXing QR PNGs)
--       whenever the database starts empty.
--
-- Demo Login Credentials:
--   Organizer: organizer@kluniversity.in  / Organizer@123
--   Student 1: arjun.student@kluniversity.in / Student@123
--   Student 2: priya.student@kluniversity.in / Student@123
--   Student 3: rahul.student@kluniversity.in / Student@123
-- ============================================================================

USE eventflow_db;

-- Categories
INSERT INTO event_categories (name, description, color_hex, icon_name) VALUES
('Technical Conference', 'Flagship technical conferences, keynotes, and industry panels.', '#4F46E5', 'Cpu'),
('Workshop', 'Hands-on labs and practical skill-building sessions.', '#0891B2', 'Wrench'),
('Cultural', 'Music, dance, drama, and campus cultural celebrations.', '#DB2777', 'Sparkles'),
('Sports', 'Tournaments, leagues, and athletic championships.', '#059669', 'Trophy'),
('Hackathon', 'Timed coding sprints and product innovation challenges.', '#D97706', 'Code2'),
('Entertainment', 'Concerts, comedy nights, and live campus shows.', '#7C3AED', 'Music');

-- Users (Passwords below are BCrypt placeholders — use Spring Boot DataSeeder for live hashes
-- or replace with BCrypt output for 'Organizer@123' / 'Student@123')
INSERT INTO users (full_name, email, password_hash, phone, department, role) VALUES
('Dr. Rajesh Sharma', 'organizer@kluniversity.in', '$2a$10$N9qo8uLOickgx2ZMRZoMyeIjZAgcfl7p92ldGxad68LJZdL17lhWy', '+91 9848011223', 'KL Event Cell', 'ORGANIZER'),
('Arjun Reddy', 'arjun.student@kluniversity.in', '$2a$10$N9qo8uLOickgx2ZMRZoMyeIjZAgcfl7p92ldGxad68LJZdL17lhWy', '+91 9876543210', 'Computer Science', 'STUDENT'),
('Priya Nair', 'priya.student@kluniversity.in', '$2a$10$N9qo8uLOickgx2ZMRZoMyeIjZAgcfl7p92ldGxad68LJZdL17lhWy', '+91 9876543211', 'AI & Data Science', 'STUDENT'),
('Rahul Verma', 'rahul.student@kluniversity.in', '$2a$10$N9qo8uLOickgx2ZMRZoMyeIjZAgcfl7p92ldGxad68LJZdL17lhWy', '+91 9876543212', 'Electronics & Comm.', 'STUDENT');

-- Organizer Profile
INSERT INTO organizers (user_id, organization_name, designation, bio, contact_email, contact_phone, verified)
SELECT id, 'KL University Innovation & Events Cell', 'Faculty Coordinator',
       'Coordinating flagship technical conferences, workshops, hackathons, and cultural festivals across KL University.',
       'organizer@kluniversity.in', '+91 9848011223', TRUE
FROM users WHERE email = 'organizer@kluniversity.in';

-- Events (Includes TechConnect 2027 Case Study)
INSERT INTO events (organizer_id, category_id, title, description, event_date, event_time, end_time, venue, city, price, total_seats, available_seats, image_url, status, featured)
VALUES
(1, 1, 'TechConnect 2027',
 'A technical conference for students featuring AI, cloud computing and software development sessions. Join industry architects, live cloud demos, hands-on architecture talks, and networking with top engineering teams.',
 '2027-02-15', '09:30:00', '17:30:00', 'KL University', 'Vijayawada', 299.00, 200, 196,
 'https://images.unsplash.com/photo-1540575467063-178a50c2df87?auto=format&fit=crop&w=1200&q=80', 'UPCOMING', TRUE),
(1, 2, 'Cloud Native Kubernetes Bootcamp',
 'Intensive one-day hands-on workshop covering Docker containers, Kubernetes orchestration, Helm charts, observability, and CI/CD pipelines on modern cloud platforms.',
 '2027-02-22', '10:00:00', '16:30:00', 'KL University Innovation Lab', 'Vijayawada', 199.00, 80, 78,
 'https://images.unsplash.com/photo-1517245386807-bb43f82c33c4?auto=format&fit=crop&w=1200&q=80', 'UPCOMING', TRUE),
(1, 3, 'Samyak Cultural Fest 2027',
 'Annual national-level cultural extravaganza featuring battle of the bands, classical and contemporary dance showcases, fashion runway, and theatrical performances.',
 '2027-03-05', '17:00:00', '22:00:00', 'KL University Open Air Theatre', 'Vijayawada', 149.00, 500, 498,
 'https://images.unsplash.com/photo-1492684223066-81342ee5ff30?auto=format&fit=crop&w=1200&q=80', 'UPCOMING', TRUE),
(1, 5, 'AI & GenAI Hackathon 2027',
 'A 24-hour product innovation sprint where student teams build real-world generative AI, RAG, and agentic workflow applications mentored by alumni engineers.',
 '2027-03-14', '09:00:00', '21:00:00', 'R&D Block Auditorium', 'Vijayawada', 250.00, 120, 118,
 'https://images.unsplash.com/photo-1504384308090-c894fdcc538d?auto=format&fit=crop&w=1200&q=80', 'UPCOMING', FALSE),
(1, 4, 'Inter-University Badminton Championship',
 'Regional knockout tournament featuring singles, doubles, and mixed doubles categories across universities. Official umpires and live bracket updates.',
 '2027-03-20', '08:00:00', '18:00:00', 'Indoor Sports Complex', 'Guntur', 99.00, 150, 149,
 'https://images.unsplash.com/photo-1626224583764-f87db24ac4ea?auto=format&fit=crop&w=1200&q=80', 'UPCOMING', FALSE),
(1, 6, 'Indie Night Live Concert',
 'An unforgettable evening under the stars featuring top campus indie rock bands, acoustic sets, food stalls, and immersive lighting.',
 '2027-04-02', '18:30:00', '22:30:00', 'Campus Central Lawn', 'Vijayawada', 399.00, 300, 299,
 'https://images.unsplash.com/photo-1470229722913-7c0e2dbbafd3?auto=format&fit=crop&w=1200&q=80', 'UPCOMING', FALSE),
(1, 1, 'Winter Code Sprint 2026',
 'Completed flagship algorithmic programming summit and system design colloquium hosted with 100 student finalists.',
 '2026-11-20', '09:30:00', '17:00:00', 'Seminar Hall A', 'Vijayawada', 199.00, 100, 96,
 'https://images.unsplash.com/photo-1515187029135-18ee286d815b?auto=format&fit=crop&w=1200&q=80', 'COMPLETED', FALSE);

-- Note: Sample bookings, payments, ZXing QR tickets, check-ins, and notifications
-- are automatically inserted by Backend DataSeeder.java on first startup so every
-- QR PNG image, HMAC verification token, and BCrypt password hash is 100% genuine.
