import Job from "../models/Job.js"
import Company from "../models/Company.js"

export const createJob = async (req, res) => {
    try {
        const { title, description, type, employmentType, location, workMode, salary, skills, experience, qualifications,
            deadline, vacancies, company, status } = req.body

        if (!title || !description || !type || !employmentType || !location || !deadline || !company) {
            return res.status(400).json({ message: "Please provide all required job details" })
        }

        if (!["job", "internship"].includes(type)) {
            return res.status(400).json({ message: "Invalid listing type" })
        }

        if (new Date(deadline) <= new Date()) {
            return res.status(400).json({ message: "Deadline must be in the future" })
        }

        const companyExists = await Company.findById(company)

        if (!companyExists) {
            return res.status(404).json({ message: "Company not found" })
        }

        if (
            companyExists.owner.toString() !== req.user._id.toString() &&
            req.user.role !== "admin"
        ) {
            return res.status(403).json({ message: "You cannot post jobs for this company" })
        }

        const job = await Job.create({
            title,
            description,
            type,
            employmentType,
            location,
            workMode,
            salary,
            skills,
            experience,
            qualifications,
            deadline,
            vacancies,
            company,
            postedBy: req.user._id,
            status: status === "draft" ? "draft" : "active"
        })

        return res.status(201).json({
            message: "Job created successfully",
            job
        })
    } catch (error) {
        return res.status(500).json({ message: error.message })
    }
}

export const getJobs = async (req, res) => {
    try {
        const {
            search,
            type,
            location,
            workMode,
            employmentType,
            experience,
            skills,
            company,
            minSalary,
            maxSalary,
            page = 1,
            limit = 10
        } = req.query

        const filters = {
            status: "active",
            deadline: { $gt: new Date() }
        }

        if (type) filters.type = type
        if (location) filters.location = { $regex: location, $options: "i" }
        if (workMode) filters.workMode = workMode
        if (employmentType) filters.employmentType = employmentType
        if (experience) filters.experience = { $regex: experience, $options: "i" }
        if (skills) filters.skills = { $in: skills.split(",").map(skill => new RegExp(skill.trim(), "i")) }
        if (company) filters.company = company

        if (search) {
            filters.$or = [
                { title: { $regex: search, $options: "i" } },
                { description: { $regex: search, $options: "i" } }
            ]
        }

        if (minSalary || maxSalary) {
            filters["salary.max"] = {}
            filters["salary.min"] = {}

            if (minSalary) filters["salary.max"].$gte = Number(minSalary)
            if (maxSalary) filters["salary.min"].$lte = Number(maxSalary)
        }

        const currentPage = Math.max(1, Number(page) || 1)
        const pageSize = Math.min(50, Math.max(1, Number(limit) || 10))
        const skip = (currentPage - 1) * pageSize

        const [jobs, total] = await Promise.all([
            Job.find(filters)
                .populate("company", "name logo location industry")
                .populate("postedBy", "name")
                .sort({ createdAt: -1 })
                .skip(skip)
                .limit(pageSize),
            Job.countDocuments(filters)
        ])

        return res.status(200).json({
            count: jobs.length,
            total,
            page: currentPage,
            pages: Math.ceil(total / pageSize),
            jobs
        })
    } catch (error) {
        return res.status(500).json({ message: error.message })
    }
}

export const getJobById = async (req, res) => {
    try {
        const job = await Job.findById(req.params.id)
            .populate("company")
            .populate("postedBy", "name email")

        if (!job || job.status !== "active" || job.deadline <= new Date()) {
            return res.status(404).json({ message: "Job not found or no longer available" })
        }

        return res.status(200).json({ job })
    } catch (error) {
        return res.status(500).json({ message: error.message })
    }
}

export const getMyJobs = async (req, res) => {
    try {
        const filters = req.user.role === "admin"
            ? {}
            : { postedBy: req.user._id }

        const jobs = await Job.find(filters)
            .populate("company", "name logo")
            .sort({ createdAt: -1 })

        return res.status(200).json({
            count: jobs.length,
            jobs
        })
    } catch (error) {
        return res.status(500).json({ message: error.message })
    }
}

export const updateJob = async (req, res) => {
    try {
        const job = await Job.findById(req.params.id)

        if (!job) {
            return res.status(404).json({ message: "Job not found" })
        }

        if (job.postedBy.toString() !== req.user._id.toString() && req.user.role !== "admin") {
            return res.status(403).json({ message: "You cannot update this job" })
        }

        const allowedFields = [
            "title",
            "description",
            "type",
            "employmentType",
            "location",
            "workMode",
            "salary",
            "skills",
            "experience",
            "qualifications",
            "deadline",
            "vacancies",
            "status"
        ]

        allowedFields.forEach((field) => {
            if (req.body[field] !== undefined) {
                job[field] = req.body[field]
            }
        })

        if (job.deadline <= new Date()) {
            return res.status(400).json({ message: "Deadline must be in the future" })
        }

        const updatedJob = await job.save()

        return res.status(200).json({
            message: "Job updated successfully",
            job: updatedJob
        })
    } catch (error) {
        return res.status(500).json({ message: error.message })
    }
}

export const deleteJob = async (req, res) => {
    try {
        const job = await Job.findById(req.params.id)

        if (!job) {
            return res.status(404).json({ message: "Job not found" })
        }

        if (job.postedBy.toString() !== req.user._id.toString() && req.user.role !== "admin") {
            return res.status(403).json({ message: "You cannot delete this job" })
        }

        job.status = "closed"
        await job.save()

        return res.status(200).json({
            message: "Job closed successfully"
        })
    } catch (error) {
        return res.status(500).json({ message: error.message })
    }
}