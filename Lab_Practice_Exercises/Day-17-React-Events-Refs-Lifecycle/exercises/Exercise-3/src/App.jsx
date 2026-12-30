import { useState } from 'react';
import StudentTrackerClass from './components/StudentTrackerClass';

function App() {
  const [mounted, setMounted] = useState(true);
  const [studentName, setStudentName] = useState('Aarav Sharma');
  const [logs, setLogs] = useState([]);

  const addLog = (msg) => {
    console.log(msg);
    setLogs((prev) => [`[${new Date().toLocaleTimeString()}] ${msg}`, ...prev].slice(0, 10));
  };

  return (
    <main className="container">
      <h1>Class Component Lifecycle Demo</h1>
      <div className="controls">
        <button onClick={() => setMounted((m) => !m)}>{mounted ? 'Unmount Component' : 'Mount Component'}</button>
        <button onClick={() => setStudentName((n) => (n === 'Aarav Sharma' ? 'Priya Nair' : 'Aarav Sharma'))}>
          Switch Student Prop
        </button>
      </div>
      {mounted && <StudentTrackerClass studentName={studentName} onLog={addLog} />}
      <div className="logs">
        <h4>Lifecycle Execution Log</h4>
        <ul>{logs.map((l, i) => <li key={i}>{l}</li>)}</ul>
      </div>
    </main>
  );
}

export default App;
