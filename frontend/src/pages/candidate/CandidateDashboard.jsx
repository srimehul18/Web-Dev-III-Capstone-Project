
import { useEffect, useState } from "react"
import { Link } from "react-router-dom"
import {
  FileText,
  Bookmark,
  CheckCircle2,
  Clock3,
  ArrowRight,
  BriefcaseBusiness,
  MapPin
} from "lucide-react"
import DashboardLayout from "../../layouts/DashboardLayout"
import StatCard from "../../components/dashboard/StatCard"
import { useAuth } from "../../context/AuthContext"
import { getDashboardStats } from "../../api/dashboard"
import { getMyApplications } from "../../api/applications"

function CandidateDashboard() {
  const { user } = useAuth()
  const [stats, setStats] = useState(null)
  const [applications, setApplications] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState("")

  useEffect(() => {
    const fetchDashboard = async () => {
      try {
        setLoading(true)
        setError("")

        const [statsData, applicationsData] = await Promise.all([
          getDashboardStats(),
          getMyApplications()
        ])

        setStats(statsData)
        setApplications(
          applicationsData.applications ||
          applicationsData.data ||
          []
        )
      } catch (err) {
        setError(err.response?.data?.message || "Unable to load dashboard data.")
      } finally {
        setLoading(false)
      }
    }

    fetchDashboard()
  }, [])

  const formatDate = (date) => {
    if (!date) return "—"

    return new Date(date).toLocaleDateString("en-IN", {
      day: "numeric",
      month: "short",
      year: "numeric"
    })
  }

  const getStatusStyle = (status) => {
    const styles = {
      pending: "bg-amber-500/10 text-amber-400",
      reviewed: "bg-blue-500/10 text-blue-400",
      shortlisted: "bg-emerald-500/10 text-emerald-400",
      interview: "bg-purple-500/10 text-purple-400",
      rejected: "bg-red-500/10 text-red-400",
      accepted: "bg-emerald-500/10 text-emerald-400"
    }

    return styles[status] || "bg-white/10 text-gray-400"
  }

  return (
    <DashboardLayout role="candidate">
      <div className="flex flex-col md:flex-row justify-between md:items-center gap-4 mb-8">
        <div>
          <p className="text-blue-400 text-xs font-semibold tracking-wider">
            CANDIDATE OVERVIEW
          </p>
          <h1 className="text-white text-2xl md:text-3xl font-bold mt-2">
            Welcome back, {user?.name?.split(" ")[0] || "Candidate"}!
          </h1>
          <p className="text-gray-400 text-sm mt-2">
            Here's what's happening with your career journey.
          </p>
        </div>

        <Link
          to="/candidate/jobs"
          className="bg-blue-600 hover:bg-blue-500 text-white px-5 py-3 rounded-xl text-sm font-semibold flex items-center justify-center gap-2"
        >
          Find opportunities <ArrowRight size={16} />
        </Link>
      </div>

      {error && (
        <div role="alert" className="mb-6 bg-red-500/10 border border-red-500/20 text-red-400 text-sm p-4 rounded-xl">
          {error}
        </div>
      )}

      <div className="grid sm:grid-cols-2 xl:grid-cols-4 gap-5">
        <StatCard
          title="Applications"
          value={loading ? "—" : stats?.totalApplications ?? 0}
          icon={FileText}
          color="blue"
        />

        <StatCard
          title="Pending"
          value={loading ? "—" : stats?.pendingApplications ?? 0}
          icon={Clock3}
          color="orange"
        />

        <StatCard
          title="Shortlisted"
          value={loading ? "—" : stats?.shortlistedApplications ?? 0}
          icon={CheckCircle2}
          color="green"
        />

        <StatCard
          title="Saved Jobs"
          value={loading ? "—" : stats?.savedJobs ?? 0}
          icon={Bookmark}
          color="purple"
        />
      </div>

      <div className="grid xl:grid-cols-3 gap-6 mt-8">
        <div className="xl:col-span-2 bg-[#111C30] border border-white/[0.08] rounded-2xl overflow-hidden">
          <div className="p-6 flex justify-between items-center border-b border-white/[0.08]">
            <div>
              <h3 className="text-white font-semibold">
                Recent applications
              </h3>
              <p className="text-gray-500 text-xs mt-1">
                Track your latest job applications.
              </p>
            </div>

            <Link to="/candidate/applications" className="text-blue-400 text-xs font-semibold">
              View all
            </Link>
          </div>

          {loading ? (
            <div className="p-8 text-center text-gray-400 text-sm">
              Loading applications...
            </div>
          ) : applications.length === 0 ? (
            <div className="p-10 text-center">
              <FileText size={32} className="mx-auto text-gray-600 mb-3" />
              <p className="text-white font-medium text-sm">
                No applications yet
              </p>
              <p className="text-gray-500 text-xs mt-2">
                Start exploring opportunities and submit your first application.
              </p>
              <Link to="/candidate/jobs" className="inline-flex items-center gap-2 mt-5 text-blue-400 text-sm font-semibold">
                Browse jobs <ArrowRight size={15} />
              </Link>
            </div>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full text-left min-w-[520px]">
                <thead>
                  <tr className="text-gray-500 text-xs border-b border-white/[0.06]">
                    <th className="p-5 font-medium">Position</th>
                    <th className="p-5 font-medium">Applied on</th>
                    <th className="p-5 font-medium">Status</th>
                  </tr>
                </thead>

                <tbody>
                  {applications.slice(0, 5).map((app) => (
                    <tr key={app._id} className="border-b border-white/[0.05] hover:bg-white/[0.02] transition">
                      <td className="p-5">
                        <p className="text-white text-sm font-semibold">
                          {app.job?.title || "Job unavailable"}
                        </p>
                        <p className="text-gray-500 text-xs mt-1">
                          {app.job?.company?.name || "Company"}
                        </p>
                      </td>

                      <td className="p-5 text-gray-400 text-xs">
                        {formatDate(app.appliedAt || app.createdAt)}
                      </td>

                      <td className="p-5">
                        <span className={`px-3 py-1.5 rounded-full text-[10px] font-medium capitalize ${getStatusStyle(app.status)}`}>
                          {app.status}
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
          <h3 className="text-white font-semibold">
            Explore opportunities
          </h3>

          <p className="text-gray-500 text-xs mt-1 mb-6">
            Find a role that matches your skills and interests.
          </p>

          <div className="space-y-5">
            <div className="flex items-start gap-3">
              <div className="w-10 h-10 rounded-xl bg-blue-500/10 flex items-center justify-center shrink-0">
                <BriefcaseBusiness size={19} className="text-blue-400" />
              </div>
              <div>
                <h4 className="text-white text-sm font-semibold">
                  Discover jobs
                </h4>
                <p className="text-gray-500 text-xs mt-1">
                  Browse available jobs and internships.
                </p>
              </div>
            </div>

            <div className="flex items-start gap-3">
              <div className="w-10 h-10 rounded-xl bg-purple-500/10 flex items-center justify-center shrink-0">
                <Bookmark size={19} className="text-purple-400" />
              </div>
              <div>
                <h4 className="text-white text-sm font-semibold">
                  Save opportunities
                </h4>
                <p className="text-gray-500 text-xs mt-1">
                  Keep interesting listings in your saved jobs.
                </p>
              </div>
            </div>

            <div className="flex items-start gap-3">
              <div className="w-10 h-10 rounded-xl bg-emerald-500/10 flex items-center justify-center shrink-0">
                <MapPin size={19} className="text-emerald-400" />
              </div>
              <div>
                <h4 className="text-white text-sm font-semibold">
                  Find your next role
                </h4>
                <p className="text-gray-500 text-xs mt-1">
                  Explore opportunities by location and job type.
                </p>
              </div>
            </div>
          </div>

          <Link
            to="/candidate/jobs"
            className="text-blue-400 text-xs font-semibold mt-7 flex items-center gap-2"
          >
            Explore jobs <ArrowRight size={14} />
          </Link>
        </div>
      </div>
    </DashboardLayout>
  )
}

export default CandidateDashboard
