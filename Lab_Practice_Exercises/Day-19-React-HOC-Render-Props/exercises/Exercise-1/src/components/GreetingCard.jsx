import React from 'react';

function GreetingCard({ studentName, department, accent = 'blue' }) {
  return (
    <div className={`greeting-box ${accent === 'purple' ? 'dark-accent' : ''}`}>
      <h3>Welcome, {studentName}!</h3>
      <p>
        Department: <strong>{department}</strong>
      </p>
      <p className="meta">
        This component has zero logging code inside it. All lifecycle logs are injected by{' '}
        <code>withLogger(GreetingCard)</code>.
      </p>
    </div>
  );
}

GreetingCard.displayName = 'GreetingCard';

export default GreetingCard;
