import React, { useEffect, useState } from 'react';
import axios from 'axios';
import { toast } from 'react-toastify';
import { FaTrash, FaEnvelopeOpen, FaEnvelope } from 'react-icons/fa';

const adminHeaders = () => ({ admintoken: localStorage.getItem('adminToken') });

const Contacts = () => {
  const [contacts, setContacts] = useState([]);
  const [loading, setLoading] = useState(false);
  const [selected, setSelected] = useState(null);

  useEffect(() => { fetchContacts(); }, []);

  const fetchContacts = async () => {
    setLoading(true);
    try {
      const res = await axios.get('http://localhost:8000/api/contact', { headers: adminHeaders() });
      if (res.data.success) setContacts(res.data.contacts);
    } catch {
      toast.error('Failed to fetch messages.');
    } finally {
      setLoading(false);
    }
  };

  const handleRead = async (id) => {
    try {
      await axios.put(`http://localhost:8000/api/contact/${id}/read`, {}, { headers: adminHeaders() });
      setContacts(prev => prev.map(c => c._id === id ? { ...c, status: 'Read' } : c));
    } catch {
      toast.error('Failed to update.');
    }
  };

  const handleDelete = async (id) => {
    if (!window.confirm('Delete this message?')) return;
    try {
      await axios.delete(`http://localhost:8000/api/contact/${id}`, { headers: adminHeaders() });
      setContacts(prev => prev.filter(c => c._id !== id));
      if (selected?._id === id) setSelected(null);
      toast.success('Deleted.');
    } catch {
      toast.error('Failed to delete.');
    }
  };

  const openMessage = (c) => {
    setSelected(c);
    if (c.status === 'Unread') handleRead(c._id);
  };

  const unreadCount = contacts.filter(c => c.status === 'Unread').length;

  return (
    <div className="mt-20 p-6 bg-gray-50 min-h-screen">
      <div className="flex items-center gap-3 mb-6">
        <h1 className="text-2xl font-bold text-gray-700">Contact Messages</h1>
        {unreadCount > 0 && (
          <span className="bg-red-500 text-white text-xs font-bold px-2 py-1 rounded-full">{unreadCount} new</span>
        )}
      </div>

      {loading ? (
        <p className="text-center py-10 text-gray-500">Loading...</p>
      ) : contacts.length === 0 ? (
        <div className="text-center py-20 text-gray-400">
          <FaEnvelopeOpen className="text-6xl mx-auto mb-4 opacity-30" />
          <p>No messages yet.</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">

          {/* Message list */}
          <div className="lg:col-span-1 space-y-2">
            {contacts.map(c => (
              <div
                key={c._id}
                onClick={() => openMessage(c)}
                className={`cursor-pointer rounded-xl p-4 border transition ${
                  selected?._id === c._id
                    ? 'border-indigo-400 bg-indigo-50'
                    : 'border-gray-200 bg-white hover:border-indigo-200'
                }`}
              >
                <div className="flex items-start justify-between gap-2">
                  <div className="flex items-center gap-2 min-w-0">
                    {c.status === 'Unread'
                      ? <FaEnvelope className="text-indigo-500 shrink-0" />
                      : <FaEnvelopeOpen className="text-gray-300 shrink-0" />
                    }
                    <div className="min-w-0">
                      <p className={`text-sm truncate ${c.status === 'Unread' ? 'font-semibold text-gray-800' : 'text-gray-600'}`}>
                        {c.name}
                      </p>
                      <p className="text-xs text-gray-400 truncate">{c.subject}</p>
                    </div>
                  </div>
                  <p className="text-xs text-gray-400 shrink-0">{new Date(c.createdAt).toLocaleDateString()}</p>
                </div>
              </div>
            ))}
          </div>

          {/* Message detail */}
          <div className="lg:col-span-2">
            {selected ? (
              <div className="bg-white rounded-xl border border-gray-200 p-6">
                <div className="flex justify-between items-start mb-6">
                  <div>
                    <h2 className="text-xl font-bold text-gray-800">{selected.subject}</h2>
                    <p className="text-sm text-gray-500 mt-1">
                      From <span className="font-medium text-gray-700">{selected.name}</span>
                      {' · '}{selected.email}
                      {selected.phone && ` · ${selected.phone}`}
                    </p>
                    <p className="text-xs text-gray-400 mt-1">{new Date(selected.createdAt).toLocaleString()}</p>
                  </div>
                  <button onClick={() => handleDelete(selected._id)} className="text-red-400 hover:text-red-600 transition">
                    <FaTrash />
                  </button>
                </div>
                <div className="bg-gray-50 rounded-lg p-4 text-gray-700 text-sm leading-relaxed whitespace-pre-wrap">
                  {selected.message}
                </div>
              </div>
            ) : (
              <div className="bg-white rounded-xl border border-gray-200 p-6 flex items-center justify-center h-64 text-gray-400">
                Select a message to read
              </div>
            )}
          </div>

        </div>
      )}
    </div>
  );
};

export default Contacts;
