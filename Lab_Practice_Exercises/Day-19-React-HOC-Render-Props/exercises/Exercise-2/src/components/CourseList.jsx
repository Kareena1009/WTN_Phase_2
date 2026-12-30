import React from 'react';

function CourseList({ courses, searchQuery, highlightTop }) {
  const filtered = courses.filter((c) =>
    `${c.id} ${c.title} ${c.instructor}`.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <div className="list">
      {filtered.length === 0 ? (
        <div className="empty">No courses match &quot;{searchQuery}&quot;.</div>
      ) : (
        filtered.map((course) => (
          <div
            key={course.id}
            className={`list-item ${highlightTop && course.enrolled >= 45 ? 'highlighted' : ''}`}
          >
            <div>
              <div className="item-title">
                {course.id} — {course.title}
              </div>
              <div className="item-sub">
                {course.instructor} &bull; {course.credits} Credits
              </div>
            </div>
            <span className="score-badge">{course.enrolled} seats</span>
          </div>
        ))
      )}
    </div>
  );
}

CourseList.displayName = 'CourseList';

export default CourseList;
