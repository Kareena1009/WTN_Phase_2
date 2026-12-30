import React, { useCallback, useEffect, useState } from 'react';
import { STUDENTS } from '../data/students.js';

/**
 * Simulated async data fetcher using the Render Props pattern (`children` or `render`).
 */
export default function DataFetcher({ simulateError = false, delayMs = 700, render, children }) {
  const [data, setData] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const loadData = useCallback(() => {
    setLoading(true);
    setError(null);

    const timer = setTimeout(() => {
      if (simulateError) {
        setError('Failed to fetch students from API (simulated 503 Service Unavailable).');
        setData([]);
      } else {
        setData(STUDENTS);
      }
      setLoading(false);
    }, delayMs);

    return () => clearTimeout(timer);
  }, [simulateError, delayMs]);

  useEffect(() => {
    return loadData();
  }, [loadData]);

  const state = { data, loading, error, reload: loadData };

  if (typeof render === 'function') return render(state);
  if (typeof children === 'function') return children(state);
  return null;
}
