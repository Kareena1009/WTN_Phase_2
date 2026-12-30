export function FormInput({ label, name, type = 'text', value, onChange, placeholder }) {
  return (
    <div className="field">
      <label htmlFor={name}>{label}</label>
      <input id={name} name={name} type={type} value={value} onChange={onChange} placeholder={placeholder} />
    </div>
  );
}

export function FormSelect({ label, name, value, onChange, options }) {
  return (
    <div className="field">
      <label htmlFor={name}>{label}</label>
      <select id={name} name={name} value={value} onChange={onChange}>
        {options.map((opt) => (
          <option key={opt} value={opt}>{opt}</option>
        ))}
      </select>
    </div>
  );
}

export function RadioGroup({ label, name, value, onChange, options }) {
  return (
    <div className="field">
      <span>{label}</span>
      <div className="radio-row">
        {options.map((opt) => (
          <label key={opt} className="radio-opt">
            <input type="radio" name={name} value={opt} checked={value === opt} onChange={onChange} />
            {opt}
          </label>
        ))}
      </div>
    </div>
  );
}
