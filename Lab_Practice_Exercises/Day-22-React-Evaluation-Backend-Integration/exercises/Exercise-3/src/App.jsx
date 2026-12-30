import { useEffect, useState } from 'react';
import axios from 'axios';

export default function App() {
  const [students, setStudents] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  const loadStudents = async () => {
    setLoading(true);
    setError('');
    try {
      const res = await axios.get('http://localhost:8080/api/students', { timeout: 4000 });
      setStudents(res.data);
    } catch (err) {
      if (!err.response) {
        setError('Network error: Unable to reach Spring Boot API on http://localhost:8080.');
      } else {
        setError(`Server returned ${err.response.status}: ${err.response.data?.message || err.message}`);
      }
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadStudents();
  }, []);

  return (
    <main style={{ maxWidth: 640, margin: '2rem auto', fontFamily: 'system-ui' }}>
      <h1>Loading & Error Handling Demo</h1>
      {loading && <div style={{ padding: 12, background: '#eef2ff', borderRadius: 8 }}>Loading students from API...</div>}
      {error && (
        <div style={{ padding: 12, background: '#fee2e2', color: '#991b1b', borderRadius: 8, marginTop: 12 }}>
          <p style={{ margin: '0 0 8px' }}>{error}</p>
          <button onClick={loadStudents}>Retry</button>
        </div>
      )}
      {!loading && !error && (
        <ul>{students.map((s) => <li key={s.studentId}>{s.studentName} ({s.department})</li>)}</ul>
      )}
    </main>
  );
}
