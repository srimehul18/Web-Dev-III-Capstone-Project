import multer from "multer"
import path from "path"
import fs from "fs"

const uploadDirectory = "uploads/resumes"

if (!fs.existsSync(uploadDirectory)) {
  fs.mkdirSync(uploadDirectory, { recursive: true })
}

const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    cb(null, uploadDirectory)
  },

  filename: (req, file, cb) => {
    const uniqueName = `${req.user._id}-${Date.now()}${path.extname(file.originalname).toLowerCase()}`
    cb(null, uniqueName)
  }
})

const fileFilter = (req, file, cb) => {
  const isPdf = file.mimetype === "application/pdf" &&
    path.extname(file.originalname).toLowerCase() === ".pdf"

  if (!isPdf) {
    return cb(new Error("Only PDF files are allowed"))
  }

  cb(null, true)
}

const uploadResume = multer({
  storage,
  fileFilter,
  limits: {
    fileSize: 5 * 1024 * 1024
  }
})

export default uploadResume