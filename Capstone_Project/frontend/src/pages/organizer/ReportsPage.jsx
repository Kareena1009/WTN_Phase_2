import { useState, useEffect } from 'react';
import {
  CalendarDays,
  Users,
  Ticket,
  IndianRupee,
  CheckCircle2,
  Download,
  TrendingUp,
} from 'lucide-react';
import {
  ResponsiveContainer,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  PieChart,
  Pie,
  Cell,
} from 'recharts';
import { reportApi, extractError } from '../../services/api';
import { StatCard, LoadingSpinner, StatusBadge } from '../../components/UI';
import { formatCurrency, formatDate } from '../../utils/format';
import toast from 'react-hot-toast';

const PAY_COLORS = ['#4F46E5', '#10B981', '#F59E0B', '#0EA5E9'];

export default function ReportsPage() {
  const [report, setReport] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    reportApi
      .organizerSummary()
      .then((res) => setReport(res.data.data))
      .catch((err) => toast.error(extractError(err)))
      .finally(() => setLoading(false));
  }, []);

  const exportCsv = () => {
    if (!report?.eventReports?.length) return;
    const headers = [
      'Event',
      'Category',
      'Date',
      'Venue',
      'Status',
      'Total Seats',
      'Tickets Sold',
      'Checked In',
      'Attendance %',
      'Revenue (INR)',
    ];
    const rows = report.eventReports.map((r) => [
      `"${r.title.replaceAll('"', '""')}"`,
      `"${r.categoryName}"`,
      r.eventDate,
      `"${r.venue}"`,
      r.status,
      r.totalSeats,
      r.ticketsSold,
      r.checkedInCount,
      r.attendancePercentage,
      r.revenue,
    ]);
    const csv = [headers.join(','), ...rows.map((r) => r.join(','))].join('\n');
    const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'EventFlow-Attendance-Report.csv';
    a.click();
    URL.revokeObjectURL(url);
    toast.success('CSV report exported!');
  };

  if (loading) return <LoadingSpinner label="Generating live analytics report..." />;
  if (!report) return null;

  const revenueData = report.eventReports.map((e) => ({
    name: e.title.length > 15 ? e.title.slice(0, 14) + '…' : e.title,
    revenue: Number(e.revenue),
  }));

  const attendanceData = report.eventReports.map((e) => ({
    name: e.title.length > 15 ? e.title.slice(0, 14) + '…' : e.title,
    ticketsSold: e.ticketsSold,
    checkedIn: e.checkedInCount,
  }));

  const paymentData = (report.paymentBreakdown || []).map((p) => ({
    name: p.method.replaceAll('_', ' '),
    value: Number(p.amount),
    count: p.count,
  }));

  return (
    <div className="space-y-6">
      <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-end">
        <div>
          <p className="text-xs font-bold uppercase tracking-wider text-indigo-600">Analytics &amp; Insights</p>
          <h1 className="mt-1 text-2xl font-extrabold text-slate-900">Booking &amp; Attendance Reports</h1>
          <p className="mt-1 text-sm text-slate-500">Live revenue, registrations, seat occupancy, and verified check-in percentages.</p>
        </div>
        <button onClick={exportCsv} className="btn-navy self-start">
          <Download className="h-4 w-4" /> Export CSV Report
        </button>
      </div>

      {/* KPIs */}
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        <StatCard title="Total Events" value={report.totalEvents} icon={CalendarDays} accent="indigo" />
        <StatCard title="Registrations" value={report.totalRegistrations} icon={Users} accent="blue" />
        <StatCard title="Tickets Sold" value={report.totalTicketsSold} icon={Ticket} accent="violet" />
        <StatCard title="Total Revenue" value={formatCurrency(report.totalRevenue)} icon={IndianRupee} accent="emerald" />
        <StatCard title="Checked In" value={report.totalCheckedIn} icon={CheckCircle2} accent="emerald" />
        <StatCard title="Attendance %" value={`${report.attendancePercentage}%`} icon={TrendingUp} accent="amber" />
      </div>

      {/* Charts */}
      <div className="grid gap-6 lg:grid-cols-3">
        <div className="card p-5 lg:col-span-2">
          <h2 className="text-base font-bold text-slate-900">Revenue by Event (₹)</h2>
          <p className="text-xs text-slate-500 mb-4">Confirmed successful payments per event</p>
          <div className="h-72 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={revenueData} margin={{ top: 10, right: 10, left: 0, bottom: 20 }}>
                <CartesianGrid strokeDasharray="3 3" stroke="#E2E8F0" />
                <XAxis dataKey="name" tick={{ fontSize: 11, fill: '#64748B' }} angle={-12} textAnchor="end" height={48} />
                <YAxis tick={{ fontSize: 11, fill: '#64748B' }} />
                <Tooltip
                  formatter={(val) => formatCurrency(val)}
                  contentStyle={{ borderRadius: 12, borderColor: '#E2E8F0', fontSize: 12 }}
                />
                <Bar dataKey="revenue" name="Revenue" fill="#4F46E5" radius={[6, 6, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="card p-5">
          <h2 className="text-base font-bold text-slate-900">Payment Methods</h2>
          <p className="text-xs text-slate-500 mb-4">Revenue share by simulated channel</p>
          <div className="h-72 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={paymentData}
                  dataKey="value"
                  nameKey="name"
                  cx="50%"
                  cy="45%"
                  innerRadius={52}
                  outerRadius={82}
                  paddingAngle={4}
                >
                  {paymentData.map((_, i) => (
                    <Cell key={i} fill={PAY_COLORS[i % PAY_COLORS.length]} />
                  ))}
                </Pie>
                <Tooltip
                  formatter={(val) => formatCurrency(val)}
                  contentStyle={{ borderRadius: 12, borderColor: '#E2E8F0', fontSize: 12 }}
                />
                <Legend wrapperStyle={{ fontSize: 12 }} />
              </PieChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>

      {/* Attendance Comparison */}
      <div className="card p-5">
        <h2 className="text-base font-bold text-slate-900">Event-wise Sold vs. Checked-in Attendees</h2>
        <p className="text-xs text-slate-500 mb-4">Track real-world turnout against tickets issued</p>
        <div className="h-72 w-full">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={attendanceData} margin={{ top: 10, right: 10, left: -12, bottom: 20 }}>
              <CartesianGrid strokeDasharray="3 3" stroke="#E2E8F0" />
              <XAxis dataKey="name" tick={{ fontSize: 11, fill: '#64748B' }} angle={-12} textAnchor="end" height={48} />
              <YAxis tick={{ fontSize: 11, fill: '#64748B' }} allowDecimals={false} />
              <Tooltip contentStyle={{ borderRadius: 12, borderColor: '#E2E8F0', fontSize: 12 }} />
              <Legend wrapperStyle={{ fontSize: 12 }} />
              <Bar dataKey="ticketsSold" name="Tickets Sold" fill="#0F172A" radius={[6, 6, 0, 0]} />
              <Bar dataKey="checkedIn" name="Checked In" fill="#10B981" radius={[6, 6, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Event-wise Table */}
      <div className="card overflow-hidden">
        <div className="border-b border-slate-100 px-5 py-4">
          <h2 className="text-base font-bold text-slate-900">Event-wise Booking &amp; Attendance Summary</h2>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-left text-sm">
            <thead className="border-b border-slate-200 bg-slate-50 text-[11px] font-bold uppercase tracking-wider text-slate-500">
              <tr>
                <th className="px-5 py-3.5">Event</th>
                <th className="px-5 py-3.5">Date</th>
                <th className="px-5 py-3.5">Status</th>
                <th className="px-5 py-3.5">Seats</th>
                <th className="px-5 py-3.5">Sold</th>
                <th className="px-5 py-3.5">Checked In</th>
                <th className="px-5 py-3.5">Attendance %</th>
                <th className="px-5 py-3.5 text-right">Revenue</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {report.eventReports.map((row) => (
                <tr key={row.eventId} className="hover:bg-slate-50/70">
                  <td className="px-5 py-3.5">
                    <p className="font-bold text-slate-900">{row.title}</p>
                    <p className="text-xs text-slate-500">{row.categoryName} • {row.venue}</p>
                  </td>
                  <td className="px-5 py-3.5 text-xs font-medium text-slate-700 whitespace-nowrap">
                    {formatDate(row.eventDate)}
                  </td>
                  <td className="px-5 py-3.5"><StatusBadge status={row.status} /></td>
                  <td className="px-5 py-3.5 text-xs font-semibold text-slate-600">{row.totalSeats}</td>
                  <td className="px-5 py-3.5 font-bold text-indigo-700">{row.ticketsSold}</td>
                  <td className="px-5 py-3.5 font-bold text-emerald-700">{row.checkedInCount}</td>
                  <td className="px-5 py-3.5">
                    <div className="flex items-center gap-2">
                      <div className="h-1.5 w-16 overflow-hidden rounded-full bg-slate-100">
                        <div
                          className="h-full rounded-full bg-emerald-500"
                          style={{ width: `${Math.min(100, row.attendancePercentage)}%` }}
                        />
                      </div>
                      <span className="text-xs font-bold text-slate-700">{row.attendancePercentage}%</span>
                    </div>
                  </td>
                  <td className="px-5 py-3.5 text-right font-extrabold text-slate-900">
                    {formatCurrency(row.revenue)}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
