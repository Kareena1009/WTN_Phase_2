import { ICourse, IStudent } from "./interfaces";
import { StudentRecord } from "./student-impl";
import { InMemoryStudentService } from "./student-service";

console.log("=== Day 23 Exercise 5: TypeScript Interfaces ===\n");

const courses: ICourse[] = [
  { code: "CS301", title: "Full-Stack Web Engineering", credits: 4 },
  {
    code: "DS402",
    title: "Applied Machine Learning",
    credits: 4,
    prerequisites: ["MATH201", "CS204"],
  },
];

const initialStudents: IStudent[] = [
  { id: 101, name: "Aarav Sharma", department: "Computer Science", email: "aarav.sharma@college.edu", marks: 88.5, scholarshipAmount: 1000 },
  { id: 102, name: "Priya Nair", department: "Electronics", email: "priya.nair@college.edu", marks: 92.0, scholarshipAmount: 1500 },
  { id: 103, name: "Rohan Verma", department: "Information Technology", email: "rohan.verma@college.edu", marks: 76.0 },
  { id: 104, name: "Ananya Iyer", department: "Data Science", email: "ananya.iyer@college.edu", marks: 95.5, scholarshipAmount: 2500 },
  { id: 105, name: "Karthik Reddy", department: "Mechanical", email: "karthik.reddy@college.edu", marks: 64.0 },
];

const service = new InMemoryStudentService(initialStudents);

console.log("Courses Catalog:");
for (const c of courses) {
  const prereqs = c.prerequisites?.join(", ") ?? "None";
  console.log(`  ${c.code}: ${c.title} (${c.credits} credits) | Prerequisites: ${prereqs}`);
}

console.log("\nAll Student Records via IGradable + IStudent:");
for (const s of service.getAll()) {
  const record = new StudentRecord(s);
  record.enroll(courses[0]);
  console.log(`  ${record.formatSummary()}`);
}

console.log("\nLookup by ID (104):");
console.log(" ", service.getById(104));

console.log("\nLookup by Department ('Electronics'):");
console.log(" ", service.getByDepartment("Electronics"));
