import { useState } from 'react';
import { FormInput, FormSelect, RadioGroup } from './components/FormFields';

function App() {
  const [form, setForm] = useState({
    studentName: '',
    rollNumber: '',
    email: '',
    department: 'Computer Science',
    gender: 'Female'
  });

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  return (
    <main className="card">
      <h1>Reusable Student Registration Form</h1>
      <form onSubmit={(e) => { e.preventDefault(); alert(`Registered ${form.studentName}`); }}>
        <FormInput label="Student Name" name="studentName" value={form.studentName} onChange={handleChange} placeholder="e.g. Priya Nair" />
        <FormInput label="Roll Number" name="rollNumber" value={form.rollNumber} onChange={handleChange} placeholder="e.g. EC2024002" />
        <FormInput label="Email" name="email" type="email" value={form.email} onChange={handleChange} placeholder="priya.nair@college.edu" />
        <FormSelect
          label="Department"
          name="department"
          value={form.department}
          onChange={handleChange}
          options={['Computer Science', 'Electronics', 'Information Technology', 'Data Science', 'Mechanical']}
        />
        <RadioGroup label="Gender" name="gender" value={form.gender} onChange={handleChange} options={['Female', 'Male', 'Other']} />
        <button type="submit">Register Student</button>
      </form>
    </main>
  );
}

export default App;
