package com.eventflow.services.event;

import com.eventflow.common.ApiException;
import com.eventflow.services.event.EventDtos.CategoryRequest;
import com.eventflow.services.event.EventDtos.CategoryResponse;
import com.eventflow.services.organizer.Organizer;
import com.eventflow.services.organizer.OrganizerService;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;

@Service
public class CategoryService {

    private final EventCategoryRepository categoryRepository;
    private final EventRepository eventRepository;
    private final OrganizerService organizerService;

    public CategoryService(EventCategoryRepository categoryRepository,
                           EventRepository eventRepository,
                           OrganizerService organizerService) {
        this.categoryRepository = categoryRepository;
        this.eventRepository = eventRepository;
        this.organizerService = organizerService;
    }

    public List<CategoryResponse> getAll() {
        return categoryRepository.findAll().stream()
                .map(this::toResponse)
                .toList();
    }

    public EventCategory findById(Long id) {
        return categoryRepository.findById(id)
                .orElseThrow(() -> ApiException.notFound("Event category not found."));
    }

    @Transactional
    public CategoryResponse create(Long userId, CategoryRequest req) {
        String name = req.name().trim();
        if (categoryRepository.existsByNameIgnoreCase(name)) {
            throw ApiException.conflict("Category '" + name + "' already exists.");
        }
        Organizer organizer = organizerService.getByUserId(userId);
        EventCategory category = new EventCategory();
        category.setName(name);
        category.setDescription(req.description() != null ? req.description().trim() : null);
        category.setColorHex(req.colorHex() != null && !req.colorHex().isBlank() ? req.colorHex().trim() : "#4F46E5");
        category.setIconName(req.iconName() != null && !req.iconName().isBlank() ? req.iconName().trim() : "Calendar");
        category.setCreatedBy(organizer);
        return toResponse(categoryRepository.save(category));
    }

    @Transactional
    public CategoryResponse update(Long id, CategoryRequest req) {
        EventCategory category = findById(id);
        String newName = req.name().trim();
        if (!category.getName().equalsIgnoreCase(newName) && categoryRepository.existsByNameIgnoreCase(newName)) {
            throw ApiException.conflict("Category '" + newName + "' already exists.");
        }
        category.setName(newName);
        category.setDescription(req.description() != null ? req.description().trim() : null);
        if (req.colorHex() != null && !req.colorHex().isBlank()) category.setColorHex(req.colorHex().trim());
        if (req.iconName() != null && !req.iconName().isBlank()) category.setIconName(req.iconName().trim());
        return toResponse(categoryRepository.save(category));
    }

    @Transactional
    public void delete(Long id) {
        EventCategory category = findById(id);
        long count = eventRepository.countByCategoryId(id);
        if (count > 0) {
            throw ApiException.conflict("Cannot delete category '" + category.getName() +
                    "' because " + count + " event(s) use it. Reassign those events first.");
        }
        categoryRepository.delete(category);
    }

    public CategoryResponse toResponse(EventCategory c) {
        return new CategoryResponse(
                c.getId(),
                c.getName(),
                c.getDescription(),
                c.getColorHex(),
                c.getIconName(),
                eventRepository.countByCategoryId(c.getId()),
                c.getCreatedAt()
        );
    }
}
