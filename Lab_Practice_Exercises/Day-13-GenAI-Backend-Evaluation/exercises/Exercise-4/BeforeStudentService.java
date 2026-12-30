package com.wtn.day13.ex4;

import org.springframework.beans.factory.annotation.Autowired;
import java.util.List;
import java.util.Map;

/**
 * BEFORE: Service class with common anti-patterns for GenAI code review.
 * Issues:
 * 1. Field injection instead of constructor injection.
 * 2. Returning null instead of throwing domain exception.
 * 3. No @Transactional boundaries.
 * 4. Swallowing exceptions / System.out.println instead of SLF4J Logger.
 */
public class BeforeStudentService {

    @Autowired
    private Map<Long, String> studentStore;

    public String getStudent(Long id) {
        try {
            return studentStore.get(id);
        } catch (Exception e) {
            System.out.println("Error: " + e.getMessage());
            return null;
        }
    }

    public List<String> getAll() {
        return List.copyOf(studentStore.values());
    }
}
