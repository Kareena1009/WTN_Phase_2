import { Component, OnInit } from '@angular/core';

@Component({
  selector: 'app-root',
  standalone: true,
  template: `
    <main style="max-width:600px;margin:2rem auto;background:#fff;padding:1.5rem;border-radius:12px;">
      <h1>ngOnInit() Student Loader</h1>
      @if (loading) {
        <p>Loading student records...</p>
      } @else {
        <ul>
          @for (s of students; track s.id) {
            <li><strong>{{ s.name }}</strong> — {{ s.department }} ({{ s.marks }}%)</li>
          }
        </ul>
      }
    </main>
  `
})
export class AppComponent implements OnInit {
  loading = true;
  students: Array<{ id: number; name: string; department: string; marks: number }> = [];

  ngOnInit(): void {
    setTimeout(() => {
      this.students = [
        { id: 1, name: 'Aarav Sharma', department: 'Computer Science', marks: 88.5 },
        { id: 2, name: 'Priya Nair', department: 'Electronics', marks: 92.0 },
        { id: 3, name: 'Ananya Iyer', department: 'Data Science', marks: 95.5 }
      ];
      this.loading = false;
    }, 600);
  }
}
