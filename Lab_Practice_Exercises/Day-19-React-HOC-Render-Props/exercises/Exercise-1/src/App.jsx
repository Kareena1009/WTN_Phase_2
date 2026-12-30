import React, { useCallback, useState } from 'react';
import GreetingCard from './components/GreetingCard.jsx';
import LogPanel from './components/LogPanel.jsx';
import withLogger from './hoc/withLogger.jsx';

const LoggedGreetingCard = withLogger(GreetingCard);

const SAMPLE_STUDENTS = [
  { name: 'Aarav Sharma', department: 'Computer Science' },
  { name: 'Priya Nair', department: 'Electronics' },
  { name: 'Rohan Verma', department: 'Information Technology' },
  { name: 'Ananya Iyer', department: 'Data Science' },
  { name: 'Karthik Reddy', department: 'Mechanical' },
];

export default function App() {
  const [isMounted, setIsMounted] = useState(true);
  const [selectedIndex, setSelectedIndex] = useState(0);
  const [accent, setAccent] = useState('blue');
  const [logs, setLogs] = useState([]);

  const handleLog = useCallback((entry) => {
    setLogs((prev) => [entry, ...prev].slice(0, 60));
  }, []);

  const currentStudent = SAMPLE_STUDENTS[selectedIndex];

  return (
    <div className="app">
      <header className="header">
        <h1>Exercise 1 — withLogger Higher Order Component</h1>
        <p>
          Preserves <code>displayName</code> (<code>{LoggedGreetingCard.displayName}</code>), forwards
          props, and logs mount, unmount, render count, and prop changes with timestamps.
        </p>
      </header>

      <div className="grid">
        <div className="card">
          <h2>Interactive Controls</h2>
          <div className="controls">
            <button
              className={isMounted ? 'btn-danger' : 'btn-primary'}
              onClick={() => setIsMounted((prev) => !prev)}
            >
              {isMounted ? 'Unmount GreetingCard' : 'Mount GreetingCard'}
            </button>
            <button
              className="btn-secondary"
              onClick={() => setAccent((prev) => (prev === 'blue' ? 'purple' : 'blue'))}
            >
              Toggle Accent ({accent})
            </button>
          </div>

          <label className="field">
            Select Student Prop
            <select
              value={selectedIndex}
              onChange={(e) => setSelectedIndex(Number(e.target.value))}
            >
              {SAMPLE_STUDENTS.map((student, idx) => (
                <option key={student.name} value={idx}>
                  {student.name} — {student.department}
                </option>
              ))}
            </select>
          </label>

          {isMounted ? (
            <LoggedGreetingCard
              studentName={currentStudent.name}
              department={currentStudent.department}
              accent={accent}
              onLog={handleLog}
            />
          ) : (
            <div className="empty-state">GreetingCard is currently unmounted.</div>
          )}

          <p className="meta">
            Tip: Open browser DevTools Console (F12) to view styled console logs alongside the visual
            log viewer.
          </p>
        </div>

        <LogPanel logs={logs} onClear={() => setLogs([])} />
      </div>
    </div>
  );
}
