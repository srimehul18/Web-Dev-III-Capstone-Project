import mongoose from "mongoose"

const applicationSchema = new mongoose.Schema(
  {
    job: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Job",
      required: true
    },

    candidate: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true
    },

    resume: {
      type: String,
      required: true
    },

    coverLetter: {
      type: String,
      default: ""
    },

    status: {
      type: String,
      enum: [
        "pending",
        "reviewed",
        "shortlisted",
        "interview",
        "rejected",
        "accepted"
      ],
      default: "pending"
    },

    employerNotes: {
      type: String,
      default: ""
    },

    interviewDetails: {
      date: {
        type: String,
        default: ""
      },
      time: {
        type: String,
        default: ""
      },
      venue: {
        type: String,
        default: ""
      }
    },

    appliedAt: {
      type: Date,
      default: Date.now
    }
  },
  {
    timestamps: true
  }
)

applicationSchema.index(
  { job: 1, candidate: 1 },
  { unique: true }
)

const Application = mongoose.model("Application", applicationSchema)

export default Application
