import React, { useState } from 'react';

/**
 * Classic MouseTracker render-prop example tracking pointer position inside a pad.
 */
export default function MouseTracker({ render, children }) {
  const [position, setPosition] = useState({ x: 0, y: 0, inside: false });

  const handleMove = (event) => {
    const rect = event.currentTarget.getBoundingClientRect();
    setPosition({
      x: Math.round(event.clientX - rect.left),
      y: Math.round(event.clientY - rect.top),
      inside: true,
    });
  };

  const handleLeave = () => {
    setPosition((prev) => ({ ...prev, inside: false }));
  };

  const output = typeof render === 'function' ? render(position) : typeof children === 'function' ? children(position) : null;

  return (
    <div className="tracker-pad" onMouseMove={handleMove} onMouseLeave={handleLeave}>
      {output}
    </div>
  );
}
