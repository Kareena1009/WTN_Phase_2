const http = require('http');

const PORT = 3001;
const STUDENTS = [
  { studentId: 1, studentName: 'Aarav Sharma', department: 'Computer Science', email: 'aarav.sharma@college.edu', marks: 88.5 },
  { studentId: 2, studentName: 'Priya Nair', department: 'Electronics', email: 'priya.nair@college.edu', marks: 92.0 },
  { studentId: 3, studentName: 'Rohan Verma', department: 'Information Technology', email: 'rohan.verma@college.edu', marks: 76.0 },
  { studentId: 4, studentName: 'Ananya Iyer', department: 'Data Science', email: 'ananya.iyer@college.edu', marks: 95.5 },
  { studentId: 5, studentName: 'Karthik Reddy', department: 'Mechanical', email: 'karthik.reddy@college.edu', marks: 64.0 }
];

const server = http.createServer((req, res) => {
  res.setHeader('Content-Type', 'application/json');
  res.setHeader('Access-Control-Allow-Origin', '*');

  if (req.url === '/api/students' && req.method === 'GET') {
    res.writeHead(200);
    res.end(JSON.stringify(STUDENTS, null, 2));
  } else if (req.url.startsWith('/api/students/') && req.method === 'GET') {
    const id = Number(req.url.split('/').pop());
    const found = STUDENTS.find((s) => s.studentId === id);
    res.writeHead(found ? 200 : 404);
    res.end(JSON.stringify(found || { error: `Student not found: ${id}` }, null, 2));
  } else {
    res.writeHead(404);
    res.end(JSON.stringify({ error: 'Route not found' }));
  }
});

server.listen(PORT, () => {
  console.log(`Student JSON Server running at http://localhost:${PORT}/api/students`);
});
