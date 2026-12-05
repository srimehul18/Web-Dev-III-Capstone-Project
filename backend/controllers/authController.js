import User from "../models/User.js"
import generateToken from "../utils/generateToken.js"
import validator from "validator"

export const registerUser = async (req, res) => {
  try {
    const { name, email, password, role } = req.body

    if (!name || !email || !password) {
      return res.status(400).json({
        message: "Please provide name, email and password"
      })
    }

    if (!validator.isEmail(email)) {
      return res.status(400).json({
        message: "Please provide a valid email"
      })
    }

    if (password.length < 8) {
      return res.status(400).json({
        message: "Password must be at least 8 characters"
      })
    }

    if (role && !["candidate", "employer"].includes(role)) {
      return res.status(400).json({
        message: "Invalid role"
      })
    }

    const existingUser = await User.findOne({
      email: email.toLowerCase()
    })

    if (existingUser) {
      return res.status(409).json({
        message: "User already exists"
      })
    }

    const user = await User.create({
      name,
      email,
      password,
      role: role || "candidate"
    })

    const token = generateToken(user._id)

    return res.status(201).json({
      message: "Registration successful",
      token,
      user: {
        id: user._id,
        name: user.name,
        email: user.email,
        role: user.role
      }
    })
  } catch (error) {
    return res.status(500).json({
      message: "Registration failed",
      error: error.message
    })
  }
}

export const loginUser = async (req, res) => {
  try {
    const { email, password } = req.body

    if (!email || !password) {
      return res.status(400).json({
        message: "Please provide email and password"
      })
    }

    const user = await User.findOne({
      email: email.toLowerCase()
    }).select("+password")

    if (!user || !(await user.comparePassword(password))) {
      return res.status(401).json({
        message: "Invalid email or password"
      })
    }

    if (!user.isActive) {
      return res.status(403).json({
        message: "Your account has been deactivated"
      })
    }

    const token = generateToken(user._id)

    return res.status(200).json({
      message: "Login successful",
      token,
      user: {
        id: user._id,
        name: user.name,
        email: user.email,
        role: user.role
      }
    })
  } catch (error) {
    return res.status(500).json({
      message: "Login failed",
      error: error.message
    })
  }
}