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
  getServiceInfo(): string {
    return 'StudentService initialized as a root singleton.';
  }
}
