export class Student {
  public readonly id: number;
  public name: string;
  public department: string;
  public email: string;
  private marks: number;
  private readonly passingThreshold: number = 40;

  constructor(
    id: number,
    name: string,
    department: string,
    email: string,
    marks: number
  ) {
    if (marks < 0 || marks > 100) {
      throw new Error(`Invalid marks (${marks}). Must be between 0 and 100.`);
    }
    this.id = id;
    this.name = name;
    this.department = department;
    this.email = email;
    this.marks = marks;
  }

  public getMarks(): number {
    return this.marks;
  }

  public updateMarks(newMarks: number): void {
    if (newMarks < 0 || newMarks > 100) {
      throw new Error(
        `Cannot update marks for ${this.name}: ${newMarks} is outside [0, 100].`
      );
    }
    this.marks = newMarks;
  }

  public isPassed(): boolean {
    return this.marks >= this.passingThreshold;
  }

  public calculateGrade(): string {
    if (this.marks >= 90) return "A+";
    if (this.marks >= 80) return "A";
    if (this.marks >= 70) return "B";
    if (this.marks >= 60) return "C";
    if (this.marks >= 40) return "D";
    return "F";
  }

  public getDetails(): string {
    const status = this.isPassed() ? "PASS" : "FAIL";
    return `[#${this.id}] ${this.name} | ${this.department} | ${this.email} | Marks: ${this.marks.toFixed(1)} | Grade: ${this.calculateGrade()} | ${status}`;
  }
}
