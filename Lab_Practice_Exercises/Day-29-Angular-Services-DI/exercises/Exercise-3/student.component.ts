import { Component, OnInit, inject } from '@angular/core';
import { Student, StudentService } from '../Exercise-2/student.service';

@Component({
  selector: 'app-student',
  standalone: true,
  template: `
    <h2>Students (Injected via DI)</h2>
    <ul>
      @for (s of students; track s.studentId) {
        <li>{{ s.studentName }} — {{ s.department }} ({{ s.marks }}%)</li>
      }
    </ul>
  `
})
export class StudentComponent implements OnInit {
  // Modern Angular inject() function (equivalent to constructor(private studentService: StudentService))
  private readonly studentService = inject(StudentService);
  students: Student[] = [];

  ngOnInit(): void {
    this.students = this.studentService.getStudents();
  }
}
