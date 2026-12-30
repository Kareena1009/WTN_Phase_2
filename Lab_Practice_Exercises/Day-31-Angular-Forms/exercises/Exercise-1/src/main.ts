import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { bootstrapApplication } from '@angular/platform-browser';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [FormsModule],
  template: `
    <main class="card">
      <h1>Template-Driven Student Form</h1>
      <form #studentForm="ngForm" (ngSubmit)="onSubmit()">
        <input name="studentName" [(ngModel)]="model.studentName" required placeholder="Student Name" />
        <input name="department" [(ngModel)]="model.department" required placeholder="Department" />
        <input name="email" type="email" [(ngModel)]="model.email" required email placeholder="Email" />
        <input name="marks" type="number" [(ngModel)]="model.marks" required min="0" max="100" placeholder="Marks" />
        <button type="submit" [disabled]="studentForm.invalid">Submit</button>
      </form>
      @if (submitted) {
        <p style="color:#15803d;margin-top:12px;">Submitted: {{ model.studentName }} ({{ model.marks }}%)</p>
      }
    </main>
  `
})
export class AppComponent {
  submitted = false;
  model = { studentName: '', department: 'Computer Science', email: '', marks: 85 };

  onSubmit(): void {
    this.submitted = true;
  }
}

bootstrapApplication(AppComponent).catch(console.error);
