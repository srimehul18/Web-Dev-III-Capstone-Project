
import { useEffect, useMemo, useState } from "react"
import { useSearchParams } from "react-router-dom"
import {
  Users, FileText, MapPin, RefreshCw, BriefcaseBusiness,
  CalendarDays, Clock3, CheckCircle2, XCircle, Eye,
  GraduationCap, Sparkles, ChevronDown
} from "lucide-react"
import DashboardLayout from "../../layouts/DashboardLayout"
import { getMyJobs, getApplicants, updateApplicantStatus } from "../../api/employer"

const statuses = ["pending", "reviewed", "shortlisted", "interview", "rejected", "accepted"]

const statusDetails = {
  pending: { label: "Applied", color: "text-blue-400", bg: "bg-blue-500/10 border-blue-500/20" },
  reviewed: { label: "Reviewed", color: "text-gray-300", bg: "bg-gray-500/10 border-gray-500/20" },
  shortlisted: { label: "Shortlisted", color: "text-emerald-400", bg: "bg-emerald-500/10 border-emerald-500/20" },
  interview: { label: "Interview", color: "text-purple-400", bg: "bg-purple-500/10 border-purple-500/20" },
  rejected: { label: "Rejected", color: "text-red-400", bg: "bg-red-500/10 border-red-500/20" },
  accepted: { label: "Selected", color: "text-emerald-300", bg: "bg-emerald-500/10 border-emerald-500/20" }
}

const filters = [
  { label: "All applicants", value: "all", statuses: statuses },
  { label: "Applied", value: "pending", statuses: ["pending"] },
  { label: "Reviewed", value: "reviewed", statuses: ["reviewed"] },
  { label: "Shortlisted", value: "shortlisted", statuses: ["shortlisted"] },
  { label: "Interview", value: "interview", statuses: ["interview"] },
  { label: "Selected", value: "accepted", statuses: ["accepted"] },
  { label: "Rejected", value: "rejected", statuses: ["rejected"] }
]

function Applicants() {
  const [searchParams, setSearchParams] = useSearchParams()
  const [jobs, setJobs] = useState([])
  const [applications, setApplications] = useState([])
  const [activeFilter, setActiveFilter] = useState("all")
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState("")
  const [busy, setBusy] = useState("")

  const selectedJob = searchParams.get("job") || ""
  const currentJob = jobs.find(job => job._id === selectedJob)

  const loadJobs = async () => {
    try {
      const data = await getMyJobs()
      const list = data.jobs || []
      setJobs(list)

      const current = searchParams.get("job")

      if (!current && list.length) {
        setSearchParams({ job: list[0]._id }, { replace: true })
      } else if (current && !list.some(job => job._id === current)) {
        setSearchParams(list.length ? { job: list[0]._id } : {}, { replace: true })
      }

      if (!list.length) setLoading(false)
    } catch (err) {
      setError(err.response?.data?.message || "Unable to load your jobs")
      setLoading(false)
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

  useEffect(() => {
    loadJobs()
  }, [])

  useEffect(() => {
    if (selectedJob) loadApplicants(selectedJob)
  }, [selectedJob])

  const changeStatus = async (applicationId, status) => {
    try {
      setBusy(applicationId)
      setError("")

      await updateApplicantStatus(applicationId, { status })

      setApplications(current =>
        current.map(item =>
          item._id === applicationId ? { ...item, status } : item
        )
      )
    } catch (err) {
      setError(err.response?.data?.message || "Unable to update applicant status")
    } finally {
      setBusy("")
    }
  }

  const filteredApplications = useMemo(() => {
    const filter = filters.find(item => item.value === activeFilter)
    if (!filter || activeFilter === "all") return applications

    return applications.filter(application =>
      filter.statuses.includes(application.status)
    )
  }, [applications, activeFilter])

  const getCount = (filter) => {
    if (filter.value === "all") return applications.length

    return applications.filter(application =>
      filter.statuses.includes(application.status)
    ).length
  }

  const formatDate = (date) => {
    if (!date) return "Recently"
    return new Date(date).toLocaleDateString("en-IN", {
      day: "numeric",
      month: "short",
      year: "numeric"
    })
  }

  const getResumeUrl = (resume) => {
    if (!resume) return ""
    if (resume.startsWith("http")) return resume
    return `http://localhost:5000${resume}`
  }

  const calculateSkillMatch = (candidateSkills = [], requiredSkills = []) => {
    if (!requiredSkills.length || !candidateSkills.length) return null

    const candidateSet = new Set(
      candidateSkills.map(skill => skill.trim().toLowerCase())
    )

    const matched = requiredSkills.filter(skill =>
      candidateSet.has(skill.trim().toLowerCase())
    )

    return Math.round((matched.length / requiredSkills.length) * 100)
  }

  return (
    <DashboardLayout role="recruiter">
      <div className="space-y-7">

        <div className="flex flex-col gap-5 lg:flex-row lg:items-end lg:justify-between">
          <div>
            <p className="text-emerald-400 text-xs font-bold uppercase tracking-[0.18em]">
              Recruitment
            </p>

            <h1 className="text-white text-2xl md:text-3xl font-bold mt-2">
              {currentJob ? `Applicants for ${currentJob.title}` : "Applicants"}
            </h1>

            <p className="text-gray-400 text-sm mt-2">
              Review candidates and manage your recruitment pipeline.
            </p>
          </div>

          <button
            onClick={() => loadApplicants(selectedJob)}
            disabled={loading || !selectedJob}
            className="flex items-center justify-center gap-2 rounded-xl border border-white/10 bg-[#111C30] px-4 py-3 text-sm text-gray-300 transition hover:border-blue-500/40 hover:text-white disabled:opacity-40"
          >
            <RefreshCw size={16} className={loading ? "animate-spin" : ""} />
            Refresh applicants
          </button>
        </div>

        <div className="rounded-2xl border border-white/[0.08] bg-[#111C30] p-4 md:p-5">
          <div className="flex flex-col gap-3 md:flex-row md:items-center">
            <div className="flex items-center gap-2 text-gray-400 text-xs font-medium whitespace-nowrap">
              <BriefcaseBusiness size={16} className="text-blue-400" />
              Select job listing
            </div>

            <div className="relative flex-1">
              <select
                value={selectedJob}
                onChange={e => {
                  setActiveFilter("all")
                  setSearchParams(e.target.value ? { job: e.target.value } : {})
                }}
                className="w-full appearance-none rounded-xl border border-white/10 bg-[#0B1220] px-4 py-3 pr-10 text-sm text-white outline-none transition focus:border-blue-500"
              >
                <option value="">Choose a job</option>
                {jobs.map(job => (
                  <option key={job._id} value={job._id}>
                    {job.title}
                  </option>
                ))}
              </select>

              <ChevronDown
                size={17}
                className="pointer-events-none absolute right-4 top-1/2 -translate-y-1/2 text-gray-500"
              />
            </div>
          </div>

          {currentJob && (
            <div className="mt-4 flex flex-wrap items-center gap-x-5 gap-y-2 border-t border-white/[0.06] pt-4 text-xs text-gray-400">
              <span className="flex items-center gap-2">
                <Users size={14} className="text-blue-400" />
                {applications.length} total applicants
              </span>

              {currentJob.jobType && (
                <span className="flex items-center gap-2">
                  <Clock3 size={14} className="text-emerald-400" />
                  {currentJob.jobType}
                </span>
              )}

              {currentJob.location && (
                <span className="flex items-center gap-2">
                  <MapPin size={14} className="text-purple-400" />
                  {currentJob.location}
                </span>
              )}
            </div>
          )}
        </div>

        {error && (
          <div className="rounded-xl border border-red-500/20 bg-red-500/10 p-4 text-sm text-red-400">
            {error}
          </div>
        )}

        {loading ? (
          <div className="space-y-4">
            <div className="h-14 rounded-xl bg-[#111C30] animate-pulse" />
            <div className="h-48 rounded-2xl bg-[#111C30] animate-pulse" />
            <div className="h-48 rounded-2xl bg-[#111C30] animate-pulse" />
          </div>
        ) : !selectedJob ? (
          <div className="rounded-2xl border border-white/[0.08] bg-[#111C30] py-16 text-center">
            <BriefcaseBusiness size={36} className="mx-auto text-gray-600 mb-4" />
            <h2 className="text-white font-semibold">No job selected</h2>
            <p className="text-gray-500 text-sm mt-2">
              Post a job to start receiving applicants.
            </p>
          </div>
        ) : (
          <>
            <div className="flex gap-2 overflow-x-auto pb-2 scrollbar-hide">
              {filters.map(filter => (
                <button
                  key={filter.value}
                  onClick={() => setActiveFilter(filter.value)}
                  className={`flex shrink-0 items-center gap-2 rounded-xl border px-4 py-3 text-xs font-semibold transition ${activeFilter === filter.value
                    ? "border-blue-500/30 bg-blue-600/15 text-blue-400"
                    : "border-white/[0.08] bg-[#111C30] text-gray-400 hover:border-white/20 hover:text-white"
                    }`}
                >
                  {filter.label}
                  <span className={`rounded-md px-1.5 py-0.5 text-[10px] ${activeFilter === filter.value
                    ? "bg-blue-500/20 text-blue-300"
                    : "bg-white/[0.06] text-gray-500"
                    }`}>
                    {getCount(filter)}
                  </span>
                </button>
              ))}
            </div>

            {applications.length === 0 ? (
              <div className="rounded-2xl border border-white/[0.08] bg-[#111C30] py-16 text-center">
                <Users size={36} className="mx-auto text-gray-600 mb-4" />
                <h2 className="text-white font-semibold">No applicants yet</h2>
                <p className="text-gray-500 text-sm mt-2">
                  Applications for this listing will appear here.
                </p>
              </div>
            ) : filteredApplications.length === 0 ? (
              <div className="rounded-2xl border border-white/[0.08] bg-[#111C30] py-14 text-center">
                <FileText size={32} className="mx-auto text-gray-600 mb-4" />
                <h2 className="text-white font-semibold">No applicants in this category</h2>
                <p className="text-gray-500 text-sm mt-2">
                  Try selecting another status filter.
                </p>
              </div>
            ) : (
              <div className="space-y-4">
                {filteredApplications.map(application => {
                  const candidate = application.candidate || {}
                  const candidateName = candidate.name || "Candidate"
                  const candidateSkills = Array.isArray(candidate.skills)
                    ? candidate.skills
                    : []
                  const status = statusDetails[application.status] || statusDetails.pending
                  const skillMatch = calculateSkillMatch(
                    candidateSkills,
                    currentJob?.skills || []
                  )

                  return (
                    <article
                      key={application._id}
                      className="group rounded-2xl border border-white/[0.08] bg-[#111C30] p-5 md:p-6 transition hover:border-blue-500/30 hover:bg-[#142139]"
                    >
                      <div className="flex flex-col gap-5">


                        <div className="flex flex-col gap-5">
                          <div className="flex items-start gap-4">
                            <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl border border-blue-500/20 bg-blue-500/10 text-lg font-bold text-blue-400">
                              {candidateName.slice(0, 2).toUpperCase()}
                            </div>

                            <div className="min-w-0 flex-1">
                              <div className="flex flex-wrap items-center gap-3">
                                <h2 className="text-base font-bold text-white">
                                  {candidateName}
                                </h2>

                                <span className={`rounded-full border px-3 py-1 text-[10px] font-semibold ${status.bg} ${status.color}`}>
                                  {status.label}
                                </span>
                              </div>

                              <p className="mt-1 break-all text-sm text-gray-400">
                                {candidate.email || "Email not available"}
                              </p>

                              <div className="mt-3 flex flex-wrap gap-x-5 gap-y-2 text-xs text-gray-500">
                                {candidate.location && (
                                  <span className="flex items-center gap-1.5">
                                    <MapPin size={13} />
                                    {candidate.location}
                                  </span>
                                )}

                                <span className="flex items-center gap-1.5">
                                  <CalendarDays size={13} />
                                  Applied {formatDate(application.appliedAt || application.createdAt)}
                                </span>
                              </div>
                            </div>

                            {skillMatch !== null && (
                              <div className="w-24 shrink-0 rounded-xl border border-white/[0.07] bg-[#0B1220] px-3 py-3 text-center">
                                <p className={`text-2xl font-bold ${skillMatch >= 70
                                    ? "text-emerald-400"
                                    : skillMatch >= 40
                                      ? "text-amber-400"
                                      : "text-red-400"
                                  }`}>
                                  {skillMatch}%
                                </p>
                                <p className="mt-1 text-[9px] font-semibold uppercase tracking-wider text-gray-500">
                                  Skill match
                                </p>
                              </div>
                            )}
                          </div>

                          {candidate.bio && candidate.bio.trim() && candidate.bio.trim() !== "." && (
                            <div className="rounded-xl border border-white/[0.06] bg-[#0B1220]/60 p-4">
                              <p className="mb-2 text-[10px] font-semibold uppercase tracking-wider text-gray-500">
                                About candidate
                              </p>
                              <p className="text-sm leading-relaxed text-gray-400">
                                {candidate.bio}
                              </p>
                            </div>
                          )}
                        </div>


                        {candidateSkills.length > 0 && (
                          <div className="flex flex-wrap gap-2">
                            {candidateSkills.map((skill, index) => (
                              <span
                                key={`${skill}-${index}`}
                                className={`rounded-lg border px-3 py-1.5 text-xs font-medium ${currentJob?.skills?.some(
                                  required => required.toLowerCase() === skill.toLowerCase()
                                )
                                  ? "border-emerald-500/20 bg-emerald-500/10 text-emerald-300"
                                  : "border-white/[0.07] bg-[#0B1220] text-gray-300"
                                  }`}
                              >
                                {skill}
                              </span>
                            ))}
                          </div>
                        )}

                        {application.coverLetter && (
                          <div className="rounded-xl border border-white/[0.06] bg-[#0B1220]/60 p-4">
                            <p className="mb-2 text-[10px] font-semibold uppercase tracking-wider text-gray-500">
                              Cover letter
                            </p>
                            <p className="text-sm leading-relaxed text-gray-400 line-clamp-3">
                              {application.coverLetter}
                            </p>
                          </div>
                        )}

                        <div className="flex flex-col gap-3 border-t border-white/[0.07] pt-4 sm:flex-row sm:items-center sm:justify-between">
                          <div className="flex flex-wrap items-center gap-3">
                            {application.resume ? (
                              <a
                                href={getResumeUrl(application.resume)}
                                target="_blank"
                                rel="noreferrer"
                                className="flex items-center gap-2 rounded-xl border border-blue-500/20 bg-blue-500/10 px-4 py-2.5 text-xs font-semibold text-blue-400 transition hover:bg-blue-500/20"
                              >
                                <FileText size={15} />
                                View resume
                                <Eye size={14} />
                              </a>
                            ) : (
                              <span className="flex items-center gap-2 rounded-xl border border-white/[0.06] px-4 py-2.5 text-xs text-gray-500">
                                <FileText size={15} />
                                No resume uploaded
                              </span>
                            )}
                          </div>

                          <div className="flex flex-col gap-2 sm:flex-row sm:items-center">
                            <label className="text-xs text-gray-500">
                              Update status
                            </label>

                            <div className="relative">
                              <select
                                value={application.status}
                                disabled={busy === application._id}
                                onChange={e => changeStatus(application._id, e.target.value)}
                                className="w-full appearance-none rounded-xl border border-white/10 bg-[#0B1220] px-4 py-2.5 pr-9 text-xs font-semibold capitalize text-gray-200 outline-none transition focus:border-blue-500 disabled:opacity-50 sm:w-40"
                              >
                                {statuses.map(status => (
                                  <option key={status} value={status}>
                                    {statusDetails[status].label}
                                  </option>
                                ))}
                              </select>

                              <ChevronDown
                                size={14}
                                className="pointer-events-none absolute right-3 top-1/2 -translate-y-1/2 text-gray-500"
                              />
                            </div>

                            {busy === application._id && (
                              <span className="text-xs text-blue-400">Updating...</span>
                            )}
                          </div>
                        </div>
                      </div>
                    </article>
                  )
                })}
              </div>
            )}
          </>
        )}
      </div>
    </DashboardLayout>
  )
}

export default Applicants