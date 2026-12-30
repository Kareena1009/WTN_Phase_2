import React, { useMemo, useState } from 'react';

/**
 * Reusable Render Props component encapsulating search, department filtering,
 * and sorting state. Supports both `render` prop and `children` as a function.
 */
export default function StudentFilterProvider({ items = [], render, children }) {
  const [query, setQuery] = useState('');
  const [department, setDepartment] = useState('ALL');
  const [sortBy, setSortBy] = useState('name');

  const departments = useMemo(() => {
    const unique = new Set(items.map((item) => item.department));
    return ['ALL', ...Array.from(unique)];
  }, [items]);

  const filteredItems = useMemo(() => {
    const normalized = query.trim().toLowerCase();

    return [...items]
      .filter((item) => {
        const matchesDept = department === 'ALL' || item.department === department;
        const matchesQuery =
          !normalized ||
          `${item.name} ${item.email} ${item.department}`.toLowerCase().includes(normalized);
        return matchesDept && matchesQuery;
      })
      .sort((a, b) => {
        if (sortBy === 'marks-desc') return b.marks - a.marks;
        if (sortBy === 'marks-asc') return a.marks - b.marks;
        return a.name.localeCompare(b.name);
      });
  }, [items, query, department, sortBy]);

  const renderState = {
    filteredItems,
    totalCount: items.length,
    query,
    setQuery,
    department,
    setDepartment,
    departments,
    sortBy,
    setSortBy,
  };

  if (typeof render === 'function') {
    return render(renderState);
  }
  if (typeof children === 'function') {
    return children(renderState);
  }

  return null;
}
