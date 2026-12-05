import { useEffect, useState } from "react"
import { Link } from "react-router-dom"
import { Plus, BriefcaseBusiness, Users, MapPin, CalendarDays, Pencil, XCircle, RefreshCw } from "lucide-react"
import DashboardLayout from "../../layouts/DashboardLayout"
import { getMyJobs, closeJob } from "../../api/employer"

function EmployerJobs() {
  const [jobs, setJobs] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState("")
  const [busy, setBusy] = useState("")

  const load = async () => {
    try {
      setLoading(true)
      setError("")
      const data = await getMyJobs()
      setJobs(data.jobs || [])
    } catch (err) {
      setError(err.response?.data?.message || "Unable to load your listings")
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => { load() }, [])

  const handleClose = async (job) => {
    if (!window.confirm(`Close "${job.title}"? Candidates will no longer be able to apply.`)) return
    try {
      setBusy(job._id)
      await closeJob(job._id)
      setJobs(current => current.map(item => item._id === job._id ? { ...item, status: "closed" } : item))
    } catch (err) {
      setError(err.response?.data?.message || "Unable to close this listing")
    } finally {
      setBusy("")
    }
  }

  return (
    <DashboardLayout role="recruiter">
      <div className="space-y-6">
        <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-4">
          <div>
            <p className="text-emerald-400 text-xs font-bold uppercase tracking-wider">Hiring workspace</p>
            <h1 className="text-white text-2xl md:text-3xl font-bold mt-2">My Job Listings</h1>
            <p className="text-gray-400 text-sm mt-2">Create and manage your open positions.</p>
          </div>
          <div className="flex gap-2">
            <button onClick={load} className="p-3 rounded-xl border border-white/10 text-gray-400 hover:text-white"><RefreshCw size={17}/></button>
            <Link to="/employer/jobs/new" className="bg-blue-600 hover:bg-blue-500 text-white rounded-xl px-4 py-3 text-sm font-semibold flex items-center gap-2"><Plus size={16}/>Post a job</Link>
          </div>
        </div>

        {error && <div className="p-3 rounded-xl bg-red-500/10 border border-red-500/20 text-red-400 text-sm">{error}</div>}
        {loading ? <div className="h-64 rounded-2xl bg-[#111C30] animate-pulse"/> : jobs.length === 0 ? (
          <div className="bg-[#111C30] border border-white/[0.08] rounded-2xl py-16 text-center">
            <BriefcaseBusiness size={34} className="mx-auto text-gray-600 mb-4"/>
            <h2 className="text-white font-semibold">No job listings yet</h2>
            <p className="text-gray-500 text-sm mt-2">Create your first opening to start receiving applications.</p>
            <Link to="/employer/jobs/new" className="inline-flex mt-5 bg-blue-600 text-white rounded-lg px-4 py-2.5 text-sm font-semibold">Post your first job</Link>
          </div>
        ) : (
          <div className="space-y-3">
            {jobs.map(job => (
              <article key={job._id} className="bg-[#111C30] border border-white/[0.08] rounded-2xl p-5 flex flex-col lg:flex-row lg:items-center gap-4">
                <div className="w-11 h-11 rounded-xl bg-blue-500/10 text-blue-400 flex items-center justify-center"><BriefcaseBusiness size={20}/></div>
                <div className="flex-1 min-w-0">
                  <h2 className="text-white font-semibold">{job.title}</h2>
                  <p className="text-gray-500 text-xs mt-1">{job.company?.name || "Company"} · {job.type} · {job.employmentType}</p>
                  <div className="flex flex-wrap gap-4 mt-3 text-xs text-gray-500">
                    <span className="flex items-center gap-1"><MapPin size={13}/>{job.location}</span>
                    <span className="flex items-center gap-1"><CalendarDays size={13}/>Deadline {new Date(job.deadline).toLocaleDateString("en-IN")}</span>
                  </div>
                </div>
                <span className={`self-start lg:self-center px-3 py-1.5 rounded-full text-xs capitalize ${job.status === "active" ? "bg-emerald-500/10 text-emerald-400" : job.status === "draft" ? "bg-amber-500/10 text-amber-400" : "bg-gray-500/10 text-gray-400"}`}>{job.status}</span>
                <div className="flex gap-2">
                  <Link to={`/employer/jobs/${job._id}/edit`} className="p-2.5 rounded-lg border border-white/10 text-gray-400 hover:text-blue-400" title="Edit"><Pencil size={16}/></Link>
                  <Link to={`/employer/applicants?job=${job._id}`} className="p-2.5 rounded-lg border border-white/10 text-gray-400 hover:text-blue-400" title="Applicants"><Users size={16}/></Link>
                  {job.status === "active" && <button onClick={() => handleClose(job)} disabled={busy === job._id} className="p-2.5 rounded-lg border border-white/10 text-gray-400 hover:text-red-400 disabled:opacity-40" title="Close listing"><XCircle size={16}/></button>}
                </div>
              </article>
            ))}
          </div>
        )}
      </div>
    </DashboardLayout>
  )
}

export default EmployerJobs