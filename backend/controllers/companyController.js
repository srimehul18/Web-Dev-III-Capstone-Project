import Company from "../models/Company.js"

export const createCompany = async (req, res) => {
  try {
    const { name, description, website, industry, location, companySize, logo } = req.body

    if (!name || !description || !industry || !location) {
      return res.status(400).json({ message: "Please provide all required company details" })
    }

    const existingCompany = await Company.findOne({ owner: req.user._id })

    if (existingCompany && req.user.role !== "admin") {
      return res.status(409).json({ message: "You already have a company profile" })
    }

    const company = await Company.create({
      name,
      description,
      website,
      industry,
      location,
      companySize,
      logo,
      owner: req.user._id
    })

    return res.status(201).json({
      message: "Company created successfully",
      company
    })
  } catch (error) {
    return res.status(500).json({ message: error.message })
  }
}

export const getCompanies = async (req, res) => {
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

export const getCompanyById = async (req, res) => {
  try {
    const company = await Company.findById(req.params.id)
      .populate("owner", "name email")

    if (!company) {
      return res.status(404).json({ message: "Company not found" })
    }

    return res.status(200).json({ company })
  } catch (error) {
    return res.status(500).json({ message: error.message })
  }
}

export const getMyCompany = async (req, res) => {
  try {
    const company = await Company.findOne({ owner: req.user._id })

    if (!company) {
      return res.status(404).json({ message: "Company profile not found" })
    }

    return res.status(200).json({ company })
  } catch (error) {
    return res.status(500).json({ message: error.message })
  }
}

export const updateCompany = async (req, res) => {
  try {
    const company = await Company.findById(req.params.id)

    if (!company) {
      return res.status(404).json({ message: "Company not found" })
    }

    if (company.owner.toString() !== req.user._id.toString() && req.user.role !== "admin") {
      return res.status(403).json({ message: "You cannot update this company" })
    }

    const allowedFields = [
      "name",
      "description",
      "website",
      "industry",
      "location",
      "companySize",
      "logo"
    ]

    allowedFields.forEach((field) => {
      if (req.body[field] !== undefined) {
        company[field] = req.body[field]
      }
    })

    const updatedCompany = await company.save()

    return res.status(200).json({
      message: "Company updated successfully",
      company: updatedCompany
    })
  } catch (error) {
    return res.status(500).json({ message: error.message })
  }
}

export const deleteCompany = async (req, res) => {
  try {
    const company = await Company.findById(req.params.id)

    if (!company) {
      return res.status(404).json({ message: "Company not found" })
    }

    if (company.owner.toString() !== req.user._id.toString() && req.user.role !== "admin") {
      return res.status(403).json({ message: "You cannot delete this company" })
    }

    return res.status(409).json({
      message: "Company deletion is disabled until its jobs and applications are handled"
    })
  } catch (error) {
    return res.status(500).json({ message: error.message })
  }
}