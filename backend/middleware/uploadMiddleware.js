import multer from "multer"
import path from "path"

const storage = multer.memoryStorage()

const fileFilter = (req, file, cb) => {
  const isPdf =
    file.mimetype === "application/pdf" &&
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
