import { Person } from "./person";

export class Student extends Person {
  public department: string;
  protected marks: number;

  constructor(
    id: number,
    name: string,
    email: string,
    department: string,
    marks: number
  ) {
    super(id, name, email);
    this.department = department;
    this.marks = marks;
  }

  public override getRole(): string {
    return "Student";
  }

  public getMarks(): number {
    return this.marks;
  }

  public override introduce(): string {
    return `${super.introduce()} | Dept: ${this.department} | Marks: ${this.marks.toFixed(1)}`;
  }
}
