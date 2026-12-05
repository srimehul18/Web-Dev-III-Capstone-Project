
import { createContext, useContext, useEffect, useState } from "react"
import api from "../api/axios"

const AuthContext = createContext(null)

export const getDashboardPath = (role) => {
  if (role === "admin") return "/admin"
  if (role === "employer") return "/employer"
  return "/candidate"
}

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null)
  const [loading, setLoading] = useState(true)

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

  useEffect(() => {
    const verifySession = async () => {
      const token = localStorage.getItem("token") || sessionStorage.getItem("token")

      if (!token) {
        setLoading(false)
        return
      }

      try {
        const { data } = await api.get("/users/profile")
        const verifiedUser = data.user || data

        setUser(verifiedUser)
        const storage = localStorage.getItem("token") ? localStorage : sessionStorage
        storage.setItem("user", JSON.stringify(verifiedUser))
      } catch {
        logout()
      } finally {
        setLoading(false)
      }
    }

    verifySession()
  }, [])

  return (
    <AuthContext.Provider value={{ user, loading, login, register, logout }}>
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