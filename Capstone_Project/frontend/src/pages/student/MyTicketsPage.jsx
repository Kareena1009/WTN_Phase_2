import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import {
  Ticket,
  Download,
  Calendar,
  Clock,
  MapPin,
  Copy,
  Maximize2,
  X,
  CheckCircle2,
  Compass,
} from 'lucide-react';
import { ticketApi, extractError } from '../../services/api';
import { LoadingSpinner, StatusBadge, EmptyState } from '../../components/UI';
import { formatCurrency, formatDate, formatTime, formatDateTime } from '../../utils/format';
import toast from 'react-hot-toast';

export default function MyTicketsPage() {
  const [tickets, setTickets] = useState([]);
  const [loading, setLoading] = useState(true);
  const [selected, setSelected] = useState(null);
  const [downloadingId, setDownloadingId] = useState(null);

  useEffect(() => {
    ticketApi
      .getMy()
      .then((res) => setTickets(res.data.data || []))
      .catch((err) => toast.error(extractError(err, 'Failed to load tickets.')))
      .finally(() => setLoading(false));
  }, []);

  const handleDownload = async (t) => {
    setDownloadingId(t.id);
    try {
      await ticketApi.downloadPdf(t.id, t.ticketCode);
      toast.success(`Downloaded PDF for ${t.ticketCode}`);
    } catch {
      toast.error('Failed to download ticket PDF.');
    } finally {
      setDownloadingId(null);
    }
  };

  const copyPayload = (text, label = 'QR Code payload') => {
    navigator.clipboard.writeText(text);
    toast.success(`${label} copied! You can paste it in the Organizer QR Check-in console.`);
  };

  return (
    <div className="space-y-6">
      <div>
        <p className="text-xs font-bold uppercase tracking-wider text-indigo-600">Digital Entry Passes</p>
        <h1 className="mt-1 text-2xl font-extrabold text-slate-900">My QR Tickets</h1>
        <p className="mt-1 text-sm text-slate-500">Present your QR code at the event entrance or download as a PDF pass.</p>
      </div>

      {loading ? (
        <LoadingSpinner label="Loading your QR tickets..." />
      ) : tickets.length === 0 ? (
        <EmptyState
          icon={Ticket}
          title="No confirmed QR tickets yet"
          description="Confirmed tickets with scannable QR codes are generated immediately after successful payment."
          action={<Link to="/student/events" className="btn-primary"><Compass className="h-4 w-4" /> Browse Events</Link>}
        />
      ) : (
        <div className="grid gap-6 md:grid-cols-2">
          {tickets.map((t) => (
            <div key={t.id} className="card overflow-hidden flex flex-col">
              {/* Ticket Dark Header */}
              <div
                className="flex items-start justify-between gap-3 bg-navy-900 px-5 py-4 text-white"
                style={{ borderTop: `4px solid ${t.categoryColor || '#4F46E5'}` }}
              >
                <div>
                  <p className="text-[10px] font-bold uppercase tracking-widest text-indigo-300">
                    {t.categoryName}
                  </p>
                  <h2 className="mt-0.5 text-lg font-extrabold leading-snug">{t.eventTitle}</h2>
                </div>
                <StatusBadge status={t.status} />
              </div>

              {/* Body */}
              <div className="flex flex-1 flex-col sm:flex-row gap-4 p-5">
                {/* QR Image */}
                <div className="flex shrink-0 flex-col items-center justify-center rounded-2xl border border-dashed border-slate-300 bg-white p-3">
                  <img
                    src={t.qrImageBase64}
                    alt={`QR for ${t.ticketCode}`}
                    className="h-32 w-32 object-contain"
                  />
                  <button
                    onClick={() => setSelected(t)}
                    className="mt-1.5 inline-flex items-center gap-1 text-[11px] font-semibold text-indigo-600 hover:text-indigo-700"
                  >
                    <Maximize2 className="h-3 w-3" /> Enlarge QR
                  </button>
                </div>

                {/* Metadata */}
                <div className="flex-1 space-y-2 text-xs">
                  <div className="flex items-center gap-2 font-semibold text-slate-700">
                    <Calendar className="h-3.5 w-3.5 text-indigo-600" />
                    <span>{formatDate(t.eventDate)}</span>
                    <Clock className="ml-2 h-3.5 w-3.5 text-indigo-600" />
                    <span>{formatTime(t.eventTime)}</span>
                  </div>
                  <div className="flex items-center gap-2 font-semibold text-slate-700">
                    <MapPin className="h-3.5 w-3.5 text-indigo-600" />
                    <span>{t.venue}, {t.city}</span>
                  </div>

                  <div className="rounded-xl bg-slate-50 p-2.5 border border-slate-100 space-y-1">
                    <div className="flex justify-between">
                      <span className="text-slate-400">Ticket Code</span>
                      <span className="font-mono font-bold text-slate-900">{t.ticketCode}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-slate-400">Booking ID</span>
                      <span className="font-mono font-bold text-indigo-700">{t.bookingCode}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-slate-400">Paid</span>
                      <span className="font-bold text-slate-900">{formatCurrency(t.unitPrice)}</span>
                    </div>
                  </div>

                  {t.status === 'CHECKED_IN' && (
                    <p className="inline-flex items-center gap-1.5 text-[11px] font-bold text-emerald-700">
                      <CheckCircle2 className="h-3.5 w-3.5" />
                      Checked in on {formatDateTime(t.checkedInAt)}
                    </p>
                  )}
                </div>
              </div>

              {/* Footer Actions */}
              <div className="flex flex-wrap items-center gap-2 border-t border-slate-100 bg-slate-50/70 px-5 py-3">
                <button
                  onClick={() => handleDownload(t)}
                  disabled={downloadingId === t.id}
                  className="btn-primary flex-1 py-2 text-xs"
                >
                  <Download className="h-3.5 w-3.5" />
                  {downloadingId === t.id ? 'Generating PDF...' : 'Download PDF'}
                </button>
                <button
                  onClick={() => copyPayload(t.ticketCode, 'Ticket Code')}
                  className="btn-secondary py-2 text-xs"
                  title="Copy Ticket Code for manual check-in"
                >
                  <Copy className="h-3.5 w-3.5" /> Copy Code
                </button>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Enlarged QR Modal */}
      {selected && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/75 p-4 backdrop-blur-sm"
          onClick={() => setSelected(null)}
        >
          <div
            className="w-full max-w-sm rounded-3xl bg-white p-6 text-center shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between mb-4">
              <span className="text-xs font-bold uppercase tracking-wider text-indigo-600">
                Scan at Entrance
              </span>
              <button onClick={() => setSelected(null)} className="rounded-lg p-1 text-slate-400 hover:bg-slate-100">
                <X className="h-5 w-5" />
              </button>
            </div>
            <h3 className="text-lg font-extrabold text-slate-900">{selected.eventTitle}</h3>
            <p className="text-xs text-slate-500 mt-0.5">{selected.studentName} • {selected.venue}</p>

            <div className="my-5 inline-flex rounded-2xl border-2 border-slate-200 bg-white p-3">
              <img src={selected.qrImageBase64} alt="QR Code" className="h-56 w-56 object-contain" />
            </div>

            <p className="font-mono text-xs font-bold text-slate-800">{selected.ticketCode}</p>
            <p className="mt-1 font-mono text-[10px] text-slate-400 break-all">
              Token: {selected.verificationToken}
            </p>

            <div className="mt-5 flex gap-2">
              <button onClick={() => handleDownload(selected)} className="btn-primary flex-1 text-xs">
                <Download className="h-3.5 w-3.5" /> PDF Pass
              </button>
              <button onClick={() => copyPayload(selected.qrPayload, 'Signed QR Payload')} className="btn-secondary flex-1 text-xs">
                <Copy className="h-3.5 w-3.5" /> Copy QR Data
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
