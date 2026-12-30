import { createContext, useContext, useEffect, useState } from 'react';
import { DEMO_STUDENTS, studentApi } from '../services/studentApi';

const StudentContext = createContext(null);

export function StudentProvider({ children }) {
  const [students, setStudents] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [demoMode, setDemoMode] = useState(false);

  const loadStudents = async () => {
    setLoading(true);
    setError('');
    try {
      const data = await studentApi.getAll();
      setStudents(data);
      setDemoMode(false);
    } catch (err) {
      setDemoMode(true);
      setStudents(DEMO_STUDENTS);
      setError('Backend API unreachable at http://localhost:8080/api/students — running in Offline Demo Mode.');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadStudents();
  }, []);

  const addStudent = async (payload) => {
    if (demoMode) {
      const created = { ...payload, studentId: Date.now() };
      setStudents((prev) => [...prev, created]);
      return created;
    }
    const created = await studentApi.create(payload);
    setStudents((prev) => [...prev, created]);
    return created;
  };

  const updateStudent = async (id, payload) => {
    if (demoMode) {
      const updated = { ...payload, studentId: Number(id) };
      setStudents((prev) => prev.map((s) => (s.studentId === Number(id) ? updated : s)));
      return updated;
    }
    const updated = await studentApi.update(id, payload);
    setStudents((prev) => prev.map((s) => (s.studentId === Number(id) ? updated : s)));
    return updated;
  };

  const deleteStudent = async (id) => {
    if (!demoMode) {
      await studentApi.remove(id);
    }
    setStudents((prev) => prev.filter((s) => s.studentId !== Number(id)));
  };

  return (
    <StudentContext.Provider
      value={{ students, loading, error, demoMode, loadStudents, addStudent, updateStudent, deleteStudent }}
    >
      {children}
    </StudentContext.Provider>
  );
}

export const useStudents = () => useContext(StudentContext);
