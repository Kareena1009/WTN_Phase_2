import { useState, useEffect, useRef } from 'react';
import { Html5Qrcode } from 'html5-qrcode';
import {
  Camera,
  CameraOff,
  Upload,
  Keyboard,
  CheckCircle2,
  AlertTriangle,
  XCircle,
  ShieldCheck,
  RefreshCw,
} from 'lucide-react';
import { checkInApi, eventApi, extractError } from '../../services/api';
import { StatusBadge } from '../../components/UI';
import { formatDateTime } from '../../utils/format';
import toast from 'react-hot-toast';

export default function QrCheckInPage() {
  const [events, setEvents] = useState([]);
  const [selectedEventId, setSelectedEventId] = useState('');
  const [manualInput, setManualInput] = useState('');
  const [mode, setMode] = useState('MANUAL'); // MANUAL | CAMERA
  const [cameraActive, setCameraActive] = useState(false);
  const [processing, setProcessing] = useState(false);
  const [result, setResult] = useState(null);
  const [logs, setLogs] = useState([]);
  const scannerRef = useRef(null);
  const fileInputRef = useRef(null);

  const loadLogs = (evId = selectedEventId) => {
    checkInApi
      .getLogs(evId || undefined)
      .then((res) => setLogs(res.data.data || []))
      .catch(() => {});
  };

  useEffect(() => {
    eventApi.getMine().then((res) => setEvents(res.data.data || [])).catch(() => {});
    loadLogs();
    return () => {
      stopCamera();
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const verifyAndCheckIn = async (rawData, action = 'CONFIRM') => {
    const cleaned = (rawData || '').trim();
    if (!cleaned) {
      toast.error('Please enter or scan a QR code first.');
      return;
    }
    setProcessing(true);
    try {
      const payload = {
        qrData: cleaned,
        eventId: selectedEventId ? Number(selectedEventId) : null,
      };
      const { data } =
        action === 'VALIDATE'
          ? await checkInApi.validate(payload)
          : await checkInApi.confirm(payload);
      setResult(data.data);

      if (data.data?.outcome === 'VALID') {
        toast.success(data.data.message);
        if (action === 'CONFIRM') loadLogs();
      } else if (data.data?.outcome === 'ALREADY_CHECKED_IN') {
        toast('Duplicate check-in blocked!', { icon: '⚠️' });
      } else {
        toast.error(data.data?.message || 'Invalid ticket.');
      }
    } catch (err) {
      toast.error(extractError(err, 'Verification failed.'));
    } finally {
      setProcessing(false);
    }
  };

  const startCamera = async () => {
    setMode('CAMERA');
    setTimeout(async () => {
      try {
        const html5Qr = new Html5Qrcode('qr-reader');
        scannerRef.current = html5Qr;
        await html5Qr.start(
          { facingMode: 'environment' },
          { fps: 10, qrbox: { width: 240, height: 240 } },
          async (decodedText) => {
            await stopCamera();
            setManualInput(decodedText);
            verifyAndCheckIn(decodedText, 'CONFIRM');
          },
          () => {}
        );
        setCameraActive(true);
      } catch {
        toast.error('Camera unavailable or permission denied. Use image upload or manual entry.');
        setMode('MANUAL');
        setCameraActive(false);
      }
    }, 100);
  };

  const stopCamera = async () => {
    if (scannerRef.current) {
      try {
        await scannerRef.current.stop();
        scannerRef.current.clear();
      } catch {
        // ignore
      }
      scannerRef.current = null;
    }
    setCameraActive(false);
  };

  const handleFileUpload = async (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    try {
      const tempScanner = new Html5Qrcode('qr-file-hidden');
      const decodedText = await tempScanner.scanFile(file, true);
      tempScanner.clear();
      setManualInput(decodedText);
      toast.success('QR code decoded from image!');
      verifyAndCheckIn(decodedText, 'CONFIRM');
    } catch {
      toast.error('Could not detect a valid QR code in that image.');
    } finally {
      e.target.value = '';
    }
  };

  const outcomeStyle = {
    VALID: 'border-emerald-300 bg-emerald-50 text-emerald-900',
    ALREADY_CHECKED_IN: 'border-amber-300 bg-amber-50 text-amber-900',
    INVALID: 'border-rose-300 bg-rose-50 text-rose-900',
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-end">
        <div>
          <p className="text-xs font-bold uppercase tracking-wider text-indigo-600">Entrance Verification</p>
          <h1 className="mt-1 text-2xl font-extrabold text-slate-900">QR Check-in Console</h1>
          <p className="mt-1 text-sm text-slate-500">
            Scan student QR codes via webcam, upload a ticket QR image, or enter a ticket code manually.
          </p>
        </div>

        <select
          value={selectedEventId}
          onChange={(e) => {
            setSelectedEventId(e.target.value);
            loadLogs(e.target.value);
          }}
          className="input-field sm:w-64"
        >
          <option value="">All My Events (Any Gate)</option>
          {events.map((ev) => (
            <option key={ev.id} value={String(ev.id)}>{ev.title}</option>
          ))}
        </select>
      </div>

      <div className="grid gap-6 lg:grid-cols-5">
        {/* Scanner Panel */}
        <div className="card p-6 lg:col-span-3 space-y-5">
          {/* Mode Switch */}
          <div className="flex flex-wrap gap-2">
            <button
              onClick={() => {
                stopCamera();
                setMode('MANUAL');
              }}
              className={mode === 'MANUAL' ? 'btn-navy text-xs' : 'btn-secondary text-xs'}
            >
              <Keyboard className="h-4 w-4" /> Manual / Paste QR
            </button>
            {cameraActive ? (
              <button onClick={stopCamera} className="btn-danger text-xs">
                <CameraOff className="h-4 w-4" /> Stop Camera
              </button>
            ) : (
              <button onClick={startCamera} className="btn-primary text-xs">
                <Camera className="h-4 w-4" /> Live Webcam Scan
              </button>
            )}
            <button
              onClick={() => fileInputRef.current?.click()}
              className="btn-secondary text-xs"
            >
              <Upload className="h-4 w-4" /> Upload QR Image
            </button>
            <input
              ref={fileInputRef}
              type="file"
              accept="image/*"
              onChange={handleFileUpload}
              className="hidden"
            />
          </div>

          <div id="qr-file-hidden" className="hidden" />

          {/* Camera Viewport */}
          {mode === 'CAMERA' && (
            <div className="overflow-hidden rounded-2xl bg-navy-900 p-4">
              <div id="qr-reader" className="mx-auto max-w-sm" />
              <p className="mt-3 text-center text-xs text-slate-300">
                Hold the student&apos;s QR ticket inside the frame to auto-check in.
              </p>
            </div>
          )}

          {/* Manual Entry */}
          <div className="space-y-3">
            <label className="label-text">QR Payload JSON, Ticket Code, or Verification Token</label>
            <textarea
              rows={3}
              value={manualInput}
              onChange={(e) => setManualInput(e.target.value)}
              placeholder='Paste QR JSON payload or Ticket Code (e.g., TKT-1-AB12CD34)'
              className="input-field font-mono text-xs"
            />
            <div className="flex flex-wrap gap-2.5">
              <button
                onClick={() => verifyAndCheckIn(manualInput, 'CONFIRM')}
                disabled={processing}
                className="btn-primary flex-1"
              >
                <ShieldCheck className="h-4 w-4" />
                {processing ? 'Checking...' : 'Validate & Check In'}
              </button>
              <button
                onClick={() => verifyAndCheckIn(manualInput, 'VALIDATE')}
                disabled={processing}
                className="btn-secondary"
              >
                Verify Only
              </button>
            </div>
          </div>

          {/* Result Card */}
          {result && (
            <div className={`rounded-2xl border-2 p-5 transition ${outcomeStyle[result.outcome] || outcomeStyle.INVALID}`}>
              <div className="flex items-start gap-4">
                {result.outcome === 'VALID' && <CheckCircle2 className="h-10 w-10 shrink-0 text-emerald-600" />}
                {result.outcome === 'ALREADY_CHECKED_IN' && <AlertTriangle className="h-10 w-10 shrink-0 text-amber-600" />}
                {result.outcome === 'INVALID' && <XCircle className="h-10 w-10 shrink-0 text-rose-600" />}

                <div className="flex-1 space-y-2">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <h3 className="text-base font-extrabold">{result.outcome.replaceAll('_', ' ')}</h3>
                    <StatusBadge status={result.outcome} />
                  </div>
                  <p className="text-sm font-medium">{result.message}</p>

                  {result.ticketCode && (
                    <div className="grid gap-2 rounded-xl bg-white/80 p-3 text-xs sm:grid-cols-2 border border-black/5">
                      <div>
                        <span className="text-slate-500 block">Attendee</span>
                        <span className="font-bold text-slate-900">{result.studentName}</span>
                      </div>
                      <div>
                        <span className="text-slate-500 block">Event</span>
                        <span className="font-bold text-slate-900">{result.eventTitle}</span>
                      </div>
                      <div>
                        <span className="text-slate-500 block">Ticket / Booking</span>
                        <span className="font-mono font-bold text-indigo-700">
                          {result.ticketCode} • {result.bookingCode}
                        </span>
                      </div>
                      <div>
                        <span className="text-slate-500 block">Payment / Time</span>
                        <span className="font-bold text-slate-900">
                          {result.paymentStatus}
                          {result.checkedInAt ? ` • ${formatDateTime(result.checkedInAt)}` : ''}
                        </span>
                      </div>
                    </div>
                  )}
                </div>
              </div>
            </div>
          )}
        </div>

        {/* Live Check-in Log */}
        <div className="card overflow-hidden lg:col-span-2 flex flex-col">
          <div className="flex items-center justify-between border-b border-slate-100 px-5 py-4">
            <div>
              <h2 className="text-base font-bold text-slate-900">Check-in Activity</h2>
              <p className="text-xs text-slate-500">{logs.length} attendee(s) verified</p>
            </div>
            <button onClick={() => loadLogs()} className="rounded-lg p-2 text-slate-500 hover:bg-slate-100" title="Refresh logs">
              <RefreshCw className="h-4 w-4" />
            </button>
          </div>
          <div className="max-h-[480px] overflow-y-auto divide-y divide-slate-100 flex-1">
            {logs.length === 0 ? (
              <p className="px-5 py-12 text-center text-xs text-slate-500">No check-ins recorded yet.</p>
            ) : (
              logs.map((log) => (
                <div key={log.id} className="px-5 py-3.5 hover:bg-slate-50/70">
                  <div className="flex items-start justify-between gap-2">
                    <div className="min-w-0">
                      <p className="font-bold text-sm text-slate-900 truncate">{log.studentName}</p>
                      <p className="text-xs text-slate-500 truncate">{log.eventTitle}</p>
                    </div>
                    <StatusBadge status="CHECKED_IN" />
                  </div>
                  <div className="mt-1.5 flex items-center justify-between text-[11px] text-slate-400">
                    <span className="font-mono font-semibold text-indigo-600">{log.ticketCode}</span>
                    <span>{formatDateTime(log.checkedInAt)}</span>
                  </div>
                </div>
              ))
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
