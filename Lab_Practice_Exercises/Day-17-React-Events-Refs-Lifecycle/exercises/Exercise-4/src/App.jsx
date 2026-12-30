import { useEffect, useState } from 'react';

function StudentTrackerEffect({ studentName, onLog }) {
  const [seconds, setSeconds] = useState(0);

  // Equivalent to componentDidMount + componentWillUnmount
  useEffect(() => {
    onLog('useEffect([]) — Mounted & started interval');
    const timer = setInterval(() => setSeconds((s) => s + 1), 1000);
    return () => {
      clearInterval(timer);
      onLog('useEffect cleanup — Unmounted & cleared interval');
    };
  }, []);

  // Equivalent to componentDidUpdate for studentName
  useEffect(() => {
    onLog(`useEffect([studentName]) — Active student: ${studentName}`);
  }, [studentName]);

  return (
    <div className="tracker">
      <h3>Tracking: {studentName}</h3>
      <p>Session timer: <strong>{seconds}s</strong></p>
    </div>
  );
}

function App() {
  const [mounted, setMounted] = useState(true);
  const [studentName, setStudentName] = useState('Ananya Iyer');
  const [logs, setLogs] = useState([]);

  const addLog = (msg) => setLogs((prev) => [`[${new Date().toLocaleTimeString()}] ${msg}`, ...prev].slice(0, 10));

  return (
    <main className="container">
      <h1>useEffect Lifecycle Equivalent Demo</h1>
      <div className="controls">
        <button onClick={() => setMounted((m) => !m)}>{mounted ? 'Unmount' : 'Mount'}</button>
        <button onClick={() => setStudentName((n) => (n === 'Ananya Iyer' ? 'Rohan Verma' : 'Ananya Iyer'))}>
          Switch Student
        </button>
      </div>
      {mounted && <StudentTrackerEffect studentName={studentName} onLog={addLog} />}
      <div className="logs">
        <h4>useEffect Log</h4>
        <ul>{logs.map((l, i) => <li key={i}>{l}</li>)}</ul>
      </div>
    </main>
  );
}

export default App;
