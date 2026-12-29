package com.eventflow.services.event;

import com.eventflow.services.organizer.Organizer;
import jakarta.persistence.*;
import java.time.Instant;

@Entity
@Table(name = "event_categories")
public class EventCategory {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @Column(nullable = false, unique = true, length = 80)
    private String name;

    @Column(length = 300)
    private String description;

    @Column(name = "color_hex", nullable = false, length = 20)
    private String colorHex = "#4F46E5";

    @Column(name = "icon_name", nullable = false, length = 50)
    private String iconName = "Calendar";

    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "created_by")
    private Organizer createdBy;

    @Column(name = "created_at", nullable = false, updatable = false)
    private Instant createdAt;

    @PrePersist
    protected void onCreate() {
        this.createdAt = Instant.now();
    }

    public Long getId() { return id; }
    public void setId(Long id) { this.id = id; }
    public String getName() { return name; }
    public void setName(String name) { this.name = name; }
    public String getDescription() { return description; }
    public void setDescription(String description) { this.description = description; }
    public String getColorHex() { return colorHex; }
    public void setColorHex(String colorHex) { this.colorHex = colorHex; }
    public String getIconName() { return iconName; }
    public void setIconName(String iconName) { this.iconName = iconName; }
    public Organizer getCreatedBy() { return createdBy; }
    public void setCreatedBy(Organizer createdBy) { this.createdBy = createdBy; }
    public Instant getCreatedAt() { return createdAt; }
}
