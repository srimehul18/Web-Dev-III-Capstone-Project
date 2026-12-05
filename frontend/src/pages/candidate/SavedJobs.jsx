import { useEffect, useState } from "react"
import { Link } from "react-router-dom"
import { Bookmark, BookmarkX, MapPin, Building2, IndianRupee, BriefcaseBusiness, ArrowRight } from "lucide-react"
import DashboardLayout from "../../layouts/DashboardLayout"
import { getSavedJobs, removeSavedJob } from "../../api/candidate"

const salaryText = (salary) => {
  if (!salary || (!salary.min && !salary.max)) return "Salary not specified"
  const money = n => `₹${Number(n).toLocaleString("en-IN")}`
  return salary.min && salary.max ? `${money(salary.min)} - ${money(salary.max)}` : salary.max ? `Up to ${money(salary.max)}` : `From ${money(salary.min)}`
}

function SavedJobs() {
  const [jobs, setJobs] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState("")
  const [removing, setRemoving] = useState("")

  const loadJobs = async () => {
    try {
      setLoading(true)
      setError("")
      const data = await getSavedJobs()
      setJobs(data.jobs || [])
    } catch (err) {
      setError(err.response?.data?.message || "Could not load saved jobs")
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    loadJobs()
  }, [])

  const handleRemove = async (id) => {
    try {
      setRemoving(id)
      await removeSavedJob(id)
      setJobs(current => current.filter(job => job._id !== id))
    } catch (err) {
      setError(err.response?.data?.message || "Could not remove saved job")
    } finally {
      setRemoving("")
    }
  }

  return (
    <DashboardLayout role="candidate">
      <div className="space-y-6">
        <div>
          <p className="text-blue-400 text-xs font-bold uppercase tracking-wider">Your shortlist</p>
          <h1 className="text-white text-2xl md:text-3xl font-bold mt-2">Saved Jobs</h1>
          <p className="text-gray-400 text-sm mt-2">Opportunities you've bookmarked for later.</p>
        </div>

        {error && <div className="p-4 rounded-xl bg-red-500/10 border border-red-500/20 text-red-400 text-sm">{error}</div>}

        {loading ? (
          <div className="grid md:grid-cols-2 xl:grid-cols-3 gap-5">{[1, 2, 3].map(n => <div key={n} className="h-56 rounded-2xl bg-[#111C30] animate-pulse" />)}</div>
        ) : jobs.length === 0 ? (
          <div className="bg-[#111C30] border border-white/[0.08] rounded-2xl py-16 text-center">
            <Bookmark size={34} className="mx-auto text-gray-600 mb-4" />
            <h2 className="text-white font-semibold">No saved jobs yet</h2>
            <p className="text-gray-500 text-sm mt-2">Save interesting opportunities to find them here.</p>
            <Link to="/candidate/jobs" className="inline-flex items-center gap-2 mt-5 text-blue-400 text-sm font-semibold">Explore jobs <ArrowRight size={15} /></Link>
          </div>
        ) : (
          <div className="grid md:grid-cols-2 xl:grid-cols-3 gap-5">
            {jobs.map(job => (
              <article key={job._id} className="bg-[#111C30] border border-white/[0.08] rounded-2xl p-5 flex flex-col">
                <div className="flex justify-between items-start">
                  <div className="w-11 h-11 rounded-xl bg-[#1B2A42] flex items-center justify-center overflow-hidden">
                    {job.company?.logo ? <img src={job.company.logo} alt="" className="w-full h-full object-cover" /> : <Building2 size={20} className="text-blue-400" />}
                  </div>
                  <button onClick={() => handleRemove(job._id)} disabled={removing === job._id} className="p-2 rounded-lg text-gray-500 hover:text-red-400 hover:bg-red-500/10 disabled:opacity-40" aria-label="Remove saved job">
                    <BookmarkX size={18} />
                  </button>
                </div>
                <h2 className="text-white font-semibold mt-4">{job.title}</h2>
                <p className="text-gray-400 text-xs mt-1">{job.company?.name || "Company"}</p>
                <div className="space-y-2 mt-5 text-xs text-gray-400">
                  <p className="flex items-center gap-2"><MapPin size={14} />{job.location}</p>
                  <p className="flex items-center gap-2"><BriefcaseBusiness size={14} />{job.employmentType} · {job.workMode}</p>
                  <p className="flex items-center gap-2"><IndianRupee size={14} />{salaryText(job.salary)}</p>
                </div>
                <Link to="/candidate/jobs" className="mt-auto pt-5 text-blue-400 text-sm font-semibold inline-flex items-center gap-2">View opportunities <ArrowRight size={15} /></Link>
              </article>
            ))}
          </div>
        )}
      </div>
    </DashboardLayout>
  )
}

export default SavedJobs
