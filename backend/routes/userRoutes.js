import express from "express"
import { protect, authorizeRoles } from "../middleware/authMiddleware.js"

const router = express.Router()

router.get("/profile", protect, (req, res) => {
  res.status(200).json({
    message: "Profile fetched successfully",
    user: {
      id: req.user._id,
      name: req.user.name,
      email: req.user.email,
      role: req.user.role
    }
  })
})

router.get("/employer-only", protect, authorizeRoles("employer", "admin"), (req, res) => {
  res.status(200).json({
    message: "Employer access granted"
  })
})

export default router
