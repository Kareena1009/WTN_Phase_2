import { useState } from 'react';

function App() {
  const [form, setForm] = useState({ studentName: '', rollNumber: '', email: '', department: '' });
  const [errors, setErrors] = useState({});
  const [success, setSuccess] = useState('');

  const validate = () => {
    const next = {};
    if (!form.studentName.trim()) next.studentName = 'Student name is required.';
    if (!/^[A-Z]{2}\d{4}\d{3}$/.test(form.rollNumber.trim())) {
      next.rollNumber = 'Roll number must match pattern e.g. CS2024001.';
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim())) {
      next.email = 'Please enter a valid email address.';
    }
    if (!form.department) next.department = 'Department is required.';
    return next;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const validationErrors = validate();
    setErrors(validationErrors);
    if (Object.keys(validationErrors).length === 0) {
      setSuccess(`Validated & accepted ${form.studentName} (${form.rollNumber})!`);
    } else {
      setSuccess('');
    }
  };

  return (
    <main className="card">
      <h1>Student Form Validation</h1>
      {success && <div className="banner">{success}</div>}
      <form onSubmit={handleSubmit} noValidate>
        <div className="field">
          <label>Student Name *</label>
          <input value={form.studentName} onChange={(e) => setForm({ ...form, studentName: e.target.value })} />
          {errors.studentName && <span className="err">{errors.studentName}</span>}
        </div>
        <div className="field">
          <label>Roll Number * (e.g. CS2024001)</label>
          <input value={form.rollNumber} onChange={(e) => setForm({ ...form, rollNumber: e.target.value })} />
          {errors.rollNumber && <span className="err">{errors.rollNumber}</span>}
        </div>
        <div className="field">
          <label>Email *</label>
          <input type="email" value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} />
          {errors.email && <span className="err">{errors.email}</span>}
        </div>
        <div className="field">
          <label>Department *</label>
          <select value={form.department} onChange={(e) => setForm({ ...form, department: e.target.value })}>
            <option value="">-- Select Department --</option>
            <option value="Computer Science">Computer Science</option>
            <option value="Electronics">Electronics</option>
            <option value="Data Science">Data Science</option>
          </select>
          {errors.department && <span className="err">{errors.department}</span>}
        </div>
        <button type="submit">Validate & Submit</button>
      </form>
    </main>
  );
}

export default App;
