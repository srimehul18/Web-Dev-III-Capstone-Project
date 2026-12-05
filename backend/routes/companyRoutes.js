import express from "express"
import {createCompany, getCompanies, getCompanyById, getMyCompany, updateCompany, deleteCompany} from "../controllers/companyController.js"
import { protect, authorizeRoles } from "../middleware/authMiddleware.js"

const router = express.Router()

router.get("/", getCompanies)
router.get("/my-company", protect, authorizeRoles("employer", "admin"), getMyCompany)
router.post("/", protect, authorizeRoles("employer", "admin"), createCompany)
router.get("/:id", getCompanyById)
router.put("/:id", protect, authorizeRoles("employer", "admin"), updateCompany)
router.delete("/:id", protect, authorizeRoles("employer", "admin"), deleteCompany)

export default router