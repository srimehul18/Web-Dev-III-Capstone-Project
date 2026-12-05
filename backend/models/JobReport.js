
import mongoose from "mongoose"

const jobReportSchema = new mongoose.Schema(
  {
    job: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Job",
      required: true
    },
    reporter: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true
    },
    reason: {
      type: String,
      enum: [
        "fake_listing",
        "misleading_information",
        "scam_or_fraud",
        "inappropriate_content",
        "other"
      ],
      required: true
    },
    details: {
      type: String,
      trim: true,
      maxlength: 1000,
      default: ""
    },
    status: {
      type: String,
      enum: ["pending", "reviewed", "dismissed"],
      default: "pending"
    },
    adminNote: {
      type: String,
      trim: true,
      maxlength: 1000,
      default: ""
    }
  },
  {
    timestamps: true
  }
)

jobReportSchema.index({ job: 1, reporter: 1, status: 1 })

const JobReport = mongoose.model("JobReport", jobReportSchema)

export default JobReport
