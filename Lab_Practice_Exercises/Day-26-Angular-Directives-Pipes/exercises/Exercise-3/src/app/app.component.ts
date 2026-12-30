import { Component } from '@angular/core';
import { NgClass, NgStyle } from '@angular/common';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [NgClass, NgStyle],
  template: `
    <main style="max-width:680px;margin:2rem auto;background:#fff;padding:1.5rem;border-radius:12px;">
      <h1>Attribute Directives (ngClass & ngStyle)</h1>
      @for (s of students; track s.name) {
        <div style="display:flex;justify-content:space-between;align-items:center;padding:10px 0;border-bottom:1px solid #e2e8f0;">
          <span [ngStyle]="{ 'font-weight': s.marks >= 90 ? '700' : '400', 'color': s.marks >= 90 ? '#4f46e5' : '#1e293b' }">
            {{ s.name }}
          </span>
          <span class="badge" [ngClass]="{ 'high': s.marks >= 85, 'avg': s.marks < 85 }">
            {{ s.marks }}%
          </span>
        </div>
      }
    </main>
  `
})
export class AppComponent {
  students = [
    { name: 'Aarav Sharma', marks: 88.5 },
    { name: 'Priya Nair', marks: 92.0 },
    { name: 'Rohan Verma', marks: 76.0 },
    { name: 'Ananya Iyer', marks: 95.5 },
    { name: 'Karthik Reddy', marks: 64.0 }
  ];
}
