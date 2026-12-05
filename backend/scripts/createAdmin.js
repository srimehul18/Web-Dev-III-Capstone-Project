
import dotenv from "dotenv"
import connectDB from "../config/db.js"
import User from "../models/User.js"

dotenv.config()

const createAdmin = async () => {
  try {
    await connectDB()

    const email = process.env.ADMIN_EMAIL
    const password = process.env.ADMIN_PASSWORD

    if (!email || !password || password.length < 8) {
      throw new Error("Valid admin credentials are required in .env")
    }

    const existingAdmin = await User.findOne({ email })

    if (existingAdmin) {
      console.log("Admin account already exists")
      process.exit(0)
    }

    await User.create({
      name: "Portal Administrator",
      email,
      password,
      role: "admin"
    })

    console.log("Admin account created successfully")
    process.exit(0)
  } catch (error) {
    console.error(error.message)
    process.exit(1)
  }
}

createAdmin()
