
import { useEffect, useState } from "react"
import {
  UserRound,
  FileText,
  Upload,
  Save,
  CheckCircle2,
  Globe,
  Code
} from "lucide-react"
import DashboardLayout from "../../layouts/DashboardLayout"
import { useAuth } from "../../context/AuthContext"
import {
  getMyProfile,
  updateMyProfile,
  uploadMyResume
} from "../../api/candidate"

function Profile() {
  const { user, updateUser } = useAuth()

  const [form, setForm] = useState({
    name: "",
    phone: "",
    location: "",
    bio: "",
    skills: "",
    education: "",
    experience: "",
    linkedin: "",
    github: "",
    portfolio: ""
  })

  const [resume, setResume] = useState("")
  const [file, setFile] = useState(null)
  const [loading, setLoading] = useState(true)
  const [saving, setSaving] = useState(false)
  const [uploading, setUploading] = useState(false)
  const [message, setMessage] = useState("")
  const [error, setError] = useState("")

  useEffect(() => {
    const loadProfile = async () => {
      try {
        const data = await getMyProfile()

        setForm({
          name: data.name || "",
          phone: data.phone || "",
          location: data.location || "",
          bio: data.bio || "",
          skills: Array.isArray(data.skills)
            ? data.skills.join(", ")
            : data.skills || "",
          education: data.education || "",
          experience: data.experience || "",
          linkedin: data.linkedin || "",
          github: data.github || "",
          portfolio: data.portfolio || ""
        })

        setResume(data.resume || "")
      } catch (err) {
        setError(err.response?.data?.message || "Could not load profile")
      } finally {
        setLoading(false)
      }
    }

    loadProfile()
  }, [])

  const change = (key, value) => {
    setForm(current => ({ ...current, [key]: value }))
  }

  const handleSave = async (event) => {
    event.preventDefault()

    try {
      setSaving(true)
      setError("")
      setMessage("")

      const data = await updateMyProfile({
        ...form,
        skills: form.skills
          .split(",")
          .map(skill => skill.trim())
          .filter(Boolean)
      })

      if (data.user) updateUser?.(data.user)

      setMessage("Profile updated successfully")
    } catch (err) {
      setError(err.response?.data?.message || "Could not update profile")
    } finally {
      setSaving(false)
    }
  }

  const handleUpload = async (event) => {
    event.preventDefault()

    if (!file) {
      setError("Choose a PDF resume first")
      return
    }

    try {
      setUploading(true)
      setError("")
      setMessage("")

      const data = await uploadMyResume(file)

      setResume(data.resume)
      setFile(null)
      setMessage("Resume uploaded successfully")
    } catch (err) {
      setError(err.response?.data?.message || "Could not upload resume")
    } finally {
      setUploading(false)
    }
  }

  const fieldClass = "w-full bg-[#0B1220] border border-white/[0.08] rounded-xl px-4 py-3 text-sm text-white placeholder:text-gray-600 outline-none focus:border-blue-500"

  if (loading) {
    return (
      <DashboardLayout role="candidate">
        <div className="h-80 rounded-2xl bg-[#111C30] animate-pulse" />
      </DashboardLayout>
    )
  }

  return (
    <DashboardLayout role="candidate">
      <div className="max-w-4xl space-y-6">
        <div>
          <p className="text-blue-400 text-xs font-bold uppercase tracking-wider">
            Your account
          </p>
          <h1 className="text-white text-2xl md:text-3xl font-bold mt-2">
            My Profile
          </h1>
          <p className="text-gray-400 text-sm mt-2">
            Keep your details and resume up to date.
          </p>
        </div>

        {message && (
          <div className="p-3 rounded-xl bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 text-sm flex items-center gap-2">
            <CheckCircle2 size={16} />
            {message}
          </div>
        )}

        {error && (
          <div className="p-3 rounded-xl bg-red-500/10 border border-red-500/20 text-red-400 text-sm">
            {error}
          </div>
        )}

        <form
          onSubmit={handleSave}
          className="bg-[#111C30] border border-white/[0.08] rounded-2xl p-5 md:p-7 space-y-5"
        >
          <div className="flex items-center gap-3 pb-4 border-b border-white/[0.08]">
            <div className="w-11 h-11 rounded-xl bg-blue-500/10 text-blue-400 flex items-center justify-center">
              <UserRound size={21} />
            </div>
            <div>
              <h2 className="text-white font-semibold">
                Personal information
              </h2>
              <p className="text-gray-500 text-xs mt-1">
                {user?.email || ""}
              </p>
            </div>
          </div>

          <div className="grid md:grid-cols-2 gap-4">
            <label className="space-y-2">
              <span className="text-gray-400 text-xs">Full name</span>
              <input
                required
                value={form.name}
                onChange={e => change("name", e.target.value)}
                className={fieldClass}
              />
            </label>

            <label className="space-y-2">
              <span className="text-gray-400 text-xs">Phone</span>
              <input
                value={form.phone}
                onChange={e => change("phone", e.target.value)}
                placeholder="Your phone number"
                className={fieldClass}
              />
            </label>

            <label className="space-y-2 md:col-span-2">
              <span className="text-gray-400 text-xs">Location</span>
              <input
                value={form.location}
                onChange={e => change("location", e.target.value)}
                placeholder="City, Country"
                className={fieldClass}
              />
            </label>
          </div>

          <label className="block space-y-2">
            <span className="text-gray-400 text-xs">Professional bio</span>
            <textarea
              rows={4}
              value={form.bio}
              onChange={e => change("bio", e.target.value)}
              placeholder="Tell employers a little about yourself..."
              className={`${fieldClass} resize-none`}
            />
          </label>

          <label className="block space-y-2">
            <span className="text-gray-400 text-xs">Skills</span>
            <input
              value={form.skills}
              onChange={e => change("skills", e.target.value)}
              placeholder="React, JavaScript, Communication"
              className={fieldClass}
            />
            <span className="text-gray-600 text-[11px]">
              Separate skills with commas.
            </span>
          </label>

          <div className="pt-4 border-t border-white/[0.08] space-y-4">
            <div>
              <h2 className="text-white font-semibold">Education and experience</h2>
              <p className="text-gray-500 text-xs mt-1">
                Share your academic background and relevant work experience.
              </p>
            </div>

            <label className="block space-y-2">
              <span className="text-gray-400 text-xs">Education</span>
              <textarea
                rows={3}
                value={form.education}
                onChange={e => change("education", e.target.value)}
                placeholder="Degree, institution, graduation year"
                className={`${fieldClass} resize-none`}
              />
            </label>

            <label className="block space-y-2">
              <span className="text-gray-400 text-xs">Experience</span>
              <textarea
                rows={3}
                value={form.experience}
                onChange={e => change("experience", e.target.value)}
                placeholder="Role, organization, duration and key responsibilities"
                className={`${fieldClass} resize-none`}
              />
            </label>
          </div>

          <div className="pt-4 border-t border-white/[0.08] space-y-4">
            <div>
              <h2 className="text-white font-semibold">
                Professional links
              </h2>
              <p className="text-gray-500 text-xs mt-1">
                Help employers explore your work and professional presence.
              </p>
            </div>

            <label className="block space-y-2">
              <span className="text-gray-400 text-xs flex items-center gap-2">
                <Globe size={15} />
                LinkedIn profile
              </span>
              <input
                type="url"
                value={form.linkedin}
                onChange={e => change("linkedin", e.target.value)}
                placeholder="https://linkedin.com/in/your-profile"
                className={fieldClass}
              />
            </label>

            <label className="block space-y-2">
              <span className="text-gray-400 text-xs flex items-center gap-2">
                <Code size={15} />
                GitHub profile
              </span>
              <input
                type="url"
                value={form.github}
                onChange={e => change("github", e.target.value)}
                placeholder="https://github.com/your-username"
                className={fieldClass}
              />
            </label>

            <label className="block space-y-2">
              <span className="text-gray-400 text-xs flex items-center gap-2">
                <Globe size={15} />
                Portfolio website
              </span>
              <input
                type="url"
                value={form.portfolio}
                onChange={e => change("portfolio", e.target.value)}
                placeholder="https://yourportfolio.com"
                className={fieldClass}
              />
            </label>
          </div>

          <button
            disabled={saving}
            className="bg-blue-600 hover:bg-blue-500 disabled:opacity-50 text-white rounded-xl px-5 py-3 text-sm font-semibold flex items-center gap-2"
          >
            <Save size={16} />
            {saving ? "Saving..." : "Save profile"}
          </button>
        </form>

        <form
          onSubmit={handleUpload}
          className="bg-[#111C30] border border-white/[0.08] rounded-2xl p-5 md:p-7 space-y-4"
        >
          <div className="flex items-center gap-3">
            <div className="w-11 h-11 rounded-xl bg-violet-500/10 text-violet-400 flex items-center justify-center">
              <FileText size={21} />
            </div>
            <div>
              <h2 className="text-white font-semibold">Resume</h2>
              <p className="text-gray-500 text-xs mt-1">
                Upload your latest resume in PDF format.
              </p>
            </div>
          </div>

          {resume && (
            <a
              href={resume}
              target="_blank"
              rel="noreferrer"
              className="text-blue-400 text-sm hover:text-blue-300"
            >
              View current resume ↗
            </a>
          )}

          <input
            type="file"
            accept="application/pdf,.pdf"
            onChange={e => setFile(e.target.files?.[0] || null)}
            className="block w-full text-sm text-gray-400 file:mr-4 file:rounded-lg file:border-0 file:bg-blue-500/10 file:px-4 file:py-2 file:text-blue-400 hover:file:bg-blue-500/20"
          />

          <p className="text-gray-600 text-xs">
            PDF only. Maximum file size: 5 MB.
          </p>

          <button
            disabled={uploading || !file}
            className="bg-[#1B2A42] hover:bg-[#243753] disabled:opacity-40 text-white rounded-xl px-5 py-3 text-sm font-semibold flex items-center gap-2"
          >
            <Upload size={16} />
            {uploading ? "Uploading..." : "Upload resume"}
          </button>
        </form>
      </div>
    </DashboardLayout>
  )
}

export default Profile
