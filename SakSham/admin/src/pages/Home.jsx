import React, { useEffect, useState } from 'react';
import axios from 'axios';
import {
  BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer,
  PieChart, Pie, Cell, Legend
} from 'recharts';
import ScholarshipForm from '../components/ScholarshipForm';

const adminHeaders = () => ({ admintoken: localStorage.getItem('adminToken') });

const COLORS = ['#6366f1', '#22c55e', '#ef4444', '#f59e0b'];

const StatCard = ({ label, value, color }) => (
  <div className={`${color} text-white rounded-xl p-5 shadow`}>
    <p className="text-4xl font-bold">{value}</p>
    <p className="text-sm mt-1 opacity-90">{label}</p>
  </div>
);

const Home = () => {
  const [stats, setStats] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    axios.get('http://localhost:8000/api/admin/stats', { headers: adminHeaders() })
      .then(res => { if (res.data.success) setStats(res.data.stats); })
      .catch(console.error)
      .finally(() => setLoading(false));
  }, []);

  const pieData = stats ? [
    { name: 'Approved', value: stats.approved },
    { name: 'Rejected', value: stats.rejected },
    { name: 'Pending', value: stats.pending },
    { name: 'Seen', value: stats.seenByAdmin },
  ].filter(d => d.value > 0) : [];

  return (
    <div className="mt-20 p-6 bg-gray-50 min-h-screen">

      {/* Stats overview */}
      {!loading && stats && (
        <>
          <h1 className="text-2xl font-bold text-gray-700 mb-6">Dashboard Overview</h1>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
            <StatCard label="Total Scholarships" value={stats.totalScholarships} color="bg-indigo-500" />
            <StatCard label="Registered Users" value={stats.totalUsers} color="bg-blue-500" />
            <StatCard label="Total Applications" value={stats.totalApplications} color="bg-purple-500" />
            <StatCard label="Approved" value={stats.approved} color="bg-green-500" />
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-10">

            {/* Monthly bar chart */}
            <div className="bg-white rounded-xl shadow p-6">
              <h2 className="text-base font-semibold text-gray-600 mb-4">Applications (Last 6 Months)</h2>
              <ResponsiveContainer width="100%" height={220}>
                <BarChart data={stats.monthly} margin={{ top: 5, right: 10, left: -20, bottom: 5 }}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
                  <XAxis dataKey="month" tick={{ fontSize: 12 }} />
                  <YAxis tick={{ fontSize: 12 }} allowDecimals={false} />
                  <Tooltip />
                  <Bar dataKey="count" fill="#6366f1" radius={[4, 4, 0, 0]} />
                </BarChart>
              </ResponsiveContainer>
            </div>

            {/* Pie chart */}
            <div className="bg-white rounded-xl shadow p-6">
              <h2 className="text-base font-semibold text-gray-600 mb-4">Application Status Breakdown</h2>
              {pieData.length === 0 ? (
                <p className="text-gray-400 text-sm text-center mt-10">No applications yet.</p>
              ) : (
                <ResponsiveContainer width="100%" height={220}>
                  <PieChart>
                    <Pie data={pieData} cx="50%" cy="50%" outerRadius={80} dataKey="value" label={({ name, percent }) => `${name} ${(percent * 100).toFixed(0)}%`}>
                      {pieData.map((_, i) => <Cell key={i} fill={COLORS[i % COLORS.length]} />)}
                    </Pie>
                    <Legend />
                    <Tooltip />
                  </PieChart>
                </ResponsiveContainer>
              )}
            </div>

          </div>

          {/* Top scholarships */}
          {stats.topScholarships.length > 0 && (
            <div className="bg-white rounded-xl shadow p-6 mb-10">
              <h2 className="text-base font-semibold text-gray-600 mb-4">Most Applied Scholarships</h2>
              <div className="space-y-3">
                {stats.topScholarships.map((s, i) => (
                  <div key={i} className="flex items-center gap-3">
                    <span className="text-xs font-bold text-gray-400 w-4">{i + 1}</span>
                    <div className="flex-1">
                      <div className="flex justify-between text-sm mb-1">
                        <span className="text-gray-700 font-medium">{s.name}</span>
                        <span className="text-gray-500">{s.count} applications</span>
                      </div>
                      <div className="w-full bg-gray-100 rounded-full h-2">
                        <div
                          className="bg-indigo-500 h-2 rounded-full"
                          style={{ width: `${(s.count / stats.totalApplications) * 100}%` }}
                        />
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}
        </>
      )}

      {/* Create scholarship form */}
      <div className="bg-white rounded-xl shadow p-2">
        <ScholarshipForm />
      </div>
    </div>
  );
};

export default Home;
