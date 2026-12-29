import { useState, useEffect } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import {
  ArrowLeft,
  Calendar,
  Clock,
  MapPin,
  Users,
  Building2,
  ShieldCheck,
  QrCode,
  Minus,
  Plus,
  CreditCard,
} from 'lucide-react';
import PublicNavbar from '../components/PublicNavbar';
import { LoadingSpinner, StatusBadge } from '../components/UI';
import { eventApi, bookingApi, extractError } from '../services/api';
import { useAuth } from '../context/AuthContext';
import { formatCurrency, formatDate, formatTime, FALLBACK_EVENT_IMAGE } from '../utils/format';
import toast from 'react-hot-toast';

export default function EventDetailPage() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { isAuthenticated, isOrganizer } = useAuth();
  const [event, setEvent] = useState(null);
  const [loading, setLoading] = useState(true);
  const [qty, setQty] = useState(1);
  const [bookingLoading, setBookingLoading] = useState(false);

  useEffect(() => {
    eventApi
      .getById(id)
      .then((res) => setEvent(res.data.data))
      .catch(() => toast.error('Event not found'))
      .finally(() => setLoading(false));
  }, [id]);

  const handleBookNow = async () => {
    if (!isAuthenticated) {
      toast('Please sign in to book tickets', { icon: '🔐' });
      navigate('/login');
      return;
    }
    setBookingLoading(true);
    try {
      const { data } = await bookingApi.create({ eventId: Number(id), quantity: qty });
      toast.success('Seats reserved! Complete payment to receive your QR ticket.');
      navigate(`/payment/${data.data.id}`);
    } catch (err) {
      toast.error(extractError(err, 'Could not create booking.'));
    } finally {
      setBookingLoading(false);
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-slate-50">
        <PublicNavbar />
        <LoadingSpinner label="Loading event details..." />
      </div>
    );
  }

  if (!event) {
    return (
      <div className="min-h-screen bg-slate-50">
        <PublicNavbar />
        <div className="mx-auto max-w-3xl px-4 py-20 text-center">
          <h2 className="text-2xl font-bold text-slate-900">Event Not Found</h2>
          <Link to="/events" className="btn-primary mt-4">Back to Events</Link>
        </div>
      </div>
    );
  }

  const maxSelectable = Math.min(10, event.availableSeats);
  const soldOut = event.availableSeats <= 0;
  const totalAmount = Number(event.price) * qty;
  const isBookable = event.status === 'UPCOMING' && !soldOut;

  return (
    <div className="min-h-screen bg-slate-50 pb-16">
      <PublicNavbar />

      <div className="mx-auto max-w-6xl px-4 pt-8 sm:px-6 lg:px-8">
        <button
          onClick={() => navigate(-1)}
          className="mb-5 inline-flex items-center gap-1.5 text-sm font-semibold text-slate-600 hover:text-slate-900"
        >
          <ArrowLeft className="h-4 w-4" /> Back
        </button>

        <div className="grid gap-8 lg:grid-cols-3">
          {/* Event Main Column */}
          <div className="lg:col-span-2 space-y-6">
            <div className="card overflow-hidden">
              <div className="relative h-72 sm:h-96 bg-navy-900">
                <img
                  src={event.imageUrl || FALLBACK_EVENT_IMAGE}
                  alt={event.title}
                  onError={(e) => {
                    e.currentTarget.onerror = null;
                    e.currentTarget.src = FALLBACK_EVENT_IMAGE;
                  }}
                  className="h-full w-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-navy-950/90 via-navy-950/25 to-transparent" />
                <div className="absolute left-5 top-5 flex gap-2">
                  <span
                    className="rounded-full px-3 py-1 text-xs font-bold text-white"
                    style={{ backgroundColor: event.categoryColor || '#4F46E5' }}
                  >
                    {event.categoryName}
                  </span>
                  <StatusBadge status={event.status} />
                </div>
                <div className="absolute bottom-5 left-5 right-5 text-white">
                  <h1 className="text-2xl font-extrabold sm:text-4xl">{event.title}</h1>
                  <p className="mt-2 flex items-center gap-2 text-sm text-slate-200">
                    <Building2 className="h-4 w-4 text-indigo-300" />
                    Hosted by {event.organizationName}
                  </p>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4 border-b border-slate-100 bg-slate-50/70 p-5 sm:grid-cols-4">
                <div>
                  <p className="text-[11px] font-bold uppercase tracking-wider text-slate-400">Date</p>
                  <p className="mt-1 flex items-center gap-1.5 text-sm font-bold text-slate-900">
                    <Calendar className="h-4 w-4 text-indigo-600" />
                    {formatDate(event.eventDate)}
                  </p>
                </div>
                <div>
                  <p className="text-[11px] font-bold uppercase tracking-wider text-slate-400">Time</p>
                  <p className="mt-1 flex items-center gap-1.5 text-sm font-bold text-slate-900">
                    <Clock className="h-4 w-4 text-indigo-600" />
                    {formatTime(event.eventTime)}
                  </p>
                </div>
                <div>
                  <p className="text-[11px] font-bold uppercase tracking-wider text-slate-400">Venue</p>
                  <p className="mt-1 flex items-center gap-1.5 text-sm font-bold text-slate-900">
                    <MapPin className="h-4 w-4 text-indigo-600" />
                    {event.venue}
                  </p>
                </div>
                <div>
                  <p className="text-[11px] font-bold uppercase tracking-wider text-slate-400">Availability</p>
                  <p className="mt-1 flex items-center gap-1.5 text-sm font-bold text-slate-900">
                    <Users className="h-4 w-4 text-emerald-600" />
                    {event.availableSeats} / {event.totalSeats}
                  </p>
                </div>
              </div>

              <div className="p-6">
                <h2 className="text-lg font-extrabold text-slate-900">About This Event</h2>
                <p className="mt-3 whitespace-pre-line text-sm leading-relaxed text-slate-600">
                  {event.description}
                </p>

                <div className="mt-6 grid gap-3 sm:grid-cols-2">
                  <div className="flex items-start gap-3 rounded-xl bg-slate-50 p-4 border border-slate-100">
                    <QrCode className="h-5 w-5 text-indigo-600 shrink-0 mt-0.5" />
                    <div>
                      <p className="text-xs font-bold text-slate-900">Instant QR Entry Pass</p>
                      <p className="text-xs text-slate-500">HMAC-signed QR ticket &amp; PDF issued right after payment.</p>
                    </div>
                  </div>
                  <div className="flex items-start gap-3 rounded-xl bg-slate-50 p-4 border border-slate-100">
                    <ShieldCheck className="h-5 w-5 text-emerald-600 shrink-0 mt-0.5" />
                    <div>
                      <p className="text-xs font-bold text-slate-900">Verified Gate Check-in</p>
                      <p className="text-xs text-slate-500">Single-use QR verification prevents duplicate ticket use.</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Booking Summary Sidebar */}
          <div>
            <div className="card sticky top-24 p-6">
              <div className="flex items-baseline justify-between border-b border-slate-100 pb-4">
                <div>
                  <p className="text-xs font-bold uppercase tracking-wider text-slate-400">Ticket Price</p>
                  <p className="mt-1 text-3xl font-extrabold text-slate-900">
                    {Number(event.price) === 0 ? 'FREE' : formatCurrency(event.price)}
                  </p>
                </div>
                <span className="text-xs font-semibold text-slate-500">per seat</span>
              </div>

              {isBookable ? (
                <>
                  <div className="mt-5">
                    <label className="label-text">Select Quantity</label>
                    <div className="flex items-center justify-between rounded-xl border border-slate-200 bg-slate-50 p-2">
                      <button
                        type="button"
                        onClick={() => setQty((q) => Math.max(1, q - 1))}
                        disabled={qty <= 1}
                        className="flex h-9 w-9 items-center justify-center rounded-lg bg-white border border-slate-200 text-slate-700 hover:bg-slate-100 disabled:opacity-40"
                      >
                        <Minus className="h-4 w-4" />
                      </button>
                      <span className="text-lg font-extrabold text-slate-900">{qty} Ticket{qty > 1 ? 's' : ''}</span>
                      <button
                        type="button"
                        onClick={() => setQty((q) => Math.min(maxSelectable, q + 1))}
                        disabled={qty >= maxSelectable}
                        className="flex h-9 w-9 items-center justify-center rounded-lg bg-white border border-slate-200 text-slate-700 hover:bg-slate-100 disabled:opacity-40"
                      >
                        <Plus className="h-4 w-4" />
                      </button>
                    </div>
                    <p className="mt-1.5 text-[11px] text-slate-500">
                      Max {maxSelectable} ticket(s) available for this order.
                    </p>
                  </div>

                  <div className="mt-5 space-y-2 rounded-xl bg-slate-50 p-4 text-sm border border-slate-100">
                    <div className="flex justify-between text-slate-600">
                      <span>{formatCurrency(event.price)} × {qty}</span>
                      <span className="font-semibold text-slate-900">{formatCurrency(totalAmount)}</span>
                    </div>
                    <div className="flex justify-between text-slate-600">
                      <span>Platform Fee</span>
                      <span className="font-semibold text-emerald-600">₹0 (Student Waiver)</span>
                    </div>
                    <div className="flex justify-between border-t border-slate-200 pt-2 text-base font-extrabold text-slate-900">
                      <span>Total Payable</span>
                      <span>{formatCurrency(totalAmount)}</span>
                    </div>
                  </div>

                  <button
                    onClick={handleBookNow}
                    disabled={bookingLoading}
                    className="btn-primary mt-5 w-full py-3.5 text-base"
                  >
                    <CreditCard className="h-4 w-4" />
                    {bookingLoading ? 'Reserving Seats...' : 'Book & Proceed to Payment'}
                  </button>

                  {isOrganizer && (
                    <p className="mt-3 text-center text-[11px] text-slate-500">
                      Logged in as Organizer. Booking will be placed under your account.
                    </p>
                  )}
                </>
              ) : (
                <div className="mt-5 rounded-xl bg-slate-100 p-4 text-center">
                  <p className="text-sm font-bold text-slate-700">
                    {soldOut ? 'All Seats Sold Out' : 'Event Completed / Closed'}
                  </p>
                  <p className="mt-1 text-xs text-slate-500">
                    Ticket bookings are no longer available for this event.
                  </p>
                </div>
              )}

              <p className="mt-4 text-center text-[11px] text-slate-400">
                Simulated demo payment gateway • No real money is charged
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
