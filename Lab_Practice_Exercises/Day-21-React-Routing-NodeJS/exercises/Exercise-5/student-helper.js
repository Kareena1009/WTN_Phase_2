function calculateGrade(marks) {
  if (marks >= 90) return 'A+';
  if (marks >= 80) return 'A';
  if (marks >= 70) return 'B';
  if (marks >= 50) return 'C';
  return 'F';
}

module.exports = { calculateGrade };
