import { Component, OnInit, inject } from '@angular/core';
import { HttpClient, HttpErrorResponse, provideHttpClient } from '@angular/common/http';
import { bootstrapApplication } from '@angular/platform-browser';
import { catchError, finalize, of } from 'rxjs';

interface Student {
  studentId: number;
  studentName: string;
  department: string;
  email: string;
  marks: number;
}

@Component({
  selector: 'app-root',
  standalone: true,
  template: `
    <main class="card">
      <h1>HttpClient Loading & Error Handling</h1>
      <button (click)="fetchStudents()">Reload from Spring Boot API</button>

      @if (loading) {
        <p class="loading">Loading student records from http://localhost:8080/api/students ...</p>
      }
      @if (errorMessage) {
        <div class="error">
          <strong>Error:</strong> {{ errorMessage }}
        </div>
      }
      @if (!loading && !errorMessage) {
        <ul>
          @for (s of students; track s.studentId) {
            <li>{{ s.studentName }} — {{ s.department }} ({{ s.marks }}%)</li>
          }
        </ul>
      }
    </main>
  `
})
export class AppComponent implements OnInit {
  private readonly http = inject(HttpClient);
  students: Student[] = [];
  loading = false;
  errorMessage = '';

  ngOnInit(): void {
    this.fetchStudents();
  }

  fetchStudents(): void {
    this.loading = true;
    this.errorMessage = '';

    this.http.get<Student[]>('http://localhost:8080/api/students')
      .pipe(
        catchError((err: HttpErrorResponse) => {
          this.errorMessage = err.status === 0
            ? 'Cannot connect to Spring Boot backend on port 8080.'
            : `HTTP ${err.status}: ${err.message}`;
          return of([]);
        }),
        finalize(() => { this.loading = false; })
      )
      .subscribe((data) => { this.students = data; });
  }
}

bootstrapApplication(AppComponent, { providers: [provideHttpClient()] }).catch(console.error);
