import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Sparkles, Mail, Lock, ArrowRight, Eye, EyeOff, UserCheck, Shield } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { extractError } from '../services/api';
import toast from 'react-hot-toast';

export default function LoginPage() {
  const { login } = useAuth();
  const navigate = useNavigate();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPwd, setShowPwd] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setLoading(true);
    try {
      const user = await login(email, password);
      toast.success(`Welcome back, ${user.fullName}!`);
      navigate(user.role === 'ORGANIZER' ? '/organizer/dashboard' : '/student/events');
    } catch (err) {
      setError(extractError(err, 'Invalid email or password.'));
    } finally {
      setLoading(false);
    }
  };

  const fillDemo = (demoEmail, demoPass) => {
    setEmail(demoEmail);
    setPassword(demoPass);
    setError('');
  };

  return (
    <div className="flex min-h-screen bg-slate-50">
      {/* Left Brand Panel */}
      <div className="hidden lg:flex lg:w-1/2 flex-col justify-between bg-navy-900 p-12 text-white relative overflow-hidden">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_bottom_left,_var(--tw-gradient-stops))] from-indigo-600/30 via-navy-900 to-navy-950" />
        <div className="relative">
          <Link to="/" className="flex items-center gap-2.5">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-indigo-500 to-blue-600 shadow-lg">
              <Sparkles className="h-5 w-5" />
            </div>
            <span className="text-xl font-extrabold tracking-tight">EventFlow</span>
          </Link>
          <h1 className="mt-16 text-4xl font-extrabold leading-tight">
            One platform for campus events, smart payments &amp; instant QR check-in.
          </h1>
          <p className="mt-4 max-w-md text-slate-300">
            Secure JWT-authenticated access for students and organizers with live database analytics.
          </p>
        </div>

        <div className="relative rounded-2xl border border-white/10 bg-white/5 p-5 backdrop-blur">
          <p className="text-xs font-bold uppercase tracking-widest text-indigo-300">Demo Evaluation Accounts</p>
          <div className="mt-3 space-y-2.5 text-xs">
            <div className="flex items-center justify-between rounded-xl bg-white/5 p-3">
              <div>
                <p className="font-bold text-white">Organizer (KL Event Cell)</p>
                <p className="text-slate-300">organizer@kluniversity.in / Organizer@123</p>
              </div>
              <button
                type="button"
                onClick={() => fillDemo('organizer@kluniversity.in', 'Organizer@123')}
                className="rounded-lg bg-indigo-600 px-3 py-1.5 font-semibold text-white hover:bg-indigo-500"
              >
                Use
              </button>
            </div>
            <div className="flex items-center justify-between rounded-xl bg-white/5 p-3">
              <div>
                <p className="font-bold text-white">Student (Arjun Reddy)</p>
                <p className="text-slate-300">arjun.student@kluniversity.in / Student@123</p>
              </div>
              <button
                type="button"
                onClick={() => fillDemo('arjun.student@kluniversity.in', 'Student@123')}
                className="rounded-lg bg-emerald-600 px-3 py-1.5 font-semibold text-white hover:bg-emerald-500"
              >
                Use
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Right Form Panel */}
      <div className="flex flex-1 flex-col items-center justify-center px-6 py-12">
        <div className="w-full max-w-md">
          <Link to="/" className="mb-8 inline-flex items-center gap-2 text-sm font-semibold text-slate-500 hover:text-slate-900 lg:hidden">
            <Sparkles className="h-4 w-4 text-indigo-600" /> EventFlow Home
          </Link>

          <h2 className="text-3xl font-extrabold tracking-tight text-slate-900">Sign in to EventFlow</h2>
          <p className="mt-2 text-sm text-slate-500">
            New here?{' '}
            <Link to="/register" className="font-semibold text-indigo-600 hover:text-indigo-700">
              Create a free account
            </Link>
          </p>

          {error && (
            <div className="mt-5 rounded-xl border border-rose-200 bg-rose-50 px-4 py-3 text-sm font-medium text-rose-700">
              {error}
            </div>
          )}

          <form onSubmit={handleSubmit} className="mt-6 space-y-4">
            <div>
              <label className="label-text">Email Address</label>
              <div className="relative">
                <Mail className="absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="you@kluniversity.in"
                  className="input-field pl-10"
                />
              </div>
            </div>

            <div>
              <label className="label-text">Password</label>
              <div className="relative">
                <Lock className="absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
                <input
                  type={showPwd ? 'text' : 'password'}
                  required
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="Enter your password"
                  className="input-field pl-10 pr-10"
                />
                <button
                  type="button"
                  onClick={() => setShowPwd((s) => !s)}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600"
                >
                  {showPwd ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                </button>
              </div>
            </div>

            <button type="submit" disabled={loading} className="btn-primary w-full py-3">
              {loading ? 'Signing in...' : 'Sign In'}
              {!loading && <ArrowRight className="h-4 w-4" />}
            </button>
          </form>

          {/* Mobile quick fill */}
          <div className="mt-6 grid grid-cols-2 gap-2.5 lg:hidden">
            <button
              type="button"
              onClick={() => fillDemo('arjun.student@kluniversity.in', 'Student@123')}
              className="btn-secondary text-xs"
            >
              <UserCheck className="h-3.5 w-3.5 text-emerald-600" /> Demo Student
            </button>
            <button
              type="button"
              onClick={() => fillDemo('organizer@kluniversity.in', 'Organizer@123')}
              className="btn-secondary text-xs"
            >
              <Shield className="h-3.5 w-3.5 text-indigo-600" /> Demo Organizer
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
