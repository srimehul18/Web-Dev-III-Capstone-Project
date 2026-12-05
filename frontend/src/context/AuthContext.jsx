import { createContext, useContext, useState } from "react"
import api from "../api/axios"

const AuthContext = createContext(null)

const getStoredUser = () => {
  try {
    const user = localStorage.getItem("user") || sessionStorage.getItem("user")
    return user ? JSON.parse(user) : null
  } catch {
    return null
  }
}

export const getDashboardPath = (role) => {
  if (role === "admin") return "/admin"
  if (role === "employer") return "/employer"
  return "/candidate"
}

export function AuthProvider({ children }) {
  const [user, setUser] = useState(getStoredUser)

  const saveAuth = (data, remember = true) => {
    localStorage.removeItem("token")
    localStorage.removeItem("user")
    sessionStorage.removeItem("token")
    sessionStorage.removeItem("user")

    const storage = remember ? localStorage : sessionStorage

    storage.setItem("token", data.token)
    storage.setItem("user", JSON.stringify(data.user))
    setUser(data.user)
  }

  const login = async (credentials, remember) => {
    const { data } = await api.post("/auth/login", credentials)
    saveAuth(data, remember)
    return data.user
  }

  const register = async (userData) => {
    const { data } = await api.post("/auth/register", userData)
    saveAuth(data, true)
    return data.user
  }

  const logout = () => {
    localStorage.removeItem("token")
    localStorage.removeItem("user")
    sessionStorage.removeItem("token")
    sessionStorage.removeItem("user")
    setUser(null)
  }

  return (
    <AuthContext.Provider value={{ user, login, register, logout }}>
      {children}
    </AuthContext.Provider>
  )
}

export const useAuth = () => {
  const context = useContext(AuthContext)

  if (!context) {
    throw new Error("useAuth must be used inside AuthProvider")
  }

  return context
}
