import { useState, useEffect } from 'react';
import { Plus, Pencil, Trash2, Tags, X } from 'lucide-react';
import { categoryApi, extractError } from '../../services/api';
import { LoadingSpinner } from '../../components/UI';
import toast from 'react-hot-toast';

const COLOR_PRESETS = ['#4F46E5', '#0891B2', '#DB2777', '#059669', '#D97706', '#7C3AED', '#DC2626', '#0F172A'];

export default function ManageCategoriesPage() {
  const [categories, setCategories] = useState([]);
  const [loading, setLoading] = useState(true);
  const [editingId, setEditingId] = useState(null);
  const [form, setForm] = useState({ name: '', description: '', colorHex: '#4F46E5', iconName: 'Calendar' });
  const [saving, setSaving] = useState(false);

  const load = () => {
    setLoading(true);
    categoryApi
      .getAll()
      .then((res) => setCategories(res.data.data || []))
      .catch((err) => toast.error(extractError(err)))
      .finally(() => setLoading(false));
  };

  useEffect(() => {
    load();
  }, []);

  const resetForm = () => {
    setEditingId(null);
    setForm({ name: '', description: '', colorHex: '#4F46E5', iconName: 'Calendar' });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSaving(true);
    try {
      if (editingId) {
        await categoryApi.update(editingId, form);
        toast.success('Category updated!');
      } else {
        await categoryApi.create(form);
        toast.success('Category created!');
      }
      resetForm();
      load();
    } catch (err) {
      toast.error(extractError(err));
    } finally {
      setSaving(false);
    }
  };

  const startEdit = (c) => {
    setEditingId(c.id);
    setForm({
      name: c.name,
      description: c.description || '',
      colorHex: c.colorHex || '#4F46E5',
      iconName: c.iconName || 'Calendar',
    });
  };

  const handleDelete = async (c) => {
    if (!window.confirm(`Delete category "${c.name}"?`)) return;
    try {
      await categoryApi.remove(c.id);
      toast.success('Category deleted.');
      load();
    } catch (err) {
      toast.error(extractError(err));
    }
  };

  return (
    <div className="space-y-6">
      <div>
        <p className="text-xs font-bold uppercase tracking-wider text-indigo-600">Organizer Studio</p>
        <h1 className="mt-1 text-2xl font-extrabold text-slate-900">Manage Event Categories</h1>
        <p className="mt-1 text-sm text-slate-500">Organize events into clear categories with custom color tags.</p>
      </div>

      <div className="grid gap-6 lg:grid-cols-3">
        {/* Form */}
        <form onSubmit={handleSubmit} className="card p-5 space-y-4 self-start">
          <div className="flex items-center justify-between border-b border-slate-100 pb-3">
            <h2 className="text-base font-bold text-slate-900 flex items-center gap-2">
              <Tags className="h-4 w-4 text-indigo-600" />
              {editingId ? 'Edit Category' : 'Add Category'}
            </h2>
            {editingId && (
              <button type="button" onClick={resetForm} className="text-slate-400 hover:text-slate-600">
                <X className="h-4 w-4" />
              </button>
            )}
          </div>

          <div>
            <label className="label-text">Category Name *</label>
            <input
              required
              value={form.name}
              onChange={(e) => setForm((p) => ({ ...p, name: e.target.value }))}
              placeholder="e.g., Technical Conference"
              className="input-field"
            />
          </div>

          <div>
            <label className="label-text">Description</label>
            <textarea
              rows={3}
              value={form.description}
              onChange={(e) => setForm((p) => ({ ...p, description: e.target.value }))}
              placeholder="Short description..."
              className="input-field"
            />
          </div>

          <div>
            <label className="label-text">Badge Color</label>
            <div className="flex flex-wrap gap-2">
              {COLOR_PRESETS.map((hex) => (
                <button
                  key={hex}
                  type="button"
                  onClick={() => setForm((p) => ({ ...p, colorHex: hex }))}
                  className={`h-7 w-7 rounded-full border-2 transition ${
                    form.colorHex === hex ? 'border-slate-900 scale-110' : 'border-transparent'
                  }`}
                  style={{ backgroundColor: hex }}
                />
              ))}
            </div>
          </div>

          <button type="submit" disabled={saving} className="btn-primary w-full">
            <Plus className="h-4 w-4" />
            {saving ? 'Saving...' : editingId ? 'Update Category' : 'Create Category'}
          </button>
        </form>

        {/* List */}
        <div className="lg:col-span-2">
          {loading ? (
            <LoadingSpinner label="Loading categories..." />
          ) : (
            <div className="grid gap-4 sm:grid-cols-2">
              {categories.map((c) => (
                <div key={c.id} className="card p-5 flex flex-col justify-between gap-4">
                  <div>
                    <div className="flex items-start justify-between gap-2">
                      <span
                        className="inline-flex items-center rounded-full px-3 py-1 text-xs font-bold text-white"
                        style={{ backgroundColor: c.colorHex || '#4F46E5' }}
                      >
                        {c.name}
                      </span>
                      <span className="rounded-lg bg-slate-100 px-2 py-0.5 text-[11px] font-bold text-slate-600">
                        {c.eventCount} event{c.eventCount !== 1 ? 's' : ''}
                      </span>
                    </div>
                    <p className="mt-3 text-xs leading-relaxed text-slate-500">
                      {c.description || 'No description provided.'}
                    </p>
                  </div>

                  <div className="flex items-center justify-end gap-2 border-t border-slate-100 pt-3">
                    <button
                      onClick={() => startEdit(c)}
                      className="inline-flex items-center gap-1 rounded-lg border border-slate-200 px-2.5 py-1.5 text-xs font-semibold text-indigo-600 hover:bg-indigo-50"
                    >
                      <Pencil className="h-3.5 w-3.5" /> Edit
                    </button>
                    <button
                      onClick={() => handleDelete(c)}
                      className="inline-flex items-center gap-1 rounded-lg border border-slate-200 px-2.5 py-1.5 text-xs font-semibold text-rose-600 hover:bg-rose-50"
                    >
                      <Trash2 className="h-3.5 w-3.5" /> Delete
                    </button>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
