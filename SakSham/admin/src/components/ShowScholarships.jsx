import React, { useEffect, useState } from 'react';
import axios from 'axios';
import { toast } from 'react-toastify';
import { FaTrash, FaEdit, FaTimes } from 'react-icons/fa';

const adminHeaders = () => ({ admintoken: localStorage.getItem('adminToken') });

const emptyForm = { name: '', amount: '', criteria: '', eligibility: '', dateFrom: '', dateTo: '' };

const ScholarshipsList = () => {
  const [scholarships, setScholarships] = useState([]);
  const [editing, setEditing] = useState(null); // scholarship being edited
  const [form, setForm] = useState(emptyForm);
  const [saving, setSaving] = useState(false);

  useEffect(() => { fetchScholarships(); }, []);

  const fetchScholarships = async () => {
    try {
      const res = await axios.get('http://localhost:8000/api/admin/scholarships');
      if (res.data.scholarships) setScholarships(res.data.scholarships);
    } catch {
      toast.error('Failed to fetch scholarships.');
    }
  };

  const handleDelete = async (id) => {
    if (!window.confirm('Delete this scholarship?')) return;
    try {
      await axios.delete(`http://localhost:8000/api/admin/scholarships/${id}`, { headers: adminHeaders() });
      setScholarships(prev => prev.filter(s => s._id !== id));
      toast.success('Deleted successfully.');
    } catch {
      toast.error('Failed to delete.');
    }
  };

  const openEdit = (s) => {
    setEditing(s._id);
    setForm({
      name: s.name,
      amount: s.amount,
      criteria: s.criteria,
      eligibility: s.eligibility,
      dateFrom: s.dateFrom?.slice(0, 10),
      dateTo: s.dateTo?.slice(0, 10),
    });
  };

  const handleSave = async (e) => {
    e.preventDefault();
    setSaving(true);
    try {
      const res = await axios.put(
        `http://localhost:8000/api/admin/scholarships/${editing}`,
        form,
        { headers: { ...adminHeaders(), 'Content-Type': 'application/json' } }
      );
      if (res.data.success) {
        setScholarships(prev => prev.map(s => s._id === editing ? res.data.scholarship : s));
        toast.success('Scholarship updated.');
        setEditing(null);
      }
    } catch {
      toast.error('Failed to update.');
    } finally {
      setSaving(false);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-pink-100 via-purple-200 to-indigo-100 p-10 mt-9">
      <div className="max-w-6xl mx-auto">
        <h2 className="text-4xl font-bold text-indigo-700 text-center mb-10">Scholarships List</h2>

        {scholarships.length === 0 ? (
          <p className="text-center text-gray-600 text-lg">No scholarships available yet.</p>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
            {scholarships.map((s) => (
              <div key={s._id} className="bg-white shadow-lg rounded-lg p-6 hover:scale-105 transform transition-all duration-300">
                <h3 className="text-xl font-bold text-indigo-600 mb-2">{s.name}</h3>
                <p className="text-gray-600 text-sm mb-1"><span className="font-semibold">Amount:</span> ₹{s.amount}</p>
                <p className="text-gray-600 text-sm mb-1"><span className="font-semibold">Criteria:</span> {s.criteria}</p>
                <p className="text-gray-600 text-sm mb-1"><span className="font-semibold">Eligibility:</span> {s.eligibility}</p>
                <p className="text-gray-600 text-sm mb-4">
                  <span className="font-semibold">Valid:</span> {new Date(s.dateFrom).toLocaleDateString()} – {new Date(s.dateTo).toLocaleDateString()}
                </p>
                <div className="flex gap-2">
                  <button
                    onClick={() => openEdit(s)}
                    className="flex-1 py-2 bg-indigo-500 text-white rounded-lg flex items-center justify-center gap-2 hover:bg-indigo-600 transition"
                  >
                    <FaEdit /> Edit
                  </button>
                  <button
                    onClick={() => handleDelete(s._id)}
                    className="flex-1 py-2 bg-red-500 text-white rounded-lg flex items-center justify-center gap-2 hover:bg-red-600 transition"
                  >
                    <FaTrash /> Delete
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Edit Modal */}
      {editing && (
        <div className="fixed inset-0 bg-black bg-opacity-40 z-50 flex items-center justify-center px-4">
          <div className="bg-white rounded-2xl shadow-xl w-full max-w-lg p-8 relative">
            <button onClick={() => setEditing(null)} className="absolute top-4 right-4 text-gray-400 hover:text-gray-600">
              <FaTimes size={18} />
            </button>
            <h3 className="text-xl font-bold text-indigo-700 mb-6">Edit Scholarship</h3>
            <form onSubmit={handleSave} className="space-y-4">
              {[
                { label: 'Name', key: 'name', type: 'text' },
                { label: 'Amount (₹)', key: 'amount', type: 'number' },
              ].map(({ label, key, type }) => (
                <div key={key}>
                  <label className="block text-sm font-medium text-gray-600 mb-1">{label}</label>
                  <input
                    type={type}
                    value={form[key]}
                    onChange={e => setForm(f => ({ ...f, [key]: e.target.value }))}
                    required
                    className="w-full px-3 py-2 border border-gray-200 rounded-lg text-sm outline-none focus:border-indigo-400 focus:ring-2 focus:ring-indigo-50"
                  />
                </div>
              ))}
              {[
                { label: 'Eligibility', key: 'eligibility' },
                { label: 'Criteria', key: 'criteria' },
              ].map(({ label, key }) => (
                <div key={key}>
                  <label className="block text-sm font-medium text-gray-600 mb-1">{label}</label>
                  <textarea
                    value={form[key]}
                    onChange={e => setForm(f => ({ ...f, [key]: e.target.value }))}
                    required
                    rows={2}
                    className="w-full px-3 py-2 border border-gray-200 rounded-lg text-sm outline-none focus:border-indigo-400 focus:ring-2 focus:ring-indigo-50"
                  />
                </div>
              ))}
              <div className="flex gap-4">
                {[{ label: 'Date From', key: 'dateFrom' }, { label: 'Date To', key: 'dateTo' }].map(({ label, key }) => (
                  <div key={key} className="flex-1">
                    <label className="block text-sm font-medium text-gray-600 mb-1">{label}</label>
                    <input
                      type="date"
                      value={form[key]}
                      onChange={e => setForm(f => ({ ...f, [key]: e.target.value }))}
                      required
                      className="w-full px-3 py-2 border border-gray-200 rounded-lg text-sm outline-none focus:border-indigo-400 focus:ring-2 focus:ring-indigo-50"
                    />
                  </div>
                ))}
              </div>
              <div className="flex gap-3 pt-2">
                <button
                  type="button"
                  onClick={() => setEditing(null)}
                  className="flex-1 py-2 border border-gray-200 text-gray-600 rounded-lg text-sm hover:bg-gray-50 transition"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  disabled={saving}
                  className="flex-1 py-2 bg-indigo-500 text-white rounded-lg text-sm hover:bg-indigo-600 disabled:opacity-50 transition"
                >
                  {saving ? 'Saving...' : 'Save Changes'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

export default ScholarshipsList;
