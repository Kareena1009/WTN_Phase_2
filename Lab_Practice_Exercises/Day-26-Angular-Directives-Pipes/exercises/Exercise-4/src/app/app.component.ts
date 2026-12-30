import { Component } from '@angular/core';
import { CurrencyPipe, DatePipe, DecimalPipe, LowerCasePipe, UpperCasePipe } from '@angular/common';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [UpperCasePipe, LowerCasePipe, DatePipe, CurrencyPipe, DecimalPipe],
  template: `
    <main style="max-width:620px;margin:2rem auto;background:#fff;padding:1.75rem;border-radius:12px;">
      <h1>Built-in Angular Pipes</h1>
      <p><strong>UpperCasePipe:</strong> {{ student.name | uppercase }}</p>
      <p><strong>LowerCasePipe:</strong> {{ student.email | lowercase }}</p>
      <p><strong>DatePipe (mediumDate):</strong> {{ student.enrolledOn | date:'mediumDate' }}</p>
      <p><strong>CurrencyPipe (INR):</strong> {{ student.tuitionFee | currency:'INR':'symbol':'1.0-0' }}</p>
      <p><strong>DecimalPipe (1.2-2):</strong> {{ student.marks | number:'1.2-2' }}%</p>
    </main>
  `
})
export class AppComponent {
  student = {
    name: 'Ananya Iyer',
    email: 'ANANYA.IYER@COLLEGE.EDU',
    enrolledOn: new Date(2024, 7, 15),
    tuitionFee: 85000,
    marks: 95.5
  };
}
