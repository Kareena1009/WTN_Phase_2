import { useState, useEffect, useCallback } from 'react';
import { Search, SlidersHorizontal, RotateCcw, CalendarX } from 'lucide-react';
import PublicNavbar from '../components/PublicNavbar';
import EventCard from '../components/EventCard';
import { LoadingSpinner, EmptyState } from '../components/UI';
import { eventApi, categoryApi } from '../services/api';

export default function BrowseEventsPage({ embedded = false }) {
  const [events, setEvents] = useState([]);
  const [categories, setCategories] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showFilters, setShowFilters] = useState(false);

  const [filters, setFilters] = useState({
    keyword: '',
    categoryId: '',
    location: '',
    date: '',
    maxPrice: '',
    status: 'ALL',
  });

  const fetchEvents = useCallback(async (f = filters) => {
    setLoading(true);
    try {
      const params = {};
      if (f.keyword.trim()) params.keyword = f.keyword.trim();
      if (f.categoryId) params.categoryId = f.categoryId;
      if (f.location.trim()) params.location = f.location.trim();
      if (f.date) params.date = f.date;
      if (f.maxPrice !== '') params.maxPrice = f.maxPrice;
      if (f.status && f.status !== 'ALL') params.status = f.status;

      const { data } = await eventApi.search(params);
      setEvents(data.data || []);
    } catch {
      setEvents([]);
    } finally {
      setLoading(false);
    }
  }, [filters]);

  useEffect(() => {
    categoryApi.getAll().then((r) => setCategories(r.data.data || [])).catch(() => {});
    fetchEvents(filters);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const handleSearch = (e) => {
    e?.preventDefault();
    fetchEvents(filters);
  };

  const resetFilters = () => {
    const clean = { keyword: '', categoryId: '', location: '', date: '', maxPrice: '', status: 'ALL' };
    setFilters(clean);
    fetchEvents(clean);
  };

  const content = (
    <div className={embedded ? '' : 'mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8'}>
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
        <div>
          <p className="text-xs font-bold uppercase tracking-wider text-indigo-600">Discover &amp; Book</p>
          <h1 className="mt-1 text-2xl font-extrabold tracking-tight text-slate-900 sm:text-3xl">
            Campus Events Catalog
          </h1>
          <p className="mt-1 text-sm text-slate-500">
            Search by name or filter by category, location, date, and ticket price.
          </p>
        </div>
        <button
          onClick={() => setShowFilters((s) => !s)}
          className="btn-secondary self-start sm:self-auto"
        >
          <SlidersHorizontal className="h-4 w-4" />
          {showFilters ? 'Hide Filters' : 'More Filters'}
        </button>
      </div>

      {/* Search & Filters Card */}
      <form onSubmit={handleSearch} className="card mt-6 p-4 sm:p-5 space-y-4">
        <div className="flex flex-col gap-3 sm:flex-row">
          <div className="relative flex-1">
            <Search className="absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
            <input
              value={filters.keyword}
              onChange={(e) => setFilters((p) => ({ ...p, keyword: e.target.value }))}
              placeholder="Search events (e.g., TechConnect 2027, Hackathon, KL University)..."
              className="input-field pl-10"
            />
          </div>
          <select
            value={filters.categoryId}
            onChange={(e) => {
              const next = { ...filters, categoryId: e.target.value };
              setFilters(next);
              fetchEvents(next);
            }}
            className="input-field sm:w-52"
          >
            <option value="">All Categories</option>
            {categories.map((c) => (
              <option key={c.id} value={c.id}>{c.name}</option>
            ))}
          </select>
          <button type="submit" className="btn-primary sm:w-28">
            Search
          </button>
        </div>

        {showFilters && (
          <div className="grid gap-3 border-t border-slate-100 pt-4 sm:grid-cols-2 lg:grid-cols-4">
            <div>
              <label className="label-text">Location / Venue</label>
              <input
                value={filters.location}
                onChange={(e) => setFilters((p) => ({ ...p, location: e.target.value }))}
                placeholder="e.g., Vijayawada, KL University"
                className="input-field"
              />
            </div>
            <div>
              <label className="label-text">Event Date</label>
              <input
                type="date"
                value={filters.date}
                onChange={(e) => setFilters((p) => ({ ...p, date: e.target.value }))}
                className="input-field"
              />
            </div>
            <div>
              <label className="label-text">Max Price (₹)</label>
              <input
                type="number"
                min="0"
                value={filters.maxPrice}
                onChange={(e) => setFilters((p) => ({ ...p, maxPrice: e.target.value }))}
                placeholder="e.g., 300"
                className="input-field"
              />
            </div>
            <div>
              <label className="label-text">Event Status</label>
              <select
                value={filters.status}
                onChange={(e) => setFilters((p) => ({ ...p, status: e.target.value }))}
                className="input-field"
              >
                <option value="ALL">All Statuses</option>
                <option value="UPCOMING">Upcoming</option>
                <option value="COMPLETED">Completed</option>
              </select>
            </div>
          </div>
        )}

        <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
          <div className="flex flex-wrap gap-1.5">
            {categories.map((c) => (
              <button
                key={c.id}
                type="button"
                onClick={() => {
                  const next = { ...filters, categoryId: filters.categoryId === String(c.id) ? '' : String(c.id) };
                  setFilters(next);
                  fetchEvents(next);
                }}
                className={`rounded-full px-3 py-1 font-semibold transition ${
                  filters.categoryId === String(c.id)
                    ? 'bg-indigo-600 text-white'
                    : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
                }`}
              >
                {c.name}
              </button>
            ))}
          </div>
          <button
            type="button"
            onClick={resetFilters}
            className="inline-flex items-center gap-1 font-semibold text-slate-500 hover:text-slate-900"
          >
            <RotateCcw className="h-3.5 w-3.5" /> Reset
          </button>
        </div>
      </form>

      {/* Results */}
      <div className="mt-6">
        <p className="mb-4 text-xs font-semibold text-slate-500">
          Showing <span className="text-slate-900">{events.length}</span> event{events.length !== 1 ? 's' : ''}
        </p>

        {loading ? (
          <LoadingSpinner label="Searching events..." />
        ) : events.length === 0 ? (
          <EmptyState
            icon={CalendarX}
            title="No matching events found"
            description="Try adjusting your search keyword, category, date, or maximum price filter."
            action={<button onClick={resetFilters} className="btn-secondary">Clear Filters</button>}
          />
        ) : (
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {events.map((event) => (
              <EventCard key={event.id} event={event} />
            ))}
          </div>
        )}
      </div>
    </div>
  );

  if (embedded) return content;

  return (
    <div className="min-h-screen bg-slate-50">
      <PublicNavbar />
      {content}
    </div>
  );
}
