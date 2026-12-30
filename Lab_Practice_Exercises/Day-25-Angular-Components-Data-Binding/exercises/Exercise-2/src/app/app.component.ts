import { Component } from '@angular/core';

@Component({
  selector: 'app-root',
  standalone: true,
  template: `
    <main style="max-width:520px;margin:2rem auto;background:#fff;padding:1.5rem;border-radius:12px;">
      <h1>Interpolation Demo</h1>
      <p><strong>Student:</strong> {{ studentName }}</p>
      <p><strong>Department:</strong> {{ department.toUpperCase() }}</p>
      <p><strong>Score + Bonus:</strong> {{ marks }} + 2 = {{ marks + 2 }}</p>
      <p><strong>Grade:</strong> {{ getGrade(marks) }}</p>
      <p><strong>Status:</strong> {{ marks >= 50 ? 'PASS' : 'FAIL' }}</p>
    </main>
  `
})
export class AppComponent {
  studentName = 'Priya Nair';
  department = 'Electronics';
  marks = 92.0;

  getGrade(score: number): string {
    return score >= 90 ? 'A+' : score >= 80 ? 'A' : 'B';
  }
}
