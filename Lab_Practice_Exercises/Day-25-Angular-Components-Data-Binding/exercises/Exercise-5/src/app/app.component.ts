import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [FormsModule],
  template: `
    <main style="max-width:520px;margin:2rem auto;background:#fff;padding:1.5rem;border-radius:12px;">
      <h1>Two-Way Binding ([(ngModel)])</h1>
      <div style="display:flex;flex-direction:column;gap:10px;">
        <input [(ngModel)]="studentName" placeholder="Student Name" />
        <input [(ngModel)]="department" placeholder="Department" />
        <input type="number" [(ngModel)]="marks" min="0" max="100" />
      </div>
      <div style="margin-top:16px;padding:12px;background:#eef2ff;border-radius:8px;">
        <strong>Live Sync:</strong> {{ studentName }} — {{ department }} ({{ marks }}%)
      </div>
    </main>
  `
})
export class AppComponent {
  studentName = 'Karthik Reddy';
  department = 'Mechanical';
  marks = 64;
}
