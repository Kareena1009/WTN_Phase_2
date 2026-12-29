import { useState, useEffect, useRef } from 'react';
import { Link, NavLink, useNavigate, Outlet } from 'react-router-dom';
import {
  LayoutDashboard,
  CalendarPlus,
  CalendarDays,
  Tags,
  Ticket,
  QrCode,
  BarChart3,
  UserCircle,
  LogOut,
  Menu,
  X,
  Bell,
  Compass,
  BookmarkCheck,
  CheckCheck,
  Sparkles,
} from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { notificationApi } from '../services/api';
import { formatDateTime } from '../utils/format';
import toast from 'react-hot-toast';

export default function DashboardLayout() {
  const { user, isOrganizer, logout } = useAuth();
  const navigate = useNavigate();
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [notifOpen, setNotifOpen] = useState(false);
  const [notifications, setNotifications] = useState([]);
  const [unreadCount, setUnreadCount] = useState(0);
  const notifRef = useRef(null);

  const fetchNotifications = async () => {
    try {
      const [listRes, countRes] = await Promise.all([
        notificationApi.getAll(),
        notificationApi.unreadCount(),
      ]);
      setNotifications(listRes.data.data || []);
      setUnreadCount(countRes.data.data?.count || 0);
    } catch {
      // silent
    }
  };

  useEffect(() => {
    fetchNotifications();
    const interval = setInterval(fetchNotifications, 30000);
    return () => clearInterval(interval);
  }, []);

  useEffect(() => {
    const handleClick = (e) => {
      if (notifRef.current && !notifRef.current.contains(e.target)) {
        setNotifOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClick);
    return () => document.removeEventListener('mousedown', handleClick);
  }, []);

  const handleMarkAllRead = async () => {
    try {
      await notificationApi.markAllRead();
      setNotifications((prev) => prev.map((n) => ({ ...n, read: true })));
      setUnreadCount(0);
      toast.success('All notifications marked as read');
    } catch {
      toast.error('Could not update notifications');
    }
  };

  const handleLogout = async () => {
    await logout();
    toast.success('Signed out successfully');
    navigate('/login');
  };

  const navItems = isOrganizer
    ? [
        { to: '/organizer/dashboard', label: 'Dashboard Overview', icon: LayoutDashboard },
        { to: '/organizer/events/new', label: 'Create Event', icon: CalendarPlus },
        { to: '/organizer/events', label: 'Manage Events', icon: CalendarDays },
        { to: '/organizer/categories', label: 'Manage Categories', icon: Tags },
        { to: '/organizer/bookings', label: 'Booking Management', icon: BookmarkCheck },
        { to: '/organizer/checkin', label: 'QR Check-in', icon: QrCode },
        { to: '/organizer/reports', label: 'Reports & Analytics', icon: BarChart3 },
        { to: '/organizer/profile', label: 'Profile', icon: UserCircle },
      ]
    : [
        { to: '/student/events', label: 'Browse Events', icon: Compass },
        { to: '/student/bookings', label: 'My Bookings', icon: BookmarkCheck },
        { to: '/student/tickets', label: 'My Tickets (QR)', icon: Ticket },
        { to: '/student/notifications', label: 'Notifications', icon: Bell },
        { to: '/student/profile', label: 'Profile', icon: UserCircle },
      ];

  const SidebarContent = () => (
    <div className="flex h-full flex-col bg-navy-900 text-slate-300">
      {/* Brand */}
      <div className="flex items-center justify-between px-5 py-5 border-b border-white/10">
        <Link to="/" className="flex items-center gap-2.5">
          <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-to-br from-indigo-500 to-blue-600 text-white shadow-lg">
            <Sparkles className="h-5 w-5" />
          </div>
          <div>
            <span className="block text-base font-extrabold tracking-tight text-white">EventFlow</span>
            <span className="block text-[10px] font-semibold uppercase tracking-widest text-indigo-300">
              {isOrganizer ? 'Organizer Studio' : 'Student Portal'}
            </span>
          </div>
        </Link>
        <button
          onClick={() => setSidebarOpen(false)}
          className="rounded-lg p-1.5 text-slate-400 hover:bg-white/10 hover:text-white lg:hidden"
        >
          <X className="h-5 w-5" />
        </button>
      </div>

      {/* Nav Links */}
      <nav className="flex-1 space-y-1 overflow-y-auto px-3 py-4">
        <p className="px-3 pb-2 text-[10px] font-bold uppercase tracking-widest text-slate-500">
          Navigation
        </p>
        {navItems.map(({ to, label, icon: Icon }) => (
          <NavLink
            key={to}
            to={to}
            end={to === '/organizer/events'}
            onClick={() => setSidebarOpen(false)}
            className={({ isActive }) =>
              `flex items-center gap-3 rounded-xl px-3.5 py-2.5 text-sm font-medium transition-all duration-150 ${
                isActive
                  ? 'bg-indigo-600 text-white shadow-md shadow-indigo-950/50'
                  : 'text-slate-300 hover:bg-white/5 hover:text-white'
              }`
            }
          >
            <Icon className="h-4 w-4 shrink-0" />
            <span>{label}</span>
          </NavLink>
        ))}

        {isOrganizer && (
          <div className="pt-4 mt-4 border-t border-white/10">
            <p className="px-3 pb-2 text-[10px] font-bold uppercase tracking-widest text-slate-500">
              Quick View
            </p>
            <Link
              to="/events"
              className="flex items-center gap-3 rounded-xl px-3.5 py-2.5 text-sm font-medium text-slate-300 hover:bg-white/5 hover:text-white"
            >
              <Compass className="h-4 w-4" />
              <span>Public Event Page</span>
            </Link>
          </div>
        )}
      </nav>

      {/* User Card */}
      <div className="border-t border-white/10 p-4">
        <div className="flex items-center gap-3 rounded-xl bg-white/5 p-3">
          <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-indigo-500/20 text-sm font-bold text-indigo-300 ring-1 ring-indigo-400/30">
            {(user?.fullName || 'U').charAt(0).toUpperCase()}
          </div>
          <div className="min-w-0 flex-1">
            <p className="truncate text-sm font-semibold text-white">{user?.fullName}</p>
            <p className="truncate text-[11px] text-slate-400">{user?.email}</p>
          </div>
        </div>
        <button
          onClick={handleLogout}
          className="mt-2.5 flex w-full items-center justify-center gap-2 rounded-xl border border-white/10 px-3 py-2 text-xs font-semibold text-slate-300 transition hover:bg-rose-500/15 hover:border-rose-400/40 hover:text-rose-200"
        >
          <LogOut className="h-3.5 w-3.5" />
          Sign Out
        </button>
      </div>
    </div>
  );

  return (
    <div className="flex min-h-screen bg-slate-50">
      {/* Desktop Sidebar */}
      <aside className="hidden w-64 shrink-0 lg:block sticky top-0 h-screen">
        <SidebarContent />
      </aside>

      {/* Mobile Drawer */}
      {sidebarOpen && (
        <div className="fixed inset-0 z-50 flex lg:hidden">
          <div className="fixed inset-0 bg-slate-950/60 backdrop-blur-sm" onClick={() => setSidebarOpen(false)} />
          <aside className="relative z-10 w-64 max-w-[85vw] shadow-2xl">
            <SidebarContent />
          </aside>
        </div>
      )}

      {/* Main Content */}
      <div className="flex min-w-0 flex-1 flex-col">
        {/* Topbar */}
        <header className="sticky top-0 z-30 flex h-16 items-center justify-between border-b border-slate-200 bg-white/90 px-4 backdrop-blur-md sm:px-6 lg:px-8">
          <div className="flex items-center gap-3">
            <button
              onClick={() => setSidebarOpen(true)}
              className="rounded-lg p-2 text-slate-600 hover:bg-slate-100 lg:hidden"
              aria-label="Open menu"
            >
              <Menu className="h-5 w-5" />
            </button>
            <div className="hidden sm:block">
              <p className="text-xs font-semibold uppercase tracking-wider text-indigo-600">
                {isOrganizer ? 'Organizer Dashboard' : 'Student Dashboard'}
              </p>
              <p className="text-sm font-bold text-slate-900">
                Welcome back, {user?.fullName || 'User'}
              </p>
            </div>
          </div>

          <div className="flex items-center gap-3">
            <Link
              to={isOrganizer ? '/organizer/checkin' : '/student/tickets'}
              className="hidden items-center gap-1.5 rounded-xl bg-indigo-50 px-3 py-1.5 text-xs font-semibold text-indigo-700 transition hover:bg-indigo-100 sm:inline-flex"
            >
              {isOrganizer ? <QrCode className="h-3.5 w-3.5" /> : <Ticket className="h-3.5 w-3.5" />}
              {isOrganizer ? 'Open QR Scanner' : 'My QR Tickets'}
            </Link>

            {/* Notifications Bell */}
            <div className="relative" ref={notifRef}>
              <button
                onClick={() => {
                  setNotifOpen((o) => !o);
                  fetchNotifications();
                }}
                className="relative rounded-xl border border-slate-200 bg-white p-2 text-slate-600 transition hover:bg-slate-50"
                aria-label="Notifications"
              >
                <Bell className="h-4 w-4" />
                {unreadCount > 0 && (
                  <span className="absolute -right-1 -top-1 flex h-4 min-w-[16px] items-center justify-center rounded-full bg-rose-500 px-1 text-[10px] font-bold text-white">
                    {unreadCount > 9 ? '9+' : unreadCount}
                  </span>
                )}
              </button>

              {notifOpen && (
                <div className="absolute right-0 mt-2 w-80 overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-xl">
                  <div className="flex items-center justify-between border-b border-slate-100 px-4 py-3">
                    <span className="text-sm font-bold text-slate-900">Notifications</span>
                    {unreadCount > 0 && (
                      <button
                        onClick={handleMarkAllRead}
                        className="inline-flex items-center gap-1 text-xs font-semibold text-indigo-600 hover:text-indigo-700"
                      >
                        <CheckCheck className="h-3.5 w-3.5" /> Mark all read
                      </button>
                    )}
                  </div>
                  <div className="max-h-80 overflow-y-auto divide-y divide-slate-100">
                    {notifications.length === 0 ? (
                      <p className="px-4 py-8 text-center text-xs text-slate-500">No notifications yet.</p>
                    ) : (
                      notifications.slice(0, 6).map((n) => (
                        <div
                          key={n.id}
                          className={`px-4 py-3 text-left transition ${n.read ? 'bg-white' : 'bg-indigo-50/50'}`}
                        >
                          <p className="text-xs font-bold text-slate-900">{n.title}</p>
                          <p className="mt-0.5 text-xs text-slate-600 line-clamp-2">{n.message}</p>
                          <p className="mt-1 text-[10px] font-medium text-slate-400">
                            {formatDateTime(n.createdAt)}
                          </p>
                        </div>
                      ))
                    )}
                  </div>
                  {!isOrganizer && (
                    <Link
                      to="/student/notifications"
                      onClick={() => setNotifOpen(false)}
                      className="block border-t border-slate-100 bg-slate-50 py-2.5 text-center text-xs font-semibold text-indigo-600 hover:bg-slate-100"
                    >
                      View all notifications
                    </Link>
                  )}
                </div>
              )}
            </div>

            <span className="hidden rounded-full bg-slate-900 px-3 py-1 text-[11px] font-bold uppercase tracking-wider text-white md:inline-flex">
              {user?.role}
            </span>
          </div>
        </header>

        <main className="mx-auto w-full max-w-7xl flex-1 p-4 sm:p-6 lg:p-8">
          <Outlet />
        </main>
      </div>
    </div>
  );
}
