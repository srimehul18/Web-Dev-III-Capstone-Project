import express from "express"
import { createJob, getJobs, getJobById, getMyJobs, updateJob, deleteJob} from "../controllers/jobController.js"
import { protect, authorizeRoles } from "../middleware/authMiddleware.js"

const router = express.Router()

router.get("/", getJobs)
router.get("/my-jobs", protect, authorizeRoles("employer", "admin"), getMyJobs)
router.post("/", protect, authorizeRoles("employer", "admin"), createJob)
router.get("/:id", getJobById)
router.put("/:id", protect, authorizeRoles("employer", "admin"), updateJob)
router.delete("/:id", protect, authorizeRoles("employer", "admin"), deleteJob)

export default router