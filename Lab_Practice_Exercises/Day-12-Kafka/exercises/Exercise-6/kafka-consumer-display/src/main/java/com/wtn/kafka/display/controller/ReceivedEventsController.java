package com.wtn.kafka.display.controller;

import com.wtn.kafka.display.event.ReceivedEventRecord;
import com.wtn.kafka.display.store.ReceivedEventStore;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.DeleteMapping;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import java.util.List;
import java.util.Map;

@RestController
@RequestMapping("/api/events/received")
public class ReceivedEventsController {

    private final ReceivedEventStore store;

    public ReceivedEventsController(ReceivedEventStore store) {
        this.store = store;
    }

    @GetMapping
    public ResponseEntity<List<ReceivedEventRecord>> getReceivedEvents() {
        return ResponseEntity.ok(store.getAll());
    }

    @GetMapping("/count")
    public ResponseEntity<Map<String, Integer>> getCount() {
        return ResponseEntity.ok(Map.of("count", store.count()));
    }

    @DeleteMapping
    public ResponseEntity<Map<String, String>> clear() {
        store.clear();
        return ResponseEntity.ok(Map.of("status", "CLEARED"));
    }
}
