import { useEffect, useState } from "react"
import { Link } from "react-router-dom"
import {
  BriefcaseBusiness,
  Users,
  UserCheck,
  Plus,
  ArrowRight,
  Clock3,
  RefreshCw,
  Building2
} from "lucide-react"
import DashboardLayout from "../../layouts/DashboardLayout"
import StatCard from "../../components/dashboard/StatCard"
import { getDashboardStats } from "../../api/dashboard"
import { getMyJobs } from "../../api/employer"
import { useAuth } from "../../context/AuthContext"

function RecruiterDashboard() {
  const { user } = useAuth()
  const [stats, setStats] = useState(null)
  const [jobs, setJobs] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState("")

  const loadDashboard = async () => {
    try {
      setLoading(true)
      setError("")

      const [statsData, jobsData] = await Promise.all([
        getDashboardStats(),
        getMyJobs()
      ])

      setStats(statsData)
      setJobs((jobsData.jobs || []).slice(0, 5))
    } catch (err) {
      setError(err.response?.data?.message || "Unable to load employer dashboard")
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    loadDashboard()
  }, [])

  const cards = [
    {
      title: "Active Listings",
      value: stats?.activeJobs ?? 0,
      icon: BriefcaseBusiness,
      color: "blue"
    },
    {
      title: "Total Applicants",
      value: stats?.totalApplicants ?? 0,
      icon: Users,
      color: "green"
    },
    {
      title: "Total Job Listings",
      value: stats?.totalJobs ?? 0,
      icon: Building2,
      color: "purple"
    },
    {
      title: "Pending Applications",
      value: stats?.pendingApplications ?? 0,
      icon: UserCheck,
      color: "orange"
    }
  ]

  return (
    <DashboardLayout role="recruiter">
      <div className="space-y-8">

        <div className="flex flex-col md:flex-row justify-between md:items-center gap-4">
          <div>
            <p className="text-emerald-400 text-xs font-semibold tracking-wider">
              EMPLOYER OVERVIEW
            </p>

            <h1 className="text-white text-2xl md:text-3xl font-bold mt-2">
              Welcome back, {user?.name?.split(" ")[0] || "Employer"}!
            </h1>

            <p className="text-gray-400 text-sm mt-2">
              Here's an overview of your hiring activity.
            </p>
          </div>

          <div className="flex gap-2">
            <button
              onClick={loadDashboard}
              className="p-3 rounded-xl border border-white/10 text-gray-400 hover:text-white"
              aria-label="Refresh dashboard"
            >
              <RefreshCw size={17} />
            </button>

            <Link
              to="/employer/jobs/new"
              className="bg-blue-600 hover:bg-blue-500 text-white px-5 py-3 rounded-xl text-sm font-semibold flex items-center justify-center gap-2"
            >
              <Plus size={17} />
              Post a new job
            </Link>
          </div>
        </div>

        {error && (
          <div className="p-4 rounded-xl bg-red-500/10 border border-red-500/20 text-red-400 text-sm">
            {error}
          </div>
        )}

        {loading ? (
          <div className="grid sm:grid-cols-2 xl:grid-cols-4 gap-5">
            {[1, 2, 3, 4].map(n => (
              <div key={n} className="h-32 rounded-2xl bg-[#111C30] animate-pulse" />
            ))}
          </div>
        ) : (
          <div className="grid sm:grid-cols-2 xl:grid-cols-4 gap-5">
            {cards.map(card => (
              <StatCard
                key={card.title}
                title={card.title}
                value={card.value}
                icon={card.icon}
                color={card.color}
              />
            ))}
          </div>
        )}

        <div className="mt-8 grid lg:grid-cols-3 gap-6">

          <div className="lg:col-span-2 bg-[#111C30] border border-white/[0.08] rounded-2xl p-6">

            <div className="flex justify-between items-center mb-6">
              <div>
                <h3 className="text-white font-semibold">
                  Your job listings
                </h3>
                <p className="text-gray-500 text-xs mt-1">
                  Manage your current openings.
                </p>
              </div>

              <Link to="/employer/jobs" className="text-blue-400 text-xs font-semibold">
                View all
              </Link>
            </div>

            {loading ? (
              <div className="h-40 animate-pulse bg-[#0A1220] rounded-xl" />
            ) : jobs.length === 0 ? (
              <div className="py-12 text-center">
                <BriefcaseBusiness size={30} className="mx-auto text-gray-600 mb-3" />
                <p className="text-white text-sm font-semibold">No job listings yet</p>
                <p className="text-gray-500 text-xs mt-2">
                  Post your first opening to start hiring.
                </p>
                <Link to="/employer/jobs/new" className="inline-flex mt-4 text-blue-400 text-xs font-semibold">
                  Create a listing <ArrowRight size={14} className="ml-1" />
                </Link>
              </div>
            ) : (
              <div className="overflow-x-auto">
                <table className="w-full text-left min-w-[570px]">
                  <thead>
                    <tr className="text-gray-500 text-xs border-b border-white/10">
                      <th className="pb-4 font-medium">Job title</th>
                      <th className="pb-4 font-medium">Type</th>
                      <th className="pb-4 font-medium">Posted</th>
                      <th className="pb-4 font-medium">Status</th>
                    </tr>
                  </thead>

                  <tbody>
                    {jobs.map(job => (
                      <tr key={job._id} className="border-b border-white/[0.05]">
                        <td className="py-5">
                          <p className="text-white text-sm font-semibold">
                            {job.title}
                          </p>
                          <p className="text-gray-500 text-xs mt-1">
                            {job.location}
                          </p>
                        </td>

                        <td className="py-5 text-gray-300 text-xs capitalize">
                          {job.type}
                        </td>

                        <td className="py-5 text-gray-400 text-xs">
                          {job.createdAt
                            ? new Date(job.createdAt).toLocaleDateString("en-IN")
                            : "—"}
                        </td>

                        <td className="py-5">
                          <span className={`px-3 py-1.5 rounded-full text-[10px] capitalize ${
                            job.status === "active"
                              ? "bg-emerald-500/10 text-emerald-400"
                              : job.status === "draft"
                                ? "bg-amber-500/10 text-amber-400"
                                : "bg-gray-500/10 text-gray-400"
                          }`}>
                            {job.status}
                          </span>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
          </div>

          <div className="bg-[#111C30] border border-white/[0.08] rounded-2xl p-6">
            <h3 className="text-white font-semibold">Quick actions</h3>

            <p className="text-gray-500 text-xs mt-1 mb-6">
              Manage your hiring workflow.
            </p>

            {[
              ["Post a job", "Create a new opening", BriefcaseBusiness, "/employer/jobs/new"],
              ["Review applicants", "View candidate applications", Users, "/employer/applicants"],
              ["Company profile", "Update company information", Building2, "/employer/company"]
            ].map(([title, description, Icon, path]) => (
              <Link
                to={path}
                key={title}
                className="flex items-center gap-3 p-4 rounded-xl bg-[#0A1220] border border-white/[0.06] hover:border-blue-500/30 transition mb-3"
              >
                <div className="w-10 h-10 rounded-lg bg-blue-500/10 flex items-center justify-center">
                  <Icon size={19} className="text-blue-400" />
                </div>

                <div className="flex-1">
                  <p className="text-white text-xs font-semibold">{title}</p>
                  <p className="text-gray-500 text-[10px] mt-1">{description}</p>
                </div>

                <ArrowRight size={15} className="text-gray-500" />
              </Link>
            ))}
          </div>
        </div>

        <div className="bg-[#111C30] border border-white/[0.08] rounded-2xl p-6">
          <div className="flex justify-between items-center mb-5">
            <div>
              <h3 className="text-white font-semibold">Hiring activity</h3>
              <p className="text-gray-500 text-xs mt-1">
                Monitor your recruitment process.
              </p>
            </div>
            <Clock3 size={19} className="text-gray-500" />
          </div>

          <div className="flex flex-col md:flex-row gap-4 justify-between items-start md:items-center bg-[#0A1220] p-5 rounded-xl border border-white/[0.06]">
            <div>
              <p className="text-white text-sm font-semibold">
                Applications awaiting review
              </p>
              <p className="text-gray-500 text-xs mt-1">
                You currently have {stats?.pendingApplications ?? 0} pending applications.
              </p>
            </div>

            <Link
              to="/employer/applicants"
              className="text-blue-400 text-xs font-semibold flex items-center gap-2"
            >
              Review applicants <ArrowRight size={15} />
            </Link>
          </div>
        </div>

      </div>
    </DashboardLayout>
  )
}

export default RecruiterDashboard