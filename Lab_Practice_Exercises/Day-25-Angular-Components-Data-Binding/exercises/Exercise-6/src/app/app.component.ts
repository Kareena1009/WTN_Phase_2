import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [FormsModule],
  template: `
    <main style="max-width:600px;margin:2rem auto;background:#fff;padding:2rem;border-radius:12px;box-shadow:0 2px 10px rgba(0,0,0,0.06);">
      <div style="display:flex;justify-content:space-between;align-items:center;">
        <h1>Student Profile</h1>
        <button (click)="editMode = !editMode">{{ editMode ? 'Done Editing' : 'Edit Profile' }}</button>
      </div>
      <p><strong>ID:</strong> #{{ student.studentId }} | <strong>Grade:</strong> {{ grade }}</p>
      <p><strong>Name:</strong> {{ student.studentName }}</p>
      <p><strong>Department:</strong> {{ student.department }}</p>
      <p><strong>Email:</strong> {{ student.email }}</p>
      <p><strong>Marks:</strong> {{ student.marks }}% <progress [value]="student.marks" [max]="100"></progress></p>

      @if (editMode) {
        <hr />
        <div style="display:flex;flex-direction:column;gap:8px;margin-top:12px;">
          <input [(ngModel)]="student.studentName" placeholder="Name" />
          <input [(ngModel)]="student.department" placeholder="Department" />
          <input [(ngModel)]="student.email" placeholder="Email" />
          <input type="range" min="0" max="100" [(ngModel)]="student.marks" />
        </div>
      }
    </main>
  `
})
export class AppComponent {
  editMode = false;
  student = {
    studentId: 101,
    studentName: 'Aarav Sharma',
    department: 'Computer Science',
    email: 'aarav.sharma@college.edu',
    marks: 88.5
  };

  get grade(): string {
    return this.student.marks >= 90 ? 'A+' : this.student.marks >= 80 ? 'A' : this.student.marks >= 70 ? 'B' : 'C';
  }
}
