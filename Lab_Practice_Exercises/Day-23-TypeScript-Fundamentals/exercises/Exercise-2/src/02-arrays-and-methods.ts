// 02-arrays-and-methods.ts
// Demonstrates typed arrays and push, map, filter, reduce

export interface StudentSummary {
  name: string;
  department: string;
  marks: number;
}

export function demoArrays(): void {
  console.log("\n--- 2. Arrays & Higher-Order Methods ---");

  const students: StudentSummary[] = [
    { name: "Aarav Sharma", department: "Computer Science", marks: 88.5 },
    { name: "Priya Nair", department: "Electronics", marks: 92.0 },
    { name: "Rohan Verma", department: "Information Technology", marks: 76.0 },
    { name: "Ananya Iyer", department: "Data Science", marks: 95.5 },
  ];

  // push()
  students.push({ name: "Karthik Reddy", department: "Mechanical", marks: 64.0 });
  console.log(`Total students after push(): ${students.length}`);

  // map()
  const names: string[] = students.map((s) => s.name);
  console.log("Names (map):", names.join(", "));

  // filter()
  const distinctionStudents = students.filter((s) => s.marks >= 85);
  console.log(
    "Distinction >= 85 (filter):",
    distinctionStudents.map((s) => `${s.name} (${s.marks})`).join(", ")
  );

  // reduce()
  const totalMarks: number = students.reduce((sum, s) => sum + s.marks, 0);
  const averageMarks: number = totalMarks / students.length;
  console.log(`Total Marks (reduce): ${totalMarks.toFixed(1)}`);
  console.log(`Average Marks: ${averageMarks.toFixed(2)}`);
}
