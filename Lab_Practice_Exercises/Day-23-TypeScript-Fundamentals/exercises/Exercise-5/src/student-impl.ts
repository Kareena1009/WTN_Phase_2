import { ICourse, IGradable, IStudent } from "./interfaces";

export class StudentRecord implements IStudent, IGradable {
  public readonly id: number;
  public name: string;
  public department: string;
  public email: string;
  public marks: number;
  public scholarshipAmount?: number;
  public enrolledCourses: ICourse[] = [];

  constructor(student: IStudent) {
    this.id = student.id;
    this.name = student.name;
    this.department = student.department;
    this.email = student.email;
    this.marks = student.marks;
    this.scholarshipAmount = student.scholarshipAmount;
  }

  public enroll(course: ICourse): void {
    this.enrolledCourses.push(course);
  }

  public calculateGrade(): string {
    if (this.marks >= 90) return "A+";
    if (this.marks >= 80) return "A";
    if (this.marks >= 70) return "B";
    if (this.marks >= 60) return "C";
    if (this.marks >= 40) return "D";
    return "F";
  }

  public isPassed(): boolean {
    return this.marks >= 40;
  }

  public formatSummary(): string {
    const scholarship = this.scholarshipAmount
      ? ` | Scholarship: $${this.scholarshipAmount}`
      : "";
    return `[#${this.id}] ${this.name} (${this.department}) - ${this.marks}% | Grade: ${this.calculateGrade()} | Passed: ${this.isPassed()}${scholarship}`;
  }
}
