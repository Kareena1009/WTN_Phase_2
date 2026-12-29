import { useState, useEffect } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import {
  Smartphone,
  CreditCard,
  Building,
  ShieldCheck,
  CheckCircle2,
  XCircle,
  AlertTriangle,
  ArrowRight,
  Ticket,
} from 'lucide-react';
import PublicNavbar from '../components/PublicNavbar';
import { LoadingSpinner, StatusBadge } from '../components/UI';
import { bookingApi, paymentApi, extractError } from '../services/api';
import { formatCurrency, formatDate, formatTime } from '../utils/format';
import toast from 'react-hot-toast';

export default function PaymentPage() {
  const { bookingId } = useParams();
  const navigate = useNavigate();
  const [booking, setBooking] = useState(null);
  const [loading, setLoading] = useState(true);
  const [method, setMethod] = useState('UPI');
  const [referenceLabel, setReferenceLabel] = useState('student@okaxis');
  const [simulateFailure, setSimulateFailure] = useState(false);
  const [processing, setProcessing] = useState(false);
  const [result, setResult] = useState(null);

  useEffect(() => {
    bookingApi
      .getById(bookingId)
      .then((res) => setBooking(res.data.data))
      .catch((err) => toast.error(extractError(err, 'Booking not found.')))
      .finally(() => setLoading(false));
  }, [bookingId]);

  const handlePay = async (e) => {
    e.preventDefault();
    setProcessing(true);
    try {
      const { data } = await paymentApi.process({
        bookingId: Number(bookingId),
        paymentMethod: method,
        referenceLabel,
        simulateFailure,
      });
      setResult(data.data);
      if (data.success) {
        toast.success('Payment successful! Your QR ticket(s) are ready.');
      } else {
        toast.error('Payment failed (simulated). Seats released.');
      }
      const updated = await bookingApi.getById(bookingId);
      setBooking(updated.data.data);
    } catch (err) {
      toast.error(extractError(err, 'Payment processing error.'));
    } finally {
      setProcessing(false);
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-slate-50">
        <PublicNavbar />
        <LoadingSpinner label="Loading checkout..." />
      </div>
    );
  }

  if (!booking) {
    return (
      <div className="min-h-screen bg-slate-50">
        <PublicNavbar />
        <div className="mx-auto max-w-2xl px-4 py-20 text-center">
          <h2 className="text-2xl font-bold">Booking Not Found</h2>
          <Link to="/student/bookings" className="btn-primary mt-4">Go to My Bookings</Link>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-slate-50 pb-16">
      <PublicNavbar />

      <div className="mx-auto max-w-4xl px-4 pt-8 sm:px-6 lg:px-8">
        {/* Simulation Notice */}
        <div className="mb-6 flex items-start gap-3 rounded-2xl border border-amber-200 bg-amber-50 p-4 text-amber-900">
          <AlertTriangle className="h-5 w-5 shrink-0 text-amber-600 mt-0.5" />
          <div className="text-xs leading-relaxed">
            <p className="font-bold">Simulated Payment Gateway (Capstone Demo Mode)</p>
            <p>Do <strong>not</strong> enter real card numbers, CVVs, or bank passwords. This module simulates UPI, Card, and Net Banking transactions for demonstration only.</p>
          </div>
        </div>

        {/* Result View */}
        {result && (
          <div className={`card mb-6 p-6 border-2 ${result.status === 'SUCCESS' ? 'border-emerald-300 bg-emerald-50/40' : 'border-rose-300 bg-rose-50/40'}`}>
            <div className="flex flex-col items-center text-center sm:flex-row sm:text-left gap-5">
              {result.status === 'SUCCESS' ? (
                <CheckCircle2 className="h-14 w-14 shrink-0 text-emerald-600" />
              ) : (
                <XCircle className="h-14 w-14 shrink-0 text-rose-600" />
              )}
              <div className="flex-1">
                <h2 className="text-xl font-extrabold text-slate-900">
                  {result.status === 'SUCCESS' ? 'Payment Confirmed & Tickets Issued!' : 'Simulated Payment Failed'}
                </h2>
                <p className="mt-1 text-sm text-slate-600">
                  {result.status === 'SUCCESS'
                    ? `Transaction ${result.transactionId} succeeded for ${formatCurrency(result.amount)}. ${result.ticketsIssued} QR ticket(s) are now available.`
                    : result.failureReason || 'The payment gateway declined the demo request. No amount was charged.'}
                </p>
                <div className="mt-4 flex flex-wrap gap-3 justify-center sm:justify-start">
                  {result.status === 'SUCCESS' ? (
                    <>
                      <button onClick={() => navigate('/student/tickets')} className="btn-primary">
                        <Ticket className="h-4 w-4" /> View My QR Tickets
                      </button>
                      <Link to="/student/bookings" className="btn-secondary">Booking History</Link>
                    </>
                  ) : (
                    <button
                      onClick={() => {
                        setResult(null);
                        setSimulateFailure(false);
                      }}
                      className="btn-primary"
                    >
                      Retry Payment (Success Mode)
                    </button>
                  )}
                </div>
              </div>
            </div>
          </div>
        )}

        <div className="grid gap-6 md:grid-cols-5">
          {/* Payment Methods */}
          <form onSubmit={handlePay} className="card p-6 md:col-span-3 space-y-5">
            <div className="flex items-center justify-between">
              <h1 className="text-xl font-extrabold text-slate-900">Complete Payment</h1>
              <StatusBadge status={booking.status} />
            </div>

            {booking.status === 'CONFIRMED' && !result ? (
              <div className="rounded-xl bg-emerald-50 border border-emerald-200 p-5 text-center">
                <CheckCircle2 className="mx-auto h-10 w-10 text-emerald-600" />
                <p className="mt-2 font-bold text-emerald-900">This booking is already paid and confirmed!</p>
                <Link to="/student/tickets" className="btn-primary mt-4">View My QR Tickets</Link>
              </div>
            ) : (
              <>
                <div className="grid grid-cols-3 gap-2.5">
                  {[
                    { id: 'UPI', label: 'UPI', icon: Smartphone },
                    { id: 'CARD', label: 'Card (Sim)', icon: CreditCard },
                    { id: 'NET_BANKING', label: 'Net Banking', icon: Building },
                  ].map(({ id, label, icon: Icon }) => (
                    <button
                      key={id}
                      type="button"
                      onClick={() => {
                        setMethod(id);
                        setReferenceLabel(
                          id === 'UPI' ? 'student@okaxis' : id === 'CARD' ? 'DEMO-VISA' : 'KL-DEMO-BANK'
                        );
                      }}
                      className={`flex flex-col items-center gap-1.5 rounded-xl border p-3.5 text-xs font-bold transition ${
                        method === id
                          ? 'border-indigo-600 bg-indigo-50 text-indigo-700 ring-2 ring-indigo-500/20'
                          : 'border-slate-200 bg-white text-slate-600 hover:bg-slate-50'
                      }`}
                    >
                      <Icon className="h-5 w-5" />
                      {label}
                    </button>
                  ))}
                </div>

                {method === 'UPI' && (
                  <div>
                    <label className="label-text">Simulated UPI ID</label>
                    <input
                      value={referenceLabel}
                      onChange={(e) => setReferenceLabel(e.target.value)}
                      placeholder="student@okaxis"
                      className="input-field"
                    />
                  </div>
                )}

                {method === 'CARD' && (
                  <div className="rounded-xl border border-slate-200 bg-slate-50 p-4 space-y-2 text-xs text-slate-600">
                    <p className="font-bold text-slate-800">Masked Demo Card Selected</p>
                    <p className="font-mono text-sm tracking-widest text-slate-900">•••• •••• •••• DEMO-4242</p>
                    <p>No real card number or CVV is requested or stored by EventFlow.</p>
                  </div>
                )}

                {method === 'NET_BANKING' && (
                  <div>
                    <label className="label-text">Select Demo Bank</label>
                    <select
                      value={referenceLabel}
                      onChange={(e) => setReferenceLabel(e.target.value)}
                      className="input-field"
                    >
                      <option value="SBI-DEMO">State Bank of India (Demo)</option>
                      <option value="HDFC-DEMO">HDFC Bank (Demo)</option>
                      <option value="ICICI-DEMO">ICICI Bank (Demo)</option>
                      <option value="AXIS-DEMO">Axis Bank (Demo)</option>
                    </select>
                  </div>
                )}

                {/* Toggle to test failure handling */}
                <label className="flex cursor-pointer items-center justify-between rounded-xl border border-slate-200 bg-slate-50 px-4 py-3">
                  <div>
                    <p className="text-xs font-bold text-slate-900">Simulate Payment Failure</p>
                    <p className="text-[11px] text-slate-500">Turn on to demonstrate failure handling &amp; seat restoration.</p>
                  </div>
                  <input
                    type="checkbox"
                    checked={simulateFailure}
                    onChange={(e) => setSimulateFailure(e.target.checked)}
                    className="h-4 w-4 rounded border-slate-300 text-rose-600 focus:ring-rose-500"
                  />
                </label>

                <button
                  type="submit"
                  disabled={processing || booking.status === 'CANCELLED'}
                  className={simulateFailure ? 'btn-danger w-full py-3.5' : 'btn-primary w-full py-3.5'}
                >
                  <ShieldCheck className="h-4 w-4" />
                  {processing
                    ? 'Processing Simulated Payment...'
                    : simulateFailure
                    ? `Test Failure (${formatCurrency(booking.totalAmount)})`
                    : `Pay ${formatCurrency(booking.totalAmount)} (Demo)`}
                  {!processing && <ArrowRight className="h-4 w-4" />}
                </button>
              </>
            )}
          </form>

          {/* Order Summary */}
          <div className="card p-6 md:col-span-2 space-y-4 self-start">
            <h2 className="text-sm font-bold uppercase tracking-wider text-slate-500">Booking Summary</h2>
            <div className="rounded-xl bg-slate-900 p-4 text-white">
              <p className="text-[11px] font-semibold uppercase tracking-widest text-indigo-300">{booking.categoryName}</p>
              <p className="mt-1 text-base font-extrabold">{booking.eventTitle}</p>
              <p className="mt-2 text-xs text-slate-300">
                {formatDate(booking.eventDate)} • {formatTime(booking.eventTime)}
              </p>
              <p className="text-xs text-slate-300">{booking.venue}, {booking.city}</p>
            </div>

            <div className="space-y-2 text-sm">
              <div className="flex justify-between">
                <span className="text-slate-500">Booking ID</span>
                <span className="font-mono text-xs font-bold text-slate-900">{booking.bookingCode}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-500">Quantity</span>
                <span className="font-semibold text-slate-900">{booking.quantity} ticket(s)</span>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-500">Unit Price</span>
                <span className="font-semibold text-slate-900">{formatCurrency(booking.unitPrice)}</span>
              </div>
              <div className="flex justify-between border-t border-slate-100 pt-2 text-base font-extrabold text-slate-900">
                <span>Total</span>
                <span>{formatCurrency(booking.totalAmount)}</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
