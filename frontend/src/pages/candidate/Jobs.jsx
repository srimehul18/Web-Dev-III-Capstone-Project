import { useEffect, useState } from "react"
import { Link, useSearchParams } from "react-router-dom"
import { getMyProfile } from "../../api/candidate"
import {
    Search,
    MapPin,
    BriefcaseBusiness,
    Bookmark,
    BookmarkCheck,
    ArrowRight,
    SlidersHorizontal,
    X,
    Building2,
    IndianRupee,
    CalendarDays,
    Send,
    Flag
} from "lucide-react"
import DashboardLayout from "../../layouts/DashboardLayout"
import { useAuth } from "../../context/AuthContext"
import {
    getJobs,
    saveJob,
    removeSavedJob,
    getSavedJobs,
    applyForJob,
    reportJob
} from "../../api/jobs"

const initialFilters = {
    search: "",
    type: "",
    location: "",
    workMode: "",
    experience: "",
    employmentType: "",
    minSalary: "",
    maxSalary: "",
    skills: ""
}

const formatSalary = (salary) => {
    if (!salary || (!salary.min && !salary.max)) {
        return "Salary not specified"
    }

    const format = (value) => {
        if (value >= 100000) return `₹${(value / 100000).toFixed(1)} LPA`
        return `₹${value.toLocaleString("en-IN")}`
    }

    if (salary.min && salary.max) {
        return `${format(salary.min)} - ${format(salary.max)}`
    }

    return salary.max ? `Up to ${format(salary.max)}` : `From ${format(salary.min)}`
}

const formatDate = (date) => {
    if (!date) return "Not specified"

    return new Date(date).toLocaleDateString("en-IN", {
        day: "numeric",
        month: "short",
        year: "numeric"
    })
}

function Jobs() {
    const { user } = useAuth()
    const [searchParams, setSearchParams] = useSearchParams()
    const urlSearch = searchParams.get("search") || ""

    const [jobs, setJobs] = useState([])
    const [savedIds, setSavedIds] = useState([])
    const [filters, setFilters] = useState(() => ({
        ...initialFilters,
        search: urlSearch
    }))

    const [activeFilters, setActiveFilters] = useState(() => ({
        ...initialFilters,
        search: urlSearch
    }))
    const [page, setPage] = useState(1)
    const [pages, setPages] = useState(1)
    const [total, setTotal] = useState(0)
    const [hasResume, setHasResume] = useState(false)
    const [loading, setLoading] = useState(true)
    const [error, setError] = useState("")
    const [actionMessage, setActionMessage] = useState("")
    const [actionError, setActionError] = useState("")
    const [savingId, setSavingId] = useState("")
    const [selectedJob, setSelectedJob] = useState(null)
    const [coverLetter, setCoverLetter] = useState("")
    const [applying, setApplying] = useState(false)
    const [reportingJob, setReportingJob] = useState(null)
    const [reportReason, setReportReason] = useState("")
    const [reportDetails, setReportDetails] = useState("")
    const [submittingReport, setSubmittingReport] = useState(false)


    const fetchJobs = async (currentPage = page, currentFilters = activeFilters) => {
        try {
            setLoading(true)
            setError("")

            const params = {
                page: currentPage,
                limit: 9
            }

            Object.entries(currentFilters).forEach(([key, value]) => {
                if (value !== "") params[key] = value
            })

            const data = await getJobs(params)

            setJobs(data.jobs || [])
            setPages(data.pages || 1)
            setTotal(data.total || 0)
        } catch (err) {
            setError(err.response?.data?.message || "Unable to load jobs")
        } finally {
            setLoading(false)
        }
    }

    const fetchSavedJobs = async () => {
        try {
            const data = await getSavedJobs()
            setSavedIds((data.jobs || []).map((job) => job._id))
        } catch {
            setSavedIds([])
        }
    }

    useEffect(() => {
        const nextFilters = {
            ...initialFilters,
            search: urlSearch
        }

        setFilters(nextFilters)
        setActiveFilters(nextFilters)
        setPage(1)

        fetchJobs(1, nextFilters)
    }, [urlSearch])

    useEffect(() => {
        fetchSavedJobs()

        getMyProfile()
            .then((profile) => {
                setHasResume(Boolean(profile.resume))
            })
            .catch(() => {
                setHasResume(false)
            })
    }, [])

    const updateFilter = (key, value) => {
        setFilters((current) => ({
            ...current,
            [key]: value
        }))
    }

    const handleSearch = (event) => {
        event.preventDefault()
        setActiveFilters(filters)
        setPage(1)
        fetchJobs(1, filters)
    }

    const clearFilters = () => {
        setFilters(initialFilters)
        setActiveFilters(initialFilters)
        setSearchParams({})
        setPage(1)
        fetchJobs(1, initialFilters)
    }

    const handleSave = async (jobId) => {
        try {
            setSavingId(jobId)
            setActionError("")
            setActionMessage("")

            if (savedIds.includes(jobId)) {
                await removeSavedJob(jobId)
                setSavedIds((current) => current.filter((id) => id !== jobId))
                setActionMessage("Job removed from saved jobs")
            } else {
                await saveJob(jobId)
                setSavedIds((current) => [...current, jobId])
                setActionMessage("Job saved successfully")
            }
        } catch (err) {
            setActionError(
                err.response?.data?.message || "Unable to update saved jobs"
            )
        } finally {
            setSavingId("")
        }
    }

    const handleReport = async (event) => {
        event.preventDefault()

        if (!reportingJob || !reportReason) {
            setActionError("Please select a reason for reporting this listing.")
            return
        }

        try {
            setSubmittingReport(true)
            setActionError("")
            setActionMessage("")

            const data = await reportJob(
                reportingJob._id,
                reportReason,
                reportDetails
            )

            setActionMessage(data.message || "Report submitted successfully")
            setReportingJob(null)
            setReportReason("")
            setReportDetails("")
        } catch (err) {
            setActionError(
                err.response?.data?.message || "Unable to submit report"
            )
        } finally {
            setSubmittingReport(false)
        }
    }

    const handleApply = async (event) => {
        event.preventDefault()

        if (!hasResume) {
            setActionError("Please upload your resume in My Profile before applying.")
            return
        }

        try {
            setApplying(true)
            setActionError("")
            setActionMessage("")

            await applyForJob(selectedJob._id, coverLetter)

            setActionMessage(`Application submitted for ${selectedJob.title}`)
            setSelectedJob(null)
            setCoverLetter("")
        } catch (err) {
            setActionError(
                err.response?.data?.message || "Unable to submit application"
            )
        } finally {
            setApplying(false)
        }
    }

    const changePage = (nextPage) => {
        setPage(nextPage)
        fetchJobs(nextPage, activeFilters)
        window.scrollTo({ top: 0, behavior: "smooth" })
    }

    return (
        <DashboardLayout role="candidate">
            <div className="space-y-7">
                <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-4">
                    <div>
                        <p className="text-blue-400 text-xs font-bold tracking-wider uppercase">
                            Opportunities
                        </p>
                        <h1 className="text-white text-2xl md:text-3xl font-bold mt-2">
                            Find your next opportunity
                        </h1>
                        <p className="text-gray-400 text-sm mt-2">
                            Explore jobs and internships that match your career goals.
                        </p>
                    </div>

                    <div className="text-gray-400 text-sm">
                        <span className="text-white font-semibold">{total}</span> opportunities found
                    </div>
                </div>

                {actionMessage && (
                    <div className="bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 text-sm p-3 rounded-xl flex items-center justify-between">
                        {actionMessage}
                        <button onClick={() => setActionMessage("")}>
                            <X size={16} />
                        </button>
                    </div>
                )}

                {actionError && (
                    <div className="bg-red-500/10 border border-red-500/20 text-red-400 text-sm p-3 rounded-xl flex items-center justify-between">
                        <span>{actionError}</span>
                        <button onClick={() => setActionError("")}>
                            <X size={16} />
                        </button>
                    </div>
                )}

                <form
                    onSubmit={handleSearch}
                    className="bg-[#111C30] border border-white/[0.08] rounded-2xl p-5"
                >
                    <div className="grid lg:grid-cols-4 gap-3">
                        <div className="lg:col-span-2 relative">
                            <Search size={17} className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-500" />
                            <input
                                value={filters.search}
                                onChange={(e) => updateFilter("search", e.target.value)}
                                placeholder="Job title or keywords"
                                className="w-full bg-[#0B1220] border border-white/[0.08] rounded-xl pl-11 pr-4 py-3 text-sm text-white placeholder:text-gray-600 outline-none focus:border-blue-500"
                            />
                        </div>

                        <div className="relative">
                            <MapPin size={16} className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-500" />
                            <input
                                value={filters.location}
                                onChange={(e) => updateFilter("location", e.target.value)}
                                placeholder="Location"
                                className="w-full bg-[#0B1220] border border-white/[0.08] rounded-xl pl-10 pr-4 py-3 text-sm text-white placeholder:text-gray-600 outline-none focus:border-blue-500"
                            />
                        </div>

                        <button
                            type="submit"
                            className="bg-blue-600 hover:bg-blue-500 text-white rounded-xl px-5 py-3 text-sm font-semibold flex items-center justify-center gap-2 transition"
                        >
                            <Search size={16} />
                            Search jobs
                        </button>
                    </div>

                    <div className="mt-3">
                        <input
                            value={filters.skills}
                            onChange={(e) => updateFilter("skills", e.target.value)}
                            placeholder="Skills, comma separated (e.g. React, Python)"
                            className="w-full bg-[#0B1220] border border-white/[0.08] rounded-xl px-4 py-3 text-sm text-white placeholder:text-gray-600 outline-none focus:border-blue-500 transition"
                        />
                    </div>

                    <div className="grid sm:grid-cols-2 lg:grid-cols-5 gap-3 mt-4">
                        <select
                            value={filters.type}
                            onChange={(e) => updateFilter("type", e.target.value)}
                            className="bg-[#0B1220] border border-white/[0.08] rounded-xl px-3 py-3 text-sm text-gray-300 outline-none focus:border-blue-500"
                        >
                            <option value="">All listings</option>
                            <option value="job">Jobs</option>
                            <option value="internship">Internships</option>
                        </select>

                        <select
                            value={filters.workMode}
                            onChange={(e) => updateFilter("workMode", e.target.value)}
                            className="bg-[#0B1220] border border-white/[0.08] rounded-xl px-3 py-3 text-sm text-gray-300 outline-none focus:border-blue-500"
                        >
                            <option value="">Any work mode</option>
                            <option value="onsite">On-site</option>
                            <option value="remote">Remote</option>
                            <option value="hybrid">Hybrid</option>
                        </select>

                        <select
                            value={filters.employmentType}
                            onChange={(e) => updateFilter("employmentType", e.target.value)}
                            className="bg-[#0B1220] border border-white/[0.08] rounded-xl px-3 py-3 text-sm text-gray-300 outline-none focus:border-blue-500"
                        >
                            <option value="">Employment type</option>
                            <option value="full-time">Full-time</option>
                            <option value="part-time">Part-time</option>
                            <option value="contract">Contract</option>
                            <option value="remote">Remote</option>
                        </select>

                        <input
                            value={filters.experience}
                            onChange={(e) => updateFilter("experience", e.target.value)}
                            placeholder="Experience e.g. Fresher"
                            className="bg-[#0B1220] border border-white/[0.08] rounded-xl px-3 py-3 text-sm text-white placeholder:text-gray-600 outline-none focus:border-blue-500"
                        />

                        <button
                            type="button"
                            onClick={clearFilters}
                            className="border border-white/[0.1] hover:bg-white/[0.05] text-gray-400 rounded-xl px-3 py-3 text-sm flex items-center justify-center gap-2"
                        >
                            <SlidersHorizontal size={15} />
                            Clear filters
                        </button>
                    </div>

                    <div className="grid sm:grid-cols-2 gap-3 mt-3">
                        <input
                            type="number"
                            min="0"
                            value={filters.minSalary}
                            onChange={(e) => updateFilter("minSalary", e.target.value)}
                            placeholder="Minimum salary (₹)"
                            className="bg-[#0B1220] border border-white/[0.08] rounded-xl px-3 py-3 text-sm text-white placeholder:text-gray-600 outline-none focus:border-blue-500"
                        />

                        <input
                            type="number"
                            min="0"
                            value={filters.maxSalary}
                            onChange={(e) => updateFilter("maxSalary", e.target.value)}
                            placeholder="Maximum salary (₹)"
                            className="bg-[#0B1220] border border-white/[0.08] rounded-xl px-3 py-3 text-sm text-white placeholder:text-gray-600 outline-none focus:border-blue-500"
                        />
                    </div>
                </form>

                {error && (
                    <div className="bg-red-500/10 border border-red-500/20 text-red-400 p-4 rounded-xl text-sm">
                        {error}
                        <button
                            onClick={() => fetchJobs(page, activeFilters)}
                            className="ml-3 underline"
                        >
                            Retry
                        </button>
                    </div>
                )}

                {loading ? (
                    <div className="grid md:grid-cols-2 xl:grid-cols-3 gap-5">
                        {[1, 2, 3, 4, 5, 6].map((item) => (
                            <div key={item} className="h-64 rounded-2xl bg-[#111C30] border border-white/[0.06] animate-pulse" />
                        ))}
                    </div>
                ) : jobs.length === 0 ? (
                    <div className="bg-[#111C30] border border-white/[0.08] rounded-2xl py-16 px-5 text-center">
                        <BriefcaseBusiness size={35} className="mx-auto text-gray-600 mb-4" />
                        <h3 className="text-white font-semibold">No opportunities found</h3>
                        <p className="text-gray-500 text-sm mt-2">
                            Try changing your search terms or filters.
                        </p>
                        <button
                            onClick={clearFilters}
                            className="mt-5 text-blue-400 text-sm font-semibold"
                        >
                            Clear all filters
                        </button>
                    </div>
                ) : (
                    <>
                        <div className="grid md:grid-cols-2 xl:grid-cols-3 gap-5">
                            {jobs.map((job) => {
                                const isSaved = savedIds.includes(job._id)

                                return (
                                    <article
                                        key={job._id}
                                        className="bg-[#111C30] border border-white/[0.08] hover:border-blue-500/30 rounded-2xl p-5 flex flex-col transition"
                                    >
                                        <div className="flex items-start justify-between gap-3">
                                            <div className="w-12 h-12 rounded-xl bg-[#1B2A42] border border-white/[0.06] flex items-center justify-center overflow-hidden">
                                                {job.company?.logo ? (
                                                    <img
                                                        src={job.company.logo}
                                                        alt={job.company.name || "Company"}
                                                        className="w-full h-full object-cover"
                                                    />
                                                ) : (
                                                    <Building2 size={21} className="text-blue-400" />
                                                )}
                                            </div>

                                            <button
                                                onClick={() => handleSave(job._id)}
                                                disabled={savingId === job._id}
                                                className={`p-2 rounded-lg border transition ${isSaved
                                                    ? "text-blue-400 bg-blue-500/10 border-blue-500/20"
                                                    : "text-gray-500 border-white/[0.08] hover:text-blue-400 hover:border-blue-500/20"
                                                    }`}
                                                title={isSaved ? "Remove saved job" : "Save job"}
                                            >
                                                {isSaved ? <BookmarkCheck size={18} /> : <Bookmark size={18} />}
                                            </button>
                                        </div>

                                        <div className="mt-4">
                                            <div className="flex flex-wrap gap-2 mb-3">
                                                <span className="text-[10px] uppercase tracking-wide font-bold text-blue-400 bg-blue-500/10 px-2.5 py-1 rounded-full">
                                                    {job.type}
                                                </span>
                                                <span className="text-[10px] capitalize text-gray-400 bg-white/[0.05] px-2.5 py-1 rounded-full">
                                                    {job.workMode || "onsite"}
                                                </span>
                                            </div>

                                            <h3 className="text-white font-semibold text-base leading-snug">
                                                {job.title}
                                            </h3>

                                            <p className="text-gray-400 text-xs mt-1">
                                                {job.company?.name || "Company"}
                                            </p>
                                        </div>

                                        <div className="grid grid-cols-2 gap-3 mt-5 text-xs text-gray-400">
                                            <div className="flex items-center gap-2">
                                                <MapPin size={14} className="text-gray-500 shrink-0" />
                                                <span className="truncate">{job.location}</span>
                                            </div>

                                            <div className="flex items-center gap-2">
                                                <BriefcaseBusiness size={14} className="text-gray-500 shrink-0" />
                                                <span className="truncate">{job.employmentType}</span>
                                            </div>

                                            <div className="flex items-center gap-2 col-span-2">
                                                <IndianRupee size={14} className="text-gray-500 shrink-0" />
                                                <span>{formatSalary(job.salary)}</span>
                                            </div>

                                            <div className="flex items-center gap-2 col-span-2">
                                                <CalendarDays size={14} className="text-gray-500 shrink-0" />
                                                <span>Apply by {formatDate(job.deadline)}</span>
                                            </div>
                                        </div>

                                        {job.skills?.length > 0 && (
                                            <div className="flex flex-wrap gap-2 mt-5">
                                                {job.skills.slice(0, 4).map((skill) => (
                                                    <span
                                                        key={skill}
                                                        className="text-[10px] text-gray-300 bg-[#0B1220] border border-white/[0.06] px-2.5 py-1.5 rounded-lg"
                                                    >
                                                        {skill}
                                                    </span>
                                                ))}
                                                {job.skills.length > 4 && (
                                                    <span className="text-[10px] text-gray-500 px-1 py-1.5">
                                                        +{job.skills.length - 4} more
                                                    </span>
                                                )}
                                            </div>
                                        )}

                                        <div className="mt-auto pt-5 flex items-center justify-between gap-3">
                                            <span className="text-gray-500 text-[11px]">
                                                {job.experience || "Fresher"}
                                            </span>

                                            <div className="flex items-center gap-2">
                                                <button
                                                    type="button"
                                                    onClick={() => {
                                                        setReportingJob(job)
                                                        setReportReason("")
                                                        setReportDetails("")
                                                        setActionError("")
                                                    }}
                                                    className="border border-white/10 hover:border-red-500/40 hover:bg-red-500/10 hover:text-red-400 text-gray-400 px-3 py-2.5 rounded-lg text-xs font-semibold transition"
                                                >
                                                    Report
                                                </button>

                                                <button
                                                    onClick={() => {
                                                        setSelectedJob(job)
                                                        setCoverLetter("")
                                                        setActionError("")
                                                    }}
                                                    className="bg-blue-600 hover:bg-blue-500 text-white px-4 py-2.5 rounded-lg text-xs font-semibold flex items-center gap-2 transition"
                                                >
                                                    Apply now
                                                    <ArrowRight size={14} />
                                                </button>
                                            </div>
                                        </div>
                                    </article>
                                )
                            })}
                        </div>

                        {pages > 1 && (
                            <div className="flex items-center justify-center gap-3 pt-3">
                                <button
                                    onClick={() => changePage(page - 1)}
                                    disabled={page === 1}
                                    className="px-4 py-2 rounded-lg border border-white/[0.1] text-gray-300 text-sm disabled:opacity-30"
                                >
                                    Previous
                                </button>

                                <span className="text-gray-400 text-sm">
                                    Page {page} of {pages}
                                </span>

                                <button
                                    onClick={() => changePage(page + 1)}
                                    disabled={page === pages}
                                    className="px-4 py-2 rounded-lg border border-white/[0.1] text-gray-300 text-sm disabled:opacity-30"
                                >
                                    Next
                                </button>
                            </div>
                        )}
                    </>
                )}
            </div>

            {selectedJob && (
                <div className="fixed inset-0 z-[70] bg-black/70 backdrop-blur-sm flex items-center justify-center p-4">
                    <div className="w-full max-w-lg bg-[#111C30] border border-white/[0.1] rounded-2xl shadow-2xl">
                        <div className="p-5 border-b border-white/[0.08] flex items-start justify-between">
                            <div>
                                <p className="text-blue-400 text-[10px] uppercase tracking-wider font-bold">
                                    Apply for opportunity
                                </p>
                                <h2 className="text-white font-semibold text-lg mt-1">
                                    {selectedJob.title}
                                </h2>
                                <p className="text-gray-400 text-xs mt-1">
                                    {selectedJob.company?.name || "Company"}
                                </p>
                            </div>

                            <button
                                onClick={() => setSelectedJob(null)}
                                className="text-gray-500 hover:text-white"
                                aria-label="Close application form"
                            >
                                <X size={20} />
                            </button>
                        </div>

                        <form onSubmit={handleApply} className="p-5">
                            <div className="bg-[#0B1220] border border-white/[0.08] rounded-xl p-4 mb-5">
                                <p className="text-gray-400 text-xs">Applying with</p>
                                {hasResume ? (
                                    <p className="text-emerald-400 text-sm mt-1 flex items-center gap-2">
                                        <BriefcaseBusiness size={15} />
                                        Resume uploaded
                                    </p>
                                ) : (
                                    <div>
                                        <p className="text-red-400 text-sm mt-1">
                                            No resume uploaded
                                        </p>
                                        <Link
                                            to="/candidate/profile"
                                            onClick={() => setSelectedJob(null)}
                                            className="text-blue-400 text-xs mt-2 inline-block"
                                        >
                                            Upload your resume in My Profile
                                        </Link>
                                    </div>
                                )}
                            </div>

                            <label className="block text-gray-300 text-sm font-medium mb-2">
                                Cover letter <span className="text-gray-600">(optional)</span>
                            </label>

                            <textarea
                                value={coverLetter}
                                onChange={(e) => setCoverLetter(e.target.value)}
                                rows={5}
                                maxLength={2000}
                                placeholder="Briefly explain why you're a good fit for this role..."
                                className="w-full bg-[#0B1220] border border-white/[0.08] rounded-xl p-3 text-sm text-white placeholder:text-gray-600 outline-none focus:border-blue-500 resize-none"
                            />

                            <p className="text-gray-600 text-[10px] text-right mt-1">
                                {coverLetter.length}/2000
                            </p>

                            <button
                                type="submit"
                                disabled={applying || !hasResume}
                                className="w-full mt-4 bg-blue-600 hover:bg-blue-500 disabled:opacity-40 disabled:cursor-not-allowed text-white rounded-xl py-3 text-sm font-semibold flex items-center justify-center gap-2"
                            >
                                <Send size={15} />
                                {applying ? "Submitting..." : "Submit application"}
                            </button>
                        </form>
                    </div>
                </div>
            )}
            {reportingJob && (
                <div className="fixed inset-0 z-[80] bg-black/75 backdrop-blur-sm flex items-center justify-center p-4">
                    <div className="w-full max-w-lg bg-[#111C30] border border-white/[0.1] rounded-2xl shadow-2xl overflow-hidden">

                        <div className="p-5 md:p-6 border-b border-white/[0.08] flex items-start justify-between">
                            <div>
                                <div className="flex items-center gap-2 text-red-400 mb-2">
                                    <Flag size={17} />
                                    <span className="text-xs font-bold uppercase tracking-wider">
                                        Listing feedback
                                    </span>
                                </div>

                                <h2 className="text-white text-xl font-bold">
                                    Report this listing
                                </h2>

                                <p className="text-gray-400 text-sm mt-1">
                                    Help us keep the platform safe and trustworthy.
                                </p>
                            </div>

                            <button
                                type="button"
                                onClick={() => setReportingJob(null)}
                                className="text-gray-500 hover:text-white p-1"
                                aria-label="Close report form"
                            >
                                <X size={20} />
                            </button>
                        </div>

                        <form onSubmit={handleReport} className="p-5 md:p-6 space-y-5">

                            <div className="bg-[#0B1220] border border-white/[0.06] rounded-xl p-4">
                                <p className="text-gray-500 text-xs">
                                    Listing being reported
                                </p>
                                <p className="text-white font-semibold text-sm mt-1">
                                    {reportingJob.title}
                                </p>
                                <p className="text-gray-400 text-xs mt-1">
                                    {reportingJob.company?.name || "Company"}
                                </p>
                            </div>

                            <div>
                                <label className="block text-gray-200 text-sm font-medium mb-2">
                                    Why are you reporting this listing?
                                    <span className="text-red-400 ml-1">*</span>
                                </label>

                                <select
                                    required
                                    value={reportReason}
                                    onChange={e => setReportReason(e.target.value)}
                                    className="w-full bg-[#0B1220] border border-white/[0.1] rounded-xl px-4 py-3 text-sm text-white outline-none focus:border-blue-500"
                                >
                                    <option value="">Select a reason</option>
                                    <option value="fake_listing">Fake or fraudulent listing</option>
                                    <option value="misleading_information">Misleading information</option>
                                    <option value="scam_or_fraud">Scam or suspicious activity</option>
                                    <option value="inappropriate_content">Inappropriate content</option>
                                    <option value="other">Other</option>
                                </select>
                            </div>

                            <div>
                                <label className="block text-gray-200 text-sm font-medium mb-2">
                                    Additional details
                                    <span className="text-gray-500 text-xs font-normal ml-2">
                                        (Optional)
                                    </span>
                                </label>

                                <textarea
                                    value={reportDetails}
                                    onChange={e => setReportDetails(e.target.value)}
                                    rows={4}
                                    maxLength={1000}
                                    placeholder="Tell us more about the issue..."
                                    className="w-full bg-[#0B1220] border border-white/[0.1] rounded-xl px-4 py-3 text-sm text-white placeholder:text-gray-600 outline-none focus:border-blue-500 resize-none"
                                />

                                <p className="text-gray-600 text-[10px] text-right mt-1">
                                    {reportDetails.length}/1000
                                </p>
                            </div>

                            <div className="bg-amber-500/[0.07] border border-amber-500/15 rounded-xl p-3">
                                <p className="text-amber-400 text-xs leading-relaxed">
                                    Reports are reviewed by our administration team.
                                    Please provide accurate information.
                                </p>
                            </div>

                            <div className="flex items-center justify-end gap-2 pt-2">
                                <button
                                    type="button"
                                    onClick={() => setReportingJob(null)}
                                    className="px-4 py-2.5 rounded-xl border border-white/10 text-gray-400 hover:text-white text-sm font-medium transition"
                                >
                                    Cancel
                                </button>

                                <button
                                    type="submit"
                                    disabled={submittingReport || !reportReason}
                                    className="px-5 py-2.5 rounded-xl bg-red-500 hover:bg-red-400 disabled:opacity-40 disabled:cursor-not-allowed text-white text-sm font-semibold flex items-center gap-2 transition"
                                >
                                    <Flag size={15} />
                                    {submittingReport ? "Submitting..." : "Submit report"}
                                </button>
                            </div>
                        </form>
                    </div>
                </div>
            )}
        </DashboardLayout>
    )
}

export default Jobs