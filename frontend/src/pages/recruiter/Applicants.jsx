import { useEffect, useState } from "react"
import { useSearchParams } from "react-router-dom"
import { Users, FileText, MapPin, RefreshCw } from "lucide-react"
import DashboardLayout from "../../layouts/DashboardLayout"
import { getMyJobs, getApplicants, updateApplicantStatus } from "../../api/employer"

const statuses = ["pending", "reviewed", "shortlisted", "interview", "rejected", "accepted"]

function Applicants() {
  const [searchParams, setSearchParams] = useSearchParams()
  const [jobs, setJobs] = useState([])
  const [applications, setApplications] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState("")
  const [busy, setBusy] = useState("")

  const selectedJob = searchParams.get("job") || ""

  const loadJobs = async () => {
    try {
      const data = await getMyJobs()
      const list = data.jobs || []
      setJobs(list)
      const current = searchParams.get("job")
      if (!current && list.length) setSearchParams({ job: list[0]._id }, { replace: true })
      else if (current && !list.some(job => job._id === current)) setSearchParams(list.length ? { job: list[0]._id } : {}, { replace: true })
    } catch (err) {
      setError(err.response?.data?.message || "Unable to load your jobs")
    }
  }

  const loadApplicants = async (jobId) => {
    if (!jobId) {
      setApplications([])
      setLoading(false)
      return
    }
    try {
      setLoading(true)
      setError("")
      const data = await getApplicants(jobId)
      setApplications(data.applications || [])
    } catch (err) {
      setError(err.response?.data?.message || "Unable to load applicants")
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => { loadJobs() }, [])
  useEffect(() => { if (selectedJob) loadApplicants(selectedJob) }, [selectedJob])

  const changeStatus = async (applicationId, status) => {
    try {
      setBusy(applicationId)
      await updateApplicantStatus(applicationId, { status })
      setApplications(current => current.map(item => item._id === applicationId ? { ...item, status } : item))
    } catch (err) {
      setError(err.response?.data?.message || "Unable to update applicant status")
    } finally {
      setBusy("")
    }
  }

  return (
    <DashboardLayout role="recruiter">
      <div className="space-y-6">
        <div>
          <p className="text-emerald-400 text-xs font-bold uppercase tracking-wider">Recruitment</p>
          <h1 className="text-white text-2xl md:text-3xl font-bold mt-2">Applicants</h1>
          <p className="text-gray-400 text-sm mt-2">Review candidates and update their application progress.</p>
        </div>

        <div className="bg-[#111C30] border border-white/[0.08] rounded-2xl p-4 flex flex-col sm:flex-row sm:items-center gap-3">
          <label className="text-gray-400 text-xs">Select job listing</label>
          <select value={selectedJob} onChange={e => setSearchParams(e.target.value ? { job: e.target.value } : {})} className="flex-1 bg-[#0B1220] border border-white/10 rounded-xl px-4 py-3 text-white text-sm outline-none focus:border-blue-500">
            <option value="">Choose a job</option>
            {jobs.map(job => <option key={job._id} value={job._id}>{job.title}</option>)}
          </select>
          <button onClick={() => loadApplicants(selectedJob)} className="p-3 border border-white/10 rounded-xl text-gray-400 hover:text-white"><RefreshCw size={16}/></button>
        </div>

        {error && <div className="p-3 rounded-xl bg-red-500/10 border border-red-500/20 text-red-400 text-sm">{error}</div>}
        {loading ? <div className="h-64 rounded-2xl bg-[#111C30] animate-pulse"/> : !selectedJob ? (
          <div className="bg-[#111C30] rounded-2xl p-12 text-center text-gray-400">Post a job to start receiving applicants.</div>
        ) : applications.length === 0 ? (
          <div className="bg-[#111C30] border border-white/[0.08] rounded-2xl py-16 text-center"><Users size={34} className="mx-auto text-gray-600 mb-4"/><h2 className="text-white font-semibold">No applicants yet</h2><p className="text-gray-500 text-sm mt-2">Applications for this listing will appear here.</p></div>
        ) : (
          <div className="space-y-3">
            {applications.map(application => (
              <article key={application._id} className="bg-[#111C30] border border-white/[0.08] rounded-2xl p-5 flex flex-col lg:flex-row lg:items-center gap-4">
                <div className="w-11 h-11 rounded-full bg-blue-500/10 text-blue-400 flex items-center justify-center font-bold">{application.candidate?.name?.slice(0,1)?.toUpperCase() || "C"}</div>
                <div className="flex-1 min-w-0">
                  <h2 className="text-white font-semibold">{application.candidate?.name || "Candidate"}</h2>
                  <p className="text-gray-400 text-xs mt-1">{application.candidate?.email}</p>
                  <p className="text-gray-500 text-xs mt-2">Applied {application.appliedAt ? new Date(application.appliedAt).toLocaleDateString("en-IN") : "recently"}</p>
                  {application.coverLetter && <p className="text-gray-400 text-xs mt-3 line-clamp-2">{application.coverLetter}</p>}
                </div>
                {application.resume && <a href={`http://localhost:5000${application.resume}`} target="_blank" rel="noreferrer" className="text-blue-400 text-xs flex items-center gap-2"><FileText size={15}/>View resume</a>}
                <select value={application.status} disabled={busy === application._id} onChange={e => changeStatus(application._id, e.target.value)} className="bg-[#0B1220] border border-white/10 rounded-lg px-3 py-2 text-sm text-gray-200 capitalize outline-none">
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

export default Applicants
