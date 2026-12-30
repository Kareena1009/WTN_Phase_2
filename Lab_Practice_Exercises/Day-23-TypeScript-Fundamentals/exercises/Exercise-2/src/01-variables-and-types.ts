// 01-variables-and-types.ts
// Demonstrates let/const, primitive types, tuple, enum, union, any, and unknown

export enum Department {
  CS = "Computer Science",
  ECE = "Electronics",
  IT = "Information Technology",
  DS = "Data Science",
  MECH = "Mechanical",
}

export function demoVariablesAndTypes(): void {
  console.log("\n--- 1. Variables & Data Types ---");

  // const vs let
  const collegeName: string = "National Institute of Technology";
  let currentSemester: number = 6;
  const isActiveBatch: boolean = true;
  currentSemester += 1;

  console.log(`College: ${collegeName}`);
  console.log(`Semester (updated via let): ${currentSemester}, Active: ${isActiveBatch}`);

  // Tuple: [studentId, studentName, marks]
  const topStudentTuple: [number, string, number] = [104, "Ananya Iyer", 95.5];
  console.log(
    `Tuple -> ID: ${topStudentTuple[0]}, Name: ${topStudentTuple[1]}, Marks: ${topStudentTuple[2]}`
  );

  // Enum
  const dept: Department = Department.CS;
  console.log(`Enum Department -> ${dept}`);

  // Union type
  let identifier: number | string = 101;
  console.log(`Union (number): ${identifier}`);
  identifier = "WTN-2026-101";
  console.log(`Union (string): ${identifier}`);

  // any (disables type checking - use sparingly)
  let legacyPayload: any = "Aarav Sharma";
  legacyPayload = 88.5;
  console.log(`any value (reassigned): ${legacyPayload}`);

  // unknown (safe alternative requiring type narrowing before use)
  let rawInput: unknown = "  priya.nair@college.edu  ";
  if (typeof rawInput === "string") {
    console.log(`unknown narrowed to string: ${rawInput.trim().toLowerCase()}`);
  }
}
