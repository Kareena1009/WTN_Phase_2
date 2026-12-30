export interface IStudent {
  readonly id: number;
  name: string;
  department: string;
  email: string;
  marks: number;
  scholarshipAmount?: number;
}

export interface ICourse {
  readonly code: string;
  title: string;
  credits: number;
  prerequisites?: string[];
}

export interface IGradable {
  calculateGrade(): string;
  isPassed(): boolean;
}

export interface IStudentService {
  add(student: IStudent): void;
  getAll(): IStudent[];
  getById(id: number): IStudent | undefined;
  getByDepartment(department: string): IStudent[];
}
