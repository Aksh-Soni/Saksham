import ScholarshipApplication from '../models/ApplyScholarshipMOdel.js';
import Scholarship from "../models/ScholarshipModel.js";
import userModel from "../models/userModel.js";
import Document from "../models/documentsModel.js";

const createScholarship = async (req, res) => {
  try {
    const { name, amount, eligibility, criteria, dateTo, dateFrom } = req.body;
    const s = new Scholarship({ name, criteria, amount, eligibility, dateTo, dateFrom });
    await s.save();
    return res.status(201).json({ success: true, message: "Scholarship Created" });
  } catch (error) {
    console.log(error);
    return res.status(500).json({ success: false, message: "Failed To Create Scholarship" });
  }
};

const updateScholarship = async (req, res) => {
  try {
    const { id } = req.params;
    const { name, amount, eligibility, criteria, dateTo, dateFrom } = req.body;
    const updated = await Scholarship.findByIdAndUpdate(
      id,
      { name, amount, eligibility, criteria, dateTo, dateFrom },
      { new: true, runValidators: true }
    );
    if (!updated) return res.status(404).json({ success: false, message: 'Scholarship not found' });
    return res.status(200).json({ success: true, message: 'Scholarship updated', scholarship: updated });
  } catch (error) {
    console.error(error);
    res.status(500).json({ success: false, message: 'Failed to update scholarship' });
  }
};

const deleteScholarship = async (req, res) => {
  try {
    const { id } = req.params;
    const deleted = await Scholarship.findByIdAndDelete(id);
    if (!deleted) return res.status(404).json({ success: false, message: 'Scholarship not found' });
    return res.status(200).json({ success: true, message: 'Scholarship Deleted' });
  } catch (error) {
    console.error(error);
    res.status(500).json({ success: false, message: 'Failed to delete scholarship' });
  }
};

const getAllScholarships = async (req, res) => {
  try {
    const scholarships = await Scholarship.find();
    res.status(200).json({ success: true, scholarships });
  } catch (error) {
    res.status(500).json({ success: false, message: 'Failed to fetch scholarships' });
  }
};

const getAllAppliedScholarships = async (req, res) => {
  try {
    const scholarships = await ScholarshipApplication.find();
    res.status(200).json({ success: true, scholarships });
  } catch (error) {
    res.status(500).json({ success: false, message: 'Failed to fetch scholarships' });
  }
};

const changeScholarshipStatus = async (req, res) => {
  const { scholarshipApplicationId, newStatus } = req.body;
  try {
    const validStatuses = ['Pending', 'Approved', 'Rejected', 'Seen by Admin'];
    if (!validStatuses.includes(newStatus))
      return res.status(400).json({ message: 'Invalid status provided.' });
    if (!scholarshipApplicationId || !newStatus)
      return res.status(400).json({ message: 'Application ID and new status are required.' });

    const app = await ScholarshipApplication.findById(scholarshipApplicationId);
    if (!app) return res.status(404).json({ message: 'Application not found.' });

    app.status = newStatus;
    await app.save();

    return res.status(200).json({ success: true, message: 'Status updated.', updatedApplication: app });
  } catch (error) {
    console.error(error);
    return res.status(500).json({ success: false, message: 'Server error.' });
  }
};

const getAllUsers = async (req, res) => {
  try {
    const users = await userModel.find({}, '-password');
    const usersWithStats = await Promise.all(
      users.map(async (u) => {
        const applications = await ScholarshipApplication.find({ userId: u._id });
        const docs = await Document.findOne({ userId: u._id.toString() });
        return {
          _id: u._id,
          name: u.name,
          email: u.email,
          phone: u.phone,
          totalApplications: applications.length,
          approvedApplications: applications.filter(a => a.status === 'Approved').length,
          pendingApplications: applications.filter(a => a.status === 'Pending').length,
          rejectedApplications: applications.filter(a => a.status === 'Rejected').length,
          documentsUploaded: docs ? docs.documents.length : 0,
        };
      })
    );
    res.status(200).json({ success: true, users: usersWithStats });
  } catch (error) {
    res.status(500).json({ success: false, message: 'Failed to fetch users' });
  }
};

const getDashboardStats = async (req, res) => {
  try {
    const [totalScholarships, totalUsers, applications] = await Promise.all([
      Scholarship.countDocuments(),
      userModel.countDocuments(),
      ScholarshipApplication.find(),
    ]);

    const totalApplications = applications.length;
    const approved = applications.filter(a => a.status === 'Approved').length;
    const rejected = applications.filter(a => a.status === 'Rejected').length;
    const pending = applications.filter(a => a.status === 'Pending').length;
    const seenByAdmin = applications.filter(a => a.status === 'Seen by Admin').length;

    // Applications per scholarship (top 5)
    const scholarshipCounts = {};
    applications.forEach(a => {
      scholarshipCounts[a.scholarshipName] = (scholarshipCounts[a.scholarshipName] || 0) + 1;
    });
    const topScholarships = Object.entries(scholarshipCounts)
      .map(([name, count]) => ({ name, count }))
      .sort((a, b) => b.count - a.count)
      .slice(0, 5);

    // Monthly applications (last 6 months)
    const monthlyData = {};
    const now = new Date();
    for (let i = 5; i >= 0; i--) {
      const d = new Date(now.getFullYear(), now.getMonth() - i, 1);
      const key = d.toLocaleString('default', { month: 'short', year: '2-digit' });
      monthlyData[key] = 0;
    }
    applications.forEach(a => {
      const d = new Date(a.createdAt);
      const key = d.toLocaleString('default', { month: 'short', year: '2-digit' });
      if (monthlyData[key] !== undefined) monthlyData[key]++;
    });
    const monthly = Object.entries(monthlyData).map(([month, count]) => ({ month, count }));

    res.status(200).json({
      success: true,
      stats: {
        totalScholarships, totalUsers, totalApplications,
        approved, rejected, pending, seenByAdmin,
        topScholarships, monthly,
      }
    });
  } catch (error) {
    console.error(error);
    res.status(500).json({ success: false, message: 'Failed to fetch stats' });
  }
};

export {
  createScholarship, deleteScholarship, getAllScholarships,
  changeScholarshipStatus, getAllAppliedScholarships,
  getAllUsers, getDashboardStats, updateScholarship
};
