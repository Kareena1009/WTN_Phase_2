import { useState } from 'react';
import { fetchStudentsWithAxios, fetchStudentsWithFetch } from './services/studentApi';

export default function App() {
  const [students, setStudents] = useState([]);
  const [source, setSource] = useState('');
  const [error, setError] = useState('');

  const loadViaAxios = async () => {
    setError('');
    try {
      const data = await fetchStudentsWithAxios();
      setStudents(data);
      setSource('Axios');
    } catch (err) {
      setError(`Axios error: ${err.message}. Ensure Spring Boot backend is running on port 8080.`);
    }
  };

  const loadViaFetch = async () => {
    setError('');
    try {
      const data = await fetchStudentsWithFetch();
      setStudents(data);
      setSource('Fetch API');
    } catch (err) {
      setError(`Fetch error: ${err.message}. Ensure Spring Boot backend is running on port 8080.`);
    }
  };

  return (
    <main style={{ maxWidth: 720, margin: '2rem auto', fontFamily: 'system-ui' }}>
      <h1>Connect React to Spring Boot REST APIs</h1>
      <div style={{ display: 'flex', gap: 10, marginBottom: 16 }}>
        <button onClick={loadViaAxios}>Fetch with Axios</button>
        <button onClick={loadViaFetch}>Fetch with native fetch()</button>
      </div>
      {error && <p style={{ color: '#b91c1c' }}>{error}</p>}
      {source && <p>Loaded {students.length} students via <strong>{source}</strong></p>}
      <ul>
        {students.map((s) => (
          <li key={s.studentId}>{s.studentName} — {s.department} ({s.marks}%)</li>
        ))}
      </ul>
    </main>
  );
}
