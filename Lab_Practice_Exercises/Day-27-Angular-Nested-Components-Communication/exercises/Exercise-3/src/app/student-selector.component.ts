import { Component, EventEmitter, Output } from '@angular/core';

@Component({
  selector: 'app-student-selector',
  standalone: true,
  template: `
    <div style="display:flex;gap:8px;flex-wrap:wrap;">
      @for (s of students; track s) {
        <button (click)="studentSelected.emit(s)" style="padding:8px 12px;border-radius:8px;border:1px solid #cbd5e1;cursor:pointer;">
          Select {{ s }}
        </button>
      }
    </div>
  `
})
export class StudentSelectorComponent {
  students = ['Aarav Sharma', 'Priya Nair', 'Ananya Iyer'];
  @Output() studentSelected = new EventEmitter<string>();
}
