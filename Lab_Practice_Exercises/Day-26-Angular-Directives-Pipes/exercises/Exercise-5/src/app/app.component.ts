import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { DecimalPipe, UpperCasePipe } from '@angular/common';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [FormsModule, UpperCasePipe, DecimalPipe],
  template: `
    <main style="max-width:760px;margin:2rem auto;background:#fff;padding:1.75rem;border-radius:12px;">
      <h1>Student List with Department Filtering</h1>
      <select [(ngModel)]="selectedDept" style="padding:8px;border-radius:8px;">
        @for (d of departments; track d) {
          <option [value]="d">{{ d }}</option>
        }
      </select>
      <table>
        <thead><tr><th>ID</th><th>Name</th><th>Department</th><th>Marks</th></tr></thead>
        <tbody>
          @for (s of filteredStudents; track s.id) {
            <tr>
              <td>{{ s.id }}</td>
              <td>{{ s.name | uppercase }}</td>
              <td>{{ s.department }}</td>
              <td>{{ s.marks | number:'1.1-1' }}%</td>
            </tr>
          } @empty {
            <tr><td colspan="4">No students in this department.</td></tr>
          }
        </tbody>
      </table>
    </main>
  `
})
export class AppComponent {
  selectedDept = 'All';
  students = [
    { id: 1, name: 'Aarav Sharma', department: 'Computer Science', marks: 88.5 },
    { id: 2, name: 'Priya Nair', department: 'Electronics', marks: 92.0 },
    { id: 3, name: 'Rohan Verma', department: 'Information Technology', marks: 76.0 },
    { id: 4, name: 'Ananya Iyer', department: 'Data Science', marks: 95.5 },
    { id: 5, name: 'Karthik Reddy', department: 'Mechanical', marks: 64.0 }
  ];

  get departments(): string[] {
    return ['All', ...new Set(this.students.map((s) => s.department))];
  }

  get filteredStudents() {
    if (this.selectedDept === 'All') return this.students;
    return this.students.filter((s) => s.department === this.selectedDept);
  }
}
