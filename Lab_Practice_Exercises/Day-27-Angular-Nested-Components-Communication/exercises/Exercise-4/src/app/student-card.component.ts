import { Component, EventEmitter, Input, Output } from '@angular/core';

export interface Student {
  studentId: number;
  studentName: string;
  department: string;
  marks: number;
}

@Component({
  selector: 'app-student-card',
  standalone: true,
  template: `
    <article style="background:#fff;padding:1.25rem;border-radius:10px;border:2px solid #e2e8f0;max-width:300px;">
      <small>#{{ student.studentId }}</small>
      <h3 style="margin:4px 0;">{{ student.studentName }}</h3>
      <p style="color:#4f46e5;margin:0 0 12px;">{{ student.department }}</p>
      <p>Marks: <strong>{{ student.marks }}%</strong></p>
      <button (click)="selected.emit(student)" style="padding:6px 12px;background:#4f46e5;color:#fff;border:none;border-radius:6px;cursor:pointer;">
        View Details
      </button>
    </article>
  `
})
export class StudentCardComponent {
  @Input({ required: true }) student!: Student;
  @Output() selected = new EventEmitter<Student>();
}
