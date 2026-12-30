import { useRef, useState } from 'react';

function App() {
  const inputRef = useRef(null);
  const boxRef = useRef(null);
  const [output, setOutput] = useState('Click a button to inspect useRef actions.');

  const focusInput = () => {
    inputRef.current?.focus();
    setOutput('Focused the student name input via inputRef.current.focus()');
  };

  const readInputValue = () => {
    const val = inputRef.current?.value || '(empty)';
    setOutput(`Read input value without re-render on typing: "${val}"`);
  };

  const inspectDomElement = () => {
    if (!boxRef.current) return;
    const rect = boxRef.current.getBoundingClientRect();
    boxRef.current.style.borderColor = '#4f46e5';
    setOutput(`DOM Box dimensions: ${Math.round(rect.width)}px × ${Math.round(rect.height)}px`);
  };

  return (
    <main className="container">
      <h1>useRef DOM & Input Demo</h1>
      <div className="row">
        <input ref={inputRef} type="text" placeholder="Type student name (e.g. Priya Nair)" />
        <button onClick={focusInput}>Focus Input</button>
        <button onClick={readInputValue}>Read Input Value</button>
        <button onClick={inspectDomElement}>Measure DOM Box</button>
      </div>
      <div ref={boxRef} className="dom-box">
        <strong>Target DOM Element</strong>
        <p>{output}</p>
      </div>
    </main>
  );
}

export default App;
