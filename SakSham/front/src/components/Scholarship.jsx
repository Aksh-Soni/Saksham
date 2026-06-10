import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { jwtDecode } from "jwt-decode";
import axios from "axios";
import { FaRegMoneyBillAlt, FaUserShield, FaInfoCircle, FaRegClock } from "react-icons/fa";

const cardColors = [
  "bg-gradient-to-r from-pink-400 to-red-500",
  "bg-gradient-to-r from-blue-400 to-blue-600",
  "bg-gradient-to-r from-green-400 to-teal-500",
  "bg-gradient-to-r from-yellow-400 to-orange-500",
  "bg-gradient-to-r from-purple-400 to-indigo-500",
  "bg-gradient-to-r from-indigo-400 to-purple-600",
  "bg-gradient-to-r from-teal-400 to-blue-600",
];

const Scholarship = () => {
  const [scholarships, setScholarships] = useState([]);
  const [appliedIds, setAppliedIds] = useState(new Set());

  const getUserId = () => {
    try {
      const token = localStorage.getItem('token');
      if (!token) return null;
      return jwtDecode(token)?.userId || null;
    } catch { return null; }
  };

  useEffect(() => {
    const fetchScholarships = async () => {
      try {
        const res = await axios.get('http://localhost:8000/api/admin/scholarships');
        if (res.data.success) setScholarships(res.data.scholarships);
      } catch (err) {
        console.error('Error fetching scholarships:', err);
      }
    };

    const fetchApplied = async () => {
      const userId = getUserId();
      if (!userId) return;
      try {
        const res = await axios.post('http://localhost:8000/api/profile/your-scholarships', { userId });
        const ids = new Set(res.data.map(a => a.scholarshipId));
        setAppliedIds(ids);
      } catch {}
    };

    fetchScholarships();
    fetchApplied();
  }, []);

  const isExpired = (dateTo) => new Date() > new Date(dateTo);
  const isNotOpen = (dateFrom) => new Date() < new Date(dateFrom);

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-100 to-gray-200 py-12 px-6">
      <h1 className="text-4xl sm:text-5xl font-extrabold text-center mb-12 text-gray-800">
        Unlock Your Scholarship Opportunities 🎓
      </h1>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-10">
        {scholarships.length === 0 ? (
          <p className="text-center text-gray-600 text-lg col-span-3">No scholarships available at the moment.</p>
        ) : scholarships.map((s, index) => {
          const color = cardColors[index % cardColors.length];
          const applied = appliedIds.has(s._id);
          const expired = isExpired(s.dateTo);
          const notOpen = isNotOpen(s.dateFrom);

          return (
            <div key={s._id} className={`group relative ${color} shadow-lg rounded-lg p-6 transition-transform transform hover:-translate-y-3 hover:scale-105 duration-300`}>
              <h2 className="text-2xl font-bold text-black mb-4">{s.name}</h2>

              <div className="text-gray-800 group-hover:text-white leading-relaxed mb-4">
                <div className="flex items-center mb-2">
                  <FaUserShield className="mr-2 shrink-0" />
                  <p><strong>Eligibility:</strong> {s.eligibility}</p>
                </div>
                <div className="flex items-center mb-2">
                  <FaInfoCircle className="mr-2 shrink-0" />
                  <p><strong>Criteria:</strong> {s.criteria}</p>
                </div>
              </div>

              <div className="text-gray-800 group-hover:text-white leading-relaxed mb-6">
                <div className="flex items-center mb-2">
                  <FaRegMoneyBillAlt className="mr-2 shrink-0" />
                  <p><strong>Amount:</strong> ₹{s.amount}</p>
                </div>
                <div className="flex items-center mb-2">
                  <FaRegClock className="mr-2 shrink-0" />
                  <p><strong>Duration:</strong> {new Date(s.dateFrom).toLocaleDateString()} – {new Date(s.dateTo).toLocaleDateString()}</p>
                </div>
              </div>

              {applied ? (
                <span className="inline-block px-5 py-2 text-sm font-semibold bg-green-500 text-white rounded-full">
                  ✓ Applied
                </span>
              ) : expired ? (
                <span className="inline-block px-5 py-2 text-sm font-semibold bg-gray-500 text-white rounded-full">
                  Deadline Passed
                </span>
              ) : notOpen ? (
                <span className="inline-block px-5 py-2 text-sm font-semibold bg-yellow-500 text-white rounded-full">
                  Opens {new Date(s.dateFrom).toLocaleDateString()}
                </span>
              ) : (
                <Link to={`/apply/${s._id}`} className="px-6 py-2 text-sm font-semibold bg-black text-white rounded-full shadow-lg hover:bg-gray-800 transition duration-300">
                  Apply Now
                </Link>
              )}

              <div className="absolute -top-3 -left-3 bg-white text-gray-800 text-xs font-bold px-3 py-1 rounded-lg shadow-md group-hover:bg-gray-800 group-hover:text-white transition-all duration-300">
                New
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default Scholarship;
