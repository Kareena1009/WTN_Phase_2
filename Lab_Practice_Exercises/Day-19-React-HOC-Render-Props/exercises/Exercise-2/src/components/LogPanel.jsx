import React, { useState } from 'react';

export default function LogPanel({ logs, onClear }) {
  const [componentFilter, setComponentFilter] = useState('ALL');
  const [typeFilter, setTypeFilter] = useState('ALL');

  const visibleLogs = logs.filter((entry) => {
    const matchComp = componentFilter === 'ALL' || entry.component === componentFilter;
    const matchType = typeFilter === 'ALL' || entry.type === typeFilter;
    return matchComp && matchType;
  });

  return (
    <div className="card">
      <div className="card-title">
        <h2>Interactive Lifecycle Log Viewer ({visibleLogs.length})</h2>
        <div className="log-controls">
          <select value={componentFilter} onChange={(e) => setComponentFilter(e.target.value)}>
            <option value="ALL">All Components</option>
            <option value="StudentList">StudentList</option>
            <option value="CourseList">CourseList</option>
          </select>
          <select value={typeFilter} onChange={(e) => setTypeFilter(e.target.value)}>
            <option value="ALL">All Events</option>
            <option value="MOUNT">MOUNT</option>
            <option value="RENDER">RENDER</option>
            <option value="PROPS_CHANGE">PROPS_CHANGE</option>
            <option value="UNMOUNT">UNMOUNT</option>
          </select>
          <button className="btn-muted" onClick={onClear}>
            Clear
          </button>
        </div>
      </div>

      {visibleLogs.length === 0 ? (
        <div className="empty">No matching log entries.</div>
      ) : (
        <div className="log-list">
          {visibleLogs.map((entry) => (
            <div key={entry.id} className="log-row">
              <span className={`badge badge-${entry.type}`}>{entry.type}</span>
              <strong>[{entry.component}]</strong> {entry.message}
              <span className="time">{entry.timestamp}</span>
              {entry.details && (
                <div style={{ marginTop: 4, color: '#334155' }}>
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
