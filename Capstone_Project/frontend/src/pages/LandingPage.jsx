import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowRight,
  Calendar,
  MapPin,
  QrCode,
  ShieldCheck,
  Ticket,
  BarChart3,
  Users,
  Sparkles,
  CreditCard,
} from 'lucide-react';
import PublicNavbar from '../components/PublicNavbar';
import EventCard from '../components/EventCard';
import { eventApi, categoryApi, reportApi } from '../services/api';
import { formatCurrency, formatDate } from '../utils/format';

export default function LandingPage() {
  const [events, setEvents] = useState([]);
  const [categories, setCategories] = useState([]);
  const [stats, setStats] = useState({ totalEvents: 0, upcomingEvents: 0, totalStudents: 0, totalTicketsSold: 0 });
  const [activeCat, setActiveCat] = useState('');

  useEffect(() => {
    Promise.all([
      eventApi.search({ status: 'UPCOMING' }),
      categoryApi.getAll(),
      reportApi.publicStats(),
    ])
      .then(([evRes, catRes, stRes]) => {
        setEvents(evRes.data.data || []);
        setCategories(catRes.data.data || []);
        if (stRes.data.data) setStats(stRes.data.data);
      })
      .catch(() => {});
  }, []);

  const filtered = activeCat
    ? events.filter((e) => String(e.categoryId) === String(activeCat))
    : events;

  const techConnect = events.find((e) => e.title.toLowerCase().includes('techconnect')) || events[0];

  return (
    <div className="min-h-screen bg-slate-50">
      <PublicNavbar />

      {/* Hero Section */}
      <section className="relative overflow-hidden bg-navy-900 text-white">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,_var(--tw-gradient-stops))] from-indigo-600/30 via-navy-900 to-navy-950" />
        <div className="relative mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:flex lg:items-center lg:gap-12 lg:px-8 lg:py-24">
          <div className="flex-1">
            <span className="inline-flex items-center gap-2 rounded-full border border-indigo-400/30 bg-indigo-500/10 px-3.5 py-1.5 text-xs font-semibold text-indigo-300">
              <Sparkles className="h-3.5 w-3.5" /> WTN Phase 2 Capstone Platform
            </span>
            <h1 className="mt-6 text-4xl font-extrabold leading-tight tracking-tight sm:text-5xl lg:text-6xl">
              Seamless Campus Events &amp;{' '}
              <span className="bg-gradient-to-r from-indigo-400 via-blue-400 to-cyan-300 bg-clip-text text-transparent">
                QR-Verified Tickets
              </span>
            </h1>
            <p className="mt-5 max-w-xl text-base leading-relaxed text-slate-300 sm:text-lg">
              Discover technical conferences, workshops, hackathons, and cultural fests.
              Book tickets securely, download PDF QR passes, and enable instant entrance check-in.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link
                to="/events"
                className="inline-flex items-center gap-2 rounded-xl bg-indigo-600 px-6 py-3.5 text-sm font-bold text-white shadow-lg shadow-indigo-900/40 transition hover:bg-indigo-500"
              >
                Explore Events <ArrowRight className="h-4 w-4" />
              </Link>
              <Link
                to="/register"
                className="inline-flex items-center gap-2 rounded-xl border border-white/15 bg-white/5 px-6 py-3.5 text-sm font-semibold text-white backdrop-blur transition hover:bg-white/10"
              >
                Create Free Account
              </Link>
            </div>

            {/* Live Stats */}
            <div className="mt-10 grid grid-cols-2 gap-4 sm:grid-cols-4">
              {[
                { label: 'Total Events', val: stats.totalEvents },
                { label: 'Upcoming', val: stats.upcomingEvents },
                { label: 'Students', val: stats.totalStudents },
                { label: 'Tickets Sold', val: stats.totalTicketsSold },
              ].map((s) => (
                <div key={s.label} className="rounded-xl border border-white/10 bg-white/5 px-4 py-3 backdrop-blur">
                  <p className="text-2xl font-extrabold text-white">{s.val}</p>
                  <p className="text-[11px] font-medium uppercase tracking-wider text-slate-400">{s.label}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Spotlight Case Study Card */}
          {techConnect && (
            <div className="mt-12 w-full max-w-md lg:mt-0">
              <div className="overflow-hidden rounded-3xl border border-white/15 bg-white/5 p-2 shadow-2xl backdrop-blur-xl">
                <div className="overflow-hidden rounded-2xl bg-white text-slate-900">
                  <div className="relative h-52">
                    <img
                      src={techConnect.imageUrl}
                      alt={techConnect.title}
                      className="h-full w-full object-cover"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-navy-950/90 via-transparent to-transparent" />
                    <span className="absolute left-3 top-3 rounded-full bg-amber-400 px-3 py-1 text-[11px] font-bold text-slate-950">
                      Featured Case Study
                    </span>
                    <div className="absolute bottom-3 left-4 right-4 text-white">
                      <p className="text-xs font-semibold uppercase tracking-wider text-indigo-300">
                        {techConnect.categoryName}
                      </p>
                      <h2 className="text-xl font-extrabold">{techConnect.title}</h2>
                    </div>
                  </div>
                  <div className="p-5 space-y-3">
                    <p className="text-sm text-slate-600 line-clamp-2">{techConnect.description}</p>
                    <div className="flex flex-wrap gap-3 text-xs font-semibold text-slate-700">
                      <span className="inline-flex items-center gap-1.5">
                        <Calendar className="h-3.5 w-3.5 text-indigo-600" />
                        {formatDate(techConnect.eventDate)}
                      </span>
                      <span className="inline-flex items-center gap-1.5">
                        <MapPin className="h-3.5 w-3.5 text-indigo-600" />
                        {techConnect.venue}
                      </span>
                    </div>
                    <div className="flex items-center justify-between border-t border-slate-100 pt-3">
                      <div>
                        <p className="text-[11px] font-medium text-slate-400">Ticket Price</p>
                        <p className="text-xl font-extrabold text-slate-900">{formatCurrency(techConnect.price)}</p>
                      </div>
                      <Link to={`/events/${techConnect.id}`} className="btn-primary">
                        Book Ticket <ArrowRight className="h-4 w-4" />
                      </Link>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          )}
        </div>
      </section>

      {/* How It Works */}
      <section className="border-b border-slate-200 bg-white py-14">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {[
              { icon: Ticket, title: '1. Browse & Select', desc: 'Filter events by category, date, venue, and price.' },
              { icon: CreditCard, title: '2. Simulated Payment', desc: 'Pay safely via UPI, Card, or Net Banking demo gateway.' },
              { icon: QrCode, title: '3. QR PDF Ticket', desc: 'Instant HMAC-signed QR ticket with PDF download.' },
              { icon: ShieldCheck, title: '4. Verified Check-in', desc: 'Organizers scan once — duplicate entries blocked.' },
            ].map(({ icon: Icon, title, desc }) => (
              <div key={title} className="flex gap-3.5 rounded-2xl border border-slate-100 bg-slate-50/60 p-4">
                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-indigo-600 text-white shadow-sm">
                  <Icon className="h-5 w-5" />
                </div>
                <div>
                  <h3 className="text-sm font-bold text-slate-900">{title}</h3>
                  <p className="mt-1 text-xs leading-relaxed text-slate-500">{desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Events Catalog */}
      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div>
            <p className="text-xs font-bold uppercase tracking-wider text-indigo-600">Discover Campus Events</p>
            <h2 className="mt-1 text-3xl font-extrabold tracking-tight text-slate-900">Upcoming Events</h2>
          </div>
          <Link to="/events" className="inline-flex items-center gap-1.5 text-sm font-bold text-indigo-600 hover:text-indigo-700">
            Advanced Search &amp; Filters <ArrowRight className="h-4 w-4" />
          </Link>
        </div>

        {/* Category Pills */}
        <div className="mt-6 flex flex-wrap gap-2">
          <button
            onClick={() => setActiveCat('')}
            className={`rounded-full px-4 py-1.5 text-xs font-semibold transition ${
              activeCat === '' ? 'bg-slate-900 text-white' : 'bg-white border border-slate-200 text-slate-600 hover:border-indigo-300'
            }`}
          >
            All Categories
          </button>
          {categories.map((c) => (
            <button
              key={c.id}
              onClick={() => setActiveCat(String(c.id))}
              className={`rounded-full px-4 py-1.5 text-xs font-semibold transition ${
                activeCat === String(c.id)
                  ? 'bg-indigo-600 text-white shadow-sm'
                  : 'bg-white border border-slate-200 text-slate-600 hover:border-indigo-300'
              }`}
            >
              {c.name}
            </button>
          ))}
        </div>

        <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {filtered.slice(0, 6).map((ev) => (
            <EventCard key={ev.id} event={ev} />
          ))}
        </div>
      </section>

      {/* Dual Role CTA */}
      <section className="mx-auto max-w-7xl px-4 pb-16 sm:px-6 lg:px-8">
        <div className="grid gap-6 md:grid-cols-2">
          <div className="rounded-3xl bg-navy-900 p-8 text-white shadow-xl">
            <Users className="h-8 w-8 text-indigo-400" />
            <h3 className="mt-4 text-2xl font-extrabold">For Students</h3>
            <p className="mt-2 text-sm text-slate-300">
              Browse campus events, reserve seats in seconds, pay via demo gateway, and store scannable QR tickets in one place.
            </p>
            <Link to="/register" className="mt-6 inline-flex items-center gap-2 rounded-xl bg-indigo-600 px-5 py-2.5 text-sm font-semibold text-white hover:bg-indigo-500">
              Join as Student <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
          <div className="rounded-3xl border border-slate-200 bg-white p-8 shadow-card">
            <BarChart3 className="h-8 w-8 text-indigo-600" />
            <h3 className="mt-4 text-2xl font-extrabold text-slate-900">For Organizers</h3>
            <p className="mt-2 text-sm text-slate-600">
              Publish events, manage categories, track bookings &amp; revenue, scan QR codes at the gate, and export analytics reports.
            </p>
            <Link to="/login" className="btn-navy mt-6">
              Organizer Console <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-slate-200 bg-navy-950 py-8 text-center text-xs text-slate-400">
        <p className="font-semibold text-slate-200">EventFlow — Event Management &amp; Ticket Booking System</p>
        <p className="mt-1">WTN Phase 2 Capstone Project • React + Vite + Tailwind CSS + Spring Boot + MySQL</p>
      </footer>
    </div>
  );
}
