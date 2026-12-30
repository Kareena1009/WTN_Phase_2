package com.wtn.kafka.display.store;

import com.wtn.kafka.display.event.ReceivedEventRecord;
import org.springframework.stereotype.Component;

import java.util.List;
import java.util.concurrent.CopyOnWriteArrayList;

@Component
public class ReceivedEventStore {

    private final List<ReceivedEventRecord> events = new CopyOnWriteArrayList<>();

    public void add(ReceivedEventRecord record) {
        events.add(record);
    }

    public List<ReceivedEventRecord> getAll() {
        return List.copyOf(events);
    }

    public int count() {
        return events.size();
    }

    public void clear() {
        events.clear();
    }
}
