import { Student } from "./student";

console.log("=== Day 23 Exercise 3: Student Class ===\n");

const student1 = new Student(
  101,
  "Aarav Sharma",
  "Computer Science",
  "aarav.sharma@college.edu",
  88.5
);
const student2 = new Student(
  105,
  "Karthik Reddy",
  "Mechanical",
  "karthik.reddy@college.edu",
  64.0
);

console.log("Initial Records:");
console.log(student1.getDetails());
console.log(student2.getDetails());

console.log("\nUpdating Karthik Reddy's marks after re-evaluation (64.0 -> 78.5)...");
student2.updateMarks(78.5);
console.log(student2.getDetails());
console.log(`Updated grade: ${student2.calculateGrade()}, Passed: ${student2.isPassed()}`);

console.log("\nUpdating Aarav Sharma's marks with lab bonus (88.5 -> 91.0)...");
student1.updateMarks(91.0);
console.log(student1.getDetails());

console.log("\nTesting validation guard for out-of-range marks:");
try {
  student2.updateMarks(120);
} catch (error) {
  console.log(`Caught expected error: ${(error as Error).message}`);
}
