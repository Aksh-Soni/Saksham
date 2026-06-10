import express from "express";
import { adminController } from "../controller/auth.js";
import {
  createScholarship, deleteScholarship, getAllScholarships,
  changeScholarshipStatus, getAllAppliedScholarships,
  getAllUsers, getDashboardStats, updateScholarship
} from "../controller/adminTasks.js";
import isAdmin from "../middleware/adminMiddleware.js";

const adminRouter = express.Router();

adminRouter.post("/login", adminController);
adminRouter.post("/create", isAdmin, createScholarship);
adminRouter.delete("/scholarships/:id", isAdmin, deleteScholarship);
adminRouter.get("/all-scholarships", isAdmin, getAllAppliedScholarships);
adminRouter.get("/scholarships", getAllScholarships);
adminRouter.put("/status", isAdmin, changeScholarshipStatus);
adminRouter.get("/users", isAdmin, getAllUsers);
adminRouter.get("/stats", isAdmin, getDashboardStats);
adminRouter.put("/scholarships/:id", isAdmin, updateScholarship);

export default adminRouter;
