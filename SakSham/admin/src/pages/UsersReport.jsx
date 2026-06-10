import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import axios from "axios";
import { toast } from "react-toastify";

const adminHeaders = () => ({ admintoken: localStorage.getItem('adminToken') });

const UsersReport = () => {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(false);
  const [search, setSearch] = useState('');

  useEffect(() => { fetchUsers(); }, []);

  const fetchUsers = async () => {
    setLoading(true);
    try {
      const res = await axios.get("http://localhost:8000/api/admin/users", {
        headers: adminHeaders()
      });
      if (res.data.success) setUsers(res.data.users);
      else toast.error("Failed to fetch users");
    } catch (err) {
      console.error(err);
      toast.error("Failed to fetch users");
    } finally {
      setLoading(false);
    }
  };

  const filtered = users.filter(u =>
    `${u.name} ${u.email}`.toLowerCase().includes(search.toLowerCase())
  );

  const totalApproved = users.reduce((s, u) => s + u.approvedApplications, 0);
  const totalPending = users.reduce((s, u) => s + u.pendingApplications, 0);
  const totalRejected = users.reduce((s, u) => s + u.rejectedApplications, 0);

  return (
    <div className="p-6 bg-gray-100 min-h-screen mt-20">
      <h1 className="text-3xl font-bold text-gray-700 mb-6 text-center">Users Report</h1>

      {/* Summary Cards */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-6">
        {[
          { label: 'Total Users', value: users.length, color: 'bg-blue-500' },
          { label: 'Approved', value: totalApproved, color: 'bg-green-500' },
          { label: 'Pending', value: totalPending, color: 'bg-yellow-500' },
          { label: 'Rejected', value: totalRejected, color: 'bg-red-500' },
        ].map(card => (
          <div key={card.label} className={`${card.color} text-white rounded-lg p-4 text-center shadow`}>
            <p className="text-3xl font-bold">{card.value}</p>
            <p className="text-sm mt-1">{card.label}</p>
          </div>
        ))}
      </div>

      <div className="mb-4">
        <input
          type="text"
          placeholder="Search by name or email..."
          value={search}
          onChange={e => setSearch(e.target.value)}
          className="border px-4 py-2 rounded-lg w-full max-w-sm"
        />
      </div>

      {loading ? (
        <p className="text-center">Loading...</p>
      ) : (
        <div className="overflow-x-auto">
          <table className="table-auto w-full bg-white shadow-md rounded-lg text-sm">
            <thead>
              <tr className="bg-gray-800 text-white uppercase">
                <th className="px-4 py-3 text-left">Name</th>
                <th className="px-4 py-3 text-left">Email</th>
                <th className="px-4 py-3 text-left">Phone</th>
                <th className="px-4 py-3 text-center">Applications</th>
                <th className="px-4 py-3 text-center">Approved</th>
                <th className="px-4 py-3 text-center">Pending</th>
                <th className="px-4 py-3 text-center">Rejected</th>
                <th className="px-4 py-3 text-center">Docs Uploaded</th>
                <th className="px-4 py-3 text-center">Documents</th>
              </tr>
            </thead>
            <tbody>
              {filtered.length === 0 ? (
                <tr><td colSpan={9} className="text-center py-6 text-gray-500">No users found.</td></tr>
              ) : filtered.map(u => (
                <tr key={u._id} className="border-b hover:bg-gray-50">
                  <td className="px-4 py-3 font-medium">{u.name}</td>
                  <td className="px-4 py-3">{u.email}</td>
                  <td className="px-4 py-3">{u.phone}</td>
                  <td className="px-4 py-3 text-center">{u.totalApplications}</td>
                  <td className="px-4 py-3 text-center text-green-600 font-semibold">{u.approvedApplications}</td>
                  <td className="px-4 py-3 text-center text-yellow-600 font-semibold">{u.pendingApplications}</td>
                  <td className="px-4 py-3 text-center text-red-600 font-semibold">{u.rejectedApplications}</td>
                  <td className="px-4 py-3 text-center">{u.documentsUploaded}</td>
                  <td className="px-4 py-3 text-center">
                    <Link to={`/view/${u._id}`} className="text-blue-600 underline hover:text-blue-800">View</Link>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
};

export default UsersReport;
