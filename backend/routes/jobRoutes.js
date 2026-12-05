
import express from "express"
import {
  createJob,
  getJobs,
  getJobById,
  getMyJobs,
  updateJob,
  deleteJob,
  createJobReport,
  getJobReports,
  updateJobReport
} from "../controllers/jobController.js"
import { protect, authorizeRoles } from "../middleware/authMiddleware.js"

const router = express.Router()

router.get("/", getJobs)
router.get("/my-jobs", protect, authorizeRoles("employer", "admin"), getMyJobs)

router.get("/reports", protect, authorizeRoles("admin"), getJobReports)
router.patch("/reports/:reportId", protect, authorizeRoles("admin"), updateJobReport)

router.post("/:id/report", protect, authorizeRoles("candidate"), createJobReport)

router.post("/", protect, authorizeRoles("employer", "admin"), createJob)
router.get("/:id", getJobById)
router.put("/:id", protect, authorizeRoles("employer", "admin"), updateJob)
router.delete("/:id", protect, authorizeRoles("employer", "admin"), deleteJob)

export default router
