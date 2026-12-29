import { useState, useEffect } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { ArrowLeft, Save, Calendar, MapPin, Image as ImageIcon } from 'lucide-react';
import { eventApi, categoryApi, extractError } from '../../services/api';
import { LoadingSpinner } from '../../components/UI';
import { EVENT_IMAGE_PRESETS, FALLBACK_EVENT_IMAGE, formatCurrency, formatDate } from '../../utils/format';
import toast from 'react-hot-toast';

export default function EventFormPage() {
  const { id } = useParams();
  const isEdit = Boolean(id);
  const navigate = useNavigate();
  const [categories, setCategories] = useState([]);
  const [loading, setLoading] = useState(isEdit);
  const [saving, setSaving] = useState(false);

  const [form, setForm] = useState({
    title: '',
    description: '',
    categoryId: '',
    eventDate: '2027-02-15',
    eventTime: '09:30',
    endTime: '17:30',
    venue: 'KL University',
    city: 'Vijayawada',
    price: '299',
    totalSeats: '200',
    imageUrl: EVENT_IMAGE_PRESETS[0].url,
    status: 'UPCOMING',
    featured: false,
  });

  useEffect(() => {
    categoryApi
      .getAll()
      .then((res) => {
        const list = res.data.data || [];
        setCategories(list);
        if (!isEdit && list.length > 0) {
          setForm((p) => ({ ...p, categoryId: p.categoryId || String(list[0].id) }));
        }
      })
      .catch(() => {});

    if (isEdit) {
      eventApi
        .getById(id)
        .then((res) => {
          const e = res.data.data;
          setForm({
            title: e.title || '',
            description: e.description || '',
            categoryId: String(e.categoryId || ''),
            eventDate: e.eventDate || '',
            eventTime: (e.eventTime || '09:30').slice(0, 5),
            endTime: (e.endTime || '17:30').slice(0, 5),
            venue: e.venue || '',
            city: e.city || 'Vijayawada',
            price: String(e.price ?? '0'),
            totalSeats: String(e.totalSeats ?? '100'),
            imageUrl: e.imageUrl || EVENT_IMAGE_PRESETS[0].url,
            status: e.status || 'UPCOMING',
            featured: Boolean(e.featured),
          });
        })
        .catch(() => toast.error('Event not found.'))
        .finally(() => setLoading(false));
    }
  }, [id, isEdit]);

  const update = (k, v) => setForm((p) => ({ ...p, [k]: v }));

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSaving(true);
    try {
      const payload = {
        ...form,
        categoryId: Number(form.categoryId),
        price: Number(form.price),
        totalSeats: Number(form.totalSeats),
        eventTime: form.eventTime.length === 5 ? `${form.eventTime}:00` : form.eventTime,
        endTime: form.endTime ? (form.endTime.length === 5 ? `${form.endTime}:00` : form.endTime) : null,
      };
      if (isEdit) {
        await eventApi.update(id, payload);
        toast.success('Event updated successfully!');
      } else {
        await eventApi.create(payload);
        toast.success('Event published successfully!');
      }
      navigate('/organizer/events');
    } catch (err) {
      toast.error(extractError(err, 'Failed to save event.'));
    } finally {
      setSaving(false);
    }
  };

  if (loading) return <LoadingSpinner label="Loading event editor..." />;

  const selectedCat = categories.find((c) => String(c.id) === String(form.categoryId));

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <button
            onClick={() => navigate('/organizer/events')}
            className="mb-2 inline-flex items-center gap-1.5 text-xs font-semibold text-slate-500 hover:text-slate-900"
          >
            <ArrowLeft className="h-3.5 w-3.5" /> Back to Manage Events
          </button>
          <h1 className="text-2xl font-extrabold text-slate-900">
            {isEdit ? 'Edit Event' : 'Create New Event'}
          </h1>
        </div>
      </div>

      <div className="grid gap-6 lg:grid-cols-3">
        <form onSubmit={handleSubmit} className="card p-6 space-y-5 lg:col-span-2">
          <div className="grid gap-4 sm:grid-cols-2">
            <div className="sm:col-span-2">
              <label className="label-text">Event Name *</label>
              <input
                required
                value={form.title}
                onChange={(e) => update('title', e.target.value)}
                placeholder="e.g., TechConnect 2027"
                className="input-field"
              />
            </div>

            <div>
              <label className="label-text">Category *</label>
              <select
                required
                value={form.categoryId}
                onChange={(e) => update('categoryId', e.target.value)}
                className="input-field"
              >
                {categories.map((c) => (
                  <option key={c.id} value={c.id}>{c.name}</option>
                ))}
              </select>
            </div>

            <div>
              <label className="label-text">Event Status</label>
              <select
                value={form.status}
                onChange={(e) => update('status', e.target.value)}
                className="input-field"
              >
                <option value="UPCOMING">Upcoming</option>
                <option value="COMPLETED">Completed</option>
                <option value="CANCELLED">Cancelled</option>
              </select>
            </div>

            <div className="sm:col-span-2">
              <label className="label-text">Description *</label>
              <textarea
                required
                rows={4}
                value={form.description}
                onChange={(e) => update('description', e.target.value)}
                placeholder="Describe sessions, speakers, highlights, and what attendees will learn..."
                className="input-field"
              />
            </div>

            <div>
              <label className="label-text">Event Date *</label>
              <input
                type="date"
                required
                value={form.eventDate}
                onChange={(e) => update('eventDate', e.target.value)}
                className="input-field"
              />
            </div>

            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="label-text">Start Time *</label>
                <input
                  type="time"
                  required
                  value={form.eventTime}
                  onChange={(e) => update('eventTime', e.target.value)}
                  className="input-field"
                />
              </div>
              <div>
                <label className="label-text">End Time</label>
                <input
                  type="time"
                  value={form.endTime}
                  onChange={(e) => update('endTime', e.target.value)}
                  className="input-field"
                />
              </div>
            </div>

            <div>
              <label className="label-text">Venue *</label>
              <input
                required
                value={form.venue}
                onChange={(e) => update('venue', e.target.value)}
                placeholder="KL University"
                className="input-field"
              />
            </div>

            <div>
              <label className="label-text">City</label>
              <input
                value={form.city}
                onChange={(e) => update('city', e.target.value)}
                placeholder="Vijayawada"
                className="input-field"
              />
            </div>

            <div>
              <label className="label-text">Ticket Price (₹) *</label>
              <input
                type="number"
                required
                min="0"
                step="1"
                value={form.price}
                onChange={(e) => update('price', e.target.value)}
                className="input-field"
              />
            </div>

            <div>
              <label className="label-text">Total Seats *</label>
              <input
                type="number"
                required
                min="1"
                max="50000"
                value={form.totalSeats}
                onChange={(e) => update('totalSeats', e.target.value)}
                className="input-field"
              />
            </div>

            <div className="sm:col-span-2">
              <label className="label-text flex items-center gap-1.5">
                <ImageIcon className="h-3.5 w-3.5" /> Banner Image URL
              </label>
              <input
                value={form.imageUrl}
                onChange={(e) => update('imageUrl', e.target.value)}
                placeholder="https://images.unsplash.com/..."
                className="input-field"
              />
              <div className="mt-2 flex flex-wrap gap-1.5">
                {EVENT_IMAGE_PRESETS.map((p) => (
                  <button
                    key={p.label}
                    type="button"
                    onClick={() => update('imageUrl', p.url)}
                    className={`rounded-lg border px-2.5 py-1 text-[11px] font-semibold transition ${
                      form.imageUrl === p.url
                        ? 'border-indigo-500 bg-indigo-50 text-indigo-700'
                        : 'border-slate-200 bg-white text-slate-600 hover:bg-slate-50'
                    }`}
                  >
                    {p.label}
                  </button>
                ))}
              </div>
            </div>

            <label className="sm:col-span-2 flex cursor-pointer items-center gap-3 rounded-xl border border-slate-200 bg-slate-50 px-4 py-3">
              <input
                type="checkbox"
                checked={form.featured}
                onChange={(e) => update('featured', e.target.checked)}
                className="h-4 w-4 rounded border-slate-300 text-indigo-600 focus:ring-indigo-500"
              />
              <div>
                <p className="text-xs font-bold text-slate-900">Feature this event on the homepage</p>
                <p className="text-[11px] text-slate-500">Featured events appear first in search results and hero spotlights.</p>
              </div>
            </label>
          </div>

          <div className="flex justify-end gap-3 pt-2 border-t border-slate-100">
            <button type="button" onClick={() => navigate('/organizer/events')} className="btn-secondary">
              Cancel
            </button>
            <button type="submit" disabled={saving} className="btn-primary">
              <Save className="h-4 w-4" />
              {saving ? 'Saving...' : isEdit ? 'Save Changes' : 'Publish Event'}
            </button>
          </div>
        </form>

        {/* Live Card Preview */}
        <div className="space-y-3">
          <p className="text-xs font-bold uppercase tracking-wider text-slate-500">Live Card Preview</p>
          <div className="card overflow-hidden">
            <div className="relative h-44 bg-slate-900">
              <img
                src={form.imageUrl || FALLBACK_EVENT_IMAGE}
                alt="Preview"
                onError={(e) => {
                  e.currentTarget.onerror = null;
                  e.currentTarget.src = FALLBACK_EVENT_IMAGE;
                }}
                className="h-full w-full object-cover"
              />
              <span
                className="absolute left-3 top-3 rounded-full px-2.5 py-1 text-[11px] font-bold text-white"
                style={{ backgroundColor: selectedCat?.colorHex || '#4F46E5' }}
              >
                {selectedCat?.name || 'Category'}
              </span>
              <span className="absolute bottom-3 left-3 rounded-lg bg-slate-950/75 px-2.5 py-1 text-sm font-extrabold text-white backdrop-blur-sm">
                {Number(form.price) === 0 ? 'FREE' : formatCurrency(form.price)}
              </span>
            </div>
            <div className="p-4">
              <h3 className="text-base font-extrabold text-slate-900">{form.title || 'Your Event Name'}</h3>
              <p className="mt-1 line-clamp-2 text-xs text-slate-500">
                {form.description || 'Your event description will appear here.'}
              </p>
              <div className="mt-3 space-y-1 text-xs font-medium text-slate-600">
                <p className="flex items-center gap-1.5">
                  <Calendar className="h-3.5 w-3.5 text-indigo-600" /> {formatDate(form.eventDate)}
                </p>
                <p className="flex items-center gap-1.5">
                  <MapPin className="h-3.5 w-3.5 text-indigo-600" /> {form.venue || 'Venue'}, {form.city || 'City'}
                </p>
              </div>
              <p className="mt-3 text-[11px] font-semibold text-emerald-700">
                {form.totalSeats || 0} total seats available
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
