import { useEffect, useState } from "react"
import { Link } from "react-router-dom"
import {
  Users,
  Building2,
  BriefcaseBusiness,
  FileText,
  ShieldCheck,
  ArrowRight,
  RefreshCw
} from "lucide-react"
import DashboardLayout from "../../layouts/DashboardLayout"
import StatCard from "../../components/dashboard/StatCard"
import { getAdminStats, getAdminCompanies } from "../../api/admin"

function AdminDashboard() {
  const [stats, setStats] = useState(null)
  const [companies, setCompanies] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState("")

  const loadDashboard = async () => {
    try {
      setLoading(true)
      setError("")

      const [statsData, companiesData] = await Promise.all([
        getAdminStats(),
        getAdminCompanies()
      ])

      setStats(statsData)
      setCompanies((companiesData.companies || []).filter(company => !company.isVerified).slice(0, 5))
    } catch (err) {
      setError(err.response?.data?.message || "Unable to load admin dashboard")
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    loadDashboard()
  }, [])

  const cards = [
    { title: "Total Users", value: stats?.totalUsers ?? 0, icon: Users, color: "blue" },
    { title: "Companies", value: stats?.totalCompanies ?? 0, icon: Building2, color: "green" },
    { title: "Total Jobs", value: stats?.totalJobs ?? 0, icon: BriefcaseBusiness, color: "purple" },
    { title: "Applications", value: stats?.totalApplications ?? 0, icon: FileText, color: "orange" }
  ]

  const actions = [
    { title: "Manage Users", description: "Review and manage user accounts.", icon: Users, path: "/admin/users" },
    { title: "Verify Companies", description: "Review company registrations.", icon: ShieldCheck, path: "/admin/companies" },
    { title: "Manage Jobs", description: "Monitor platform job listings.", icon: BriefcaseBusiness, path: "/admin/jobs" }
  ]

  return (
    <DashboardLayout role="admin">
      <div className="space-y-8">
        <div className="flex items-end justify-between gap-4">
          <div>
            <p className="text-purple-400 text-xs font-bold tracking-wider">PLATFORM ADMINISTRATION</p>
            <h1 className="text-white text-2xl md:text-3xl font-bold mt-2">Platform overview</h1>
            <p className="text-gray-400 text-sm mt-2">Monitor users, companies and platform activity.</p>
          </div>
          <button onClick={loadDashboard} className="p-3 rounded-xl border border-white/10 text-gray-400 hover:text-white">
            <RefreshCw size={17} />
          </button>
        </div>

        {error && <div className="p-4 rounded-xl bg-red-500/10 border border-red-500/20 text-red-400 text-sm">{error}</div>}

        {loading ? (
          <div className="grid sm:grid-cols-2 xl:grid-cols-4 gap-5">
            {[1, 2, 3, 4].map(n => <div key={n} className="h-32 rounded-2xl bg-[#111C30] animate-pulse" />)}
          </div>
        ) : (
          <div className="grid sm:grid-cols-2 xl:grid-cols-4 gap-5">
            {cards.map(card => (
              <StatCard key={card.title} title={card.title} value={card.value} icon={card.icon} color={card.color} />
            ))}
          </div>
        )}

        <div className="grid md:grid-cols-3 gap-4">
          {actions.map(item => {
            const Icon = item.icon
            return (
              <Link key={item.path} to={item.path} className="bg-[#111C30] border border-white/[0.08] hover:border-purple-500/30 rounded-2xl p-5 transition group">
                <div className="w-11 h-11 bg-purple-500/10 rounded-xl flex items-center justify-center">
                  <Icon size={21} className="text-purple-400" />
                </div>
                <h3 className="text-white font-semibold mt-5">{item.title}</h3>
                <p className="text-gray-500 text-xs mt-2">{item.description}</p>
                <ArrowRight size={16} className="text-gray-500 mt-5 group-hover:text-purple-400" />
              </Link>
            )
          })}
        </div>

        <div className="bg-[#111C30] border border-white/[0.08] rounded-2xl overflow-hidden">
          <div className="p-5 md:p-6 border-b border-white/[0.08] flex justify-between items-center">
            <div>
              <h2 className="text-white font-semibold">Pending company verification</h2>
              <p className="text-gray-500 text-xs mt-1">Companies awaiting administrative review.</p>
            </div>
            <Link to="/admin/companies" className="text-purple-400 text-xs font-semibold">View all</Link>
          </div>

          {loading ? (
            <div className="p-8 text-gray-500 text-sm">Loading companies...</div>
          ) : companies.length === 0 ? (
            <div className="p-8 text-center text-gray-500 text-sm">No companies awaiting verification.</div>
          ) : (
            <div className="divide-y divide-white/[0.06]">
              {companies.map(company => (
                <div key={company._id} className="p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-xl bg-purple-500/10 flex items-center justify-center">
                      <Building2 size={18} className="text-purple-400" />
                    </div>
                    <div>
                      <p className="text-white text-sm font-semibold">{company.name}</p>
                      <p className="text-gray-500 text-xs mt-1">{company.owner?.email || company.industry}</p>
                    </div>
                  </div>
                  <span className="text-amber-400 bg-amber-500/10 px-3 py-1.5 rounded-full text-[10px]">Pending review</span>
                </div>
              ))}
            </div>
          )}
        </div>

        <div className="bg-gradient-to-r from-[#171536] to-[#111C30] border border-purple-500/20 rounded-2xl p-6 flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-purple-500/15 flex items-center justify-center">
            <ShieldCheck className="text-purple-400" />
          </div>
          <div>
            <h3 className="text-white text-sm font-semibold">Platform administration</h3>
            <p className="text-gray-400 text-xs mt-1">
              {stats?.activeJobs ?? 0} active jobs · {stats?.pendingApplications ?? 0} pending applications
            </p>
          </div>
        </div>
      </div>
    </DashboardLayout>
  )
}

export default AdminDashboard