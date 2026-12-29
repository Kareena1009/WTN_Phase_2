import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { CalendarPlus, Pencil, Trash2, ExternalLink, CalendarDays } from 'lucide-react';
import { eventApi, extractError } from '../../services/api';
import { LoadingSpinner, StatusBadge, EmptyState } from '../../components/UI';
import { formatCurrency, formatDate, FALLBACK_EVENT_IMAGE } from '../../utils/format';
import toast from 'react-hot-toast';

export default function ManageEventsPage() {
  const [events, setEvents] = useState([]);
  const [loading, setLoading] = useState(true);
  const [tab, setTab] = useState('ALL');

  const load = () => {
    setLoading(true);
    eventApi
      .getMine()
      .then((res) => setEvents(res.data.data || []))
      .catch((err) => toast.error(extractError(err)))
      .finally(() => setLoading(false));
  };

  useEffect(() => {
    load();
  }, []);

  const handleDelete = async (ev) => {
    if (!window.confirm(`Delete "${ev.title}"? This will also remove associated bookings and tickets.`)) return;
    try {
      await eventApi.remove(ev.id);
      toast.success(`Deleted "${ev.title}".`);
      load();
    } catch (err) {
      toast.error(extractError(err));
    }
  };

  const filtered = tab === 'ALL' ? events : events.filter((e) => e.status === tab);

  return (
    <div className="space-y-6">
      <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-end">
        <div>
          <p className="text-xs font-bold uppercase tracking-wider text-indigo-600">Organizer Studio</p>
          <h1 className="mt-1 text-2xl font-extrabold text-slate-900">Manage Events</h1>
          <p className="mt-1 text-sm text-slate-500">Create, edit, publish, or remove upcoming and completed events.</p>
        </div>
        <Link to="/organizer/events/new" className="btn-primary self-start">
          <CalendarPlus className="h-4 w-4" /> Create Event
        </Link>
      </div>

      {/* Tabs */}
      <div className="flex gap-2">
        {['ALL', 'UPCOMING', 'COMPLETED', 'CANCELLED'].map((t) => (
          <button
            key={t}
            onClick={() => setTab(t)}
            className={`rounded-xl px-4 py-2 text-xs font-bold transition ${
              tab === t
                ? 'bg-slate-900 text-white shadow-sm'
                : 'border border-slate-200 bg-white text-slate-600 hover:bg-slate-50'
            }`}
          >
            {t} ({t === 'ALL' ? events.length : events.filter((e) => e.status === t).length})
          </button>
        ))}
      </div>

      {loading ? (
        <LoadingSpinner label="Loading your events..." />
      ) : filtered.length === 0 ? (
        <EmptyState
          icon={CalendarDays}
          title="No events in this tab"
          description="Create a new event to start accepting student bookings."
          action={<Link to="/organizer/events/new" className="btn-primary">Create Event</Link>}
        />
      ) : (
        <div className="card overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full text-left text-sm">
              <thead className="border-b border-slate-200 bg-slate-50 text-[11px] font-bold uppercase tracking-wider text-slate-500">
                <tr>
                  <th className="px-5 py-3.5">Event</th>
                  <th className="px-5 py-3.5">Category</th>
                  <th className="px-5 py-3.5">Date &amp; Venue</th>
                  <th className="px-5 py-3.5">Price</th>
                  <th className="px-5 py-3.5">Seats (Booked/Total)</th>
                  <th className="px-5 py-3.5">Status</th>
                  <th className="px-5 py-3.5 text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {filtered.map((ev) => (
                  <tr key={ev.id} className="hover:bg-slate-50/70 transition">
                    <td className="px-5 py-3.5">
                      <div className="flex items-center gap-3">
                        <img
                          src={ev.imageUrl || FALLBACK_EVENT_IMAGE}
                          alt={ev.title}
                          onError={(e) => {
                            e.currentTarget.onerror = null;
                            e.currentTarget.src = FALLBACK_EVENT_IMAGE;
                          }}
                          className="h-11 w-16 rounded-lg object-cover shrink-0 bg-slate-900"
                        />
                        <div className="min-w-0">
                          <p className="font-bold text-slate-900 truncate max-w-[200px]">{ev.title}</p>
                          {ev.featured && <span className="text-[10px] font-bold text-amber-600">★ Featured</span>}
                        </div>
                      </div>
                    </td>
                    <td className="px-5 py-3.5">
                      <span
                        className="rounded-full px-2.5 py-0.5 text-[11px] font-semibold text-white whitespace-nowrap"
                        style={{ backgroundColor: ev.categoryColor || '#4F46E5' }}
                      >
                        {ev.categoryName}
                      </span>
                    </td>
                    <td className="px-5 py-3.5">
                      <p className="font-semibold text-slate-800 whitespace-nowrap">{formatDate(ev.eventDate)}</p>
                      <p className="text-xs text-slate-500">{ev.venue}</p>
                    </td>
                    <td className="px-5 py-3.5 font-bold text-slate-900">{formatCurrency(ev.price)}</td>
                    <td className="px-5 py-3.5">
                      <span className="font-bold text-slate-900">{ev.bookedSeats}</span>
                      <span className="text-slate-400"> / {ev.totalSeats}</span>
                      <p className="text-[11px] text-emerald-600 font-semibold">{ev.availableSeats} left</p>
                    </td>
                    <td className="px-5 py-3.5"><StatusBadge status={ev.status} /></td>
                    <td className="px-5 py-3.5 text-right">
                      <div className="inline-flex items-center gap-1.5">
                        <Link
                          to={`/events/${ev.id}`}
                          className="rounded-lg border border-slate-200 p-2 text-slate-600 hover:bg-slate-100"
                          title="View Public Page"
                        >
                          <ExternalLink className="h-3.5 w-3.5" />
                        </Link>
                        <Link
                          to={`/organizer/events/${ev.id}/edit`}
                          className="rounded-lg border border-slate-200 p-2 text-indigo-600 hover:bg-indigo-50"
                          title="Edit Event"
                        >
                          <Pencil className="h-3.5 w-3.5" />
                        </Link>
                        <button
                          onClick={() => handleDelete(ev)}
                          className="rounded-lg border border-slate-200 p-2 text-rose-600 hover:bg-rose-50"
                          title="Delete Event"
                        >
                          <Trash2 className="h-3.5 w-3.5" />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}
    </div>
  );
}
