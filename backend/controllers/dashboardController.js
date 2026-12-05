import Job from "../models/Job.js"
import Application from "../models/Application.js"
import Company from "../models/Company.js"
import User from "../models/User.js"

export const getDashboardStats = async (req, res) => {
  try {
    if (req.user.role === "candidate") {
      const [
        totalApplications,
        pendingApplications,
        shortlistedApplications,
        savedJobs
      ] = await Promise.all([
        Application.countDocuments({ candidate: req.user._id }),
        Application.countDocuments({ candidate: req.user._id, status: "pending" }),
        Application.countDocuments({ candidate: req.user._id, status: "shortlisted" }),
        User.findById(req.user._id).select("savedJobs")
      ])

      return res.status(200).json({
        totalApplications,
        pendingApplications,
        shortlistedApplications,
        savedJobs: savedJobs.savedJobs.length
      })
    }

    if (req.user.role === "employer") {
      const company = await Company.findOne({ owner: req.user._id })

      const jobFilter = { postedBy: req.user._id }

      const jobs = await Job.find(jobFilter).select("_id")
      const jobIds = jobs.map(job => job._id)

      const [
        totalJobs,
        activeJobs,
        totalApplicants,
        pendingApplications
      ] = await Promise.all([
        Job.countDocuments(jobFilter),
        Job.countDocuments({ ...jobFilter, status: "active" }),
        Application.countDocuments({ job: { $in: jobIds } }),
        Application.countDocuments({ job: { $in: jobIds }, status: "pending" })
      ])

      return res.status(200).json({
        company,
        totalJobs,
        activeJobs,
        totalApplicants,
        pendingApplications
      })
    }

    return res.status(403).json({
      message: "Use the admin statistics endpoint"
    })
  } catch (error) {
    return res.status(500).json({ message: error.message })
  }
}