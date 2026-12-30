import { Student } from "./student";

export class HonorsStudent extends Student {
  public thesisTitle: string;
  public scholarshipAmount: number;

  constructor(
    id: number,
    name: string,
    email: string,
    department: string,
    marks: number,
    thesisTitle: string,
    scholarshipAmount: number
  ) {
    super(id, name, email, department, marks);
    this.thesisTitle = thesisTitle;
    this.scholarshipAmount = scholarshipAmount;
  }

  public override getRole(): string {
    return "Honors Student";
  }

  public override introduce(): string {
    return `${super.introduce()} | Thesis: "${this.thesisTitle}" | Scholarship: $${this.scholarshipAmount.toLocaleString()}`;
  }
}
