import express from "express"
import { applyForJob, getMyApplications, getJobApplicants, updateApplicationStatus, getApplicationById } from "../controllers/applicationController.js"
import { protect, authorizeRoles } from "../middleware/authMiddleware.js"

const router = express.Router()

router.post("/job/:jobId", protect, authorizeRoles("candidate"), applyForJob)
router.get("/my-applications", protect, authorizeRoles("candidate"), getMyApplications)
router.get("/job/:jobId", protect, authorizeRoles("employer", "admin"), getJobApplicants)
router.patch("/:id/status", protect, authorizeRoles("employer", "admin"), updateApplicationStatus)
router.get("/:id", protect, getApplicationById)

export default router
