import { useState, useEffect } from 'react';
import { Save, KeyRound, Building2, UserCircle } from 'lucide-react';
import { useAuth } from '../../context/AuthContext';
import { authApi, organizerApi, extractError } from '../../services/api';
import toast from 'react-hot-toast';

export default function ProfilePage() {
  const { user, isOrganizer, refreshProfile } = useAuth();
  const [profile, setProfile] = useState({
    fullName: '',
    phone: '',
    department: '',
    avatarUrl: '',
  });
  const [orgForm, setOrgForm] = useState({
    organizationName: '',
    designation: '',
    bio: '',
    contactEmail: '',
    contactPhone: '',
  });
  const [pwdForm, setPwdForm] = useState({ currentPassword: '', newPassword: '' });
  const [savingProfile, setSavingProfile] = useState(false);
  const [savingOrg, setSavingOrg] = useState(false);
  const [savingPwd, setSavingPwd] = useState(false);

  useEffect(() => {
    if (user) {
      setProfile({
        fullName: user.fullName || '',
        phone: user.phone || '',
        department: user.department || '',
        avatarUrl: user.avatarUrl || '',
      });
    }
    if (isOrganizer) {
      organizerApi
        .getMe()
        .then((res) => {
          const o = res.data.data;
          setOrgForm({
            organizationName: o.organizationName || '',
            designation: o.designation || '',
            bio: o.bio || '',
            contactEmail: o.contactEmail || '',
            contactPhone: o.contactPhone || '',
          });
        })
        .catch(() => {});
    }
  }, [user, isOrganizer]);

  const handleSaveProfile = async (e) => {
    e.preventDefault();
    setSavingProfile(true);
    try {
      await authApi.updateProfile(profile);
      await refreshProfile();
      toast.success('Profile updated successfully!');
    } catch (err) {
      toast.error(extractError(err));
    } finally {
      setSavingProfile(false);
    }
  };

  const handleSaveOrg = async (e) => {
    e.preventDefault();
    setSavingOrg(true);
    try {
      await organizerApi.updateMe(orgForm);
      await refreshProfile();
      toast.success('Organization profile updated!');
    } catch (err) {
      toast.error(extractError(err));
    } finally {
      setSavingOrg(false);
    }
  };

  const handleChangePwd = async (e) => {
    e.preventDefault();
    setSavingPwd(true);
    try {
      await authApi.changePassword(pwdForm);
      setPwdForm({ currentPassword: '', newPassword: '' });
      toast.success('Password changed successfully!');
    } catch (err) {
      toast.error(extractError(err));
    } finally {
      setSavingPwd(false);
    }
  };

  return (
    <div className="space-y-6 max-w-4xl">
      <div>
        <p className="text-xs font-bold uppercase tracking-wider text-indigo-600">Account Settings</p>
        <h1 className="mt-1 text-2xl font-extrabold text-slate-900">Profile &amp; Security</h1>
      </div>

      {/* Personal Info */}
      <form onSubmit={handleSaveProfile} className="card p-6 space-y-5">
        <div className="flex items-center gap-3 border-b border-slate-100 pb-4">
          <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-indigo-600 text-lg font-extrabold text-white">
            {(user?.fullName || 'U').charAt(0).toUpperCase()}
          </div>
          <div>
            <h2 className="text-base font-bold text-slate-900 flex items-center gap-2">
              <UserCircle className="h-4 w-4 text-indigo-600" /> Personal Details
            </h2>
            <p className="text-xs text-slate-500">{user?.email} • Role: {user?.role}</p>
          </div>
        </div>

        <div className="grid gap-4 sm:grid-cols-2">
          <div>
            <label className="label-text">Full Name</label>
            <input
              required
              value={profile.fullName}
              onChange={(e) => setProfile((p) => ({ ...p, fullName: e.target.value }))}
              className="input-field"
            />
          </div>
          <div>
            <label className="label-text">Phone Number</label>
            <input
              value={profile.phone}
              onChange={(e) => setProfile((p) => ({ ...p, phone: e.target.value }))}
              className="input-field"
            />
          </div>
          <div className="sm:col-span-2">
            <label className="label-text">Department</label>
            <input
              value={profile.department}
              onChange={(e) => setProfile((p) => ({ ...p, department: e.target.value }))}
              className="input-field"
            />
          </div>
        </div>

        <button type="submit" disabled={savingProfile} className="btn-primary">
          <Save className="h-4 w-4" /> {savingProfile ? 'Saving...' : 'Save Profile'}
        </button>
      </form>

      {/* Organizer Profile */}
      {isOrganizer && (
        <form onSubmit={handleSaveOrg} className="card p-6 space-y-5">
          <div className="flex items-center gap-2 border-b border-slate-100 pb-3">
            <Building2 className="h-5 w-5 text-indigo-600" />
            <h2 className="text-base font-bold text-slate-900">Organizer Profile</h2>
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            <div>
              <label className="label-text">Organization Name</label>
              <input
                required
                value={orgForm.organizationName}
                onChange={(e) => setOrgForm((p) => ({ ...p, organizationName: e.target.value }))}
                className="input-field"
              />
            </div>
            <div>
              <label className="label-text">Designation</label>
              <input
                value={orgForm.designation}
                onChange={(e) => setOrgForm((p) => ({ ...p, designation: e.target.value }))}
                className="input-field"
              />
            </div>
            <div>
              <label className="label-text">Contact Email</label>
              <input
                type="email"
                value={orgForm.contactEmail}
                onChange={(e) => setOrgForm((p) => ({ ...p, contactEmail: e.target.value }))}
                className="input-field"
              />
            </div>
            <div>
              <label className="label-text">Contact Phone</label>
              <input
                value={orgForm.contactPhone}
                onChange={(e) => setOrgForm((p) => ({ ...p, contactPhone: e.target.value }))}
                className="input-field"
              />
            </div>
            <div className="sm:col-span-2">
              <label className="label-text">Bio / Description</label>
              <textarea
                rows={3}
                value={orgForm.bio}
                onChange={(e) => setOrgForm((p) => ({ ...p, bio: e.target.value }))}
                className="input-field"
              />
            </div>
          </div>

          <button type="submit" disabled={savingOrg} className="btn-navy">
            <Save className="h-4 w-4" /> {savingOrg ? 'Updating...' : 'Update Organization'}
          </button>
        </form>
      )}

      {/* Password Change */}
      <form onSubmit={handleChangePwd} className="card p-6 space-y-5">
        <div className="flex items-center gap-2 border-b border-slate-100 pb-3">
          <KeyRound className="h-5 w-5 text-indigo-600" />
          <h2 className="text-base font-bold text-slate-900">Change Password</h2>
        </div>

        <div className="grid gap-4 sm:grid-cols-2">
          <div>
            <label className="label-text">Current Password</label>
            <input
              type="password"
              required
              value={pwdForm.currentPassword}
              onChange={(e) => setPwdForm((p) => ({ ...p, currentPassword: e.target.value }))}
              className="input-field"
            />
          </div>
          <div>
            <label className="label-text">New Password (min 6 chars)</label>
            <input
              type="password"
              required
              minLength={6}
              value={pwdForm.newPassword}
              onChange={(e) => setPwdForm((p) => ({ ...p, newPassword: e.target.value }))}
              className="input-field"
            />
          </div>
        </div>

        <button type="submit" disabled={savingPwd} className="btn-secondary">
          <KeyRound className="h-4 w-4" /> {savingPwd ? 'Updating...' : 'Update Password'}
        </button>
      </form>
    </div>
  );
}
