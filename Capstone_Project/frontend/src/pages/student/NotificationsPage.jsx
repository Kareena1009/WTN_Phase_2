import { useState, useEffect } from 'react';
import { Bell, CheckCheck, Ticket, CreditCard, Calendar, ShieldCheck } from 'lucide-react';
import { notificationApi } from '../../services/api';
import { LoadingSpinner, EmptyState } from '../../components/UI';
import { formatDateTime } from '../../utils/format';
import toast from 'react-hot-toast';

const ICON_MAP = {
  BOOKING: Ticket,
  PAYMENT: CreditCard,
  EVENT: Calendar,
  CHECK_IN: ShieldCheck,
  SYSTEM: Bell,
};

export default function NotificationsPage() {
  const [items, setItems] = useState([]);
  const [loading, setLoading] = useState(true);

  const load = () => {
    notificationApi
      .getAll()
      .then((res) => setItems(res.data.data || []))
      .catch(() => {})
      .finally(() => setLoading(false));
  };

  useEffect(() => {
    load();
  }, []);

  const markRead = async (id) => {
    await notificationApi.markRead(id);
    setItems((prev) => prev.map((n) => (n.id === id ? { ...n, read: true } : n)));
  };

  const markAll = async () => {
    await notificationApi.markAllRead();
    setItems((prev) => prev.map((n) => ({ ...n, read: true })));
    toast.success('All notifications marked as read');
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-end">
        <div>
          <p className="text-xs font-bold uppercase tracking-wider text-indigo-600">Activity Center</p>
          <h1 className="mt-1 text-2xl font-extrabold text-slate-900">Notifications</h1>
          <p className="mt-1 text-sm text-slate-500">Booking confirmations, payment receipts, and check-in alerts.</p>
        </div>
        {items.some((i) => !i.read) && (
          <button onClick={markAll} className="btn-secondary self-start">
            <CheckCheck className="h-4 w-4" /> Mark All Read
          </button>
        )}
      </div>

      {loading ? (
        <LoadingSpinner label="Loading notifications..." />
      ) : items.length === 0 ? (
        <EmptyState icon={Bell} title="You're all caught up!" description="No notifications yet." />
      ) : (
        <div className="space-y-3">
          {items.map((n) => {
            const Icon = ICON_MAP[n.type] || Bell;
            return (
              <div
                key={n.id}
                onClick={() => !n.read && markRead(n.id)}
                className={`card flex items-start gap-4 p-4 transition cursor-pointer ${
                  n.read ? 'bg-white' : 'border-indigo-200 bg-indigo-50/40'
                }`}
              >
                <div className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-xl ${n.read ? 'bg-slate-100 text-slate-500' : 'bg-indigo-600 text-white'}`}>
                  <Icon className="h-5 w-5" />
                </div>
                <div className="flex-1 min-w-0">
                  <div className="flex items-start justify-between gap-2">
                    <p className="text-sm font-bold text-slate-900">{n.title}</p>
                    {!n.read && <span className="h-2 w-2 shrink-0 rounded-full bg-indigo-600 mt-1.5" />}
                  </div>
                  <p className="mt-1 text-xs text-slate-600 leading-relaxed">{n.message}</p>
                  <p className="mt-1.5 text-[11px] font-medium text-slate-400">{formatDateTime(n.createdAt)}</p>
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}
