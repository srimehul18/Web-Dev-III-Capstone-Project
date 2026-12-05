import mongoose from "mongoose"

const companySchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: true,
      trim: true
    },

    description: {
      type: String,
      required: true
    },

    website: {
      type: String,
      trim: true
    },

    logo: {
      type: String,
      default: ""
    },

    industry: {
      type: String,
      required: true
    },

    location: {
      type: String,
      required: true
    },

    companySize: {
      type: String,
      enum: ["1-10", "11-50", "51-200", "201-500", "500+"]
    },

    owner: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true
    },

    isVerified: {
      type: Boolean,
      default: false
    }
  },
  {
    timestamps: true
  }
)

const Company = mongoose.model("Company", companySchema)

export default Company
