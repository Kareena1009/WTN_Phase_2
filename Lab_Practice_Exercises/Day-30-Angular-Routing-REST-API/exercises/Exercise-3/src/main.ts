import { Component, OnInit, inject } from '@angular/core';
import { ActivatedRoute, RouterLink, RouterLinkActive, RouterOutlet, Routes, provideRouter } from '@angular/router';
import { bootstrapApplication } from '@angular/platform-browser';

const STUDENTS = [
  { id: 1, name: 'Aarav Sharma', department: 'Computer Science', email: 'aarav.sharma@college.edu', marks: 88.5 },
  { id: 2, name: 'Priya Nair', department: 'Electronics', email: 'priya.nair@college.edu', marks: 92.0 },
  { id: 3, name: 'Ananya Iyer', department: 'Data Science', email: 'ananya.iyer@college.edu', marks: 95.5 }
];

@Component({
  standalone: true,
  template: `<div class="card"><h2>Home</h2><p>Navigate to Students to inspect dynamic /students/:id routes.</p></div>`
})
export class HomeComponent {}

@Component({
  standalone: true,
  imports: [RouterLink],
  template: `
    <div class="card">
      <h2>Students</h2>
      <ul>
        @for (s of students; track s.id) {
          <li><a [routerLink]="['/students', s.id]">{{ s.name }} ({{ s.department }})</a></li>
        }
      </ul>
    </div>
  `
})
export class StudentsComponent {
  students = STUDENTS;
}

@Component({
  standalone: true,
  imports: [RouterLink],
  template: `
    <div class="card">
      @if (student) {
        <h2>{{ student.name }}</h2>
        <p><strong>ID:</strong> {{ student.id }} | <strong>Department:</strong> {{ student.department }}</p>
        <p><strong>Email:</strong> {{ student.email }} | <strong>Marks:</strong> {{ student.marks }}%</p>
      } @else {
        <p>Student not found.</p>
      }
      <a routerLink="/students">← Back to Students</a>
    </div>
  `
})
export class StudentDetailComponent implements OnInit {
  private route = inject(ActivatedRoute);
  student: (typeof STUDENTS)[0] | undefined;

  ngOnInit(): void {
    const id = Number(this.route.snapshot.paramMap.get('id'));
    this.student = STUDENTS.find((s) => s.id === id);
  }
}

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [RouterLink, RouterLinkActive, RouterOutlet],
  template: `
    <nav class="nav">
      <a routerLink="/home" routerLinkActive="active">Home</a>
      <a routerLink="/students" routerLinkActive="active">Students</a>
    </nav>
    <router-outlet />
  `
})
export class AppComponent {}

const routes: Routes = [
  { path: '', redirectTo: 'home', pathMatch: 'full' },
  { path: 'home', component: HomeComponent },
  { path: 'students', component: StudentsComponent },
  { path: 'students/:id', component: StudentDetailComponent }
];

bootstrapApplication(AppComponent, { providers: [provideRouter(routes)] }).catch(console.error);
