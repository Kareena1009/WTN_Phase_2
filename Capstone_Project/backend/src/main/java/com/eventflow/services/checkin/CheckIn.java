package com.eventflow.services.checkin;

import com.eventflow.services.event.Event;
import com.eventflow.services.organizer.Organizer;
import com.eventflow.services.ticket.Booking;
import com.eventflow.services.ticket.Ticket;
import jakarta.persistence.*;
import java.time.Instant;

@Entity
@Table(name = "check_ins")
public class CheckIn {

    public enum Status {
        CHECKED_IN
    }

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @OneToOne(fetch = FetchType.EAGER)
    @JoinColumn(name = "ticket_id", nullable = false, unique = true)
    private Ticket ticket;

    @ManyToOne(fetch = FetchType.EAGER)
    @JoinColumn(name = "booking_id", nullable = false)
    private Booking booking;

    @ManyToOne(fetch = FetchType.EAGER)
    @JoinColumn(name = "event_id", nullable = false)
    private Event event;

    @ManyToOne(fetch = FetchType.EAGER)
    @JoinColumn(name = "checked_in_by", nullable = false)
    private Organizer checkedInBy;

    @Enumerated(EnumType.STRING)
    @Column(nullable = false, length = 20)
    private Status status = Status.CHECKED_IN;

    @Column(length = 255)
    private String remarks;

    @Column(name = "checked_in_at", nullable = false, updatable = false)
    private Instant checkedInAt;

    @PrePersist
    protected void onCreate() {
        this.checkedInAt = Instant.now();
    }

    public Long getId() { return id; }
    public void setId(Long id) { this.id = id; }
    public Ticket getTicket() { return ticket; }
    public void setTicket(Ticket ticket) { this.ticket = ticket; }
    public Booking getBooking() { return booking; }
    public void setBooking(Booking booking) { this.booking = booking; }
    public Event getEvent() { return event; }
    public void setEvent(Event event) { this.event = event; }
    public Organizer getCheckedInBy() { return checkedInBy; }
    public void setCheckedInBy(Organizer checkedInBy) { this.checkedInBy = checkedInBy; }
    public Status getStatus() { return status; }
    public void setStatus(Status status) { this.status = status; }
    public String getRemarks() { return remarks; }
    public void setRemarks(String remarks) { this.remarks = remarks; }
    public Instant getCheckedInAt() { return checkedInAt; }
}
