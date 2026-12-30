import React, { useCallback, useState } from 'react';
import StudentList from './components/StudentList.jsx';
import CourseList from './components/CourseList.jsx';
import LogPanel from './components/LogPanel.jsx';
import withLogger from './hoc/withLogger.jsx';
import { INITIAL_COURSES, INITIAL_STUDENTS } from './data/mockData.js';

const LoggedStudentList = withLogger(StudentList);
const LoggedCourseList = withLogger(CourseList);

export default function App() {
  const [showStudents, setShowStudents] = useState(true);
  const [showCourses, setShowCourses] = useState(true);
  const [searchQuery, setSearchQuery] = useState('');
  const [highlightTop, setHighlightTop] = useState(false);
  const [logs, setLogs] = useState([]);

  const handleLog = useCallback((entry) => {
    setLogs((prev) => [entry, ...prev].slice(0, 100));
  }, []);

  return (
    <div className="app">
      <header className="header">
        <h1>Exercise 2 — withLogger Wrapping StudentList &amp; CourseList</h1>
        <p>
          Both components stay pure presentational lists while the shared <code>withLogger</code>{' '}
          HOC logs their lifecycle events side-by-side.
        </p>
      </header>

      <div className="toolbar">
        <input
          type="text"
          placeholder="Search students or courses (triggers PROPS_CHANGE)..."
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
        />
        <button
          className={showStudents ? 'btn-danger' : 'btn-primary'}
          onClick={() => setShowStudents((v) => !v)}
        >
          {showStudents ? 'Unmount StudentList' : 'Mount StudentList'}
        </button>
        <button
          className={showCourses ? 'btn-danger' : 'btn-teal'}
          onClick={() => setShowCourses((v) => !v)}
        >
          {showCourses ? 'Unmount CourseList' : 'Mount CourseList'}
        </button>
        <button
          className="btn-muted"
          onClick={() => setHighlightTop((v) => !v)}
        >
          Highlight Top: {highlightTop ? 'ON' : 'OFF'}
        </button>
      </div>

      <div className="panels">
        <section className="card">
          <div className="card-title">
            <h2>Students</h2>
            <span className="pill">{LoggedStudentList.displayName}</span>
          </div>
          {showStudents ? (
            <LoggedStudentList
              students={INITIAL_STUDENTS}
              searchQuery={searchQuery}
              highlightTop={highlightTop}
              onLog={handleLog}
            />
          ) : (
            <div className="empty">StudentList is unmounted. Click Mount to re-attach.</div>
          )}
        </section>

        <section className="card">
          <div className="card-title">
            <h2>Courses</h2>
            <span className="pill">{LoggedCourseList.displayName}</span>
          </div>
          {showCourses ? (
            <LoggedCourseList
              courses={INITIAL_COURSES}
              searchQuery={searchQuery}
              highlightTop={highlightTop}
              onLog={handleLog}
            />
          ) : (
            <div className="empty">CourseList is unmounted. Click Mount to re-attach.</div>
          )}
        </section>
      </div>

      <LogPanel logs={logs} onClear={() => setLogs([])} />
    </div>
  );
}
