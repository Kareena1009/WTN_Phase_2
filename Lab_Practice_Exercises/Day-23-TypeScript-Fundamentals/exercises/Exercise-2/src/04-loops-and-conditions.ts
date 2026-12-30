// 04-loops-and-conditions.ts
// Demonstrates for, for...of, while loops and if/else, switch, ternary conditions

const marksList: number[] = [88.5, 92.0, 76.0, 95.5, 64.0];
const studentNames: string[] = [
  "Aarav Sharma",
  "Priya Nair",
  "Rohan Verma",
  "Ananya Iyer",
  "Karthik Reddy",
];

function classifyGrade(marks: number): string {
  // if / else if / else
  if (marks >= 90) {
    return "A+";
  } else if (marks >= 80) {
    return "A";
  } else if (marks >= 70) {
    return "B";
  } else if (marks >= 60) {
    return "C";
  } else if (marks >= 40) {
    return "D";
  }
  return "F";
}

function getRemark(grade: string): string {
  // switch
  switch (grade) {
    case "A+":
      return "Outstanding";
    case "A":
      return "Excellent";
    case "B":
      return "Good";
    case "C":
      return "Satisfactory";
    case "D":
      return "Pass";
    default:
      return "Needs Improvement";
  }
}

export function demoLoopsAndConditions(): void {
  console.log("\n--- 4. Loops & Conditions ---");

  // Classic for loop + ternary operator
  console.log("Classic for loop with if/else, switch, and ternary:");
  for (let i = 0; i < studentNames.length; i++) {
    const score = marksList[i];
    const grade = classifyGrade(score);
    const remark = getRemark(grade);
    const status = score >= 40 ? "PASS" : "FAIL";
    console.log(
      `  ${i + 1}. ${studentNames[i]} -> ${score}% | Grade: ${grade} (${remark}) | ${status}`
    );
  }

  // for...of loop
  let above80Count = 0;
  for (const score of marksList) {
    if (score >= 80) {
      above80Count++;
    }
  }
  console.log(`Students scoring >= 80 (for...of): ${above80Count}`);

  // while loop
  let idx = 0;
  let runningSum = 0;
  while (idx < marksList.length) {
    runningSum += marksList[idx];
    idx++;
  }
  console.log(`Running sum via while loop: ${runningSum.toFixed(1)}`);
}
