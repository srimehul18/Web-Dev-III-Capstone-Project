import { useEffect, useState } from "react"
import { Link, useNavigate, useParams } from "react-router-dom"
import { useAuth } from "../context/AuthContext"
import {
    ArrowLeft,
    MapPin,
    BriefcaseBusiness,
    Clock3,
    CalendarDays,
    Building2,
    GraduationCap
} from "lucide-react"
import Navbar from "../components/Navbar"
import { getJobById } from "../api/jobs"

const formatSalary = (salary) => {
    if (!salary || (!salary.min && !salary.max)) return "Not specified"

    const format = (value) => {
        if (value >= 100000) return `₹${(value / 100000).toFixed(1)} LPA`
        return `₹${value.toLocaleString("en-IN")}`
    }

    if (salary.min && salary.max) return `${format(salary.min)} - ${format(salary.max)}`
    return salary.max ? `Up to ${format(salary.max)}` : `From ${format(salary.min)}`
}

const formatDate = (date) => {
    if (!date) return "Not specified"

    return new Date(date).toLocaleDateString("en-IN", {
        day: "numeric",
        month: "long",
        year: "numeric"
    })
}

function JobDetails() {
    const { id } = useParams()
    const navigate = useNavigate()
    const { user } = useAuth()

    const [job, setJob] = useState(null)
    const [loading, setLoading] = useState(true)
    const [error, setError] = useState("")

    useEffect(() => {
        const loadJob = async () => {
            try {
                setLoading(true)
                setError("")

                const data = await getJobById(id)
                setJob(data.job)
            } catch (err) {
                setError(
                    err.response?.data?.message ||
                    "Unable to load this opportunity"
                )
            } finally {
                setLoading(false)
            }
        }

        loadJob()
    }, [id])

    return (
        <div className="min-h-screen bg-[#080D19] text-white">
            <Navbar />

            <main className="max-w-5xl mx-auto px-6 lg:px-10 py-12">
                <Link
                    to="/"
                    className="inline-flex items-center gap-2 text-sm text-blue-400 hover:text-blue-300"
                >
                    <ArrowLeft size={16} /> Back to home
                </Link>

                {loading ? (
                    <div className="mt-8 h-96 rounded-3xl bg-[#101A2B] border border-white/10 animate-pulse" />
                ) : error ? (
                    <div className="mt-8 rounded-2xl border border-red-500/20 bg-red-500/5 p-8">
                        <h1 className="text-xl font-semibold">Opportunity unavailable</h1>
                        <p className="mt-2 text-gray-400">{error}</p>
                        <Link to="/candidate/jobs" className="inline-flex mt-5 text-blue-400">
                            Browse other jobs
                        </Link>
                    </div>
                ) : job ? (
                    <article className="mt-8 rounded-3xl border border-white/10 bg-[#101A2B] p-6 md:p-10">
                        <div className="flex flex-col md:flex-row md:items-start md:justify-between gap-6">
                            <div>
                                <Link
                                    to={`/companies/${job.company?._id}`}
                                    className="inline-flex items-center gap-2 text-blue-400 text-sm font-medium hover:text-blue-300 transition"
                                >
                                    {job.company?.logo && (
                                        <img
                                            src={job.company.logo}
                                            alt=""
                                            className="w-7 h-7 rounded-lg object-contain bg-white p-1"
                                        />
                                    )}
                                    {job.company?.name || "Company"}
                                </Link>

                                <h1 className="mt-3 text-3xl md:text-4xl font-bold">
                                    {job.title}
                                </h1>

                                <div className="mt-5 flex flex-wrap gap-4 text-sm text-gray-400">
                                    <span className="flex items-center gap-2">
                                        <MapPin size={16} /> {job.location}
                                    </span>

                                    <span className="flex items-center gap-2">
                                        <BriefcaseBusiness size={16} />
                                        {job.employmentType || (job.type === "internship" ? "Internship" : "Full-time")}
                                    </span>

                                    <span className="flex items-center gap-2">
                                        <Clock3 size={16} /> {job.workMode || "Not specified"}
                                    </span>
                                </div>
                            </div>

                            <div className="rounded-2xl border border-blue-500/20 bg-blue-500/10 px-5 py-4 min-w-44">
                                <p className="text-xs text-gray-400">Compensation</p>
                                <p className="mt-2 font-semibold">{formatSalary(job.salary)}</p>
                            </div>
                        </div>

                        <div className="grid sm:grid-cols-2 gap-4 mt-8">
                            <div className="rounded-xl bg-[#080D19] p-4">
                                <p className="text-xs text-gray-500 flex items-center gap-2">
                                    <CalendarDays size={14} /> Application deadline
                                </p>
                                <p className="mt-2 text-sm">{formatDate(job.deadline)}</p>
                            </div>

                            <div className="rounded-xl bg-[#080D19] p-4">
                                <p className="text-xs text-gray-500 flex items-center gap-2">
                                    <Building2 size={14} /> Company
                                </p>
                                <p className="mt-2 text-sm">{job.company?.name || "Not specified"}</p>
                            </div>

                            <div className="rounded-xl bg-[#080D19] p-4">
                                <p className="text-xs text-gray-500 flex items-center gap-2">
                                    <GraduationCap size={14} /> Experience
                                </p>
                                <p className="mt-2 text-sm">{job.experience || "Not specified"}</p>
                            </div>

                            <div className="rounded-xl bg-[#080D19] p-4">
                                <p className="text-xs text-gray-500 flex items-center gap-2">
                                    <BriefcaseBusiness size={14} /> Vacancies
                                </p>
                                <p className="mt-2 text-sm">{job.vacancies || "Not specified"}</p>
                            </div>
                        </div>

                        <section className="mt-9">
                            <h2 className="text-xl font-semibold">About this opportunity</h2>
                            <p className="mt-4 whitespace-pre-line leading-7 text-gray-300">
                                {job.description}
                            </p>
                        </section>

                        {job.skills?.length > 0 && (
                            <section className="mt-8">
                                <h2 className="text-xl font-semibold">Skills</h2>

                                <div className="mt-4 flex flex-wrap gap-2">
                                    {job.skills.map((skill) => (
                                        <span
                                            key={skill}
                                            className="rounded-full border border-blue-500/20 bg-blue-500/10 px-3 py-2 text-xs text-blue-300"
                                        >
                                            {skill}
                                        </span>
                                    ))}
                                </div>
                            </section>
                        )}

                        {job.qualifications && (
                            <section className="mt-8">
                                <h2 className="text-xl font-semibold">Qualifications</h2>
                                <p className="mt-3 whitespace-pre-line leading-7 text-gray-300">
                                    {job.qualifications}
                                </p>
                            </section>
                        )}

                        <div className="mt-10 border-t border-white/10 pt-7 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
                            <p className="text-sm text-gray-400">
                                Interested in this opportunity?
                            </p>

                            {user?.role === "candidate" ? (
                                <button
                                    type="button"
                                    onClick={() => navigate("/candidate/jobs")}
                                    className="rounded-xl bg-blue-600 hover:bg-blue-500 px-6 py-3 font-semibold transition"
                                >
                                    Continue to job board
                                </button>
                            ) : !user ? (
                                <button
                                    type="button"
                                    onClick={() => navigate("/login", {
                                        state: { from: `/jobs/${id}` }
                                    })}
                                    className="rounded-xl bg-blue-600 hover:bg-blue-500 px-6 py-3 font-semibold transition"
                                >
                                    Log in to apply
                                </button>
                            ) : null}
                        </div>
                    </article>
                ) : null}
            </main>
        </div>
    )
}

export default JobDetails
