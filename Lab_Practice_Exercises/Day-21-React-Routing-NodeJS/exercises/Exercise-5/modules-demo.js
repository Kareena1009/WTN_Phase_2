const path = require('path');
const { calculateGrade } = require('./student-helper');

console.log('Current file:', path.basename(__filename));
console.log('Aarav Sharma (88.5) Grade:', calculateGrade(88.5));
console.log('Ananya Iyer (95.5) Grade:', calculateGrade(95.5));
