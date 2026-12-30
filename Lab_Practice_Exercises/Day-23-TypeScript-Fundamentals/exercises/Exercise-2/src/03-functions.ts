// 03-functions.ts
// Demonstrates typed parameters, optional params, default params, and arrow functions

// Standard typed function with explicit return type
export function calculatePercentage(obtained: number, maxMarks: number = 100): number {
  return Number(((obtained / maxMarks) * 100).toFixed(2));
}

// Optional parameter (?)
export function formatStudentEmail(
  name: string,
  email: string,
  department?: string
): string {
  return department ? `${name} [${department}] <${email}>` : `${name} <${email}>`;
}

// Arrow function
export const isHonorRoll = (marks: number, threshold: number = 90): boolean =>
  marks >= threshold;

export const addBonusMarks = (marks: number, bonus: number = 2.5): number =>
  Math.min(100, marks + bonus);

export function demoFunctions(): void {
  console.log("\n--- 3. Functions ---");

  console.log(`Percentage (default max=100): ${calculatePercentage(88.5)}%`);
  console.log(`Percentage (out of 120): ${calculatePercentage(96, 120)}%`);

  console.log(formatStudentEmail("Priya Nair", "priya.nair@college.edu"));
  console.log(
    formatStudentEmail("Aarav Sharma", "aarav.sharma@college.edu", "Computer Science")
  );

  console.log(`Ananya (95.5) Honor Roll? ${isHonorRoll(95.5)}`);
  console.log(`Rohan (76.0) Honor Roll? ${isHonorRoll(76.0)}`);
  console.log(`Karthik (64.0) with bonus: ${addBonusMarks(64.0, 5)}`);
}
