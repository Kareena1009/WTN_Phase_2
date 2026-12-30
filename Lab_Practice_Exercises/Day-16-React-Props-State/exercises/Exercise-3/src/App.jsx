import { useState } from 'react';

const SUBJECTS = ['Java & Spring Boot', 'React JS', 'TypeScript & Angular', 'Database Systems', 'Cloud & Kafka'];

function App() {
  const [marks, setMarks] = useState([88, 92, 85, 90, 87]);

  const handleMarkChange = (index, value) => {
    const num = Math.max(0, Math.min(100, Number(value) || 0));
    const updated = [...marks];
    updated[index] = num;
    setMarks(updated);
  };

  const total = marks.reduce((sum, m) => sum + m, 0);
  const average = (total / marks.length).toFixed(2);
  const allSubjectsPassed = marks.every((m) => m >= 40);
  const status = allSubjectsPassed && Number(average) >= 50 ? 'PASS' : 'FAIL';

  return (
    <main className="card">
      <h1>Student Marks Calculator</h1>
      <div className="inputs">
        {SUBJECTS.map((subject, idx) => (
          <div className="field" key={subject}>
            <label>{subject}</label>
            <input
              type="number"
              min="0"
              max="100"
              value={marks[idx]}
              onChange={(e) => handleMarkChange(idx, e.target.value)}
            />
          </div>
        ))}
      </div>

      <section className="summary">
        <div><span>Total</span><strong>{total} / 500</strong></div>
        <div><span>Average</span><strong>{average}%</strong></div>
        <div>
          <span>Result</span>
          <strong className={status === 'PASS' ? 'pass' : 'fail'}>{status}</strong>
        </div>
      </section>
    </main>
  );
}

export default App;
