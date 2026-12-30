package com.wtn.monolith.marks;

import jakarta.validation.Valid;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/marks")
public class MarksController {

    private final MarksService marksService;

    public MarksController(MarksService marksService) {
        this.marksService = marksService;
    }

    @GetMapping
    public ResponseEntity<List<Marks>> getAll(
            @RequestParam(required = false) Long studentId,
            @RequestParam(required = false) Long courseId) {
        if (studentId != null) {
            return ResponseEntity.ok(marksService.getMarksByStudent(studentId));
        }
        if (courseId != null) {
            return ResponseEntity.ok(marksService.getMarksByCourse(courseId));
        }
        return ResponseEntity.ok(marksService.getAllMarks());
    }

    @GetMapping("/{id}")
    public ResponseEntity<Marks> getById(@PathVariable Long id) {
        return ResponseEntity.ok(marksService.getMarksById(id));
    }

    @PostMapping
    public ResponseEntity<Marks> create(@Valid @RequestBody Marks marks) {
        return ResponseEntity.status(HttpStatus.CREATED)
                .body(marksService.createMarks(marks));
    }

    @PutMapping("/{id}")
    public ResponseEntity<Marks> update(@PathVariable Long id,
                                        @Valid @RequestBody Marks marks) {
        return ResponseEntity.ok(marksService.updateMarks(id, marks));
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<Void> delete(@PathVariable Long id) {
        marksService.deleteMarks(id);
        return ResponseEntity.noContent().build();
    }
}
