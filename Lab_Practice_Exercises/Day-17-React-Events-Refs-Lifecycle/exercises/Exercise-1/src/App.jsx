import { useState } from 'react';

function App() {
  const [name, setName] = useState('');
  const [dept, setDept] = useState('Computer Science');
  const [students, setStudents] = useState(['Aarav Sharma (Computer Science)']);
  const [logs, setLogs] = useState([]);

  const logEvent = (msg) => setLogs((prev) => [`[${new Date().toLocaleTimeString()}] ${msg}`, ...prev].slice(0, 6));

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!name.trim()) return;
    const entry = `${name.trim()} (${dept})`;
    setStudents((prev) => [...prev, entry]);
    logEvent(`onSubmit: Added "${entry}"`);
    setName('');
  };

  return (
    <main className="container">
      <h1>React Events Demo (onClick, onChange, onSubmit)</h1>
      <form onSubmit={handleSubmit} className="form-row">
        <input
          value={name}
          placeholder="Enter student name"
          onChange={(e) => {
            setName(e.target.value);
            logEvent(`onChange: name="${e.target.value}"`);
          }}
        />
        <select value={dept} onChange={(e) => { setDept(e.target.value); logEvent(`onChange: dept="${e.target.value}"`); }}>
          <option>Computer Science</option>
          <option>Electronics</option>
          <option>Data Science</option>
        </select>
        <button type="submit">Add Student</button>
        <button type="button" className="secondary" onClick={() => { setLogs([]); logEvent('onClick: Cleared event log'); }}>
          Clear Log
        </button>
      </form>

      <div className="panels">
        <section className="panel">
          <h3>Students ({students.length})</h3>
          <ul>{students.map((s, i) => <li key={i}>{s}</li>)}</ul>
        </section>
        <section className="panel">
          <h3>Event Log</h3>
          <ul className="log-list">{logs.map((l, i) => <li key={i}>{l}</li>)}</ul>
        </section>
      </div>
    </main>
  );
}

export default App;
