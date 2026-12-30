import React from 'react';

function LogPanel({ logs, onClear }) {
  return (
    <div className="card">
      <div className="log-header">
        <h2>Visual Lifecycle Log ({logs.length})</h2>
        <button className="btn-secondary" onClick={onClear}>
          Clear Logs
        </button>
      </div>

      {logs.length === 0 ? (
        <div className="empty-state">No lifecycle events captured yet. Interact with the controls.</div>
      ) : (
        <div className="log-list">
          {logs.map((entry) => (
            <div key={entry.id} className="log-item">
              <div>
                <span className={`badge badge-${entry.type}`}>{entry.type}</span>
                <strong>{entry.component}</strong>
                <span className="log-time">{entry.timestamp}</span>
              </div>
              <div className="log-details">{entry.message}</div>
              {entry.details && (
                <div className="log-details">
                  <code>{JSON.stringify(entry.details)}</code>
                </div>
              )}
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

export default LogPanel;
