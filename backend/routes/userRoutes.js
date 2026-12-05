import express from "express"
import { protect, authorizeRoles } from "../middleware/authMiddleware.js"
import uploadResume from "../middleware/uploadMiddleware.js"
import { getMyProfile, updateMyProfile, uploadMyResume, saveJob, removeSavedJob, getSavedJobs } from "../controllers/userController.js"
const router = express.Router()

router.get("/profile", protect, getMyProfile)
router.put("/profile", protect, updateMyProfile)

router.post("/resume", protect, authorizeRoles("candidate"), uploadResume.single("resume"), uploadMyResume)

router.get("/saved-jobs", protect, authorizeRoles("candidate"), getSavedJobs)
router.post("/saved-jobs/:jobId", protect, authorizeRoles("candidate"), saveJob)
router.delete("/saved-jobs/:jobId", protect, authorizeRoles("candidate"), removeSavedJob)

export default router