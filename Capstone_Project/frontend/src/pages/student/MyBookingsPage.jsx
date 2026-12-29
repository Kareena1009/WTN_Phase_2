import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { BookmarkCheck, CreditCard, Ticket, XCircle, Compass } from 'lucide-react';
import { bookingApi, extractError } from '../../services/api';
import { LoadingSpinner, StatusBadge, EmptyState } from '../../components/UI';
import { formatCurrency, formatDate, formatDateTime } from '../../utils/format';
import toast from 'react-hot-toast';

export default function MyBookingsPage() {
  const [bookings, setBookings] = useState([]);
  const [loading, setLoading] = useState(true);
  const [cancellingId, setCancellingId] = useState(null);

  const loadBookings = async () => {
    setLoading(true);
    try {
      const { data } = await bookingApi.getMy();
      setBookings(data.data || []);
    } catch (err) {
      toast.error(extractError(err, 'Failed to load bookings.'));
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadBookings();
  }, []);

  const handleCancel = async (b) => {
    if (!window.confirm(`Cancel booking ${b.bookingCode} for "${b.eventTitle}"?`)) return;
    setCancellingId(b.id);
    try {
      await bookingApi.cancel(b.id);
      toast.success('Booking cancelled and seats released.');
      loadBookings();
    } catch (err) {
      toast.error(extractError(err, 'Could not cancel booking.'));
    } finally {
      setCancellingId(null);
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-end">
        <div>
          <p className="text-xs font-bold uppercase tracking-wider text-indigo-600">Student Portal</p>
          <h1 className="mt-1 text-2xl font-extrabold text-slate-900">My Bookings</h1>
          <p className="mt-1 text-sm text-slate-500">Track your reservations, payment statuses, and transaction IDs.</p>
        </div>
        <Link to="/student/events" className="btn-primary self-start">
          <Compass className="h-4 w-4" /> Browse Events
        </Link>
      </div>

      {loading ? (
        <LoadingSpinner label="Loading your bookings..." />
      ) : bookings.length === 0 ? (
        <EmptyState
          icon={BookmarkCheck}
          title="No bookings yet"
          description="Explore upcoming campus events like TechConnect 2027 and book your first ticket!"
          action={<Link to="/student/events" className="btn-primary">Explore Events</Link>}
        />
      ) : (
        <div className="card overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full text-left text-sm">
              <thead className="border-b border-slate-200 bg-slate-50 text-[11px] font-bold uppercase tracking-wider text-slate-500">
                <tr>
                  <th className="px-5 py-3.5">Booking ID</th>
                  <th className="px-5 py-3.5">Event</th>
                  <th className="px-5 py-3.5">Qty</th>
                  <th className="px-5 py-3.5">Amount</th>
                  <th className="px-5 py-3.5">Payment / Txn ID</th>
                  <th className="px-5 py-3.5">Status</th>
                  <th className="px-5 py-3.5 text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {bookings.map((b) => (
                  <tr key={b.id} className="hover:bg-slate-50/70 transition">
                    <td className="px-5 py-4">
                      <p className="font-mono text-xs font-bold text-indigo-700">{b.bookingCode}</p>
                      <p className="text-[11px] text-slate-400">{formatDateTime(b.createdAt)}</p>
                    </td>
                    <td className="px-5 py-4">
                      <Link to={`/events/${b.eventId}`} className="font-bold text-slate-900 hover:text-indigo-600">
                        {b.eventTitle}
                      </Link>
                      <p className="text-xs text-slate-500">{formatDate(b.eventDate)} • {b.venue}</p>
                    </td>
                    <td className="px-5 py-4 font-semibold text-slate-800">{b.quantity}</td>
                    <td className="px-5 py-4 font-bold text-slate-900">{formatCurrency(b.totalAmount)}</td>
                    <td className="px-5 py-4">
                      {b.latestTransactionId ? (
                        <div>
                          <p className="font-mono text-[11px] font-semibold text-slate-700">{b.latestTransactionId}</p>
                          <p className="text-[11px] text-slate-500">{b.latestPaymentMethod} • {b.latestPaymentStatus}</p>
                        </div>
                      ) : (
                        <span className="text-xs text-slate-400">Awaiting payment</span>
                      )}
                    </td>
                    <td className="px-5 py-4">
                      <StatusBadge status={b.status} />
                    </td>
                    <td className="px-5 py-4 text-right">
                      <div className="inline-flex items-center gap-2">
                        {(b.status === 'PENDING' || b.status === 'FAILED') && (
                          <Link
                            to={`/payment/${b.id}`}
                            className="inline-flex items-center gap-1 rounded-lg bg-indigo-600 px-3 py-1.5 text-xs font-semibold text-white hover:bg-indigo-700"
                          >
                            <CreditCard className="h-3.5 w-3.5" /> Pay Now
                          </Link>
                        )}
                        {b.status === 'CONFIRMED' && (
                          <Link
                            to="/student/tickets"
                            className="inline-flex items-center gap-1 rounded-lg bg-emerald-50 border border-emerald-200 px-3 py-1.5 text-xs font-semibold text-emerald-700 hover:bg-emerald-100"
                          >
                            <Ticket className="h-3.5 w-3.5" /> QR Ticket
                          </Link>
                        )}
                        {b.status !== 'CANCELLED' && (
                          <button
                            onClick={() => handleCancel(b)}
                            disabled={cancellingId === b.id}
                            className="inline-flex items-center gap-1 rounded-lg border border-slate-200 px-2.5 py-1.5 text-xs font-semibold text-slate-600 hover:border-rose-300 hover:text-rose-600"
                            title="Cancel Booking"
                          >
                            <XCircle className="h-3.5 w-3.5" />
                          </button>
                        )}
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
