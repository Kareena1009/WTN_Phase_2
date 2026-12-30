const studentName: string = "Aarav Sharma";
const department: string = "Computer Science";
const marks: number = 88.5;
const tsVersion: string = "5.6.3";

function greetStudent(name: string, dept: string, score: number): string {
  const status = score >= 40 ? "Passed" : "Failed";
  return `Hello, ${name} (${dept})! Marks: ${score}% | Status: ${status}`;
}

console.log(`=== TypeScript ${tsVersion} Verification ===`);
console.log("TypeScript compiler is installed and working properly!");
console.log(greetStudent(studentName, department, marks));
