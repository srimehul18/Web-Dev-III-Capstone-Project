
import { useEffect, useMemo, useState } from "react"
import { useSearchParams } from "react-router-dom"
import {
  Users, FileText, MapPin, RefreshCw, BriefcaseBusiness,
  CalendarDays, Clock3, CheckCircle2, XCircle, Eye,
  GraduationCap, Sparkles, ChevronDown,
  ChevronLeft, ChevronRight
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
  const [noteDrafts, setNoteDrafts] = useState({})
  const [savingNote, setSavingNote] = useState("")
  const [interviewApplication, setInterviewApplication] = useState(null)
  const [calendarOpen, setCalendarOpen] = useState(false)
  const [candidateProfile, setCandidateProfile] = useState(null)
  const [calendarMonth, setCalendarMonth] = useState(() => new Date())
  const [interviewForm, setInterviewForm] = useState({
    date: "",
    hour: "09",
    minute: "00",
    period: "AM",
    venue: ""
  })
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
      setNoteDrafts(Object.fromEntries((data.applications || []).map(item => [item._id, item.employerNotes || ""])))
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

  const changeStatus = async (applicationId, status, details = null) => {
    try {
      setBusy(applicationId)
      setError("")

      const payload = status === "interview"
        ? { status, interviewDetails: details }
        : { status }

      const data = await updateApplicantStatus(applicationId, payload)

      setApplications(current =>
        current.map(item =>
          item._id === applicationId
            ? {
              ...item,
              ...data.application,
              candidate: item.candidate,
              job: item.job
            }
            : item
        )
      )

      setInterviewApplication(null)
      setInterviewForm({
        date: "",
        hour: "09",
        minute: "00",
        period: "AM",
        venue: ""
      })
    } catch (err) {
      setError(err.response?.data?.message || "Unable to update applicant status")
    } finally {
      setBusy("")
    }
  }

  const saveEmployerNote = async (application) => {
    try {
      setSavingNote(application._id)
      setError("")
      const data = await updateApplicantStatus(application._id, {
        status: application.status,
        employerNotes: noteDrafts[application._id] || ""
      })
      setApplications(current => current.map(item =>
        item._id === application._id
          ? { ...item, employerNotes: data.application.employerNotes }
          : item
      ))
    } catch (err) {
      setError(err.response?.data?.message || "Unable to save recruiter note")
    } finally {
      setSavingNote("")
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

  const formatLocalDate = (date) => {
    const year = date.getFullYear()
    const month = String(date.getMonth() + 1).padStart(2, "0")
    const day = String(date.getDate()).padStart(2, "0")

    return `${year}-${month}-${day}`
  }

  const selectedDate = interviewForm.date
    ? new Date(`${interviewForm.date}T00:00:00`)
    : null

  const firstDay = new Date(
    calendarMonth.getFullYear(),
    calendarMonth.getMonth(),
    1
  )

  const daysInMonth = new Date(
    calendarMonth.getFullYear(),
    calendarMonth.getMonth() + 1,
    0
  ).getDate()

  const startingDay = (firstDay.getDay() + 6) % 7

  const calendarDays = [
    ...Array(startingDay).fill(null),
    ...Array.from({ length: daysInMonth }, (_, i) => i + 1)
  ]

  const todayString = formatLocalDate(new Date())

  const changeCalendarMonth = (offset) => {
    setCalendarMonth(current =>
      new Date(
        current.getFullYear(),
        current.getMonth() + offset,
        1
      )
    )
  }

  const selectCalendarDate = (day) => {
    const date = new Date(
      calendarMonth.getFullYear(),
      calendarMonth.getMonth(),
      day
    )

    setInterviewForm(current => ({
      ...current,
      date: formatLocalDate(date)
    }))

    setCalendarOpen(false)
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

                        <div className="rounded-xl border border-amber-500/15 bg-amber-500/[0.04] p-4 space-y-3">
                          <div>
                            <p className="text-xs font-semibold text-amber-300">Private recruiter notes</p>
                            <p className="mt-1 text-[11px] text-gray-500">Only employers and administrators can see these notes.</p>
                          </div>
                          <textarea
                            rows={3}
                            value={noteDrafts[application._id] ?? application.employerNotes ?? ""}
                            onChange={e => setNoteDrafts(current => ({ ...current, [application._id]: e.target.value }))}
                            placeholder="Add interview feedback, strengths or follow-up reminders..."
                            className="w-full rounded-xl border border-white/10 bg-[#0B1220] px-3 py-3 text-sm text-white placeholder:text-gray-600 outline-none focus:border-amber-500/40"
                          />
                          <button
                            type="button"
                            onClick={() => saveEmployerNote(application)}
                            disabled={savingNote === application._id}
                            className="rounded-lg border border-amber-500/20 bg-amber-500/10 px-4 py-2 text-xs font-semibold text-amber-300 hover:bg-amber-500/20 disabled:opacity-50"
                          >
                            {savingNote === application._id ? "Saving..." : "Save private note"}
                          </button>
                        </div>

                        <div className="flex flex-col gap-3 border-t border-white/[0.07] pt-4 sm:flex-row sm:items-center sm:justify-between">
                          <div className="flex flex-wrap items-center gap-3">
                            <button
                              type="button"
                              onClick={() => setCandidateProfile({
                                ...candidate,
                                applicationResume: application.resume
                              })}
                              className="flex items-center gap-2 rounded-xl border border-purple-500/20 bg-purple-500/10 px-4 py-2.5 text-xs font-semibold text-purple-400 transition hover:bg-purple-500/20"
                            >
                              <Eye size={15} />
                              View Profile
                            </button>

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
                                onChange={e => {
                                  const nextStatus = e.target.value

                                  if (nextStatus === "interview") {
                                    setInterviewApplication(application)
                                    setInterviewForm({
                                      date: "",
                                      hour: "09",
                                      minute: "00",
                                      period: "AM",
                                      venue: ""
                                    })
                                    setCalendarMonth(new Date())
                                    setCalendarOpen(false)

                                  } else {
                                    changeStatus(application._id, nextStatus)
                                  }
                                }}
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

        {candidateProfile && (
          <div
            className="fixed inset-0 z-[110] flex items-center justify-center bg-black/75 p-4"
            onClick={() => setCandidateProfile(null)}
          >
            <div
              className="w-full max-w-2xl max-h-[90vh] overflow-y-auto rounded-2xl border border-white/10 bg-[#111C30] p-6 shadow-2xl"
              onClick={e => e.stopPropagation()}
            >
              <div className="flex items-start justify-between gap-4 border-b border-white/[0.08] pb-5">
                <div>
                  <p className="text-purple-400 text-xs font-bold uppercase tracking-wider">
                    Candidate profile
                  </p>
                  <h2 className="mt-2 text-2xl font-bold text-white">
                    {candidateProfile.name || "Candidate"}
                  </h2>
                  <p className="mt-1 text-sm text-gray-400 break-all">
                    {candidateProfile.email || "Email not available"}
                  </p>
                </div>

                <button
                  type="button"
                  onClick={() => setCandidateProfile(null)}
                  className="rounded-lg border border-white/10 px-3 py-2 text-gray-400 hover:bg-white/5 hover:text-white"
                  aria-label="Close candidate profile"
                >
                  ✕
                </button>
              </div>

              <div className="mt-6 grid gap-4 sm:grid-cols-2">
                {[
                  { label: "Phone", value: candidateProfile.phone },
                  { label: "Location", value: candidateProfile.location }
                ].map(item => (
                  <div key={item.label} className="rounded-xl bg-[#0B1220] p-4">
                    <p className="text-xs text-gray-500">{item.label}</p>
                    <p className="mt-2 text-sm text-white">
                      {item.value || "Not provided"}
                    </p>
                  </div>
                ))}
              </div>

              <div className="mt-5">
                <h3 className="text-sm font-semibold text-white">Professional Bio</h3>
                <p className="mt-2 rounded-xl bg-[#0B1220] p-4 text-sm leading-relaxed text-gray-400 whitespace-pre-wrap">
                  {candidateProfile.bio || "No professional bio provided."}
                </p>
              </div>

              <div className="mt-5 grid gap-4 sm:grid-cols-2">
                <div>
                  <h3 className="text-sm font-semibold text-white">Education</h3>
                  <p className="mt-2 rounded-xl bg-[#0B1220] p-4 text-sm text-gray-400 whitespace-pre-wrap">{candidateProfile.education || "Not provided"}</p>
                </div>
                <div>
                  <h3 className="text-sm font-semibold text-white">Experience</h3>
                  <p className="mt-2 rounded-xl bg-[#0B1220] p-4 text-sm text-gray-400 whitespace-pre-wrap">{candidateProfile.experience || "Not provided"}</p>
                </div>
              </div>

              <div className="mt-5">
                <h3 className="text-sm font-semibold text-white">Skills</h3>
                <div className="mt-3 flex flex-wrap gap-2">
                  {candidateProfile.skills?.length ? (
                    candidateProfile.skills.map((skill, index) => (
                      <span
                        key={`${skill}-${index}`}
                        className="rounded-lg border border-emerald-500/20 bg-emerald-500/10 px-3 py-2 text-xs text-emerald-300"
                      >
                        {skill}
                      </span>
                    ))
                  ) : (
                    <p className="text-sm text-gray-500">No skills added.</p>
                  )}
                </div>
              </div>

              <div className="mt-6">
                <h3 className="text-sm font-semibold text-white">
                  Professional Links
                </h3>
                <div className="mt-3 flex flex-wrap gap-3">
                  {[
                    { label: "LinkedIn", url: candidateProfile.linkedin },
                    { label: "GitHub", url: candidateProfile.github },
                    { label: "Portfolio", url: candidateProfile.portfolio }
                  ].filter(item => item.url).map(item => (
                    <a
                      key={item.label}
                      href={item.url}
                      target="_blank"
                      rel="noreferrer"
                      className="rounded-xl border border-blue-500/20 bg-blue-500/10 px-4 py-2.5 text-xs font-semibold text-blue-400 hover:bg-blue-500/20"
                    >
                      {item.label} ↗
                    </a>
                  ))}

                  {!candidateProfile.linkedin &&
                    !candidateProfile.github &&
                    !candidateProfile.portfolio && (
                      <p className="text-sm text-gray-500">
                        No professional links provided.
                      </p>
                    )}
                </div>
              </div>

              <div className="mt-6 border-t border-white/[0.08] pt-5">
                <h3 className="text-sm font-semibold text-white">Resume</h3>
                {(candidateProfile.resume || candidateProfile.applicationResume) ? (
                  <a
                    href={getResumeUrl(
                      candidateProfile.resume || candidateProfile.applicationResume
                    )}
                    target="_blank"
                    rel="noreferrer"
                    className="mt-3 inline-flex items-center gap-2 rounded-xl border border-blue-500/20 bg-blue-500/10 px-4 py-3 text-sm font-semibold text-blue-400 hover:bg-blue-500/20"
                  >
                    <FileText size={16} />
                    View Resume
                    <Eye size={14} />
                  </a>
                ) : (
                  <p className="mt-2 text-sm text-gray-500">
                    No resume uploaded.
                  </p>
                )}
              </div>
            </div>
          </div>
        )}

        {interviewApplication && (
          <div className="fixed inset-0 z-[100] flex items-center justify-center bg-black/70 p-4">
            <div className="w-full max-w-md rounded-2xl border border-white/10 bg-[#111C30] p-6 shadow-2xl">

              <div className="mb-6">
                <p className="text-purple-400 text-xs font-bold uppercase tracking-wider">
                  Recruitment
                </p>
                <h2 className="mt-2 text-xl font-bold text-white">
                  Schedule interview
                </h2>
                <p className="mt-1 text-sm text-gray-400">
                  For {interviewApplication.candidate?.name || "Candidate"}
                </p>
              </div>

              <form
                onSubmit={e => {
                  e.preventDefault()

                  let hour = Number(interviewForm.hour)

                  if (interviewForm.period === "AM") {
                    if (hour === 12) hour = 0
                  } else {
                    if (hour !== 12) hour += 12
                  }

                  const formattedTime =
                    `${String(hour).padStart(2, "0")}:${interviewForm.minute}`

                  changeStatus(interviewApplication._id, "interview", {
                    date: interviewForm.date,
                    time: formattedTime,
                    venue: interviewForm.venue
                  })
                }}
                className="space-y-5"
              >

                <div className="relative">
                  <label className="mb-2 block text-xs font-medium text-gray-400">
                    Interview date
                  </label>

                  <button
                    type="button"
                    onClick={() => setCalendarOpen(current => !current)}
                    className={`flex w-full items-center justify-between rounded-xl border bg-[#0B1220] px-4 py-3 text-sm transition ${calendarOpen
                      ? "border-purple-500 ring-2 ring-purple-500/20"
                      : "border-white/10 hover:border-purple-500/50"
                      }`}
                  >
                    <span className={selectedDate ? "text-white" : "text-gray-500"}>
                      {selectedDate
                        ? selectedDate.toLocaleDateString("en-IN", {
                          day: "numeric",
                          month: "long",
                          year: "numeric"
                        })
                        : "Select interview date"}
                    </span>

                    <CalendarDays size={18} className="text-purple-400" />
                  </button>

                  {calendarOpen && (
                    <div className="absolute left-0 right-0 top-full z-[110] mt-2 rounded-2xl border border-white/10 bg-[#111C30] p-4 shadow-2xl shadow-black/50">

                      <div className="mb-5 flex items-center justify-between">
                        <button
                          type="button"
                          onClick={() => changeCalendarMonth(-1)}
                          className="rounded-lg p-2 text-gray-400 hover:bg-white/5 hover:text-white"
                          aria-label="Previous month"
                        >
                          <ChevronLeft size={19} />
                        </button>

                        <div className="text-center">
                          <p className="text-sm font-bold text-white">
                            {calendarMonth.toLocaleDateString("en-IN", {
                              month: "long",
                              year: "numeric"
                            })}
                          </p>
                        </div>

                        <button
                          type="button"
                          onClick={() => changeCalendarMonth(1)}
                          className="rounded-lg p-2 text-gray-400 hover:bg-white/5 hover:text-white"
                          aria-label="Next month"
                        >
                          <ChevronRight size={19} />
                        </button>
                      </div>

                      <div className="mb-2 grid grid-cols-7 gap-1">
                        {["Mo", "Tu", "We", "Th", "Fr", "Sa", "Su"].map(day => (
                          <div
                            key={day}
                            className="py-2 text-center text-[10px] font-semibold text-gray-500"
                          >
                            {day}
                          </div>
                        ))}
                      </div>

                      <div className="grid grid-cols-7 gap-1">
                        {calendarDays.map((day, index) => {
                          if (!day) {
                            return <div key={`empty-${index}`} />
                          }

                          const date = new Date(
                            calendarMonth.getFullYear(),
                            calendarMonth.getMonth(),
                            day
                          )

                          const dateString = formatLocalDate(date)
                          const isPast = dateString < todayString
                          const isSelected = interviewForm.date === dateString
                          const isToday = dateString === todayString

                          return (
                            <button
                              key={day}
                              type="button"
                              disabled={isPast}
                              onClick={() => selectCalendarDate(day)}
                              className={`aspect-square rounded-lg text-xs font-medium transition ${isSelected
                                ? "bg-purple-600 text-white shadow-lg shadow-purple-600/20"
                                : isToday
                                  ? "border border-purple-500/50 text-purple-300"
                                  : isPast
                                    ? "cursor-not-allowed text-gray-700"
                                    : "text-gray-300 hover:bg-purple-500/20 hover:text-white"
                                }`}
                            >
                              {day}
                            </button>
                          )
                        })}
                      </div>

                      <div className="mt-4 flex items-center justify-between border-t border-white/[0.07] pt-3">
                        <span className="text-[10px] text-gray-500">
                          Past dates are unavailable
                        </span>

                        <button
                          type="button"
                          onClick={() => {
                            setCalendarMonth(new Date())
                            setInterviewForm(current => ({
                              ...current,
                              date: todayString
                            }))
                            setCalendarOpen(false)
                          }}
                          className="text-xs font-semibold text-purple-400 hover:text-purple-300"
                        >
                          Today
                        </button>
                      </div>
                    </div>
                  )}
                </div>

                <div>
                  <label className="mb-2 block text-xs font-medium text-gray-400">
                    Interview time
                  </label>

                  <div className="grid grid-cols-3 gap-2">

                    <select
                      value={interviewForm.hour}
                      onChange={e =>
                        setInterviewForm(current => ({
                          ...current,
                          hour: e.target.value
                        }))
                      }
                      className="rounded-xl border border-white/10 bg-[#0B1220] px-3 py-3 text-sm text-white outline-none focus:border-purple-500"
                    >
                      {Array.from({ length: 12 }, (_, i) => {
                        const value = String(i + 1).padStart(2, "0")
                        return (
                          <option key={value} value={value}>
                            {value}
                          </option>
                        )
                      })}
                    </select>

                    <select
                      value={interviewForm.minute}
                      onChange={e =>
                        setInterviewForm(current => ({
                          ...current,
                          minute: e.target.value
                        }))
                      }
                      className="rounded-xl border border-white/10 bg-[#0B1220] px-3 py-3 text-sm text-white outline-none focus:border-purple-500"
                    >
                      {Array.from({ length: 60 }, (_, i) => {
                        const value = String(i).padStart(2, "0")
                        return (
                          <option key={value} value={value}>
                            {value}
                          </option>
                        )
                      })}
                    </select>

                    <select
                      value={interviewForm.period}
                      onChange={e =>
                        setInterviewForm(current => ({
                          ...current,
                          period: e.target.value
                        }))
                      }
                      className="rounded-xl border border-white/10 bg-[#0B1220] px-3 py-3 text-sm text-white outline-none focus:border-purple-500"
                    >
                      <option value="AM">AM</option>
                      <option value="PM">PM</option>
                    </select>

                  </div>

                  <p className="mt-2 text-[10px] text-gray-500">
                    Select hour, minutes and AM/PM
                  </p>
                </div>

                <div>
                  <label className="mb-2 block text-xs font-medium text-gray-400">
                    Venue / Meeting link
                  </label>

                  <textarea
                    required
                    rows={3}
                    value={interviewForm.venue}
                    onChange={e =>
                      setInterviewForm(current => ({
                        ...current,
                        venue: e.target.value
                      }))
                    }
                    placeholder="Enter office address or online meeting link"
                    className="w-full resize-none rounded-xl border border-white/10 bg-[#0B1220] px-4 py-3 text-sm text-white outline-none placeholder:text-gray-600 focus:border-purple-500"
                  />
                </div>

                <div className="flex gap-3 pt-2">
                  <button
                    type="button"
                    onClick={() => setInterviewApplication(null)}
                    className="flex-1 rounded-xl border border-white/10 px-4 py-3 text-sm text-gray-300 hover:bg-white/5"
                  >
                    Cancel
                  </button>

                  <button
                    type="submit"
                    disabled={busy === interviewApplication._id}
                    className="flex-1 rounded-xl bg-purple-600 px-4 py-3 text-sm font-semibold text-white transition hover:bg-purple-500 disabled:opacity-50"
                  >
                    {busy === interviewApplication._id
                      ? "Scheduling..."
                      : "Confirm interview"}
                  </button>
                </div>

              </form>
            </div>
          </div>
        )}

      </div>
    </DashboardLayout>
  )
}

export default Applicants