import { useEffect, useState } from "react"
import { useNavigate, useParams } from "react-router-dom"
import { BriefcaseBusiness, Save } from "lucide-react"
import DashboardLayout from "../../layouts/DashboardLayout"
import { createJob, getMyCompany, getMyJobs, updateJob } from "../../api/employer"

const blank = {
  title: "", description: "", type: "job", employmentType: "full-time",
  location: "", workMode: "onsite", minSalary: "", maxSalary: "",
  skills: "", experience: "Fresher", qualifications: "", deadline: "",
  vacancies: 1, status: "active"
}

function JobForm() {
  const { id } = useParams()
  const navigate = useNavigate()
  const [form, setForm] = useState(blank)
  const [company, setCompany] = useState(null)
  const [loading, setLoading] = useState(Boolean(id))
  const [saving, setSaving] = useState(false)
  const [error, setError] = useState("")

  useEffect(() => {
    const load = async () => {
      try {
        const companyData = await getMyCompany()
        setCompany(companyData)
        if (id) {
          const data = await getMyJobs()
          const job = (data.jobs || []).find(item => item._id === id)
          if (!job) throw new Error("Job listing not found")
          setForm({
            title: job.title || "", description: job.description || "",
            type: job.type || "job", employmentType: job.employmentType || "full-time",
            location: job.location || "", workMode: job.workMode || "onsite",
            minSalary: job.salary?.min ?? "", maxSalary: job.salary?.max ?? "",
            skills: (job.skills || []).join(", "), experience: job.experience || "Fresher",
            qualifications: job.qualifications || "",
            deadline: job.deadline ? new Date(job.deadline).toISOString().slice(0, 10) : "",
            vacancies: job.vacancies || 1, status: job.status || "active"
          })
        }
      } catch (err) {
        setError(err.response?.data?.message || err.message || "Unable to load form")
      } finally {
        setLoading(false)
      }
    }
    load()
  }, [id])

  const change = (key, value) => setForm(current => ({ ...current, [key]: value }))
  const field = "w-full bg-[#0B1220] border border-white/[0.08] rounded-xl px-4 py-3 text-sm text-white outline-none focus:border-blue-500"

  const submit = async (event) => {
    event.preventDefault()
    if (!company?._id) {
      setError("Create your company profile before posting a job.")
      return
    }
    try {
      setSaving(true)
      setError("")
      const payload = {
        title: form.title.trim(), description: form.description,
        type: form.type, employmentType: form.employmentType,
        location: form.location.trim(), workMode: form.workMode,
        salary: { min: Number(form.minSalary) || 0, max: Number(form.maxSalary) || 0, currency: "INR" },
        skills: form.skills.split(",").map(x => x.trim()).filter(Boolean),
        experience: form.experience, qualifications: form.qualifications,
        deadline: form.deadline, vacancies: Number(form.vacancies),
        status: form.status, company: company._id
      }
      if (id) await updateJob(id, payload)
      else await createJob(payload)
      navigate("/employer/jobs")
    } catch (err) {
      setError(err.response?.data?.message || "Unable to save job")
    } finally {
      setSaving(false)
    }
  }

  if (loading) return <DashboardLayout role="recruiter"><div className="h-80 rounded-2xl bg-[#111C30] animate-pulse"/></DashboardLayout>

  return (
    <DashboardLayout role="recruiter">
      <div className="max-w-4xl space-y-6">
        <div>
          <p className="text-emerald-400 text-xs font-bold uppercase tracking-wider">Hiring workspace</p>
          <h1 className="text-white text-2xl md:text-3xl font-bold mt-2">{id ? "Edit job listing" : "Post a new job"}</h1>
          <p className="text-gray-400 text-sm mt-2">Share the role details with potential candidates.</p>
        </div>

        {!company && <div className="p-4 rounded-xl bg-amber-500/10 border border-amber-500/20 text-amber-300 text-sm">You need a company profile before posting a job. Create one in Company Profile first.</div>}
        {error && <div className="p-3 rounded-xl bg-red-500/10 border border-red-500/20 text-red-400 text-sm">{error}</div>}

        <form onSubmit={submit} className="bg-[#111C30] border border-white/[0.08] rounded-2xl p-5 md:p-7 space-y-5">
          <div className="flex items-center gap-3 pb-4 border-b border-white/[0.08]"><div className="w-10 h-10 rounded-xl bg-blue-500/10 text-blue-400 flex items-center justify-center"><BriefcaseBusiness size={20}/></div><div><h2 className="text-white font-semibold">Job details</h2><p className="text-gray-500 text-xs mt-1">{company?.name || "Company profile required"}</p></div></div>

          <div className="grid md:grid-cols-2 gap-4">
            <label className="space-y-2"><span className="text-gray-400 text-xs">Job title *</span><input required value={form.title} onChange={e => change("title", e.target.value)} className={field} placeholder="Frontend Developer"/></label>
            <label className="space-y-2"><span className="text-gray-400 text-xs">Listing type *</span><select value={form.type} onChange={e => change("type", e.target.value)} className={field}><option value="job">Job</option><option value="internship">Internship</option></select></label>
            <label className="space-y-2"><span className="text-gray-400 text-xs">Employment type *</span><select value={form.employmentType} onChange={e => change("employmentType", e.target.value)} className={field}><option value="full-time">Full-time</option><option value="part-time">Part-time</option><option value="contract">Contract</option><option value="remote">Remote</option></select></label>
            <label className="space-y-2"><span className="text-gray-400 text-xs">Work mode</span><select value={form.workMode} onChange={e => change("workMode", e.target.value)} className={field}><option value="onsite">On-site</option><option value="remote">Remote</option><option value="hybrid">Hybrid</option></select></label>
            <label className="space-y-2"><span className="text-gray-400 text-xs">Location *</span><input required value={form.location} onChange={e => change("location", e.target.value)} className={field} placeholder="Delhi, India"/></label>
            <label className="space-y-2"><span className="text-gray-400 text-xs">Experience</span><input value={form.experience} onChange={e => change("experience", e.target.value)} className={field} placeholder="0-2 years / Fresher"/></label>
            <label className="space-y-2"><span className="text-gray-400 text-xs">Minimum salary (₹)</span><input type="number" min="0" value={form.minSalary} onChange={e => change("minSalary", e.target.value)} className={field}/></label>
            <label className="space-y-2"><span className="text-gray-400 text-xs">Maximum salary (₹)</span><input type="number" min="0" value={form.maxSalary} onChange={e => change("maxSalary", e.target.value)} className={field}/></label>
            <label className="space-y-2"><span className="text-gray-400 text-xs">Application deadline *</span><input required type="date" min={new Date().toISOString().slice(0,10)} value={form.deadline} onChange={e => change("deadline", e.target.value)} className={field}/></label>
            <label className="space-y-2"><span className="text-gray-400 text-xs">Vacancies</span><input required type="number" min="1" value={form.vacancies} onChange={e => change("vacancies", e.target.value)} className={field}/></label>
          </div>

          <label className="block space-y-2"><span className="text-gray-400 text-xs">Required skills (comma separated)</span><input value={form.skills} onChange={e => change("skills", e.target.value)} className={field} placeholder="React, JavaScript, CSS"/></label>
          <label className="block space-y-2"><span className="text-gray-400 text-xs">Description *</span><textarea required rows={6} value={form.description} onChange={e => change("description", e.target.value)} className={`${field} resize-y`} placeholder="Describe the role, responsibilities and expectations..."/></label>
          <label className="block space-y-2"><span className="text-gray-400 text-xs">Qualifications</span><textarea rows={3} value={form.qualifications} onChange={e => change("qualifications", e.target.value)} className={`${field} resize-y`} placeholder="Education or qualification requirements..."/></label>
          <label className="block space-y-2"><span className="text-gray-400 text-xs">Listing status</span><select value={form.status} onChange={e => change("status", e.target.value)} className={field}><option value="active">Active</option><option value="draft">Draft</option></select></label>

          <div className="flex flex-wrap gap-3"><button disabled={saving || !company} className="bg-blue-600 hover:bg-blue-500 disabled:opacity-40 text-white rounded-xl px-5 py-3 text-sm font-semibold flex items-center gap-2"><Save size={16}/>{saving ? "Saving..." : id ? "Save changes" : "Publish listing"}</button><button type="button" onClick={() => navigate("/employer/jobs")} className="border border-white/10 text-gray-300 rounded-xl px-5 py-3 text-sm">Cancel</button></div>
        </form>
      </div>
    </DashboardLayout>
  )
}

export default JobForm