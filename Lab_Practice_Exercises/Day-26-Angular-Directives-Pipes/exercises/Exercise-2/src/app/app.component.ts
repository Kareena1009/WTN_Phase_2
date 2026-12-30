import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [CommonModule],
  template: `
    <main style="max-width:680px;margin:2rem auto;background:#fff;padding:1.5rem;border-radius:12px;">
      <h1>Traditional Structural Directives (*ngIf, *ngFor, *ngSwitch)</h1>
      <button (click)="visible = !visible">{{ visible ? 'Hide' : 'Show' }}</button>

      <ul *ngIf="visible">
        <li *ngFor="let s of students; trackBy: trackById">
          {{ s.name }} —
          <span [ngSwitch]="s.dept">
            <strong *ngSwitchCase="'Computer Science'">CS Dept</strong>
            <strong *ngSwitchCase="'Electronics'">ECE Dept</strong>
            <strong *ngSwitchDefault>{{ s.dept }}</strong>
          </span>
        </li>
      </ul>
    </main>
  `
})
export class AppComponent {
  visible = true;
  students = [
    { id: 1, name: 'Aarav Sharma', dept: 'Computer Science' },
    { id: 2, name: 'Priya Nair', dept: 'Electronics' },
    { id: 3, name: 'Ananya Iyer', dept: 'Data Science' }
  ];

  trackById(_index: number, item: { id: number }): number {
    return item.id;
  }
}
