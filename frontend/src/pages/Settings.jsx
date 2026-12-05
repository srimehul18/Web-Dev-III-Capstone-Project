
import { useEffect, useState } from "react"
import { useNavigate } from "react-router-dom"
import {
  UserRound, LockKeyhole, Bell, ShieldCheck, Save,
  Eye, EyeOff, LogOut, CheckCircle2, AlertCircle
} from "lucide-react"
import DashboardLayout from "../layouts/DashboardLayout"
import { useAuth } from "../context/AuthContext"
import api from "../api/axios"

const defaultPreferences = {
  applicationUpdates: true,
  jobAlerts: true,
  marketingEmails: false
}

function Settings({ role = "candidate" }) {
  const { user, logout } = useAuth()
  const navigate = useNavigate()

  const [profile, setProfile] = useState({
    name: "",
    email: "",
    phone: "",
    location: "",
    bio: ""
  })

  const [password, setPassword] = useState({
    currentPassword: "",
    newPassword: "",
    confirmPassword: ""
  })

  const [preferences, setPreferences] = useState(defaultPreferences)
  const [loading, setLoading] = useState(true)
  const [savingProfile, setSavingProfile] = useState(false)
  const [savingPassword, setSavingPassword] = useState(false)
  const [savingPreferences, setSavingPreferences] = useState(false)
  const [showPasswords, setShowPasswords] = useState(false)
  const [message, setMessage] = useState("")
  const [error, setError] = useState("")

  const roleName = role === "recruiter" ? "Employer" :
    role === "admin" ? "Administrator" : "Candidate"

  useEffect(() => {
    const loadSettings = async () => {
      try {
        const [profileResponse, preferencesResponse] = await Promise.all([
          api.get("/users/profile"),
          api.get("/users/notification-preferences")
        ])

        const data = profileResponse.data.user || profileResponse.data

        setProfile({
          name: data.name || "",
          email: data.email || "",
          phone: data.phone || "",
          location: data.location || "",
          bio: data.bio || ""
        })

        setPreferences({
          ...defaultPreferences,
          ...preferencesResponse.data.preferences
        })
      } catch (err) {
        setError(
          err.response?.data?.message ||
          "Could not load all settings. Check that the settings APIs are available."
        )
      } finally {
        setLoading(false)
      }
    }

    loadSettings()
  }, [])

  const updateProfileField = (field, value) => {
    setProfile(current => ({ ...current, [field]: value }))
  }

  const handleProfileSave = async (event) => {
    event.preventDefault()
    setSavingProfile(true)
    setMessage("")
    setError("")

    try {
      await api.put("/users/profile", {
        name: profile.name,
        phone: profile.phone,
        location: profile.location,
        bio: profile.bio
      })

      setMessage("Account information updated successfully.")
    } catch (err) {
      setError(err.response?.data?.message || "Could not update account information.")
    } finally {
      setSavingProfile(false)
    }
  }

  const handlePasswordChange = async (event) => {
    event.preventDefault()
    setMessage("")
    setError("")

    if (password.newPassword.length < 8) {
      setError("Your new password must contain at least 8 characters.")
      return
    }

    if (password.newPassword !== password.confirmPassword) {
      setError("The new passwords do not match.")
      return
    }

    setSavingPassword(true)

    try {
      const { confirmPassword, ...payload } = password
      await api.patch("/users/change-password", payload)

      setPassword({
        currentPassword: "",
        newPassword: "",
        confirmPassword: ""
      })

      setMessage("Password changed successfully.")
    } catch (err) {
      setError(err.response?.data?.message || "Could not change password.")
    } finally {
      setSavingPassword(false)
    }
  }

  const handlePreferenceChange = async (field) => {
    const updated = {
      ...preferences,
      [field]: !preferences[field]
    }

    setPreferences(updated)
    setSavingPreferences(true)
    setMessage("")
    setError("")

    try {
      await api.patch("/users/notification-preferences", {
        [field]: updated[field]
      })
      setMessage("Notification preferences saved.")
    } catch (err) {
      setPreferences(preferences)
      setError(err.response?.data?.message || "Could not save notification preferences.")
    } finally {
      setSavingPreferences(false)
    }
  }

  const handleLogout = () => {
    logout()
    navigate("/login")
  }

  const inputClass = "w-full rounded-xl border border-white/10 bg-[#111C30] px-4 py-3 text-sm text-white outline-none transition placeholder:text-gray-600 focus:border-blue-500"
  const labelClass = "mb-2 block text-xs font-semibold text-gray-400"

  return (
    <DashboardLayout role={role}>
      <div className="mx-auto max-w-5xl space-y-7">
        <div>
          <p className="text-sm text-blue-400 font-medium">{roleName} workspace</p>
          <h1 className="mt-2 text-3xl font-bold text-white">Settings</h1>
          <p className="mt-2 text-sm text-gray-500">
            Manage your account, password and notification preferences.
          </p>
        </div>

        {(message || error) && (
          <div className={`flex items-center gap-3 rounded-xl border px-4 py-3 text-sm ${
            error
              ? "border-red-500/20 bg-red-500/10 text-red-300"
              : "border-emerald-500/20 bg-emerald-500/10 text-emerald-300"
          }`}>
            {error ? <AlertCircle size={18} /> : <CheckCircle2 size={18} />}
            {error || message}
          </div>
        )}

        {loading ? (
          <div className="rounded-2xl border border-white/[0.08] bg-[#0B1220] p-10 text-center text-sm text-gray-400">
            Loading your settings...
          </div>
        ) : (
          <>
            <section className="rounded-2xl border border-white/[0.08] bg-[#0B1220] p-6 md:p-8">
              <div className="mb-6 flex items-center gap-3">
                <div className="rounded-xl bg-blue-500/10 p-3 text-blue-400">
                  <UserRound size={21} />
                </div>
                <div>
                  <h2 className="font-semibold text-white">Account information</h2>
                  <p className="mt-1 text-xs text-gray-500">Update your personal details</p>
                </div>
              </div>

              <form onSubmit={handleProfileSave} className="grid gap-5 md:grid-cols-2">
                <div>
                  <label className={labelClass}>Full name</label>
                  <input
                    className={inputClass}
                    value={profile.name}
                    onChange={e => updateProfileField("name", e.target.value)}
                    required
                  />
                </div>

                <div>
                  <label className={labelClass}>Email address</label>
                  <input
                    className={`${inputClass} cursor-not-allowed opacity-60`}
                    value={profile.email}
                    disabled
                  />
                </div>

                <div>
                  <label className={labelClass}>Phone number</label>
                  <input
                    className={inputClass}
                    value={profile.phone}
                    onChange={e => updateProfileField("phone", e.target.value)}
                    placeholder="Enter phone number"
                  />
                </div>

                <div>
                  <label className={labelClass}>Location</label>
                  <input
                    className={inputClass}
                    value={profile.location}
                    onChange={e => updateProfileField("location", e.target.value)}
                    placeholder="Enter your location"
                  />
                </div>

                <div className="md:col-span-2">
                  <label className={labelClass}>About you</label>
                  <textarea
                    className={`${inputClass} min-h-24 resize-y`}
                    value={profile.bio}
                    onChange={e => updateProfileField("bio", e.target.value)}
                    placeholder="Write a short introduction..."
                    maxLength={500}
                  />
                </div>

                <div className="md:col-span-2 flex justify-end">
                  <button
                    type="submit"
                    disabled={savingProfile}
                    className="flex items-center gap-2 rounded-xl bg-blue-600 px-5 py-3 text-sm font-semibold text-white transition hover:bg-blue-500 disabled:opacity-60"
                  >
                    <Save size={16} />
                    {savingProfile ? "Saving..." : "Save changes"}
                  </button>
                </div>
              </form>
            </section>

            <section className="rounded-2xl border border-white/[0.08] bg-[#0B1220] p-6 md:p-8">
              <div className="mb-6 flex items-center gap-3">
                <div className="rounded-xl bg-purple-500/10 p-3 text-purple-400">
                  <LockKeyhole size={21} />
                </div>
                <div>
                  <h2 className="font-semibold text-white">Change password</h2>
                  <p className="mt-1 text-xs text-gray-500">Keep your account secure</p>
                </div>
              </div>

              <form onSubmit={handlePasswordChange} className="space-y-5">
                {[
                  ["currentPassword", "Current password"],
                  ["newPassword", "New password"],
                  ["confirmPassword", "Confirm new password"]
                ].map(([field, label]) => (
                  <div key={field}>
                    <label className={labelClass}>{label}</label>
                    <div className="relative">
                      <input
                        type={showPasswords ? "text" : "password"}
                        className={`${inputClass} pr-12`}
                        value={password[field]}
                        onChange={e => setPassword(current => ({
                          ...current,
                          [field]: e.target.value
                        }))}
                        required
                        minLength={field === "currentPassword" ? undefined : 8}
                      />
                      <button
                        type="button"
                        onClick={() => setShowPasswords(current => !current)}
                        className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-500 hover:text-white"
                        aria-label="Toggle password visibility"
                      >
                        {showPasswords ? <EyeOff size={18} /> : <Eye size={18} />}
                      </button>
                    </div>
                  </div>
                ))}

                <button
                  type="submit"
                  disabled={savingPassword}
                  className="rounded-xl bg-blue-600 px-5 py-3 text-sm font-semibold text-white transition hover:bg-blue-500 disabled:opacity-60"
                >
                  {savingPassword ? "Updating..." : "Update password"}
                </button>
              </form>
            </section>

            <section className="rounded-2xl border border-white/[0.08] bg-[#0B1220] p-6 md:p-8">
              <div className="mb-6 flex items-center gap-3">
                <div className="rounded-xl bg-amber-500/10 p-3 text-amber-400">
                  <Bell size={21} />
                </div>
                <div>
                  <h2 className="font-semibold text-white">Notification preferences</h2>
                  <p className="mt-1 text-xs text-gray-500">Choose which updates you receive</p>
                </div>
              </div>

              <div className="space-y-5">
                {[
                  {
                    key: "applicationUpdates",
                    title: "Application updates",
                    description: "Get notified when application statuses change."
                  },
                  {
                    key: "jobAlerts",
                    title: "Job alerts",
                    description: "Receive updates about relevant job opportunities."
                  },
                  {
                    key: "marketingEmails",
                    title: "Marketing emails",
                    description: "Receive product news and platform announcements."
                  }
                ].map(item => (
                  <div key={item.key} className="flex items-center justify-between gap-5 border-b border-white/[0.06] pb-5 last:border-0 last:pb-0">
                    <div>
                      <p className="text-sm font-medium text-white">{item.title}</p>
                      <p className="mt-1 text-xs text-gray-500">{item.description}</p>
                    </div>

                    <button
                      type="button"
                      role="switch"
                      aria-checked={preferences[item.key]}
                      disabled={savingPreferences}
                      onClick={() => handlePreferenceChange(item.key)}
                      className={`relative h-6 w-11 shrink-0 rounded-full transition ${
                        preferences[item.key] ? "bg-blue-600" : "bg-gray-700"
                      } disabled:opacity-50`}
                    >
                      <span className={`absolute top-1 h-4 w-4 rounded-full bg-white transition ${
                        preferences[item.key] ? "left-6" : "left-1"
                      }`} />
                    </button>
                  </div>
                ))}
              </div>
            </section>

            <section className="rounded-2xl border border-white/[0.08] bg-[#0B1220] p-6 md:p-8">
              <div className="flex flex-col gap-5 sm:flex-row sm:items-center sm:justify-between">
                <div className="flex items-center gap-3">
                  <div className="rounded-xl bg-emerald-500/10 p-3 text-emerald-400">
                    <ShieldCheck size={21} />
                  </div>
                  <div>
                    <h2 className="font-semibold text-white">Security</h2>
                    <p className="mt-1 text-xs text-gray-500">You are signed in as {user?.email || profile.email}</p>
                  </div>
                </div>

                <button
                  type="button"
                  onClick={handleLogout}
                  className="flex items-center justify-center gap-2 rounded-xl border border-red-500/20 bg-red-500/10 px-5 py-3 text-sm font-semibold text-red-400 transition hover:bg-red-500/20"
                >
                  <LogOut size={17} />
                  Sign out
                </button>
              </div>
            </section>
          </>
        )}
      </div>
    </DashboardLayout>
  )
}

export default Settings
