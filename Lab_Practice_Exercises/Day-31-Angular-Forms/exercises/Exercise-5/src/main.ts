import { Component, inject } from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { HttpClient, HttpErrorResponse, provideHttpClient } from '@angular/common/http';
import { bootstrapApplication } from '@angular/platform-browser';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [ReactiveFormsModule],
  template: `
    <main class="card">
      <h1>Student Registration (Reactive + REST API)</h1>
      @if (successMsg) { <div class="ok">{{ successMsg }}</div> }
      @if (errorMsg) { <div class="api-err">{{ errorMsg }}</div> }

      <form [formGroup]="form" (ngSubmit)="submit()">
        <div class="field">
          <label>Student Name *</label>
          <input formControlName="studentName" placeholder="e.g. Aarav Sharma" />
          @if (f.studentName.invalid && f.studentName.touched) {
            <span class="err">
              @if (f.studentName.errors?.['required']) { Name is required. }
              @if (f.studentName.errors?.['minlength']) { Minimum 3 characters required. }
            </span>
          }
        </div>

        <div class="field">
          <label>Roll Number * (Pattern: CS2024001)</label>
          <input formControlName="rollNumber" placeholder="CS2024001" />
          @if (f.rollNumber.invalid && f.rollNumber.touched) {
            <span class="err">Must match 2 uppercase letters + 7 digits (e.g. CS2024001).</span>
          }
        </div>

        <div class="field">
          <label>Department *</label>
          <select formControlName="department">
            <option value="Computer Science">Computer Science</option>
            <option value="Electronics">Electronics</option>
            <option value="Data Science">Data Science</option>
          </select>
        </div>

        <div class="field">
          <label>Email *</label>
          <input type="email" formControlName="email" placeholder="aarav.sharma@college.edu" />
          @if (f.email.invalid && f.email.touched) {
            <span class="err">Enter a valid email address.</span>
          }
        </div>

        <div class="field">
          <label>Marks (0 - 100) *</label>
          <input type="number" formControlName="marks" />
          @if (f.marks.invalid && f.marks.touched) {
            <span class="err">Marks must be between 0 and 100.</span>
          }
        </div>

        <button type="submit" [disabled]="form.invalid || submitting">
          {{ submitting ? 'Submitting...' : 'Submit to Spring Boot API' }}
        </button>
      </form>
    </main>
  `
})
export class AppComponent {
  private readonly fb = inject(FormBuilder);
  private readonly http = inject(HttpClient);

  submitting = false;
  successMsg = '';
  errorMsg = '';

  form = this.fb.group({
    studentName: ['', [Validators.required, Validators.minLength(3)]],
    rollNumber: ['', [Validators.required, Validators.pattern(/^[A-Z]{2}\d{7}$/)]],
    department: ['Computer Science', [Validators.required]],
    email: ['', [Validators.required, Validators.email]],
    marks: [85, [Validators.required, Validators.min(0), Validators.max(100)]]
  });

  get f() { return this.form.controls; }

  submit(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitting = true;
    this.successMsg = '';
    this.errorMsg = '';

    this.http.post('http://localhost:8080/api/students', this.form.value).subscribe({
      next: () => {
        this.successMsg = 'Student registered successfully in Spring Boot API!';
        this.form.reset({ department: 'Computer Science', marks: 85 });
        this.submitting = false;
      },
      error: (err: HttpErrorResponse) => {
        this.errorMsg = err.status === 0
          ? 'Backend API offline on http://localhost:8080/api/students (form validation succeeded locally).'
          : `API Error ${err.status}: ${err.error?.message || err.message}`;
        this.submitting = false;
      }
    });
  }
}

bootstrapApplication(AppComponent, { providers: [provideHttpClient()] }).catch(console.error);
