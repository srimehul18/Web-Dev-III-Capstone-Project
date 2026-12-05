
import { useEffect, useState } from "react"
import {
  FileText,
  MapPin,
  CalendarDays,
  Building2,
  RefreshCw,
  Clock3
} from "lucide-react"
import DashboardLayout from "../../layouts/DashboardLayout"
import { getMyApplications } from "../../api/candidate"

const statusStyles = {
  pending: "bg-amber-500/10 text-amber-400 border-amber-500/20",
  reviewed: "bg-blue-500/10 text-blue-400 border-blue-500/20",
  shortlisted: "bg-emerald-500/10 text-emerald-400 border-emerald-500/20",
  interview: "bg-violet-500/10 text-violet-400 border-violet-500/20",
  rejected: "bg-red-500/10 text-red-400 border-red-500/20",
  accepted: "bg-emerald-500/10 text-emerald-400 border-emerald-500/20"
}

const formatDate = (date) => date
  ? new Date(date).toLocaleDateString("en-IN", {
      day: "numeric",
      month: "short",
      year: "numeric"
    })
  : "—"

const formatInterviewTime = (time) => {
  if (!time || !/^([01]\d|2[0-3]):[0-5]\d$/.test(time)) {
    return time || "—"
  }

  const [hours, minutes] = time.split(":").map(Number)
  const period = hours >= 12 ? "PM" : "AM"
  const displayHour = hours % 12 || 12

  return `${String(displayHour).padStart(2, "0")}:${String(minutes).padStart(2, "0")} ${period}`
}

function Applications() {
  const [applications, setApplications] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState("")

  const loadApplications = async () => {
    try {
      setLoading(true)
      setError("")
      const data = await getMyApplications()
      setApplications(data.applications || [])
    } catch (err) {
      setError(err.response?.data?.message || "Could not load applications")
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    loadApplications()
  }, [])

  return (
    <DashboardLayout role="candidate">
      <div className="space-y-6">

        <div className="flex items-end justify-between gap-4">
          <div>
            <p className="text-blue-400 text-xs font-bold uppercase tracking-wider">
              Career activity
            </p>
            <h1 className="text-white text-2xl md:text-3xl font-bold mt-2">
              My Applications
            </h1>
            <p className="text-gray-400 text-sm mt-2">
              Track the progress of your submitted applications.
            </p>
          </div>

          <button
            onClick={loadApplications}
            disabled={loading}
            className="p-3 rounded-xl border border-white/10 text-gray-400 hover:text-white hover:bg-white/5 transition disabled:opacity-50"
            aria-label="Refresh"
          >
            <RefreshCw size={17} className={loading ? "animate-spin" : ""} />
          </button>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
          {[
            ["Total", applications.length],
            ["Pending", applications.filter(a => a.status === "pending").length],
            ["Shortlisted", applications.filter(a => a.status === "shortlisted").length],
            ["Interview", applications.filter(a => a.status === "interview").length]
          ].map(([label, value]) => (
            <div
              key={label}
              className="bg-[#111C30] border border-white/[0.08] rounded-xl p-4"
            >
              <p className="text-gray-500 text-xs">{label}</p>
              <p className="text-white text-2xl font-bold mt-2">{value}</p>
            </div>
          ))}
        </div>

        {error && (
          <div className="p-4 rounded-xl bg-red-500/10 border border-red-500/20 text-red-400 text-sm">
            {error}
          </div>
        )}

        {loading ? (
          <div className="space-y-3">
            {[1, 2, 3].map(n => (
              <div
                key={n}
                className="h-32 rounded-xl bg-[#111C30] animate-pulse"
              />
            ))}
          </div>
        ) : applications.length === 0 ? (
          <div className="bg-[#111C30] border border-white/[0.08] rounded-2xl py-16 text-center">
            <FileText size={34} className="mx-auto text-gray-600 mb-4" />
            <h2 className="text-white font-semibold">No applications yet</h2>
            <p className="text-gray-500 text-sm mt-2">
              When you apply for a job, it will appear here.
            </p>
          </div>
        ) : (
          <div className="space-y-4">
            {applications.map(application => {
              const job = application.job
              const company = job?.company
              const interview = application.interviewDetails
              const hasInterview = application.status === "interview" && interview?.date

              return (
                <article
                  key={application._id}
                  className="bg-[#111C30] border border-white/[0.08] rounded-2xl p-5 md:p-6 flex flex-col lg:flex-row lg:items-center gap-5"
                >
                  <div className="flex flex-1 min-w-0 items-start gap-4">
                    <div className="w-14 h-14 rounded-xl bg-[#1B2A42] border border-white/[0.06] flex items-center justify-center shrink-0 overflow-hidden">
                      {company?.logo ? (
                        <img
                          src={company.logo}
                          alt={`${company.name || "Company"} logo`}
                          className="w-full h-full object-cover"
                          onError={e => {
                            e.currentTarget.style.display = "none"
                          }}
                        />
                      ) : (
                        <span className="text-blue-400 font-bold text-lg">
                          {company?.name?.charAt(0)?.toUpperCase() || <Building2 size={21} />}
                        </span>
                      )}
                    </div>

                    <div className="flex-1 min-w-0">
                      <h2 className="text-white font-semibold text-base">
                        {job?.title || "Job no longer available"}
                      </h2>

                      <p className="text-gray-400 text-sm mt-1">
                        {company?.name || "Company"}
                      </p>

                      <div className="flex flex-wrap gap-x-4 gap-y-2 mt-3 text-xs text-gray-500">
                        {job?.location && (
                          <span className="flex items-center gap-1">
                            <MapPin size={13} />
                            {job.location}
                          </span>
                        )}

                        <span className="flex items-center gap-1">
                          <CalendarDays size={13} />
                          Applied {formatDate(application.appliedAt || application.createdAt)}
                        </span>
                      </div>

                      <div className="mt-4">
                        <span
                          className={`inline-flex border rounded-full px-3 py-1.5 text-xs font-semibold capitalize ${
                            statusStyles[application.status] || statusStyles.pending
                          }`}
                        >
                          {application.status}
                        </span>
                      </div>
                    </div>
                  </div>

                  {hasInterview && (
                    <div className="w-full lg:w-[300px] shrink-0 rounded-xl border border-purple-500/20 bg-purple-500/[0.07] p-4">
                      <div className="flex items-center gap-2 mb-4">
                        <CalendarDays size={17} className="text-purple-400" />
                        <h3 className="text-sm font-semibold text-purple-300">
                          Interview scheduled
                        </h3>
                      </div>

                      <div className="space-y-3 text-xs text-gray-300">
                        <div className="flex items-center gap-3">
                          <CalendarDays size={14} className="text-gray-500 shrink-0" />
                          <span>
                            {new Date(`${interview.date}T00:00:00`).toLocaleDateString("en-IN", {
                              day: "numeric",
                              month: "long",
                              year: "numeric"
                            })}
                          </span>
                        </div>

                        <div className="flex items-center gap-3">
                          <Clock3 size={14} className="text-gray-500 shrink-0" />
                          <span>{formatInterviewTime(interview.time)}</span>
                        </div>

                        <div className="flex items-start gap-3">
                          <MapPin size={14} className="text-gray-500 shrink-0 mt-0.5" />
                          <span className="break-words">{interview.venue}</span>
                        </div>
                      </div>
                    </div>
                  )}
                </article>
              )
            })}
          </div>
        )}
      </div>
    </DashboardLayout>
  )
}

export default Applications
