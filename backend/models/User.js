import mongoose from "mongoose"
import bcrypt from "bcryptjs"

const userSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: true,
      trim: true
    },

    email: {
      type: String,
      required: true,
      unique: true,
      lowercase: true,
      trim: true
    },

    password: {
      type: String,
      required: true,
      minlength: 8,
      select: false
    },

    role: {
      type: String,
      enum: ["candidate", "employer", "admin"],
      default: "candidate"
    },

    isActive: {
      type: Boolean,
      default: true
    },

    phone: {
      type: String,
      trim: true,
      default: ""
    },

    location: {
      type: String,
      trim: true,
      default: ""
    },

    bio: {
      type: String,
      maxlength: 500,
      default: ""
    },

    skills: [{
      type: String,
      trim: true
    }],

    education: {
      type: String,
      trim: true,
      default: ""
    },

    experience: {
      type: String,
      trim: true,
      default: ""
    },

    linkedin: {
      type: String,
      trim: true,
      default: ""
    },

    github: {
      type: String,
      trim: true,
      default: ""
    },

    portfolio: {
      type: String,
      trim: true,
      default: ""
    },

    resume: {
      type: String,
      default: ""
    },

    savedJobs: [{
      type: mongoose.Schema.Types.ObjectId,
      ref: "Job"
    }],

    notificationPreferences: {
      applicationUpdates: {
        type: Boolean,
        default: true
      },
      jobAlerts: {
        type: Boolean,
        default: true
      },
      marketingEmails: {
        type: Boolean,
        default: false
      }
    }
  },
  {
    timestamps: true
  }
)

userSchema.pre("save", async function () {
  if (!this.isModified("password")) return

  const salt = await bcrypt.genSalt(10)
  this.password = await bcrypt.hash(this.password, salt)
})

userSchema.methods.comparePassword = async function (enteredPassword) {
  return await bcrypt.compare(enteredPassword, this.password)
}

const User = mongoose.model("User", userSchema)

export default User