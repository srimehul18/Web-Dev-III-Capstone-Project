import { useEffect, useState } from "react"
import { Link, useParams } from "react-router-dom"
import {
  Building2,
  MapPin,
  Globe,
  Users,
  BriefcaseBusiness,
  Clock3,
  ArrowRight,
  BadgeCheck
} from "lucide-react"
import Navbar from "../components/Navbar"
import { getCompanyById } from "../api/companies"
import { getCompanyJobs } from "../api/jobs"

const formatSalary = (salary) => {
  if (!salary || (!salary.min && !salary.max)) return "Not specified"

  const format = (value) => {
    if (value >= 100000) return `₹${(value / 100000).toFixed(1)} LPA`
    return `₹${value.toLocaleString("en-IN")}`
  }

  if (salary.min && salary.max) {
    return `${format(salary.min)} - ${format(salary.max)}`
  }

  return salary.max
    ? `Up to ${format(salary.max)}`
    : `From ${format(salary.min)}`
}

function CompanyDetails() {
  const { id } = useParams()

  const [company, setCompany] = useState(null)
  const [jobs, setJobs] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState("")

  useEffect(() => {
    const loadCompany = async () => {
      try {
        setLoading(true)
        setError("")

        const [companyData, jobsData] = await Promise.all([
          getCompanyById(id),
          getCompanyJobs(id)
        ])

        setCompany(companyData.company)
        setJobs(jobsData.jobs || [])
      } catch (err) {
        setError(
          err.response?.data?.message ||
          "Unable to load company profile"
        )
      } finally {
        setLoading(false)
      }
    }

    loadCompany()
  }, [id])

  if (loading) {
    return (
      <div className="min-h-screen bg-[#080D19] text-white">
        <Navbar />
        <main className="max-w-6xl mx-auto px-6 py-12 animate-pulse">
          <div className="h-48 rounded-3xl bg-[#111C30]" />
          <div className="grid md:grid-cols-3 gap-6 mt-8">
            <div className="h-64 rounded-2xl bg-[#111C30]" />
            <div className="md:col-span-2 h-64 rounded-2xl bg-[#111C30]" />
          </div>
        </main>
      </div>
    )
  }

  if (error || !company) {
    return (
      <div className="min-h-screen bg-[#080D19] text-white">
        <Navbar />
        <main className="max-w-6xl mx-auto px-6 py-16">
          <div className="rounded-2xl border border-red-500/20 bg-[#111C30] p-8">
            <h1 className="text-xl font-bold">Company unavailable</h1>
            <p className="text-gray-400 mt-2">
              {error || "This company could not be found."}
            </p>
            <Link
              to="/candidate/jobs"
              className="inline-flex mt-5 text-blue-400 hover:text-blue-300"
            >
              Browse jobs
            </Link>
          </div>
        </main>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-[#080D19] text-white">
      <Navbar />

      <header className="bg-gradient-to-r from-[#111B35] via-[#25236B] to-[#4338CA] border-b border-white/[0.08]">
        <div className="max-w-6xl mx-auto px-6 lg:px-10 py-10">
          <div className="flex flex-col sm:flex-row sm:items-center gap-5">
            <div className="w-20 h-20 shrink-0 rounded-2xl bg-white flex items-center justify-center overflow-hidden">
              {company.logo ? (
                <img
                  src={company.logo}
                  alt={`${company.name} logo`}
                  className="w-full h-full object-contain p-2"
                />
              ) : (
                <span className="text-2xl font-bold text-indigo-700">
                  {company.name?.slice(0, 2).toUpperCase()}
                </span>
              )}
            </div>

            <div>
              <div className="flex flex-wrap items-center gap-2">
                <h1 className="text-2xl md:text-3xl font-bold">
                  {company.name}
                </h1>

                {company.isVerified && (
                  <BadgeCheck
                    size={23}
                    className="text-emerald-400"
                  />
                )}
              </div>

              <div className="flex flex-wrap gap-x-5 gap-y-2 mt-3 text-sm text-gray-300">
                <span className="flex items-center gap-2">
                  <BriefcaseBusiness size={15} />
                  {company.industry}
                </span>

                <span className="flex items-center gap-2">
                  <MapPin size={15} />
                  {company.location}
                </span>

                <span className="flex items-center gap-2">
                  <Users size={15} />
                  {company.companySize} employees
                </span>

                {company.website && (
                  <a
                    href={company.website}
                    target="_blank"
                    rel="noreferrer"
                    className="flex items-center gap-2 hover:text-white"
                  >
                    <Globe size={15} />
                    Website
                  </a>
                )}
              </div>
            </div>
          </div>
        </div>
      </header>

      <main className="max-w-6xl mx-auto px-6 lg:px-10 py-10">
        <div className="grid lg:grid-cols-3 gap-6">
          <aside className="h-fit rounded-2xl border border-white/[0.08] bg-[#111C30] p-6">
            <h2 className="text-lg font-semibold">About the company</h2>

            <p className="text-sm text-gray-400 leading-7 mt-4 whitespace-pre-line">
              {company.description || "No company description available."}
            </p>

            <div className="mt-7 border-t border-white/[0.08] pt-5">
              <h3 className="text-sm font-semibold text-gray-300">
                Company information
              </h3>

              <div className="mt-4 space-y-4 text-sm">
                <div className="flex items-center gap-3">
                  <Building2 size={17} className="text-blue-400" />
                  <div>
                    <p className="text-gray-500 text-xs">Industry</p>
                    <p className="text-gray-200">{company.industry}</p>
                  </div>
                </div>

                <div className="flex items-center gap-3">
                  <MapPin size={17} className="text-purple-400" />
                  <div>
                    <p className="text-gray-500 text-xs">Location</p>
                    <p className="text-gray-200">{company.location}</p>
                  </div>
                </div>

                <div className="flex items-center gap-3">
                  <Users size={17} className="text-emerald-400" />
                  <div>
                    <p className="text-gray-500 text-xs">Company size</p>
                    <p className="text-gray-200">
                      {company.companySize || "Not specified"}
                    </p>
                  </div>
                </div>
              </div>
            </div>

            {company.owner?.name && (
              <div className="mt-7 border-t border-white/[0.08] pt-5">
                <p className="text-xs text-gray-500">Company recruiter</p>
                <p className="mt-2 text-sm font-semibold">
                  {company.owner.name}
                </p>
                <p className="text-xs text-gray-400">Recruiter</p>
              </div>
            )}
          </aside>

          <section className="lg:col-span-2">
            <div className="flex items-center justify-between gap-3 mb-5">
              <div>
                <h2 className="text-xl font-bold">Open positions</h2>
                <p className="text-sm text-gray-400 mt-1">
                  {jobs.length} active {jobs.length === 1 ? "position" : "positions"}
                </p>
              </div>
            </div>

            {jobs.length === 0 ? (
              <div className="rounded-2xl border border-white/[0.08] bg-[#111C30] p-8 text-center">
                <BriefcaseBusiness
                  size={30}
                  className="mx-auto text-gray-500"
                />
                <h3 className="font-semibold mt-4">No open positions</h3>
                <p className="text-sm text-gray-400 mt-2">
                  This company currently has no active job listings.
                </p>
              </div>
            ) : (
              <div className="space-y-4">
                {jobs.map((job) => (
                  <Link
                    key={job._id}
                    to={`/jobs/${job._id}`}
                    className="block rounded-2xl border border-white/[0.08] bg-[#111C30] p-5 hover:border-blue-500/40 hover:bg-[#142039] transition"
                  >
                    <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-4">
                      <div className="flex items-start gap-3 min-w-0">
                        <div className="w-11 h-11 shrink-0 rounded-xl bg-blue-500/10 flex items-center justify-center overflow-hidden">
                          {company.logo ? (
                            <img
                              src={company.logo}
                              alt=""
                              className="w-full h-full object-contain p-1"
                            />
                          ) : (
                            <Building2 size={20} className="text-blue-400" />
                          )}
                        </div>

                        <div className="min-w-0">
                          <h3 className="font-semibold text-white truncate">
                            {job.title}
                          </h3>
                          <p className="text-sm text-gray-400 mt-1">
                            {company.name}
                          </p>
                        </div>
                      </div>

                      <span className="text-xs rounded-full bg-blue-500/10 text-blue-300 px-3 py-1.5 w-fit">
                        {job.employmentType || job.type}
                      </span>
                    </div>

                    <div className="flex flex-wrap gap-x-5 gap-y-2 mt-5 text-xs text-gray-400">
                      <span className="flex items-center gap-1.5">
                        <MapPin size={14} />
                        {job.location}
                      </span>

                      <span className="flex items-center gap-1.5">
                        <BriefcaseBusiness size={14} />
                        {job.workMode || "Not specified"}
                      </span>

                      <span className="flex items-center gap-1.5">
                        <Clock3 size={14} />
                        {formatSalary(job.salary)}
                      </span>
                    </div>

                    {job.skills?.length > 0 && (
                      <div className="flex flex-wrap gap-2 mt-5">
                        {job.skills.slice(0, 5).map((skill) => (
                          <span
                            key={skill}
                            className="rounded-lg bg-white/[0.05] border border-white/[0.06] px-2.5 py-1 text-xs text-gray-300"
                          >
                            {skill}
                          </span>
                        ))}
                      </div>
                    )}

                    <div className="flex items-center justify-between mt-5 pt-4 border-t border-white/[0.06]">
                      <span className="text-xs text-gray-500">
                        Posted {new Date(job.createdAt).toLocaleDateString("en-IN")}
                      </span>

                      <span className="text-sm text-blue-400 flex items-center gap-2">
                        View opportunity
                        <ArrowRight size={15} />
                      </span>
                    </div>
                  </Link>
                ))}
              </div>
            )}
          </section>
        </div>
      </main>
    </div>
  )
}

export default CompanyDetails
