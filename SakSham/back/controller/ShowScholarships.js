import Scholarship from '../models/ApplyScholarshipMOdel.js';
import ScholarshipDetails from '../models/ScholarshipModel.js';
import mongoose from 'mongoose';

const getScholarshipData = async (req, res) => {
  // Support both POST (body) and GET (query param)
  const userId = req.body?.userId || req.query?.userId;

  if (!userId) {
    return res.status(400).json({ message: 'userId is required.' });
  }

  try {
    const appliedScholarships = await Scholarship.find({ userId });

    if (!appliedScholarships.length) {
      return res.status(200).json([]);
    }

    const scholarshipDetails = await Promise.all(
      appliedScholarships.map(async (scholarship) => {
        if (!mongoose.Types.ObjectId.isValid(scholarship.scholarshipId)) {
          return { ...scholarship.toObject(), details: null };
        }
        const details = await ScholarshipDetails.findById(scholarship.scholarshipId);
        return { ...scholarship.toObject(), details: details || null };
      })
    );

    res.status(200).json(scholarshipDetails);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Internal server error' });
  }
};

export { getScholarshipData };
