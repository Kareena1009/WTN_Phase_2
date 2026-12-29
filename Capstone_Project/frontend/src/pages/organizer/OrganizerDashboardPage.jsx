import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import {
  CalendarDays,
  Users,
  Ticket,
  IndianRupee,
  CheckCircle2,
  CalendarPlus,
  QrCode,
  BarChart3,
  ArrowRight,
} from 'lucide-react';
import {
  ResponsiveContainer,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  PieChart,
  Pie,
  Cell,
  Legend,
} from 'recharts';
import { reportApi, bookingApi, extractError } from '../../services/api';
import { StatCard, LoadingSpinner, StatusBadge } from '../../components/UI';
import { formatCurrency, formatDateTime } from '../../utils/format';
import toast from 'react-hot-toast';

export default function OrganizerDashboardPage() {
  const [report, setReport] = useState(null);
  const [recentBookings, setRecentBookings] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    Promise.all([reportApi.organizerSummary(), bookingApi.getOrganizer()])
      .then(([repRes, bkRes]) => {
        setReport(repRes.data.data);
        setRecentBookings((bkRes.data.data || []).slice(0, 6));
      })
      .catch((err) => toast.error(extractError(err, 'Failed to load dashboard data.')))
      .finally(() => setLoading(false));
  }, []);

  if (loading) return <LoadingSpinner label="Loading organizer analytics..." />;
  if (!report) return null;

  const eventChartData = (report.eventReports || []).slice(0, 6).map((e) => ({
    name: e.title.length > 16 ? e.title.slice(0, 15) + '…' : e.title,
    ticketsSold: e.ticketsSold,
    checkedIn: e.checkedInCount,
    revenue: Number(e.revenue),
  }));

  const categoryPieData = (report.categoryBreakdown || []).map((c) => ({
    name: c.categoryName,
    value: Number(c.ticketsSold) || c.eventCount,
    color: c.colorHex || '#4F46E5',
  }));

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
        <div>
          <p className="text-xs font-bold uppercase tracking-wider text-indigo-600">Organizer Studio</p>
          <h1 className="mt-1 text-2xl font-extrabold text-slate-900 sm:text-3xl">Dashboard Overview</h1>
          <p className="mt-1 text-sm text-slate-500">Real-time database metrics across your events, bookings, and attendance.</p>
        </div>
        <div className="flex flex-wrap gap-2.5">
          <Link to="/organizer/checkin" className="btn-secondary">
            <QrCode className="h-4 w-4 text-indigo-600" /> QR Check-in
          </Link>
          <Link to="/organizer/events/new" className="btn-primary">
            <CalendarPlus className="h-4 w-4" /> Create Event
          </Link>
        </div>
      </div>

      {/* KPI Cards */}
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5">
        <StatCard
          title="Total Events"
          value={report.totalEvents}
          subtitle={`${report.upcomingEvents} upcoming • ${report.completedEvents} done`}
          icon={CalendarDays}
          accent="indigo"
        />
        <StatCard
          title="Registrations"
          value={report.totalRegistrations}
          subtitle="Unique students"
          icon={Users}
          accent="blue"
        />
        <StatCard
          title="Tickets Sold"
          value={report.totalTicketsSold}
          subtitle="Confirmed passes"
          icon={Ticket}
          accent="violet"
        />
        <StatCard
          title="Total Revenue"
          value={formatCurrency(report.totalRevenue)}
          subtitle="Paid bookings"
          icon={IndianRupee}
          accent="emerald"
        />
        <StatCard
          title="Attendance"
          value={`${report.attendancePercentage}%`}
          subtitle={`${report.totalCheckedIn} checked in`}
          icon={CheckCircle2}
          accent="amber"
        />
      </div>

      {/* Charts */}
      <div className="grid gap-6 lg:grid-cols-3">
        <div className="card p-5 lg:col-span-2">
          <div className="mb-4 flex items-center justify-between">
            <div>
              <h2 className="text-base font-bold text-slate-900">Tickets Sold vs. Checked-in</h2>
              <p className="text-xs text-slate-500">Event-wise attendance comparison</p>
            </div>
            <Link to="/organizer/reports" className="inline-flex items-center gap-1 text-xs font-semibold text-indigo-600 hover:text-indigo-700">
              Full Report <BarChart3 className="h-3.5 w-3.5" />
            </Link>
          </div>
          <div className="h-72 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={eventChartData} margin={{ top: 10, right: 10, left: -12, bottom: 16 }}>
                <CartesianGrid strokeDasharray="3 3" stroke="#E2E8F0" />
                <XAxis dataKey="name" tick={{ fontSize: 11, fill: '#64748B' }} angle={-12} textAnchor="end" height={45} />
                <YAxis tick={{ fontSize: 11, fill: '#64748B' }} allowDecimals={false} />
                <Tooltip contentStyle={{ borderRadius: 12, borderColor: '#E2E8F0', fontSize: 12 }} />
                <Legend wrapperStyle={{ fontSize: 12 }} />
                <Bar dataKey="ticketsSold" name="Tickets Sold" fill="#4F46E5" radius={[6, 6, 0, 0]} />
                <Bar dataKey="checkedIn" name="Checked In" fill="#10B981" radius={[6, 6, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="card p-5">
          <h2 className="text-base font-bold text-slate-900">Sales by Category</h2>
          <p className="text-xs text-slate-500 mb-4">Share of confirmed tickets</p>
          <div className="h-72 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={categoryPieData}
                  dataKey="value"
                  nameKey="name"
                  cx="50%"
                  cy="45%"
                  innerRadius={52}
                  outerRadius={82}
                  paddingAngle={3}
                >
                  {categoryPieData.map((entry, idx) => (
                    <Cell key={idx} fill={entry.color} />
                  ))}
                </Pie>
                <Tooltip contentStyle={{ borderRadius: 12, borderColor: '#E2E8F0', fontSize: 12 }} />
                <Legend wrapperStyle={{ fontSize: 11 }} />
              </PieChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>

      {/* Recent Bookings */}
      <div className="card overflow-hidden">
        <div className="flex items-center justify-between border-b border-slate-100 px-5 py-4">
          <h2 className="text-base font-bold text-slate-900">Recent Bookings</h2>
          <Link to="/organizer/bookings" className="inline-flex items-center gap-1 text-xs font-semibold text-indigo-600 hover:text-indigo-700">
            View All <ArrowRight className="h-3.5 w-3.5" />
          </Link>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-left text-sm">
            <thead className="bg-slate-50 text-[11px] font-bold uppercase tracking-wider text-slate-500 border-b border-slate-200">
              <tr>
                <th className="px-5 py-3">Booking ID</th>
                <th className="px-5 py-3">Student</th>
                <th className="px-5 py-3">Event</th>
                <th className="px-5 py-3">Qty</th>
                <th className="px-5 py-3">Amount</th>
                <th className="px-5 py-3">Status</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {recentBookings.map((b) => (
                <tr key={b.id} className="hover:bg-slate-50/70">
                  <td className="px-5 py-3">
                    <p className="font-mono text-xs font-bold text-indigo-700">{b.bookingCode}</p>
                    <p className="text-[11px] text-slate-400">{formatDateTime(b.createdAt)}</p>
                  </td>
                  <td className="px-5 py-3">
                    <p className="font-semibold text-slate-900">{b.studentName}</p>
                    <p className="text-xs text-slate-500">{b.studentEmail}</p>
                  </td>
                  <td className="px-5 py-3 font-medium text-slate-800">{b.eventTitle}</td>
                  <td className="px-5 py-3 font-semibold">{b.quantity}</td>
                  <td className="px-5 py-3 font-bold text-slate-900">{formatCurrency(b.totalAmount)}</td>
                  <td className="px-5 py-3"><StatusBadge status={b.status} /></td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
