import { IStudent, IStudentService } from "./interfaces";

export class InMemoryStudentService implements IStudentService {
  private readonly records: IStudent[] = [];

  constructor(initialData: IStudent[] = []) {
    initialData.forEach((student) => this.add(student));
  }

  public add(student: IStudent): void {
    if (this.getById(student.id)) {
      throw new Error(`Student with ID ${student.id} already exists.`);
    }
    this.records.push({ ...student });
  }

  public getAll(): IStudent[] {
    return [...this.records];
  }

  public getById(id: number): IStudent | undefined {
    return this.records.find((s) => s.id === id);
  }

  public getByDepartment(department: string): IStudent[] {
    const query = department.trim().toLowerCase();
    return this.records.filter((s) => s.department.toLowerCase() === query);
  }
}
