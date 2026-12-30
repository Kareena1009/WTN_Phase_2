export class Student {
  constructor(
    public readonly id: number,
    public name: string,
    public department: string,
    public email: string,
    public marks: number
  ) {}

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

  public toTableRow(): {
    ID: number;
    Name: string;
    Department: string;
    Email: string;
    Marks: number;
    Grade: string;
    Status: string;
  } {
    return {
      ID: this.id,
      Name: this.name,
      Department: this.department,
      Email: this.email,
      Marks: this.marks,
      Grade: this.calculateGrade(),
      Status: this.isPassed() ? "PASS" : "FAIL",
    };
  }
}
