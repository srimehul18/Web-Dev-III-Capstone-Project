import { useState } from "react";
import { Link } from "react-router-dom";
import {
  UserRound,
  Building2,
  Eye,
  EyeOff,
  Mail,
  Lock,
  User,
  ArrowRight,
  GraduationCap
} from "lucide-react";

import AuthLayout from "../components/AuthLayout";

function Register() {
  const [role, setRole] = useState("candidate");
  const [showPassword, setShowPassword] = useState(false);
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    password: "",
    confirmPassword: ""
  });

  const [error, setError] = useState("");

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
    setError("");
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (
      !formData.name.trim() ||
      !formData.email.trim() ||
      !formData.password ||
      !formData.confirmPassword
    ) {
      setError("Please complete all fields.");
      return;
    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
      setError("Please enter a valid email address.");
      return;
    }

    if (formData.password.length < 8) {
      setError("Password must contain at least 8 characters.");
      return;
    }

    if (formData.password !== formData.confirmPassword) {
      setError("Passwords do not match.");
      return;
    }

    setError(
      "Registration API is not connected yet. Backend integration is our next authentication step."
    );
  };

  return (
    <AuthLayout
      title="Create an account"
      subtitle="Start your journey with the right opportunities."
      isRegister={true}
    >

      <form onSubmit={handleSubmit} className="space-y-5">

        {/* ROLE SELECTION */}
        <div>
          <label className="block text-sm font-medium text-gray-300 mb-3">
            I want to join as
          </label>

          <div className="grid grid-cols-2 gap-3">

            <button
              type="button"
              onClick={() => setRole("candidate")}
              className={`rounded-xl border p-4 text-left transition ${
                role === "candidate"
                  ? "bg-blue-500/10 border-blue-500 text-white"
                  : "bg-[#111C30] border-white/10 text-gray-400 hover:border-white/20"
              }`}
            >
              <GraduationCap
                size={23}
                className={role === "candidate" ? "text-blue-400" : ""}
              />

              <p className="font-semibold text-sm mt-3">
                Candidate
              </p>

              <p className="text-xs mt-1 opacity-60">
                Find opportunities
              </p>
            </button>

            <button
              type="button"
              onClick={() => setRole("employer")}
              className={`rounded-xl border p-4 text-left transition ${
                role === "employer"
                  ? "bg-blue-500/10 border-blue-500 text-white"
                  : "bg-[#111C30] border-white/10 text-gray-400 hover:border-white/20"
              }`}
            >
              <Building2
                size={23}
                className={role === "employer" ? "text-blue-400" : ""}
              />

              <p className="font-semibold text-sm mt-3">
                Employer
              </p>

              <p className="text-xs mt-1 opacity-60">
                Hire talent
              </p>
            </button>

          </div>
        </div>

        {/* FULL NAME */}
        <div>
          <label className="block text-sm font-medium text-gray-300 mb-2">
            Full name
          </label>

          <div className="relative">
            <User size={18} className="absolute left-4 top-1/2
              -translate-y-1/2 text-gray-500" />

            <input
              type="text"
              name="name"
              value={formData.name}
              onChange={handleChange}
              placeholder="Enter your full name"
              className="w-full bg-[#111C30] border border-white/10
                focus:border-blue-500 rounded-xl pl-12 pr-4
                py-3.5 text-sm text-white outline-none
                placeholder:text-gray-600 transition"
            />
          </div>
        </div>

        {/* EMAIL */}
        <div>
          <label className="block text-sm font-medium text-gray-300 mb-2">
            Email address
          </label>

          <div className="relative">
            <Mail size={18} className="absolute left-4 top-1/2
              -translate-y-1/2 text-gray-500" />

            <input
              type="email"
              name="email"
              value={formData.email}
              onChange={handleChange}
              placeholder="you@example.com"
              className="w-full bg-[#111C30] border border-white/10
                focus:border-blue-500 rounded-xl pl-12 pr-4
                py-3.5 text-sm text-white outline-none
                placeholder:text-gray-600 transition"
            />
          </div>
        </div>

        {/* PASSWORD */}
        <div>
          <label className="block text-sm font-medium text-gray-300 mb-2">
            Password
          </label>

          <div className="relative">
            <Lock size={18} className="absolute left-4 top-1/2
              -translate-y-1/2 text-gray-500" />

            <input
              type={showPassword ? "text" : "password"}
              name="password"
              value={formData.password}
              onChange={handleChange}
              placeholder="Minimum 8 characters"
              className="w-full bg-[#111C30] border border-white/10
                focus:border-blue-500 rounded-xl pl-12 pr-12
                py-3.5 text-sm text-white outline-none
                placeholder:text-gray-600 transition"
            />

            <button
              type="button"
              onClick={() => setShowPassword(!showPassword)}
              className="absolute right-4 top-1/2
                -translate-y-1/2 text-gray-500 hover:text-white"
              aria-label={showPassword ? "Hide password" : "Show password"}
            >
              {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
            </button>
          </div>
        </div>

        {/* CONFIRM PASSWORD */}
        <div>
          <label className="block text-sm font-medium text-gray-300 mb-2">
            Confirm password
          </label>

          <input
            type="password"
            name="confirmPassword"
            value={formData.confirmPassword}
            onChange={handleChange}
            placeholder="Re-enter your password"
            className="w-full bg-[#111C30] border border-white/10
              focus:border-blue-500 rounded-xl px-4
              py-3.5 text-sm text-white outline-none
              placeholder:text-gray-600 transition"
          />
        </div>

        {/* ERROR */}
        {error && (
          <div role="alert" className="bg-red-500/10
            border border-red-500/20 text-red-400
            text-sm p-3 rounded-xl">
            {error}
          </div>
        )}

        {/* SUBMIT */}
        <button
          type="submit"
          className="w-full bg-blue-600 hover:bg-blue-500
            rounded-xl py-3.5 font-semibold text-sm
            flex items-center justify-center gap-2
            transition shadow-lg shadow-blue-600/20"
        >
          Create account
          <ArrowRight size={17} />
        </button>

        <p className="text-xs text-gray-500 text-center">
          By creating an account, you agree to our Terms of Service
          and Privacy Policy.
        </p>

      </form>

      <div className="mt-7 text-center">
        <p className="text-gray-500 text-sm">
          Already have an account?{" "}
          <Link to="/login"
            className="text-blue-400 font-semibold hover:text-blue-300">
            Log in
          </Link>
        </p>
      </div>

    </AuthLayout>
  );
}

export default Register;
