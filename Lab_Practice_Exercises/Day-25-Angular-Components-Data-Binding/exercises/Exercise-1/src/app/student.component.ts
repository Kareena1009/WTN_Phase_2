import { Component } from '@angular/core';

@Component({
  selector: 'app-student',
  standalone: true,
  template: `
    <section style="background:#fff;padding:1.5rem;border-radius:12px;max-width:420px;box-shadow:0 2px 10px rgba(0,0,0,0.06);">
      <h2>{{ student.studentName }}</h2>
      <p><strong>ID:</strong> {{ student.studentId }}</p>
      <p><strong>Department:</strong> {{ student.department }}</p>
      <p><strong>Email:</strong> {{ student.email }}</p>
      <p><strong>Marks:</strong> {{ student.marks }}%</p>
    </section>
  `
})
export class StudentComponent {
  student = {
    studentId: 101,
    studentName: 'Aarav Sharma',
    department: 'Computer Science',
    email: 'aarav.sharma@college.edu',
    marks: 88.5
  };
}
