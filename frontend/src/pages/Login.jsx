
import { useState } from "react"
import { Link, useLocation, useNavigate } from "react-router-dom"
import {
  Eye,
  EyeOff,
  Mail,
  Lock,
  ArrowRight,
  UserRound,
  BriefcaseBusiness,
  ShieldCheck
} from "lucide-react"
import AuthLayout from "../components/AuthLayout"
import { useAuth, getDashboardPath } from "../context/AuthContext"


const demoAccounts = [
  {
    role: "Candidate",
    email: "Mehul@example.com",
    password: "Mehul12345",
    icon: UserRound,
    color: "text-blue-400",
    bg: "bg-blue-500/10 border-blue-500/20"
  },
  {
    role: "Recruiter",
    email: "namit@example.com",
    password: "123456789",
    icon: BriefcaseBusiness,
    color: "text-emerald-400",
    bg: "bg-emerald-500/10 border-emerald-500/20"
  },
  {
    role: "Admin",
    email: "admin@example.com",
    password: "Admin@12345678",
    icon: ShieldCheck,
    color: "text-purple-400",
    bg: "bg-purple-500/10 border-purple-500/20"
  }
]


function Login() {
  const navigate = useNavigate()
  const location = useLocation()
  const { login } = useAuth()

  const [showPassword, setShowPassword] = useState(false)
  const [remember, setRemember] = useState(false)
  const [loading, setLoading] = useState(false)
  const [formData, setFormData] = useState({
    email: "",
    password: ""
  })
  const [error, setError] = useState("")

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    })
    setError("")
  }

  const selectDemoAccount = (account) => {
    setFormData({
      email: account.email,
      password: account.password
    })
    setError("")
  }

  const handleSubmit = async (e) => {
    e.preventDefault()

    if (!formData.email || !formData.password) {
      setError("Please fill in all fields.")
      return
    }

    try {
      setLoading(true)
      setError("")

      const user = await login(formData, remember)
      const destination = location.state?.from

      navigate(
        typeof destination === "string"
          ? destination
          : getDashboardPath(user.role),
        { replace: true }
      )
    } catch (error) {
      setError(
        error.response?.data?.message ||
        "Unable to log in. Please try again."
      )
    } finally {
      setLoading(false)
    }
  }

  return (
    <AuthLayout
      title="Welcome back"
      subtitle="Enter your details to access your account."
    >
      <form onSubmit={handleSubmit} className="space-y-5">
        <div>
          <label className="block text-sm font-medium text-gray-300 mb-2">
            Email address
          </label>

          <div className="relative">
            <Mail size={18} className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-500" />
            <input
              type="email"
              name="email"
              value={formData.email}
              onChange={handleChange}
              placeholder="you@example.com"
              className="w-full bg-[#111C30] border border-white/10 focus:border-blue-500 rounded-xl pl-12 pr-4 py-3.5 text-sm text-white outline-none transition placeholder:text-gray-600"
            />
          </div>
        </div>

        <div>
          <div className="flex justify-between items-center mb-2">
            <label className="text-sm font-medium text-gray-300">
              Password
            </label>
            <Link
              to="/forgot-password"
              className="text-xs text-blue-400 hover:text-blue-300"
            >
              Forgot password?
            </Link>
          </div>

          <div className="relative">
            <Lock size={18} className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-500" />
            <input
              type={showPassword ? "text" : "password"}
              name="password"
              value={formData.password}
              onChange={handleChange}
              placeholder="Enter your password"
              className="w-full bg-[#111C30] border border-white/10 focus:border-blue-500 rounded-xl pl-12 pr-12 py-3.5 text-sm text-white outline-none transition placeholder:text-gray-600"
            />
            <button
              type="button"
              onClick={() => setShowPassword(!showPassword)}
              className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-500 hover:text-white"
              aria-label={showPassword ? "Hide password" : "Show password"}
            >
              {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
            </button>
          </div>
        </div>

        <label className="flex items-center gap-3 cursor-pointer">
          <input
            type="checkbox"
            checked={remember}
            onChange={(e) => setRemember(e.target.checked)}
            className="w-4 h-4 accent-blue-500"
          />
          <span className="text-gray-400 text-sm">Remember me</span>
        </label>

        {error && (
          <div
            role="alert"
            className="bg-red-500/10 border border-red-500/20 text-red-400 text-sm p-3 rounded-xl"
          >
            {error}
          </div>
        )}

        <button
          type="submit"
          disabled={loading}
          className="w-full bg-blue-600 hover:bg-blue-500 disabled:opacity-60 disabled:cursor-not-allowed rounded-xl py-3.5 font-semibold text-sm flex items-center justify-center gap-2 transition shadow-lg shadow-blue-600/20"
        >
          {loading ? "Logging in..." : "Log in"}
          {!loading && <ArrowRight size={17} />}
        </button>
      </form>

      <div className="mt-7">
        <div className="flex items-center gap-3 mb-4">
          <div className="h-px flex-1 bg-white/10" />
          <span className="text-gray-500 text-xs uppercase tracking-wider">
            Or try a demo account
          </span>
          <div className="h-px flex-1 bg-white/10" />
        </div>

        <div className="grid grid-cols-3 gap-2">
          {demoAccounts.map((account) => {
            const Icon = account.icon

            return (
              <button
                key={account.role}
                type="button"
                onClick={() => selectDemoAccount(account)}
                className={`flex flex-col items-center gap-2 rounded-xl border py-3 px-2 transition hover:bg-white/5 ${account.bg}`}
              >
                <Icon size={19} className={account.color} />
                <span className="text-xs font-medium text-gray-200">
                  {account.role}
                </span>
              </button>
            )
          })}
        </div>
      </div>

      <div className="mt-8 text-center">
        <p className="text-gray-500 text-sm">
          Don't have an account?{" "}
          <Link
            to="/register"
            className="text-blue-400 font-semibold hover:text-blue-300"
          >
            Create account
          </Link>
        </p>
      </div>

      <p className="text-center text-gray-600 text-xs mt-12">
        By continuing, you agree to our Terms of Service and Privacy Policy.
      </p>
    </AuthLayout>
  )
}

export default Login
