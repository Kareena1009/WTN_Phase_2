import { Component, inject } from '@angular/core';
import { FormBuilder, ReactiveFormsModule } from '@angular/forms';

@Component({
  selector: 'app-reactive-student-form',
  standalone: true,
  imports: [ReactiveFormsModule],
  template: `
    <form [formGroup]="studentForm" (ngSubmit)="onSubmit()">
      <input formControlName="studentName" placeholder="Student Name" />
      <input formControlName="department" placeholder="Department" />
      <input formControlName="email" placeholder="Email" />
      <input type="number" formControlName="marks" placeholder="Marks" />
      <button type="submit">Register</button>
    </form>
  `
})
export class ReactiveStudentFormComponent {
  private readonly fb = inject(FormBuilder);

  studentForm = this.fb.group({
    studentName: ['Aarav Sharma'],
    department: ['Computer Science'],
    email: ['aarav.sharma@college.edu'],
    marks: [88.5]
  });

  onSubmit(): void {
    console.log('Reactive Form Value:', this.studentForm.value);
  }
}
