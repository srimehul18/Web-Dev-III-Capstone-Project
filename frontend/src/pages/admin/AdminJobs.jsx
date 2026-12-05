import { useEffect, useState } from "react"
import { BriefcaseBusiness, MapPin, Building2, RefreshCw } from "lucide-react"
import DashboardLayout from "../../layouts/DashboardLayout"
import { getAdminJobs, updateAdminJobStatus } from "../../api/admin"

const statuses = ["draft", "active", "closed"]

function AdminJobs() {
  const [jobs, setJobs] = useState([])
  const [filter, setFilter] = useState("all")
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState("")
  const [busy, setBusy] = useState("")

  const loadJobs = async () => {
    try {
      setLoading(true)
      setError("")
      const data = await getAdminJobs()
      setJobs(data.jobs || [])
    } catch (err) {
      setError(err.response?.data?.message || "Unable to load job listings")
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    loadJobs()
  }, [])

  const changeStatus = async (job, status) => {
    try {
      setBusy(job._id)
      setError("")
      const data = await updateAdminJobStatus(job._id, status)
      setJobs(current => current.map(item => item._id === job._id ? data.job : item))
    } catch (err) {
      setError(err.response?.data?.message || "Unable to update job status")
    } finally {
      setBusy("")
    }
  }

  const visibleJobs = jobs.filter(job => filter === "all" || job.status === filter)

  return (
    <DashboardLayout role="admin">
      <div className="space-y-6">
        <div className="flex items-end justify-between gap-4">
          <div>
            <p className="text-purple-400 text-xs font-bold uppercase tracking-wider">Platform administration</p>
            <h1 className="text-white text-2xl md:text-3xl font-bold mt-2">Job Listings</h1>
            <p className="text-gray-400 text-sm mt-2">Monitor job postings across the platform.</p>
          </div>
          <button onClick={loadJobs} className="p-3 rounded-xl border border-white/10 text-gray-400 hover:text-white"><RefreshCw size={17} /></button>
        </div>

        <div className="flex flex-wrap gap-2">
          {[
            ["all", `All (${jobs.length})`],
            ["active", `Active (${jobs.filter(j => j.status === "active").length})`],
            ["draft", `Draft (${jobs.filter(j => j.status === "draft").length})`],
            ["closed", `Closed (${jobs.filter(j => j.status === "closed").length})`]
          ].map(([value, label]) => (
            <button key={value} onClick={() => setFilter(value)} className={`px-4 py-2 rounded-xl text-xs font-medium border ${filter === value ? "bg-purple-500/15 text-purple-400 border-purple-500/30" : "bg-[#111C30] text-gray-400 border-white/[0.08]"}`}>
              {label}
            </button>
          ))}
        </div>

        {error && <div className="p-3 rounded-xl bg-red-500/10 border border-red-500/20 text-red-400 text-sm">{error}</div>}

        {loading ? <div className="h-64 rounded-2xl bg-[#111C30] animate-pulse" /> : visibleJobs.length === 0 ? (
          <div className="bg-[#111C30] border border-white/[0.08] rounded-2xl p-12 text-center">
            <BriefcaseBusiness size={34} className="mx-auto text-gray-600 mb-4" />
            <h2 className="text-white font-semibold">No job listings found</h2>
            <p className="text-gray-500 text-sm mt-2">Listings will appear here when employers post jobs.</p>
          </div>
        ) : (
          <div className="space-y-3">
            {visibleJobs.map(job => (
              <article key={job._id} className="bg-[#111C30] border border-white/[0.08] rounded-2xl p-5 flex flex-col lg:flex-row lg:items-center gap-4">
                <div className="w-11 h-11 rounded-xl bg-purple-500/10 text-purple-400 flex items-center justify-center shrink-0"><BriefcaseBusiness size={20} /></div>
                <div className="flex-1 min-w-0">
                  <h2 className="text-white font-semibold">{job.title}</h2>
                  <p className="text-gray-400 text-xs mt-1">{job.company?.name || "Company"} · {job.type} · {job.employmentType}</p>
                  <div className="flex flex-wrap gap-4 mt-3 text-xs text-gray-500">
                    <span className="flex items-center gap-1"><MapPin size={13} />{job.location}</span>
                    <span className="flex items-center gap-1"><Building2 size={13} />Posted by {job.postedBy?.name || "Employer"}</span>
                    <span>Posted {new Date(job.createdAt).toLocaleDateString("en-IN")}</span>
                  </div>
                </div>
                <span className={`self-start lg:self-center px-3 py-1.5 rounded-full text-xs capitalize ${job.status === "active" ? "bg-emerald-500/10 text-emerald-400" : job.status === "draft" ? "bg-amber-500/10 text-amber-400" : "bg-gray-500/10 text-gray-400"}`}>
                  {job.status}
                </span>
                <select value={job.status} disabled={busy === job._id} onChange={e => changeStatus(job, e.target.value)} className="bg-[#0B1220] border border-white/10 rounded-lg px-3 py-2 text-sm text-gray-200 capitalize outline-none disabled:opacity-40">
                  {statuses.map(status => <option key={status} value={status}>{status}</option>)}
                </select>
              </article>
            ))}
          </div>
        )}
      </div>
    </DashboardLayout>
  )
}

export default AdminJobs