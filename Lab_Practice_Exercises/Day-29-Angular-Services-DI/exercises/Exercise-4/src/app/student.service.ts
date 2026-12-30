import { Injectable } from '@angular/core';

export interface Student {
  studentId: number;
  studentName: string;
  department: string;
  email: string;
  marks: number;
}

@Injectable({ providedIn: 'root' })
export class StudentService {
  private nextId = 6;
  private students: Student[] = [
    { studentId: 1, studentName: 'Aarav Sharma', department: 'Computer Science', email: 'aarav.sharma@college.edu', marks: 88.5 },
    { studentId: 2, studentName: 'Priya Nair', department: 'Electronics', email: 'priya.nair@college.edu', marks: 92.0 },
    { studentId: 3, studentName: 'Rohan Verma', department: 'Information Technology', email: 'rohan.verma@college.edu', marks: 76.0 },
    { studentId: 4, studentName: 'Ananya Iyer', department: 'Data Science', email: 'ananya.iyer@college.edu', marks: 95.5 },
    { studentId: 5, studentName: 'Karthik Reddy', department: 'Mechanical', email: 'karthik.reddy@college.edu', marks: 64.0 }
  ];

  getStudents(): Student[] {
    return [...this.students];
  }

  getStudentById(id: number): Student | undefined {
    return this.students.find((s) => s.studentId === id);
  }

  addStudent(student: Omit<Student, 'studentId'>): Student {
    const created: Student = { ...student, studentId: this.nextId++ };
    this.students.push(created);
    return created;
  }

  updateStudent(updated: Student): boolean {
    const idx = this.students.findIndex((s) => s.studentId === updated.studentId);
    if (idx === -1) return false;
    this.students[idx] = { ...updated };
    return true;
  }

  deleteStudent(id: number): void {
    this.students = this.students.filter((s) => s.studentId !== id);
  }
}
