import { Student } from "./student";
import { computeClassStats, getTopScorers, groupByDepartment } from "./analytics";

console.log("=== Day 23 Exercise 6: Student Array & Analytics ===\n");

const students: Student[] = [
  new Student(101, "Aarav Sharma", "Computer Science", "aarav.sharma@college.edu", 88.5),
  new Student(102, "Priya Nair", "Electronics", "priya.nair@college.edu", 92.0),
  new Student(103, "Rohan Verma", "Information Technology", "rohan.verma@college.edu", 76.0),
  new Student(104, "Ananya Iyer", "Data Science", "ananya.iyer@college.edu", 95.5),
  new Student(105, "Karthik Reddy", "Mechanical", "karthik.reddy@college.edu", 64.0),
];

console.log("1. All Students (Formatted Table):");
console.table(students.map((s) => s.toTableRow()));

console.log("2. Top Scorers (marks >= 85, sorted descending):");
for (const s of getTopScorers(students, 85)) {
  console.log(`   - ${s.name} (${s.department}): ${s.marks}% [${s.calculateGrade()}]`);
}

console.log("\n3. Grouped by Department:");
const grouped = groupByDepartment(students);
for (const [dept, members] of Object.entries(grouped)) {
  const avg = members.reduce((sum, m) => sum + m.marks, 0) / members.length;
  console.log(`   - ${dept} (${members.length}): ${members.map((m) => m.name).join(", ")} | Avg: ${avg.toFixed(1)}%`);
}

console.log("\n4. Class Summary Statistics:");
const stats = computeClassStats(students);
console.log(`   Total Students : ${stats.count}`);
console.log(`   Class Average  : ${stats.average.toFixed(2)}%`);
console.log(`   Highest Scorer : ${stats.highest.name} (${stats.highest.marks}%)`);
console.log(`   Lowest Scorer  : ${stats.lowest.name} (${stats.lowest.marks}%)`);
console.log(`   Pass Rate      : ${stats.passRate.toFixed(1)}%`);
