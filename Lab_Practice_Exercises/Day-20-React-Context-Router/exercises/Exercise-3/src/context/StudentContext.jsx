import { createContext, useContext, useState } from 'react';

const StudentContext = createContext(null);

const INITIAL_STUDENTS = [
  { id: 1, studentName: 'Aarav Sharma', department: 'Computer Science', marks: 88.5 },
  { id: 2, studentName: 'Priya Nair', department: 'Electronics', marks: 92.0 },
  { id: 3, studentName: 'Ananya Iyer', department: 'Data Science', marks: 95.5 }
];

export function StudentProvider({ children }) {
  const [students, setStudents] = useState(INITIAL_STUDENTS);

  const addStudent = (student) => {
    setStudents((prev) => [...prev, { ...student, id: Date.now() }]);
  };

  return (
    <StudentContext.Provider value={{ students, addStudent }}>
      {children}
    </StudentContext.Provider>
  );
}

export function useStudents() {
  return useContext(StudentContext);
}
