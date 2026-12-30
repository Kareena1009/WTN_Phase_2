import { useState } from 'react';

function App() {
  const [count, setCount] = useState(0);
  const [step, setStep] = useState(1);

  return (
    <main className="card">
      <h1>Student Attendance Counter</h1>
      <div className="count-display">{count}</div>
      <div className="step-control">
        <label>Step Size: </label>
        <select value={step} onChange={(e) => setStep(Number(e.target.value))}>
          <option value={1}>1</option>
          <option value={5}>5</option>
          <option value={10}>10</option>
        </select>
      </div>
      <div className="btn-row">
        <button onClick={() => setCount((c) => Math.max(0, c - step))}>- {step}</button>
        <button className="reset" onClick={() => setCount(0)}>Reset</button>
        <button className="primary" onClick={() => setCount((c) => c + step)}>+ {step}</button>
      </div>
    </main>
  );
}

export default App;
