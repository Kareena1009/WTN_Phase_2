import { useRef, useState } from 'react';

function App() {
  const nameRef = useRef(null);
  const rollRef = useRef(null);
  const emailRef = useRef(null);
  const [submitted, setSubmitted] = useState(null);

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitted({
      studentName: nameRef.current.value,
      rollNumber: rollRef.current.value,
      email: emailRef.current.value
    });
  };

  return (
    <main className="card">
      <h1>Uncontrolled Form (useRef)</h1>
      <form onSubmit={handleSubmit}>
        <input ref={nameRef} defaultValue="Rohan Verma" placeholder="Student Name" />
        <input ref={rollRef} defaultValue="IT2024003" placeholder="Roll Number" />
        <input ref={emailRef} defaultValue="rohan.verma@college.edu" placeholder="Email" />
        <button type="submit">Read via Refs & Submit</button>
      </form>
      {submitted && <pre>{JSON.stringify(submitted, null, 2)}</pre>}
    </main>
  );
}

export default App;
