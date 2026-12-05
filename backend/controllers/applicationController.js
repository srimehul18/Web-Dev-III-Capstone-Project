import Application from "../models/Application.js"
import Job from "../models/Job.js"
import Notification from "../models/Notification.js"
import User from "../models/User.js"

export const applyForJob = async (req, res) => {
    try {
        const { coverLetter } = req.body
        const resume = req.body.resume || req.user.resume
        const { jobId } = req.params

        if (!resume) {
            return res.status(400).json({ message: "Resume is required" })
        }

        const job = await Job.findById(jobId)

        if (!job || job.status !== "active" || job.deadline <= new Date()) {
            return res.status(404).json({ message: "Job is unavailable" })
        }

        const existingApplication = await Application.findOne({
            job: jobId,
            candidate: req.user._id
        })

        if (existingApplication) {
            return res.status(409).json({ message: "You have already applied for this job" })
        }

        const application = await Application.create({
            job: jobId,
            candidate: req.user._id,
            resume,
            coverLetter
        })

        const employer = await User.findById(job.postedBy)
            .select("notificationPreferences")

        if (employer?.notificationPreferences?.applicationUpdates !== false) {
            await Notification.create({
                recipient: job.postedBy,
                title: "New job application",
                message: `${req.user.name} applied for ${job.title}`,
                type: "application",
                relatedId: application._id
            })
        }

        return res.status(201).json({
            message: "Application submitted successfully",
            application
        })
    } catch (error) {
        if (error.code === 11000) {
            return res.status(409).json({ message: "You have already applied for this job" })
        }

        return res.status(500).json({ message: error.message })
    }
}

export const getMyApplications = async (req, res) => {
    try {
        const applications = await Application.find({
            candidate: req.user._id
        })
            .populate({
                path: "job",
                populate: {
                    path: "company",
                    select: "name logo location"
                }
            })
            .sort({ appliedAt: -1 })

        return res.status(200).json({
            count: applications.length,
            applications
        })
    } catch (error) {
        return res.status(500).json({ message: error.message })
    }
}

export const getJobApplicants = async (req, res) => {
    try {
        const job = await Job.findById(req.params.jobId)

        if (!job) {
            return res.status(404).json({ message: "Job not found" })
        }

        if (
            job.postedBy.toString() !== req.user._id.toString() &&
            req.user.role !== "admin"
        ) {
            return res.status(403).json({ message: "You cannot view applicants for this job" })
        }

        const applications = await Application.find({ job: req.params.jobId })
            .populate("candidate", "name email location bio skills")
            .populate("job", "title")
            .sort({ appliedAt: -1 })

        return res.status(200).json({
            count: applications.length,
            applications
        })
    } catch (error) {
        return res.status(500).json({ message: error.message })
    }
}


export const updateApplicationStatus = async (req, res) => {
  try {
    const { status, employerNotes, interviewDetails } = req.body

    const allowedStatuses = [
      "reviewed",
      "shortlisted",
      "interview",
      "rejected",
      "accepted"
    ]

    if (!status || !allowedStatuses.includes(status)) {
      return res.status(400).json({ message: "Invalid application status" })
    }

    if (status === "interview") {
      const { date, time, venue } = interviewDetails || {}

      if (!date || !time || !venue?.trim()) {
        return res.status(400).json({
          message: "Interview date, time and venue are required"
        })
      }

      if (!/^\d{4}-\d{2}-\d{2}$/.test(date)) {
        return res.status(400).json({ message: "Invalid interview date" })
      }

      const [year, month, day] = date.split("-").map(Number)
      const parsedDate = new Date(year, month - 1, day)

      if (
        parsedDate.getFullYear() !== year ||
        parsedDate.getMonth() !== month - 1 ||
        parsedDate.getDate() !== day
      ) {
        return res.status(400).json({ message: "Invalid interview date" })
      }

      const today = new Date()
      const todayString = [
        today.getFullYear(),
        String(today.getMonth() + 1).padStart(2, "0"),
        String(today.getDate()).padStart(2, "0")
      ].join("-")

      if (date < todayString) {
        return res.status(400).json({
          message: "Interview date cannot be in the past"
        })
      }

      if (!/^([01]\d|2[0-3]):[0-5]\d$/.test(time)) {
        return res.status(400).json({ message: "Invalid interview time" })
      }
    }

    const application = await Application.findById(req.params.id)
      .populate("job")

    if (!application) {
      return res.status(404).json({ message: "Application not found" })
    }

    if (
      application.job.postedBy.toString() !== req.user._id.toString() &&
      req.user.role !== "admin"
    ) {
      return res.status(403).json({
        message: "You cannot update this application"
      })
    }

    application.status = status

    if (employerNotes !== undefined) {
      application.employerNotes = employerNotes
    }

    if (status === "interview") {
      application.interviewDetails = {
        date: interviewDetails.date,
        time: interviewDetails.time,
        venue: interviewDetails.venue.trim()
      }
    }

    await application.save()

    const candidate = await User.findById(application.candidate)
      .select("notificationPreferences")

    if (candidate?.notificationPreferences?.applicationUpdates !== false) {
      const message = status === "interview"
        ? `Interview scheduled for ${interviewDetails.date} at ${interviewDetails.time}. Venue: ${interviewDetails.venue}`
        : `Your application for ${application.job.title} is now ${status}`

      await Notification.create({
        recipient: application.candidate,
        title: status === "interview"
          ? "Interview scheduled"
          : "Application status updated",
        message,
        type: "status",
        relatedId: application._id
      })
    }

    return res.status(200).json({
      message: status === "interview"
        ? "Interview scheduled successfully"
        : "Application status updated successfully",
      application
    })
  } catch (error) {
    return res.status(500).json({ message: error.message })
  }
}

export const getApplicationById = async (req, res) => {
    try {
        const application = await Application.findById(req.params.id)
            .populate("candidate", "name email")
            .populate({
                path: "job",
                populate: {
                    path: "company",
                    select: "name logo location"
                }
            })

        if (!application) {
            return res.status(404).json({ message: "Application not found" })
        }

        const isCandidate = application.candidate._id.toString() === req.user._id.toString()
        const isEmployer = application.job.postedBy.toString() === req.user._id.toString()
        const isAdmin = req.user.role === "admin"

        if (!isCandidate && !isEmployer && !isAdmin) {
            return res.status(403).json({ message: "You cannot view this application" })
        }

        return res.status(200).json({ application })
    } catch (error) {
        return res.status(500).json({ message: error.message })
    }
}