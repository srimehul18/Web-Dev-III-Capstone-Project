import express from "express"
import { getDashboardStats, getAllUsers, updateUserStatus, getAllCompanies, verifyCompany, getAllJobs, updateJobStatus } from "../controllers/adminController.js"
import { protect, authorizeRoles } from "../middleware/authMiddleware.js"

const router = express.Router()

router.use(protect, authorizeRoles("admin"))

router.get("/stats", getDashboardStats)
router.get("/users", getAllUsers)
router.patch("/users/:id/status", updateUserStatus)
router.get("/companies", getAllCompanies)
router.patch("/companies/:id/verify", verifyCompany)
router.get("/jobs", getAllJobs)
router.patch("/jobs/:id/status", updateJobStatus)
export default router