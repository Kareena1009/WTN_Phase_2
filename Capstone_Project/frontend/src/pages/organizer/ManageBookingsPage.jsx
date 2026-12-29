import { useState, useEffect } from 'react';
import { Search, BookmarkCheck } from 'lucide-react';
import { bookingApi, eventApi, extractError } from '../../services/api';
import { LoadingSpinner, StatusBadge, EmptyState } from '../../components/UI';
import { formatCurrency, formatDateTime } from '../../utils/format';
import toast from 'react-hot-toast';

export default function ManageBookingsPage() {
  const [bookings, setBookings] = useState([]);
  const [events, setEvents] = useState([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState('');
  const [eventFilter, setEventFilter] = useState('');
  const [statusFilter, setStatusFilter] = useState('ALL');

  useEffect(() => {
    Promise.all([bookingApi.getOrganizer(), eventApi.getMine()])
      .then(([bRes, eRes]) => {
        setBookings(bRes.data.data || []);
        setEvents(eRes.data.data || []);
      })
      .catch((err) => toast.error(extractError(err)))
      .finally(() => setLoading(false));
  }, []);

  const filtered = bookings.filter((b) => {
    const matchesSearch =
      !search.trim() ||
      b.bookingCode.toLowerCase().includes(search.toLowerCase()) ||
      b.studentName.toLowerCase().includes(search.toLowerCase()) ||
      b.studentEmail.toLowerCase().includes(search.toLowerCase()) ||
      b.eventTitle.toLowerCase().includes(search.toLowerCase());
    const matchesEvent = !eventFilter || String(b.eventId) === eventFilter;
    const matchesStatus = statusFilter === 'ALL' || b.status === statusFilter;
    return matchesSearch && matchesEvent && matchesStatus;
  });

  const confirmedTotal = filtered
    .filter((b) => b.status === 'CONFIRMED')
    .reduce((sum, b) => sum + Number(b.totalAmount || 0), 0);

  return (
    <div className="space-y-6">
      <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-end">
        <div>
          <p className="text-xs font-bold uppercase tracking-wider text-indigo-600">Organizer Studio</p>
          <h1 className="mt-1 text-2xl font-extrabold text-slate-900">Booking Management</h1>
          <p className="mt-1 text-sm text-slate-500">All student bookings, payment transaction IDs, and ticket counts.</p>
        </div>
        <div className="rounded-xl bg-emerald-50 border border-emerald-200 px-4 py-2 text-right">
          <p className="text-[10px] font-bold uppercase tracking-wider text-emerald-700">Confirmed Value (Filtered)</p>
          <p className="text-lg font-extrabold text-emerald-800">{formatCurrency(confirmedTotal)}</p>
        </div>
      </div>

      {/* Filters */}
      <div className="card p-4 flex flex-col gap-3 sm:flex-row">
        <div className="relative flex-1">
          <Search className="absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
          <input
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search by booking ID, student name, email, or event..."
            className="input-field pl-10"
          />
        </div>
        <select
          value={eventFilter}
          onChange={(e) => setEventFilter(e.target.value)}
          className="input-field sm:w-56"
        >
          <option value="">All Events</option>
          {events.map((ev) => (
            <option key={ev.id} value={String(ev.id)}>{ev.title}</option>
          ))}
        </select>
        <select
          value={statusFilter}
          onChange={(e) => setStatusFilter(e.target.value)}
          className="input-field sm:w-44"
        >
          <option value="ALL">All Statuses</option>
          <option value="CONFIRMED">Confirmed</option>
          <option value="PENDING">Pending</option>
          <option value="FAILED">Failed</option>
          <option value="CANCELLED">Cancelled</option>
        </select>
      </div>

      {loading ? (
        <LoadingSpinner label="Loading bookings..." />
      ) : filtered.length === 0 ? (
        <EmptyState
          icon={BookmarkCheck}
          title="No bookings match your filters"
          description="Try clearing the search query or selecting a different event."
        />
      ) : (
        <div className="card overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full text-left text-sm">
              <thead className="border-b border-slate-200 bg-slate-50 text-[11px] font-bold uppercase tracking-wider text-slate-500">
                <tr>
                  <th className="px-5 py-3.5">Booking ID</th>
                  <th className="px-5 py-3.5">Student</th>
                  <th className="px-5 py-3.5">Event</th>
                  <th className="px-5 py-3.5">Qty</th>
                  <th className="px-5 py-3.5">Amount</th>
                  <th className="px-5 py-3.5">Payment Details</th>
                  <th className="px-5 py-3.5">Status</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {filtered.map((b) => (
                  <tr key={b.id} className="hover:bg-slate-50/70">
                    <td className="px-5 py-3.5">
                      <p className="font-mono text-xs font-bold text-indigo-700">{b.bookingCode}</p>
                      <p className="text-[11px] text-slate-400">{formatDateTime(b.createdAt)}</p>
                    </td>
                    <td className="px-5 py-3.5">
                      <p className="font-semibold text-slate-900">{b.studentName}</p>
                      <p className="text-xs text-slate-500">{b.studentEmail}</p>
                    </td>
                    <td className="px-5 py-3.5 font-medium text-slate-800">{b.eventTitle}</td>
                    <td className="px-5 py-3.5 font-bold">{b.quantity}</td>
                    <td className="px-5 py-3.5 font-bold text-slate-900">{formatCurrency(b.totalAmount)}</td>
                    <td className="px-5 py-3.5">
                      {b.latestTransactionId ? (
                        <div>
                          <p className="font-mono text-[11px] font-semibold text-slate-700">{b.latestTransactionId}</p>
                          <p className="text-[11px] text-slate-500">{b.latestPaymentMethod} • {b.latestPaymentStatus}</p>
                        </div>
                      ) : (
                        <span className="text-xs text-slate-400">No payment yet</span>
                      )}
                    </td>
                    <td className="px-5 py-3.5"><StatusBadge status={b.status} /></td>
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
