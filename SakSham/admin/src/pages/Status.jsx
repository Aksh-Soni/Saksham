import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import axios from "axios";
import { toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

const adminHeaders = () => ({ admintoken: localStorage.getItem('adminToken') });

const ScholarshipManagement = () => {
  const [applications, setApplications] = useState([]);
  const [loading, setLoading] = useState(false);
  const [search, setSearch] = useState('');
  const [updating, setUpdating] = useState(null); // track which row is updating

  useEffect(() => { fetchScholarships(); }, []);

  const fetchScholarships = async () => {
    setLoading(true);
    try {
      const response = await axios.get("http://localhost:8000/api/admin/all-scholarships", {
        headers: adminHeaders()
      });
      if (response.data.success) {
        setApplications(response.data.scholarships);
      } else {
        toast.error("Failed to fetch applications!");
      }
    } catch (error) {
      console.error(error);
      toast.error("Failed to fetch applications!");
    } finally {
      setLoading(false);
    }
  };

  const handleStatusChange = async (applicationId, newStatus) => {
    setUpdating(applicationId);
    try {
      const response = await axios.put(
        "http://localhost:8000/api/admin/status",
        { scholarshipApplicationId: applicationId, newStatus },
        { headers: { ...adminHeaders(), 'Content-Type': 'application/json' } }
      );
      if (response.data.success) {
        toast.success(`Status updated to ${newStatus}`);
        // update locally without refetch
        setApplications(prev =>
          prev.map(a => a._id === applicationId ? { ...a, status: newStatus } : a)
        );
      } else {
        toast.error("Failed to update status.");
      }
    } catch (error) {
      console.error(error);
      toast.error("Failed to update status.");
    } finally {
      setUpdating(null);
    }
  };

  const filtered = applications.filter(a =>
    `${a.firstName} ${a.lastName} ${a.scholarshipName}`.toLowerCase().includes(search.toLowerCase())
  );

  const statusBadge = (status) => {
    const map = {
      'Approved': 'bg-green-100 text-green-700',
      'Rejected': 'bg-red-100 text-red-700',
      'Seen by Admin': 'bg-blue-100 text-blue-700',
      'Pending': 'bg-yellow-100 text-yellow-700',
    };
    return `px-2 py-1 rounded-full text-xs font-semibold ${map[status] || map['Pending']}`;
  };

  return (
    <div className="p-6 bg-gray-100 min-h-screen mt-20">
      <h1 className="text-3xl font-bold text-gray-700 mb-4 text-center">Scholarship Applications</h1>

      <div className="mb-4 flex justify-between items-center">
        <input
          type="text"
          placeholder="Search by name or scholarship..."
          value={search}
          onChange={e => setSearch(e.target.value)}
          className="border px-4 py-2 rounded-lg w-full max-w-sm"
        />
        <span className="ml-4 text-gray-600 text-sm whitespace-nowrap">Total: {filtered.length}</span>
      </div>

      {loading ? (
        <p className="text-center py-10">Loading...</p>
      ) : (
        <div className="overflow-x-auto">
          <table className="table-auto w-full bg-white shadow-md rounded-lg text-sm">
            <thead>
              <tr className="bg-gray-800 text-white uppercase text-xs">
                <th className="px-4 py-3 whitespace-nowrap text-left">Applicant</th>
                <th className="px-4 py-3 whitespace-nowrap text-left">Father's Name</th>
                <th className="px-4 py-3 whitespace-nowrap text-left">Aadhar</th>
                <th className="px-4 py-3 whitespace-nowrap text-left">PAN</th>
                <th className="px-4 py-3 whitespace-nowrap text-center">10th %</th>
                <th className="px-4 py-3 whitespace-nowrap text-center">12th %</th>
                <th className="px-4 py-3 whitespace-nowrap text-center">UG %</th>
                <th className="px-4 py-3 whitespace-nowrap text-center">PG %</th>
                <th className="px-4 py-3 whitespace-nowrap text-left">Bank Account</th>
                <th className="px-4 py-3 whitespace-nowrap text-left">IFSC</th>
                <th className="px-4 py-3 whitespace-nowrap text-left">Scholarship</th>
                <th className="px-4 py-3 whitespace-nowrap text-left">Applied On</th>
                <th className="px-4 py-3 whitespace-nowrap text-center">Status</th>
                <th className="px-4 py-3 whitespace-nowrap text-center">Documents</th>
                <th className="px-4 py-3 whitespace-nowrap text-center">Actions</th>
              </tr>
            </thead>
            <tbody>
              {filtered.length === 0 ? (
                <tr>
                  <td colSpan={15} className="text-center py-8 text-gray-500">No applications found.</td>
                </tr>
              ) : filtered.map((app) => (
                <tr key={app._id} className="border-b hover:bg-gray-50">
                  <td className="px-4 py-3 whitespace-nowrap font-medium">{app.firstName} {app.lastName}</td>
                  <td className="px-4 py-3 whitespace-nowrap">{app.fatherName}</td>
                  <td className="px-4 py-3 whitespace-nowrap">{app.aadharNumber}</td>
                  <td className="px-4 py-3 whitespace-nowrap">{app.panNumber}</td>
                  <td className="px-4 py-3 whitespace-nowrap text-center">{app.tenthPercentage}%</td>
                  <td className="px-4 py-3 whitespace-nowrap text-center">{app.twelfthPercentage}%</td>
                  <td className="px-4 py-3 whitespace-nowrap text-center">{app.ugPercentage ?? '-'}</td>
                  <td className="px-4 py-3 whitespace-nowrap text-center">{app.pgPercentage ?? '-'}</td>
                  <td className="px-4 py-3 whitespace-nowrap">{app.bankAccount}</td>
                  <td className="px-4 py-3 whitespace-nowrap">{app.ifscCode}</td>
                  <td className="px-4 py-3 whitespace-nowrap">{app.scholarshipName}</td>
                  <td className="px-4 py-3 whitespace-nowrap">{new Date(app.createdAt).toLocaleDateString()}</td>
                  <td className="px-4 py-3 whitespace-nowrap text-center">
                    <span className={statusBadge(app.status)}>{app.status}</span>
                  </td>
                  <td className="px-4 py-3 whitespace-nowrap text-center">
                    <Link to={`/view/${app.userId}`} className="text-blue-600 underline hover:text-blue-800 text-xs">
                      View Docs
                    </Link>
                  </td>
                  <td className="px-4 py-3 whitespace-nowrap text-center">
                    <div className="flex gap-1 justify-center">
                      <button
                        onClick={() => handleStatusChange(app._id, 'Approved')}
                        disabled={app.status === 'Approved' || updating === app._id}
                        className="px-2 py-1 bg-green-500 text-white text-xs rounded hover:bg-green-600 disabled:opacity-40 disabled:cursor-not-allowed"
                      >
                        Approve
                      </button>
                      <button
                        onClick={() => handleStatusChange(app._id, 'Rejected')}
                        disabled={app.status === 'Rejected' || updating === app._id}
                        className="px-2 py-1 bg-red-500 text-white text-xs rounded hover:bg-red-600 disabled:opacity-40 disabled:cursor-not-allowed"
                      >
                        Reject
                      </button>
                      <button
                        onClick={() => handleStatusChange(app._id, 'Seen by Admin')}
                        disabled={app.status === 'Seen by Admin' || updating === app._id}
                        className="px-2 py-1 bg-blue-500 text-white text-xs rounded hover:bg-blue-600 disabled:opacity-40 disabled:cursor-not-allowed"
                      >
                        Seen
                      </button>
                    </div>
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

export default ScholarshipManagement;
