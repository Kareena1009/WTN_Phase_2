import { Component, EventEmitter, Input, Output } from '@angular/core';

export interface Student {
  studentId: number;
  studentName: string;
  department: string;
  email: string;
  marks: number;
}

@Component({
  selector: 'app-student-card',
  standalone: true,
  template: `
    <article
      (click)="selectStudent.emit(student)"
      [style.border-color]="isSelected ? '#4f46e5' : '#e2e8f0'"
      style="background:#fff;padding:1.25rem;border-radius:10px;border:2px solid;cursor:pointer;">
      <small>#{{ student.studentId }}</small>
      <h3 style="margin:4px 0;">{{ student.studentName }}</h3>
      <p style="color:#4f46e5;margin:0 0 8px;">{{ student.department }}</p>
      <strong>Marks: {{ student.marks }}%</strong>
    </article>
  `
})
export class StudentCardComponent {
  @Input({ required: true }) student!: Student;
  @Input() isSelected = false;
  @Output() selectStudent = new EventEmitter<Student>();
}
