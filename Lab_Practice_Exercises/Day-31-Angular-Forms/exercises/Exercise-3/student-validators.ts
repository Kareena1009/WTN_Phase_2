import { Validators } from '@angular/forms';

/**
 * Exercise 3: Declarative Validators for Student Registration
 * - Required
 * - MinLength
 * - Email
 * - Pattern (Roll Number e.g. CS2024001)
 * - Min and Max (Marks 0 - 100)
 */
export const STUDENT_VALIDATORS = {
  studentName: [Validators.required, Validators.minLength(3)],
  rollNumber: [Validators.required, Validators.pattern(/^[A-Z]{2}\d{7}$/)],
  department: [Validators.required],
  email: [Validators.required, Validators.email],
  marks: [Validators.required, Validators.min(0), Validators.max(100)]
};
