import ScholarshipApplication from "../models/ApplyScholarshipMOdel.js";
import Scholarship from "../models/ScholarshipModel.js";

const submitScholarshipForm = async (req, res) => {
  try {
    const { scholarshipId } = req.params;
    const { userId, firstName, lastName, fatherName, aadharNumber, panNumber,
      tenthPercentage, twelfthPercentage, ugPercentage, pgPercentage,
      bankAccount, ifscCode } = req.body;

    if (!scholarshipId) return res.status(400).json({ message: "Scholarship ID is required." });
    if (!userId) return res.status(400).json({ message: "User ID is required." });
    if (!firstName || !lastName || !fatherName || !aadharNumber || !panNumber || !bankAccount || !ifscCode)
      return res.status(400).json({ message: "All required fields must be provided." });

    // Check scholarship exists
    const scholarship = await Scholarship.findById(scholarshipId);
    if (!scholarship) return res.status(404).json({ message: "Scholarship not found." });

    // Deadline enforcement
    const now = new Date();
    if (now > new Date(scholarship.dateTo)) {
      return res.status(400).json({ message: "The application deadline for this scholarship has passed." });
    }
    if (now < new Date(scholarship.dateFrom)) {
      return res.status(400).json({ message: "Applications for this scholarship have not opened yet." });
    }

    // Duplicate application check
    const existing = await ScholarshipApplication.findOne({ userId, scholarshipId });
    if (existing) {
      return res.status(409).json({ message: "You have already applied for this scholarship." });
    }

    const newApplication = new ScholarshipApplication({
      firstName, lastName, fatherName, aadharNumber, panNumber,
      tenthPercentage, twelfthPercentage, ugPercentage, pgPercentage,
      bankAccount, ifscCode, scholarshipId,
      scholarshipName: scholarship.name,
      userId,
    });

    const saved = await newApplication.save();
    res.status(201).json({ message: "Application submitted successfully!", application: saved });
  } catch (error) {
    console.error("Error saving application:", error);
    res.status(500).json({ message: "Error saving application. Please try again later." });
  }
};

export { submitScholarshipForm };
