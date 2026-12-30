import { Component } from '@angular/core';

@Component({
  selector: 'app-root',
  standalone: true,
  template: `
    <main style="max-width:680px;margin:2rem auto;background:#fff;padding:1.5rem;border-radius:12px;">
      <h1>Angular 18 Control Flow (@if, @for, @switch)</h1>
      <button (click)="showList = !showList">{{ showList ? 'Hide' : 'Show' }} Students</button>

      @if (showList) {
        <ul>
          @for (s of students; track s.id) {
            <li>
              <strong>{{ s.name }}</strong> ({{ s.department }}) —
              @switch (s.grade) {
                @case ('A+') { <span style="color:#15803d;">Distinction (A+)</span> }
                @case ('A') { <span style="color:#2563eb;">First Class (A)</span> }
                @default { <span style="color:#64748b;">Standard ({{ s.grade }})</span> }
              }
            </li>
          } @empty {
            <li>No students available.</li>
          }
        </ul>
      } @else {
        <p>Student list is currently hidden.</p>
      }
    </main>
  `
})
export class AppComponent {
  showList = true;
  students = [
    { id: 1, name: 'Aarav Sharma', department: 'Computer Science', grade: 'A' },
    { id: 2, name: 'Priya Nair', department: 'Electronics', grade: 'A+' },
    { id: 3, name: 'Rohan Verma', department: 'Information Technology', grade: 'B' },
    { id: 4, name: 'Ananya Iyer', department: 'Data Science', grade: 'A+' },
    { id: 5, name: 'Karthik Reddy', department: 'Mechanical', grade: 'C' }
  ];
}
