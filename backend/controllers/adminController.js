import User from "../models/User.js"
import Company from "../models/Company.js"
import Job from "../models/Job.js"
import Application from "../models/Application.js"

export const getDashboardStats = async (req, res) => {
  try {
    const [
      totalUsers,
      totalCandidates,
      totalEmployers,
      totalCompanies,
      totalJobs,
      activeJobs,
      totalApplications,
      pendingApplications
    ] = await Promise.all([
      User.countDocuments(),
      User.countDocuments({ role: "candidate" }),
      User.countDocuments({ role: "employer" }),
      Company.countDocuments(),
      Job.countDocuments(),
      Job.countDocuments({ status: "active" }),
      Application.countDocuments(),
      Application.countDocuments({ status: "pending" })
    ])

    return res.status(200).json({
      totalUsers,
      totalCandidates,
      totalEmployers,
      totalCompanies,
      totalJobs,
      activeJobs,
      totalApplications,
      pendingApplications
    })
  } catch (error) {
    return res.status(500).json({ message: error.message })
  }
}

export const getAllUsers = async (req, res) => {
  try {
    const { role, search, page = 1, limit = 10 } = req.query

    const filters = {}

    if (role) filters.role = role

    if (search) {
      filters.$or = [
        { name: { $regex: search, $options: "i" } },
        { email: { $regex: search, $options: "i" } }
      ]
    }

    const currentPage = Math.max(1, Number(page) || 1)
    const pageSize = Math.min(50, Math.max(1, Number(limit) || 10))

    const [users, total] = await Promise.all([
      User.find(filters)
        .select("-password")
        .sort({ createdAt: -1 })
        .skip((currentPage - 1) * pageSize)
        .limit(pageSize),
      User.countDocuments(filters)
    ])

    return res.status(200).json({
      total,
      page: currentPage,
      pages: Math.ceil(total / pageSize),
      users
    })
  } catch (error) {
    return res.status(500).json({ message: error.message })
  }
}

export const updateUserStatus = async (req, res) => {
  try {
    const user = await User.findById(req.params.id)

    if (!user) {
      return res.status(404).json({ message: "User not found" })
    }

    if (user.role === "admin") {
      return res.status(403).json({ message: "Admin accounts cannot be modified here" })
    }

    user.isActive = req.body.isActive
    await user.save()

    return res.status(200).json({
      message: "User status updated",
      user: {
        id: user._id,
        name: user.name,
        isActive: user.isActive
      }
    })
  } catch (error) {
    return res.status(500).json({ message: error.message })
  }
}

export const getAllCompanies = async (req, res) => {
  try {
    const companies = await Company.find()
      .populate("owner", "name email")
      .sort({ createdAt: -1 })

    return res.status(200).json({
      count: companies.length,
      companies
    })
  } catch (error) {
    return res.status(500).json({ message: error.message })
  }
}

export const verifyCompany = async (req, res) => {
  try {
    const company = await Company.findById(req.params.id)

    if (!company) {
      return res.status(404).json({ message: "Company not found" })
    }

    company.isVerified = Boolean(req.body.isVerified)
    await company.save()

    return res.status(200).json({
      message: "Company verification updated",
      company
    })
  } catch (error) {
    return res.status(500).json({ message: error.message })
  }
}

export const getAllJobs = async (req, res) => {
  try {
    const jobs = await Job.find()
      .populate("company", "name")
      .populate("postedBy", "name email")
      .sort({ createdAt: -1 })

    return res.status(200).json({
      count: jobs.length,
      jobs
    })
  } catch (error) {
    return res.status(500).json({ message: error.message })
  }
}

export const updateJobStatus = async (req, res) => {
  try {
    const job = await Job.findById(req.params.id)

    if (!job) {
      return res.status(404).json({ message: "Job not found" })
    }

    if (!["draft", "active", "closed"].includes(req.body.status)) {
      return res.status(400).json({ message: "Invalid job status" })
    }

    job.status = req.body.status
    await job.save()

    return res.status(200).json({
      message: "Job status updated",
      job
    })
  } catch (error) {
    return res.status(500).json({ message: error.message })
  }
}
