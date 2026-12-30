import { Person } from "./person";

export class Faculty extends Person {
  public department: string;
  public designation: string;

  constructor(
    id: number,
    name: string,
    email: string,
    department: string,
    designation: string
  ) {
    super(id, name, email);
    this.department = department;
    this.designation = designation;
  }

  public override getRole(): string {
    return "Faculty";
  }

  public override introduce(): string {
    return `${super.introduce()} | ${this.designation}, ${this.department}`;
  }
}
