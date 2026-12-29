import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Sparkles, GraduationCap, Briefcase, ArrowRight } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { extractError } from '../services/api';
import toast from 'react-hot-toast';

export default function RegisterPage() {
  const { register } = useAuth();
  const navigate = useNavigate();
  const [form, setForm] = useState({
    fullName: '',
    email: '',
    password: '',
    phone: '',
    department: '',
    role: 'STUDENT',
    organizationName: '',
    designation: '',
  });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const update = (k, v) => setForm((prev) => ({ ...prev, [k]: v }));

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setLoading(true);
    try {
      const user = await register(form);
      toast.success('Account created successfully!');
      navigate(user.role === 'ORGANIZER' ? '/organizer/dashboard' : '/student/events');
    } catch (err) {
      setError(extractError(err, 'Registration failed.'));
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="flex min-h-screen items-center justify-center bg-slate-50 px-4 py-10">
      <div className="w-full max-w-xl">
        <div className="mb-8 text-center">
          <Link to="/" className="inline-flex items-center gap-2.5">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-navy-900 text-white shadow-lg">
              <Sparkles className="h-5 w-5 text-indigo-400" />
            </div>
            <span className="text-2xl font-extrabold tracking-tight text-slate-900">EventFlow</span>
          </Link>
          <h1 className="mt-4 text-2xl font-extrabold text-slate-900">Create your account</h1>
          <p className="mt-1 text-sm text-slate-500">
            Already registered?{' '}
            <Link to="/login" className="font-semibold text-indigo-600 hover:text-indigo-700">
              Sign in here
            </Link>
          </p>
        </div>

        <div className="card p-6 sm:p-8">
          {/* Role selector */}
          <div className="mb-6 grid grid-cols-2 gap-3">
            {[
              { id: 'STUDENT', label: 'Student', desc: 'Browse & book events', icon: GraduationCap },
              { id: 'ORGANIZER', label: 'Organizer', desc: 'Host events & scan QR', icon: Briefcase },
            ].map(({ id, label, desc, icon: Icon }) => {
              const active = form.role === id;
              return (
                <button
                  key={id}
                  type="button"
                  onClick={() => update('role', id)}
                  className={`flex items-start gap-3 rounded-2xl border p-4 text-left transition ${
                    active
                      ? 'border-indigo-600 bg-indigo-50/70 ring-2 ring-indigo-500/20'
                      : 'border-slate-200 bg-white hover:border-slate-300'
                  }`}
                >
                  <div className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-xl ${active ? 'bg-indigo-600 text-white' : 'bg-slate-100 text-slate-500'}`}>
                    <Icon className="h-4 w-4" />
                  </div>
                  <div>
                    <p className="text-sm font-bold text-slate-900">{label}</p>
                    <p className="text-xs text-slate-500">{desc}</p>
                  </div>
                </button>
              );
            })}
          </div>

          {error && (
            <div className="mb-5 rounded-xl border border-rose-200 bg-rose-50 px-4 py-3 text-sm font-medium text-rose-700">
              {error}
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="grid gap-4 sm:grid-cols-2">
              <div>
                <label className="label-text">Full Name *</label>
                <input
                  required
                  value={form.fullName}
                  onChange={(e) => update('fullName', e.target.value)}
                  placeholder="Enter full name"
                  className="input-field"
                />
              </div>
              <div>
                <label className="label-text">Phone Number</label>
                <input
                  value={form.phone}
                  onChange={(e) => update('phone', e.target.value)}
                  placeholder="+91 9876543210"
                  className="input-field"
                />
              </div>
            </div>

            <div>
              <label className="label-text">Email Address *</label>
              <input
                type="email"
                required
                value={form.email}
                onChange={(e) => update('email', e.target.value)}
                placeholder="name@kluniversity.in"
                className="input-field"
              />
            </div>

            <div className="grid gap-4 sm:grid-cols-2">
              <div>
                <label className="label-text">Password *</label>
                <input
                  type="password"
                  required
                  minLength={6}
                  value={form.password}
                  onChange={(e) => update('password', e.target.value)}
                  placeholder="Min. 6 characters"
                  className="input-field"
                />
              </div>
              <div>
                <label className="label-text">Department</label>
                <input
                  value={form.department}
                  onChange={(e) => update('department', e.target.value)}
                  placeholder="e.g., CSE / AI & DS"
                  className="input-field"
                />
              </div>
            </div>

            {form.role === 'ORGANIZER' && (
              <div className="grid gap-4 rounded-xl border border-indigo-100 bg-indigo-50/40 p-4 sm:grid-cols-2">
                <div>
                  <label className="label-text">Organization Name *</label>
                  <input
                    required
                    value={form.organizationName}
                    onChange={(e) => update('organizationName', e.target.value)}
                    placeholder="KL Event Cell"
                    className="input-field"
                  />
                </div>
                <div>
                  <label className="label-text">Designation</label>
                  <input
                    value={form.designation}
                    onChange={(e) => update('designation', e.target.value)}
                    placeholder="Faculty Coordinator"
                    className="input-field"
                  />
                </div>
              </div>
            )}

            <button type="submit" disabled={loading} className="btn-primary w-full py-3 mt-2">
              {loading ? 'Creating Account...' : `Register as ${form.role === 'ORGANIZER' ? 'Organizer' : 'Student'}`}
              {!loading && <ArrowRight className="h-4 w-4" />}
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}
