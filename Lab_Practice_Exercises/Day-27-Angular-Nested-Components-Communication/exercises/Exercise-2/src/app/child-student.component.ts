import { Component, Input } from '@angular/core';

@Component({
  selector: 'app-child-student',
  standalone: true,
  template: `
    <div style="background:#eef2ff;padding:1rem;border-radius:8px;margin-top:12px;">
      <h3>{{ studentName }}</h3>
      <p>Department: {{ department }} | Marks: {{ marks }}%</p>
    </div>
  `
})
export class ChildStudentComponent {
  @Input() studentName = '';
  @Input() department = '';
  @Input() marks = 0;
}
