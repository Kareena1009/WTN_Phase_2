package com.wtn.monolith.marks;

import com.wtn.monolith.course.Course;
import com.wtn.monolith.course.CourseService;
import com.wtn.monolith.exception.ResourceNotFoundException;
import com.wtn.monolith.student.Student;
import com.wtn.monolith.student.StudentService;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
public class MarksService {

    private final MarksRepository marksRepository;
    // Direct in-process coupling to Student and Course modules
    private final StudentService studentService;
    private final CourseService courseService;

    public MarksService(MarksRepository marksRepository,
                        StudentService studentService,
                        CourseService courseService) {
        this.marksRepository = marksRepository;
        this.studentService = studentService;
        this.courseService = courseService;
    }

    public List<Marks> getAllMarks() {
        return marksRepository.findAll();
    }

    public Marks getMarksById(Long id) {
        return marksRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Marks record not found with id: " + id));
    }

    public List<Marks> getMarksByStudent(Long studentId) {
        return marksRepository.findByStudent_StudentId(studentId);
    }

    public List<Marks> getMarksByCourse(Long courseId) {
        return marksRepository.findByCourse_CourseId(courseId);
    }

    public Marks createMarks(Marks marks) {
        if (marks.getStudent() == null || marks.getStudent().getStudentId() == null) {
            throw new IllegalArgumentException("Valid student.studentId is required");
        }
        if (marks.getCourse() == null || marks.getCourse().getCourseId() == null) {
            throw new IllegalArgumentException("Valid course.courseId is required");
        }
        Student student = studentService.getStudentById(marks.getStudent().getStudentId());
        Course course = courseService.getCourseById(marks.getCourse().getCourseId());
        marks.setStudent(student);
        marks.setCourse(course);
        marks.setGrade(calculateGrade(marks.getScore()));
        return marksRepository.save(marks);
    }

    public Marks updateMarks(Long id, Marks updated) {
        Marks existing = getMarksById(id);
        existing.setScore(updated.getScore());
        existing.setSemester(updated.getSemester());
        existing.setGrade(calculateGrade(updated.getScore()));
        return marksRepository.save(existing);
    }

    public void deleteMarks(Long id) {
        Marks existing = getMarksById(id);
        marksRepository.delete(existing);
    }

    private String calculateGrade(Double score) {
        if (score >= 90.0) return "A+";
        if (score >= 80.0) return "A";
        if (score >= 70.0) return "B+";
        if (score >= 60.0) return "B";
        if (score >= 50.0) return "C";
        return "F";
    }
}
