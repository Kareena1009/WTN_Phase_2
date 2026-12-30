import { Student } from "./student";

export function getTopScorers(students: Student[], minMarks: number = 85): Student[] {
  return [...students]
    .filter((s) => s.marks >= minMarks)
    .sort((a, b) => b.marks - a.marks);
}

export function groupByDepartment(students: Student[]): Record<string, Student[]> {
  return students.reduce<Record<string, Student[]>>((groups, student) => {
    const key = student.department;
    if (!groups[key]) {
      groups[key] = [];
    }
    groups[key].push(student);
    return groups;
  }, {});
}

export function computeClassStats(students: Student[]): {
  count: number;
  average: number;
  highest: Student;
  lowest: Student;
  passRate: number;
} {
  if (students.length === 0) {
    throw new Error("Cannot compute statistics for an empty student list.");
  }

  const total = students.reduce((sum, s) => sum + s.marks, 0);
  const highest = students.reduce((best, s) => (s.marks > best.marks ? s : best));
  const lowest = students.reduce((low, s) => (s.marks < low.marks ? s : low));
  const passed = students.filter((s) => s.isPassed()).length;

  return {
    count: students.length,
    average: Number((total / students.length).toFixed(2)),
    highest,
    lowest,
    passRate: Number(((passed / students.length) * 100).toFixed(1)),
  };
}
