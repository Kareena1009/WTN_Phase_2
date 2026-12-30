import { Component } from '@angular/core';
import { Student, StudentCardComponent } from './student-card.component';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [StudentCardComponent],
  template: `
    <app-student-card [student]="sample" (selected)="lastSelected = $event.studentName" />
    @if (lastSelected) {
      <p style="margin-top:12px;">Selected: <strong>{{ lastSelected }}</strong></p>
    }
  `
})
export class AppComponent {
  lastSelected = '';
  sample: Student = { studentId: 1, studentName: 'Aarav Sharma', department: 'Computer Science', marks: 88.5 };
}
