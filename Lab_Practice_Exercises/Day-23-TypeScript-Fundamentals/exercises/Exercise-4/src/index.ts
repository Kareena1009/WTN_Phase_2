import { Person } from "./person";
import { Student } from "./student";
import { HonorsStudent } from "./honors-student";
import { Faculty } from "./faculty";

console.log("=== Day 23 Exercise 4: Inheritance & Polymorphism ===\n");

const directory: Person[] = [
  new Person(1, "Campus Guest", "guest@college.edu"),
  new Student(101, "Aarav Sharma", "aarav.sharma@college.edu", "Computer Science", 88.5),
  new Student(103, "Rohan Verma", "rohan.verma@college.edu", "Information Technology", 76.0),
  new HonorsStudent(
    104,
    "Ananya Iyer",
    "ananya.iyer@college.edu",
    "Data Science",
    95.5,
    "Federated Anomaly Detection",
    2500
  ),
  new Faculty(
    501,
    "Dr. Meera Kulkarni",
    "meera.kulkarni@college.edu",
    "Computer Science",
    "Associate Professor"
  ),
];

console.log("Polymorphic dispatch over Person[]:");
for (const member of directory) {
  console.log(`  - ${member.introduce()}`);
}

console.log("\nRuntime type checks using instanceof:");
for (const member of directory) {
  if (member instanceof HonorsStudent) {
    console.log(`  ${member.name} is an HonorsStudent (inherits from Student & Person).`);
  } else if (member instanceof Student) {
    console.log(`  ${member.name} is a Student (marks: ${member.getMarks()}).`);
  } else if (member instanceof Faculty) {
    console.log(`  ${member.name} is Faculty (${member.designation}).`);
  }
}
