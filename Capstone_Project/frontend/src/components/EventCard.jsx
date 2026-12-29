import { Link } from 'react-router-dom';
import { Calendar, Clock, MapPin, Users, ArrowRight, Sparkles } from 'lucide-react';
import { formatCurrency, formatDate, formatTime, FALLBACK_EVENT_IMAGE } from '../utils/format';
import { StatusBadge } from './UI';

export default function EventCard({ event }) {
  const soldOut = event.availableSeats <= 0;
  const pct = event.totalSeats > 0 ? Math.round(((event.totalSeats - event.availableSeats) / event.totalSeats) * 100) : 0;

  return (
    <article className="card group flex flex-col overflow-hidden transition-all duration-200 hover:-translate-y-1 hover:shadow-elevated">
      <div className="relative h-48 overflow-hidden bg-slate-900">
        <img
          src={event.imageUrl || FALLBACK_EVENT_IMAGE}
          alt={event.title}
          onError={(e) => {
            e.currentTarget.onerror = null;
            e.currentTarget.src = FALLBACK_EVENT_IMAGE;
          }}
          className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-slate-950/80 via-slate-950/15 to-transparent" />

        <div className="absolute left-3 right-3 top-3 flex items-start justify-between gap-2">
          <div className="flex flex-wrap items-center gap-1.5 min-w-0">
            <span
              className="truncate max-w-[165px] rounded-full px-2.5 py-1 text-[11px] font-semibold text-white shadow-sm"
              style={{ backgroundColor: event.categoryColor || '#4F46E5' }}
            >
              {event.categoryName}
            </span>
            {event.featured && (
              <span className="inline-flex items-center gap-1 rounded-full bg-amber-400 px-2 py-1 text-[10px] font-bold text-slate-950 shadow-sm">
                <Sparkles className="h-3 w-3" /> Featured
              </span>
            )}
          </div>
          <div className="shrink-0">
            <StatusBadge status={event.status} />
          </div>
        </div>

        <div className="absolute bottom-3 left-3 right-3 flex items-end justify-between text-white">
          <span className="rounded-lg bg-slate-950/70 px-2.5 py-1 text-sm font-extrabold backdrop-blur-sm">
            {Number(event.price) === 0 ? 'FREE' : formatCurrency(event.price)}
          </span>
          <span className="inline-flex items-center gap-1 rounded-lg bg-slate-950/70 px-2.5 py-1 text-[11px] font-semibold backdrop-blur-sm">
            <Users className="h-3.5 w-3.5 text-indigo-300" />
            {soldOut ? 'Sold Out' : `${event.availableSeats} seats left`}
          </span>
        </div>
      </div>

      <div className="flex flex-1 flex-col p-5">
        <h3 className="line-clamp-1 text-lg font-bold text-slate-900 group-hover:text-indigo-600 transition-colors">
          {event.title}
        </h3>
        <p className="mt-1.5 line-clamp-2 text-sm text-slate-500">{event.description}</p>

        <div className="mt-4 space-y-1.5 text-xs font-medium text-slate-600">
          <div className="flex items-center gap-2">
            <Calendar className="h-3.5 w-3.5 text-indigo-500" />
            <span>{formatDate(event.eventDate)}</span>
            <span className="text-slate-300">•</span>
            <Clock className="h-3.5 w-3.5 text-indigo-500" />
            <span>{formatTime(event.eventTime)}</span>
          </div>
          <div className="flex items-center gap-2">
            <MapPin className="h-3.5 w-3.5 text-indigo-500" />
            <span className="truncate">{event.venue}, {event.city}</span>
          </div>
        </div>

        <div className="mt-4">
          <div className="mb-1 flex justify-between text-[11px] font-semibold text-slate-500">
            <span>Seat Occupancy</span>
            <span>{pct}% filled</span>
          </div>
          <div className="h-1.5 w-full overflow-hidden rounded-full bg-slate-100">
            <div
              className={`h-full rounded-full transition-all duration-300 ${soldOut ? 'bg-rose-500' : 'bg-indigo-600'}`}
              style={{ width: `${Math.min(100, pct)}%` }}
            />
          </div>
        </div>

        <div className="mt-5 pt-3 border-t border-slate-100">
          <Link
            to={`/events/${event.id}`}
            className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-slate-900 px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-indigo-600"
          >
            {event.status === 'UPCOMING' && !soldOut ? 'View Details & Book' : 'View Event Details'}
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
      </div>
    </article>
  );
}
