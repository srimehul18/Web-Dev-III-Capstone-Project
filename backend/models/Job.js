import mongoose from "mongoose"

const jobSchema = new mongoose.Schema(
  {
    title: {
      type: String,
      required: true,
      trim: true
    },

    description: {
      type: String,
      required: true
    },

    type: {
      type: String,
      enum: ["job", "internship"],
      required: true
    },

    employmentType: {
      type: String,
      enum: ["full-time", "part-time", "contract", "remote", "internship"],
      required: true
    },

    location: {
      type: String,
      required: true
    },

    workMode: {
      type: String,
      enum: ["onsite", "remote", "hybrid"],
      default: "onsite"
    },

    salary: {
      min: {
        type: Number,
        default: 0
      },
      max: {
        type: Number,
        default: 0
      },
      currency: {
        type: String,
        default: "INR"
      }
    },

    skills: [{
      type: String,
      trim: true
    }],

    experience: {
      type: String,
      default: "Fresher"
    },

    qualifications: {
      type: String
    },

    deadline: {
      type: Date,
      required: true
    },

    vacancies: {
      type: Number,
      default: 1,
      min: 1
    },

    company: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Company",
      required: true
    },

    postedBy: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true
    },

    status: {
      type: String,
      enum: ["draft", "active", "closed"],
      default: "active"
    }
  },
  {
    timestamps: true
  }
)

const Job = mongoose.model("Job", jobSchema)

export default Job