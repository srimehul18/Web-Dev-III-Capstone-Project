import User from "../models/User.js"
import Job from "../models/Job.js"
import cloudinary from "../config/cloudinary.js"

export const getMyProfile = async (req, res) => {
  try {
    const user = await User.findById(req.user._id)
      .populate("savedJobs", "title location type salary company")

    return res.status(200).json({ user })
  } catch (error) {
    return res.status(500).json({ message: error.message })
  }
}

export const updateMyProfile = async (req, res) => {
  try {
    const allowedFields = [
      "name",
      "phone",
      "location",
      "bio",
      "skills",
      "education",
      "experience",
      "linkedin",
      "github",
      "portfolio"
    ]

    allowedFields.forEach((field) => {
      if (req.body[field] !== undefined) {
        req.user[field] = req.body[field]
      }
    })

    await req.user.save()

    return res.status(200).json({
      message: "Profile updated successfully",
      user: {
        id: req.user._id,
        name: req.user.name,
        email: req.user.email,
        role: req.user.role,
        phone: req.user.phone,
        location: req.user.location,
        bio: req.user.bio,
        skills: req.user.skills,
        education: req.user.education,
        experience: req.user.experience,
        resume: req.user.resume,
        linkedin: req.user.linkedin,
        github: req.user.github,
        portfolio: req.user.portfolio
      }
    })
  } catch (error) {
    return res.status(500).json({ message: error.message })
  }
}

export const uploadMyResume = async (req, res) => {
  try {
    if (!req.file) {
      return res.status(400).json({
        message: "Please upload a PDF resume"
      })
    }

    const uploadResult = await new Promise((resolve, reject) => {
      const uploadStream = cloudinary.uploader.upload_stream(
        {
          folder: "job-portal/resumes",
          resource_type: "raw",
          type: "upload",
          access_mode: "public",
          public_id: `${req.user._id}-${Date.now()}`
        },
        (error, result) => {
          if (error) reject(error)
          else resolve(result)
        }
      )

      uploadStream.end(req.file.buffer)
    })

    req.user.resume = uploadResult.secure_url
    await req.user.save()

    return res.status(200).json({
      message: "Resume uploaded successfully",
      resume: req.user.resume
    })
  } catch (error) {
    return res.status(500).json({
      message: error.message || "Resume upload failed"
    })
  }
}

export const saveJob = async (req, res) => {
  try {
    const { jobId } = req.params

    const job = await Job.findById(jobId)

    if (!job || job.status !== "active" || job.deadline <= new Date()) {
      return res.status(404).json({
        message: "Job is unavailable"
      })
    }

    const alreadySaved = req.user.savedJobs.some(
      id => id.toString() === jobId
    )

    if (alreadySaved) {
      return res.status(409).json({
        message: "Job is already saved"
      })
    }

    req.user.savedJobs.push(jobId)
    await req.user.save()

    return res.status(200).json({
      message: "Job saved successfully"
    })
  } catch (error) {
    return res.status(500).json({
      message: error.message
    })
  }
}

export const removeSavedJob = async (req, res) => {
  try {
    req.user.savedJobs = req.user.savedJobs.filter(
      id => id.toString() !== req.params.jobId
    )

    await req.user.save()

    return res.status(200).json({
      message: "Job removed from saved jobs"
    })
  } catch (error) {
    return res.status(500).json({ message: error.message })
  }
}

export const getSavedJobs = async (req, res) => {
  try {
    const user = await User.findById(req.user._id)
      .populate({
        path: "savedJobs",
        match: { status: "active", deadline: { $gt: new Date() } },
        populate: {
          path: "company",
          select: "name logo location"
        }
      })

    return res.status(200).json({
      count: user.savedJobs.length,
      jobs: user.savedJobs
    })
  } catch (error) {
    return res.status(500).json({ message: error.message })
  }
}

export const changePassword = async (req, res) => {
  try {
    const { currentPassword, newPassword } = req.body

    if (!currentPassword || !newPassword) {
      return res.status(400).json({
        message: "Current password and new password are required"
      })
    }

    if (newPassword.length < 8) {
      return res.status(400).json({
        message: "New password must be at least 8 characters long"
      })
    }

    if (currentPassword === newPassword) {
      return res.status(400).json({
        message: "New password must be different from current password"
      })
    }

    const user = await User.findById(req.user._id).select("+password")

    if (!user) {
      return res.status(404).json({ message: "User not found" })
    }

    const isMatch = await user.comparePassword(currentPassword)

    if (!isMatch) {
      return res.status(400).json({
        message: "Current password is incorrect"
      })
    }

    user.password = newPassword
    await user.save()

    return res.status(200).json({
      message: "Password changed successfully"
    })
  } catch (error) {
    return res.status(500).json({ message: error.message })
  }
}

export const getNotificationPreferences = async (req, res) => {
  try {
    const user = await User.findById(req.user._id)
      .select("notificationPreferences")

    return res.status(200).json({
      preferences: user.notificationPreferences
    })
  } catch (error) {
    return res.status(500).json({ message: error.message })
  }
}

export const updateNotificationPreferences = async (req, res) => {
  try {
    const allowedFields = [
      "applicationUpdates",
      "jobAlerts",
      "marketingEmails"
    ]

    const updates = {}

    for (const field of allowedFields) {
      if (req.body[field] !== undefined) {
        if (typeof req.body[field] !== "boolean") {
          return res.status(400).json({
            message: `${field} must be true or false`
          })
        }

        updates[`notificationPreferences.${field}`] = req.body[field]
      }
    }

    if (Object.keys(updates).length === 0) {
      return res.status(400).json({
        message: "No valid notification preferences provided"
      })
    }

    const user = await User.findByIdAndUpdate(
      req.user._id,
      { $set: updates },
      { new: true, runValidators: true }
    ).select("notificationPreferences")

    return res.status(200).json({
      message: "Notification preferences updated successfully",
      preferences: user.notificationPreferences
    })
  } catch (error) {
    return res.status(500).json({ message: error.message })
  }
}