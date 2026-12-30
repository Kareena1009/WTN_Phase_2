import React, { useState } from 'react';
import DataFetcher from './components/DataFetcher.jsx';
import StudentFilterProvider from './components/StudentFilterProvider.jsx';
import StudentTableView from './components/StudentTableView.jsx';
import StudentCardView from './components/StudentCardView.jsx';
import MouseTracker from './components/MouseTracker.jsx';

export default function App() {
  const [viewMode, setViewMode] = useState('table');
  const [simulateError, setSimulateError] = useState(false);

  return (
    <div className="app">
      <header className="header">
        <h1>Exercise 3 — Render Props Pattern</h1>
        <p>
          Demonstrates <code>DataFetcher</code>, <code>StudentFilterProvider</code> (supporting both{' '}
          <code>render</code> prop and <code>children</code> function), and <code>MouseTracker</code>.
        </p>
      </header>

      <section className="card">
        <div className="toolbar" style={{ justifyContent: 'space-between' }}>
          <h2 style={{ margin: 0 }}>1. DataFetcher + StudentFilterProvider</h2>
          <div style={{ display: 'flex', gap: 8 }}>
            <button
              className={simulateError ? 'btn-primary' : 'btn-danger'}
              onClick={() => setSimulateError((prev) => !prev)}
            >
              {simulateError ? 'Disable Error Simulation' : 'Simulate Fetch Error'}
            </button>
            <button
              className={viewMode === 'table' ? 'btn-primary' : 'btn-secondary'}
              onClick={() => setViewMode('table')}
            >
              Table View
            </button>
            <button
              className={viewMode === 'cards' ? 'btn-primary' : 'btn-secondary'}
              onClick={() => setViewMode('cards')}
            >
              Card View
            </button>
          </div>
        </div>

        {/* Function-as-a-child pattern with DataFetcher */}
        <DataFetcher simulateError={simulateError}>
          {({ data, loading, error, reload }) => {
            if (loading) {
              return <div className="status-box">Loading student records...</div>;
            }
            if (error) {
              return (
                <div className="status-box error">
                  <p style={{ margin: '0 0 10px' }}>{error}</p>
                  <button className="btn-primary" onClick={reload}>
                    Retry Request
                  </button>
                </div>
              );
            }

            {/* Explicit render prop pattern with StudentFilterProvider */}
            return (
              <StudentFilterProvider
                items={data}
                render={({
                  filteredItems,
                  totalCount,
                  query,
                  setQuery,
                  department,
                  setDepartment,
                  departments,
                  sortBy,
                  setSortBy,
                }) => (
                  <>
                    <div className="toolbar">
                      <input
                        type="text"
                        placeholder="Search by name, department, or email..."
                        value={query}
                        onChange={(e) => setQuery(e.target.value)}
                      />
                      <select value={department} onChange={(e) => setDepartment(e.target.value)}>
                        {departments.map((dept) => (
                          <option key={dept} value={dept}>
                            {dept === 'ALL' ? 'All Departments' : dept}
                          </option>
                        ))}
                      </select>
                      <select value={sortBy} onChange={(e) => setSortBy(e.target.value)}>
                        <option value="name">Sort: Name (A–Z)</option>
                        <option value="marks-desc">Sort: Marks (High → Low)</option>
                        <option value="marks-asc">Sort: Marks (Low → High)</option>
                      </select>
                      <span className="muted">
                        Showing {filteredItems.length} / {totalCount}
                      </span>
                    </div>

                    {viewMode === 'table' ? (
                      <StudentTableView students={filteredItems} />
                    ) : (
                      <StudentCardView students={filteredItems} />
                    )}
                  </>
                )}
              />
            );
          }}
        </DataFetcher>
      </section>

      <section className="card">
        <h2>2. Classic MouseTracker Render Prop</h2>
        <p className="muted" style={{ marginTop: 0 }}>
          Move your cursor inside the box below. Coordinates are computed by <code>MouseTracker</code>{' '}
          and passed into its <code>render</code> callback.
        </p>
        <MouseTracker
          render={({ x, y, inside }) => (
            <>
              {inside && <div className="tracker-dot" style={{ left: x, top: y }} />}
              <div style={{ textAlign: 'center', zIndex: 1 }}>
                <strong>{inside ? `Cursor Position: (${x}px, ${y}px)` : 'Hover inside this pad'}</strong>
              </div>
            </>
          )}
        />
      </section>
    </div>
  );
}
