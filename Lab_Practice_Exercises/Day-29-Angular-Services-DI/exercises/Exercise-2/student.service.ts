import { Injectable } from '@angular/core';

export interface Student {
  studentId: number;
  studentName: string;
  department: string;
  email: string;
  marks: number;
}

/**
 * Student data moved out of StudentComponent into StudentService
 * so multiple components can share a single source of truth.
 */
@Injectable({ providedIn: 'root' })
export class StudentService {
  private readonly students: Student[] = [
    { studentId: 1, studentName: 'Aarav Sharma', department: 'Computer Science', email: 'aarav.sharma@college.edu', marks: 88.5 },
    { studentId: 2, studentName: 'Priya Nair', department: 'Electronics', email: 'priya.nair@college.edu', marks: 92.0 },
    { studentId: 3, studentName: 'Rohan Verma', department: 'Information Technology', email: 'rohan.verma@college.edu', marks: 76.0 },
    { studentId: 4, studentName: 'Ananya Iyer', department: 'Data Science', email: 'ananya.iyer@college.edu', marks: 95.5 },
    { studentId: 5, studentName: 'Karthik Reddy', department: 'Mechanical', email: 'karthik.reddy@college.edu', marks: 64.0 }
  ];

  getStudents(): Student[] {
    return this.students;
  }
}
