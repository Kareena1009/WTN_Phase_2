import { Component } from '@angular/core';
import { Student, StudentCardComponent } from './student-card.component';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [StudentCardComponent],
  template: `
    <main style="max-width:960px;margin:0 auto;">
      <h1>Student Directory (Parent Rendering Multiple StudentCards)</h1>
      @if (selectedStudent) {
        <div style="background:#eef2ff;padding:1rem;border-radius:10px;margin-bottom:1rem;">
          Selected: <strong>{{ selectedStudent.studentName }}</strong> ({{ selectedStudent.email }}) — {{ selectedStudent.marks }}%
        </div>
      }
      <section class="grid">
        @for (s of students; track s.studentId) {
          <app-student-card
            [student]="s"
            [isSelected]="selectedStudent?.studentId === s.studentId"
            (selectStudent)="selectedStudent = $event" />
        }
      </section>
    </main>
  `
})
export class AppComponent {
  selectedStudent: Student | null = null;
  students: Student[] = [
    { studentId: 1, studentName: 'Aarav Sharma', department: 'Computer Science', email: 'aarav.sharma@college.edu', marks: 88.5 },
    { studentId: 2, studentName: 'Priya Nair', department: 'Electronics', email: 'priya.nair@college.edu', marks: 92.0 },
    { studentId: 3, studentName: 'Rohan Verma', department: 'Information Technology', email: 'rohan.verma@college.edu', marks: 76.0 },
    { studentId: 4, studentName: 'Ananya Iyer', department: 'Data Science', email: 'ananya.iyer@college.edu', marks: 95.5 },
    { studentId: 5, studentName: 'Karthik Reddy', department: 'Mechanical', email: 'karthik.reddy@college.edu', marks: 64.0 }
  ];
}
