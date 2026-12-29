import { Link, useNavigate } from 'react-router-dom';
import { Sparkles, Menu, X } from 'lucide-react';
import { useState } from 'react';
import { useAuth } from '../context/AuthContext';

export default function PublicNavbar() {
  const { isAuthenticated, isOrganizer, logout } = useAuth();
  const navigate = useNavigate();
  const [open, setOpen] = useState(false);

  const dashboardPath = isOrganizer ? '/organizer/dashboard' : '/student/events';

  return (
    <header className="sticky top-0 z-40 border-b border-white/10 bg-navy-900/95 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
        <Link to="/" className="flex items-center gap-2.5">
          <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-to-br from-indigo-500 to-blue-600 text-white shadow-lg">
            <Sparkles className="h-5 w-5" />
          </div>
          <span className="text-lg font-extrabold tracking-tight text-white">EventFlow</span>
        </Link>

        <nav className="hidden items-center gap-6 md:flex">
          <Link to="/" className="text-sm font-medium text-slate-300 transition hover:text-white">
            Home
          </Link>
          <Link to="/events" className="text-sm font-medium text-slate-300 transition hover:text-white">
            Explore Events
          </Link>
          {isAuthenticated ? (
            <>
              <Link
                to={dashboardPath}
                className="rounded-xl bg-indigo-600 px-4 py-2 text-sm font-semibold text-white transition hover:bg-indigo-500"
              >
                Go to Dashboard
              </Link>
              <button
                onClick={async () => {
                  await logout();
                  navigate('/');
                }}
                className="text-sm font-medium text-slate-300 transition hover:text-white"
              >
                Sign Out
              </button>
            </>
          ) : (
            <>
              <Link to="/login" className="text-sm font-semibold text-slate-200 transition hover:text-white">
                Sign In
              </Link>
              <Link
                to="/register"
                className="rounded-xl bg-indigo-600 px-4 py-2 text-sm font-semibold text-white shadow-sm transition hover:bg-indigo-500"
              >
                Get Started
              </Link>
            </>
          )}
        </nav>

        <button
          onClick={() => setOpen((o) => !o)}
          className="rounded-lg p-2 text-slate-300 hover:bg-white/10 md:hidden"
        >
          {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>

      {open && (
        <div className="border-t border-white/10 bg-navy-900 px-4 py-4 space-y-3 md:hidden">
          <Link to="/" onClick={() => setOpen(false)} className="block text-sm font-medium text-slate-200">
            Home
          </Link>
          <Link to="/events" onClick={() => setOpen(false)} className="block text-sm font-medium text-slate-200">
            Explore Events
          </Link>
          {isAuthenticated ? (
            <Link to={dashboardPath} onClick={() => setOpen(false)} className="block btn-primary w-full">
              Go to Dashboard
            </Link>
          ) : (
            <div className="flex flex-col gap-2 pt-2">
              <Link to="/login" onClick={() => setOpen(false)} className="btn-secondary w-full">
                Sign In
              </Link>
              <Link to="/register" onClick={() => setOpen(false)} className="btn-primary w-full">
                Create Account
              </Link>
            </div>
          )}
        </div>
      )}
    </header>
  );
}
