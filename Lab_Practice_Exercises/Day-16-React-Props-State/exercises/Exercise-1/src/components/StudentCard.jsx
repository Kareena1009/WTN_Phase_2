function StudentCard({ studentId, studentName, department, marks }) {
  const passed = marks >= 50;

  return (
    <article className="card">
      <div className="card-header">
        <span className="id-badge">ID #{studentId}</span>
        <span className={passed ? 'pill pass' : 'pill fail'}>
          {passed ? 'PASS' : 'FAIL'}
        </span>
      </div>
      <h3>{studentName}</h3>
      <p className="dept">{department}</p>
      <div className="marks-row">
        <span>Marks</span>
        <strong>{marks} / 100</strong>
      </div>
    </article>
  );
}

export default StudentCard;
