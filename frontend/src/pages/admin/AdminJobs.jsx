
import { useEffect, useState } from "react"
import {
  BriefcaseBusiness,
  MapPin,
  Building2,
  RefreshCw,
  Flag,
  CheckCircle2,
  XCircle
} from "lucide-react"
import DashboardLayout from "../../layouts/DashboardLayout"
import {
  getAdminJobs,
  updateAdminJobStatus,
  getAdminJobReports,
  updateAdminJobReport
} from "../../api/admin"

const statuses = ["draft", "active", "closed"]

const reasonLabels = {
  fake_listing: "Fake listing",
  misleading_information: "Misleading information",
  scam_or_fraud: "Scam or fraud",
  inappropriate_content: "Inappropriate content",
  other: "Other"
}

function AdminJobs() {
  const [jobs, setJobs] = useState([])
  const [reports, setReports] = useState([])
  const [filter, setFilter] = useState("all")
  const [reportFilter, setReportFilter] = useState("pending")
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState("")
  const [busy, setBusy] = useState("")

  const loadData = async () => {
    try {
      setLoading(true)
      setError("")

      const [jobData, reportData] = await Promise.all([
        getAdminJobs(),
        getAdminJobReports()
      ])

      setJobs(jobData.jobs || [])
      setReports(reportData.reports || [])
    } catch (err) {
      setError(err.response?.data?.message || "Unable to load admin data")
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    loadData()
  }, [])

  const changeStatus = async (job, status) => {
    try {
      setBusy(job._id)
      setError("")

      const data = await updateAdminJobStatus(job._id, status)

      setJobs(current =>
        current.map(item => item._id === job._id ? data.job : item)
      )
    } catch (err) {
      setError(err.response?.data?.message || "Unable to update job status")
    } finally {
      setBusy("")
    }
  }

  const reviewReport = async (report, status, action = "none") => {
    try {
      setBusy(report._id)
      setError("")

      const adminNote = window.prompt("Optional internal admin note:") || ""

      const data = await updateAdminJobReport(report._id, {
        status,
        action,
        adminNote
      })

      setReports(current =>
        current.map(item => item._id === report._id ? data.report : item)
      )

      if (action === "close_job" && data.report?.job) {
        setJobs(current =>
          current.map(job =>
            job._id === data.report.job._id
              ? { ...job, status: data.report.job.status }
              : job
          )
        )
      }
    } catch (err) {
      setError(err.response?.data?.message || "Unable to review report")
    } finally {
      setBusy("")
    }
  }

  const visibleJobs = jobs.filter(
    job => filter === "all" || job.status === filter
  )

  const visibleReports = reports.filter(
    report => reportFilter === "all" || report.status === reportFilter
  )

  return (
    <DashboardLayout role="admin">
      <div className="space-y-8">
        <section className="space-y-5">
          <div className="flex items-end justify-between gap-4">
            <div>
              <p className="text-purple-400 text-xs font-bold uppercase tracking-wider">
                Platform administration
              </p>
              <h1 className="text-white text-2xl md:text-3xl font-bold mt-2">
                Job Listings
              </h1>
              <p className="text-gray-400 text-sm mt-2">
                Monitor listings and review reports submitted by candidates.
              </p>
            </div>

            <button
              onClick={loadData}
              className="p-3 rounded-xl border border-white/10 text-gray-400 hover:text-white"
              aria-label="Refresh listings and reports"
            >
              <RefreshCw size={17} />
            </button>
          </div>

          <div className="flex flex-wrap gap-2">
            {[
              ["all", `All (${jobs.length})`],
              ["active", `Active (${jobs.filter(j => j.status === "active").length})`],
              ["draft", `Draft (${jobs.filter(j => j.status === "draft").length})`],
              ["closed", `Closed (${jobs.filter(j => j.status === "closed").length})`]
            ].map(([value, label]) => (
              <button
                key={value}
                onClick={() => setFilter(value)}
                className={`px-4 py-2 rounded-xl text-xs font-medium border ${
                  filter === value
                    ? "bg-purple-500/15 text-purple-400 border-purple-500/30"
                    : "bg-[#111C30] text-gray-400 border-white/[0.08]"
                }`}
              >
                {label}
              </button>
            ))}
          </div>

          {error && (
            <div className="p-3 rounded-xl bg-red-500/10 border border-red-500/20 text-red-400 text-sm">
              {error}
            </div>
          )}

          {loading ? (
            <div className="h-64 rounded-2xl bg-[#111C30] animate-pulse" />
          ) : visibleJobs.length === 0 ? (
            <div className="bg-[#111C30] border border-white/[0.08] rounded-2xl p-10 text-center">
              <BriefcaseBusiness size={32} className="mx-auto text-gray-600 mb-3" />
              <p className="text-white font-semibold">No job listings found</p>
            </div>
          ) : (
            <div className="space-y-3">
              {visibleJobs.map(job => (
                <article
                  key={job._id}
                  className="bg-[#111C30] border border-white/[0.08] rounded-2xl p-5 flex flex-col lg:flex-row lg:items-center gap-4"
                >
                  <div className="w-11 h-11 rounded-xl bg-purple-500/10 text-purple-400 flex items-center justify-center shrink-0">
                    <BriefcaseBusiness size={20} />
                  </div>

                  <div className="flex-1 min-w-0">
                    <h2 className="text-white font-semibold">{job.title}</h2>
                    <p className="text-gray-400 text-xs mt-1">
                      {job.company?.name || "Company"} · {job.type} · {job.employmentType}
                    </p>

                    <div className="flex flex-wrap gap-4 mt-3 text-xs text-gray-500">
                      <span className="flex items-center gap-1">
                        <MapPin size={13} />{job.location}
                      </span>
                      <span className="flex items-center gap-1">
                        <Building2 size={13} />
                        Posted by {job.postedBy?.name || "Employer"}
                      </span>
                      <span>
                        Posted {new Date(job.createdAt).toLocaleDateString("en-IN")}
                      </span>
                    </div>
                  </div>

                  <span className={`self-start lg:self-center px-3 py-1.5 rounded-full text-xs capitalize ${
                    job.status === "active"
                      ? "bg-emerald-500/10 text-emerald-400"
                      : job.status === "draft"
                        ? "bg-amber-500/10 text-amber-400"
                        : "bg-gray-500/10 text-gray-400"
                  }`}>
                    {job.status}
                  </span>

                  <select
                    value={job.status}
                    disabled={busy === job._id}
                    onChange={e => changeStatus(job, e.target.value)}
                    className="bg-[#0B1220] border border-white/10 rounded-lg px-3 py-2 text-sm text-gray-200 capitalize outline-none disabled:opacity-40"
                  >
                    {statuses.map(status => (
                      <option key={status} value={status}>{status}</option>
                    ))}
                  </select>
                </article>
              ))}
            </div>
          )}
        </section>

        <section className="space-y-5">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-red-500/10 text-red-400 flex items-center justify-center">
              <Flag size={19} />
            </div>
            <div>
              <h2 className="text-white text-xl font-bold">Reported Listings</h2>
              <p className="text-gray-400 text-sm">
                Review candidate reports and take moderation action.
              </p>
            </div>
          </div>

          <div className="flex flex-wrap gap-2">
            {[
              ["pending", `Pending (${reports.filter(r => r.status === "pending").length})`],
              ["reviewed", `Reviewed (${reports.filter(r => r.status === "reviewed").length})`],
              ["dismissed", `Dismissed (${reports.filter(r => r.status === "dismissed").length})`],
              ["all", `All (${reports.length})`]
            ].map(([value, label]) => (
              <button
                key={value}
                onClick={() => setReportFilter(value)}
                className={`px-4 py-2 rounded-xl text-xs font-medium border ${
                  reportFilter === value
                    ? "bg-red-500/10 text-red-400 border-red-500/30"
                    : "bg-[#111C30] text-gray-400 border-white/[0.08]"
                }`}
              >
                {label}
              </button>
            ))}
          </div>

          {loading ? (
            <div className="h-40 rounded-2xl bg-[#111C30] animate-pulse" />
          ) : visibleReports.length === 0 ? (
            <div className="bg-[#111C30] border border-white/[0.08] rounded-2xl p-10 text-center">
              <CheckCircle2 size={30} className="mx-auto text-emerald-400 mb-3" />
              <p className="text-white font-semibold">No reports in this category</p>
              <p className="text-gray-500 text-sm mt-1">
                New candidate reports will appear here.
              </p>
            </div>
          ) : (
            <div className="space-y-3">
              {visibleReports.map(report => (
                <article
                  key={report._id}
                  className="bg-[#111C30] border border-white/[0.08] rounded-2xl p-5 space-y-4"
                >
                  <div className="flex flex-col md:flex-row md:items-start md:justify-between gap-3">
                    <div>
                      <h3 className="text-white font-semibold">
                        {report.job?.title || "Listing no longer available"}
                      </h3>
                      <p className="text-gray-400 text-xs mt-1">
                        {report.job?.company?.name || "Company"} · Reported by {report.reporter?.name || "Candidate"}
                      </p>
                      <p className="text-gray-500 text-xs mt-1">
                        {report.reporter?.email || ""} · {new Date(report.createdAt).toLocaleString("en-IN")}
                      </p>
                    </div>

                    <span className={`px-3 py-1.5 rounded-full text-xs capitalize self-start ${
                      report.status === "pending"
                        ? "bg-amber-500/10 text-amber-400"
                        : report.status === "reviewed"
                          ? "bg-emerald-500/10 text-emerald-400"
                          : "bg-gray-500/10 text-gray-400"
                    }`}>
                      {report.status}
                    </span>
                  </div>

                  <div className="bg-[#0B1220] rounded-xl p-4">
                    <p className="text-red-400 text-xs font-semibold">
                      {reasonLabels[report.reason] || report.reason}
                    </p>
                    <p className="text-gray-300 text-sm mt-2 whitespace-pre-wrap">
                      {report.details || "No additional details provided."}
                    </p>
                  </div>

                  {report.adminNote && (
                    <p className="text-gray-500 text-xs">
                      Admin note: {report.adminNote}
                    </p>
                  )}

                  {report.status === "pending" && (
                    <div className="flex flex-wrap gap-2">
                      <button
                        disabled={busy === report._id}
                        onClick={() => reviewReport(report, "reviewed", "close_job")}
                        className="px-4 py-2 rounded-lg bg-red-500/10 border border-red-500/20 text-red-400 text-xs font-semibold hover:bg-red-500/20 disabled:opacity-40"
                      >
                        Close listing
                      </button>

                      <button
                        disabled={busy === report._id}
                        onClick={() => reviewReport(report, "reviewed", "none")}
                        className="px-4 py-2 rounded-lg bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 text-xs font-semibold hover:bg-emerald-500/20 disabled:opacity-40 flex items-center gap-2"
                      >
                        <CheckCircle2 size={14} />
                        Mark reviewed
                      </button>

                      <button
                        disabled={busy === report._id}
                        onClick={() => reviewReport(report, "dismissed", "none")}
                        className="px-4 py-2 rounded-lg border border-white/10 text-gray-400 text-xs font-semibold hover:text-white disabled:opacity-40 flex items-center gap-2"
                      >
                        <XCircle size={14} />
                        Dismiss
                      </button>
                    </div>
                  )}
                </article>
              ))}
            </div>
          )}
        </section>
      </div>
    </DashboardLayout>
  )
}

export default AdminJobs
