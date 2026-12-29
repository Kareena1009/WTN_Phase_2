import { Loader2 } from 'lucide-react';

export function LoadingSpinner({ label = 'Loading...' }) {
  return (
    <div className="flex flex-col items-center justify-center gap-3 py-16 text-slate-500">
      <Loader2 className="h-8 w-8 animate-spin text-indigo-600" />
      <p className="text-sm font-medium">{label}</p>
    </div>
  );
}

const BADGE_STYLES = {
  CONFIRMED: 'bg-emerald-50 text-emerald-700 border-emerald-200',
  SUCCESS: 'bg-emerald-50 text-emerald-700 border-emerald-200',
  ACTIVE: 'bg-indigo-50 text-indigo-700 border-indigo-200',
  CHECKED_IN: 'bg-emerald-50 text-emerald-700 border-emerald-200',
  UPCOMING: 'bg-blue-50 text-blue-700 border-blue-200',
  COMPLETED: 'bg-slate-100 text-slate-600 border-slate-200',
  PENDING: 'bg-amber-50 text-amber-700 border-amber-200',
  FAILED: 'bg-rose-50 text-rose-700 border-rose-200',
  CANCELLED: 'bg-rose-50 text-rose-700 border-rose-200',
  VALID: 'bg-emerald-50 text-emerald-700 border-emerald-200',
  INVALID: 'bg-rose-50 text-rose-700 border-rose-200',
  ALREADY_CHECKED_IN: 'bg-amber-50 text-amber-700 border-amber-200',
};

export function StatusBadge({ status }) {
  const key = (status || '').toUpperCase();
  const cls = BADGE_STYLES[key] || 'bg-slate-100 text-slate-700 border-slate-200';
  return (
    <span
      className={`inline-flex items-center rounded-full border px-2.5 py-0.5 text-[11px] font-semibold tracking-wide ${cls}`}
    >
      {key.replaceAll('_', ' ')}
    </span>
  );
}

export function StatCard({ title, value, subtitle, icon: Icon, accent = 'indigo' }) {
  const colors = {
    indigo: 'bg-indigo-50 text-indigo-600',
    emerald: 'bg-emerald-50 text-emerald-600',
    blue: 'bg-blue-50 text-blue-600',
    amber: 'bg-amber-50 text-amber-600',
    violet: 'bg-violet-50 text-violet-600',
    rose: 'bg-rose-50 text-rose-600',
  };
  return (
    <div className="card overflow-hidden p-4 transition-all duration-150 hover:-translate-y-0.5 hover:shadow-elevated">
      <div className="flex items-start justify-between gap-2.5">
        <div className="min-w-0 flex-1">
          <p className="truncate text-[11px] font-semibold uppercase tracking-wider text-slate-500">{title}</p>
          <p className="mt-1.5 truncate text-xl font-extrabold tracking-tight text-slate-900 xl:text-2xl">{value}</p>
          {subtitle && <p className="mt-1 truncate text-[11px] font-medium text-slate-500">{subtitle}</p>}
        </div>
        {Icon && (
          <div className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-xl ${colors[accent] || colors.indigo}`}>
            <Icon className="h-4 w-4" />
          </div>
        )}
      </div>
    </div>
  );
}

export function EmptyState({ icon: Icon, title, description, action }) {
  return (
    <div className="card flex flex-col items-center justify-center px-6 py-16 text-center">
      {Icon && (
        <div className="mb-4 flex h-14 w-14 items-center justify-center rounded-2xl bg-slate-100 text-slate-400">
          <Icon className="h-7 w-7" />
        </div>
      )}
      <h3 className="text-base font-bold text-slate-900">{title}</h3>
      {description && <p className="mt-1.5 max-w-md text-sm text-slate-500">{description}</p>}
      {action && <div className="mt-5">{action}</div>}
    </div>
  );
}
