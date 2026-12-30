import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable, catchError, of } from 'rxjs';
import { Student } from '../models/student.model';

@Injectable({ providedIn: 'root' })
export class StudentService {
  private readonly http = inject(HttpClient);
  private readonly apiUrl = 'http://localhost:8080/api/students';

  private demoStudents: Student[] = [
    { studentId: 1, studentName: 'Aarav Sharma', department: 'Computer Science', email: 'aarav.sharma@college.edu', marks: 88.5 },
    { studentId: 2, studentName: 'Priya Nair', department: 'Electronics', email: 'priya.nair@college.edu', marks: 92.0 },
    { studentId: 3, studentName: 'Rohan Verma', department: 'Information Technology', email: 'rohan.verma@college.edu', marks: 76.0 },
    { studentId: 4, studentName: 'Ananya Iyer', department: 'Data Science', email: 'ananya.iyer@college.edu', marks: 95.5 },
    { studentId: 5, studentName: 'Karthik Reddy', department: 'Mechanical', email: 'karthik.reddy@college.edu', marks: 64.0 }
  ];

  usingDemoFallback = false;

  getStudents(): Observable<Student[]> {
    return this.http.get<Student[]>(this.apiUrl).pipe(
      catchError(() => {
        this.usingDemoFallback = true;
        return of([...this.demoStudents]);
      })
    );
  }

  addStudent(student: Student): Observable<Student> {
    if (this.usingDemoFallback) {
      const created = { ...student, studentId: Date.now() };
      this.demoStudents.push(created);
      return of(created);
    }
    return this.http.post<Student>(this.apiUrl, student);
  }

  updateStudent(id: number, student: Student): Observable<Student> {
    if (this.usingDemoFallback) {
      const updated = { ...student, studentId: id };
      this.demoStudents = this.demoStudents.map((s) => (s.studentId === id ? updated : s));
      return of(updated);
    }
    return this.http.put<Student>(`${this.apiUrl}/${id}`, student);
  }

  deleteStudent(id: number): Observable<void> {
    if (this.usingDemoFallback) {
      this.demoStudents = this.demoStudents.filter((s) => s.studentId !== id);
      return of(void 0);
    }
    return this.http.delete<void>(`${this.apiUrl}/${id}`);
  }
}
