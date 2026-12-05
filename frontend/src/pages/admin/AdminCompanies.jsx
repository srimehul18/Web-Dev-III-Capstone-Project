import { useEffect, useState } from "react"
import { Building2, MapPin, Globe, ShieldCheck, ShieldX, RefreshCw } from "lucide-react"
import DashboardLayout from "../../layouts/DashboardLayout"
import { getAdminCompanies, verifyCompany } from "../../api/admin"

function AdminCompanies() {
  const [companies, setCompanies] = useState([])
  const [filter, setFilter] = useState("all")
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState("")
  const [busy, setBusy] = useState("")

  const loadCompanies = async () => {
    try {
      setLoading(true)
      setError("")
      const data = await getAdminCompanies()
      setCompanies(data.companies || [])
    } catch (err) {
      setError(err.response?.data?.message || "Unable to load companies")
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    loadCompanies()
  }, [])

  const toggleVerification = async (company) => {
    try {
      setBusy(company._id)
      setError("")
      const data = await verifyCompany(company._id, !company.isVerified)
      setCompanies(current => current.map(item =>
        item._id === company._id ? data.company : item
      ))
    } catch (err) {
      setError(err.response?.data?.message || "Unable to update verification")
    } finally {
      setBusy("")
    }
  }

  const visibleCompanies = companies.filter(company => {
    if (filter === "verified") return company.isVerified
    if (filter === "pending") return !company.isVerified
    return true
  })

  return (
    <DashboardLayout role="admin">
      <div className="space-y-6">
        <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-4">
          <div>
            <p className="text-purple-400 text-xs font-bold uppercase tracking-wider">Platform administration</p>
            <h1 className="text-white text-2xl md:text-3xl font-bold mt-2">Company Verification</h1>
            <p className="text-gray-400 text-sm mt-2">Review registered companies and manage verification.</p>
          </div>
          <button onClick={loadCompanies} className="p-3 rounded-xl border border-white/10 text-gray-400 hover:text-white self-start"><RefreshCw size={17} /></button>
        </div>

        <div className="flex flex-wrap gap-2">
          {[
            ["all", `All companies (${companies.length})`],
            ["pending", `Pending (${companies.filter(c => !c.isVerified).length})`],
            ["verified", `Verified (${companies.filter(c => c.isVerified).length})`]
          ].map(([value, label]) => (
            <button key={value} onClick={() => setFilter(value)} className={`px-4 py-2 rounded-xl text-xs font-medium border ${filter === value ? "bg-purple-500/15 text-purple-400 border-purple-500/30" : "bg-[#111C30] text-gray-400 border-white/[0.08]"}`}>
              {label}
            </button>
          ))}
        </div>

        {error && <div className="p-3 rounded-xl bg-red-500/10 border border-red-500/20 text-red-400 text-sm">{error}</div>}

        {loading ? <div className="h-64 rounded-2xl bg-[#111C30] animate-pulse" /> : visibleCompanies.length === 0 ? (
          <div className="bg-[#111C30] border border-white/[0.08] rounded-2xl p-12 text-center">
            <Building2 size={34} className="mx-auto text-gray-600 mb-4" />
            <h2 className="text-white font-semibold">No companies found</h2>
            <p className="text-gray-500 text-sm mt-2">There are no companies in this category.</p>
          </div>
        ) : (
          <div className="grid md:grid-cols-2 gap-4">
            {visibleCompanies.map(company => (
              <article key={company._id} className="bg-[#111C30] border border-white/[0.08] rounded-2xl p-5">
                <div className="flex items-start justify-between gap-3">
                  <div className="flex items-center gap-3 min-w-0">
                    <div className="w-12 h-12 rounded-xl bg-purple-500/10 flex items-center justify-center overflow-hidden shrink-0">
                      {company.logo ? <img src={company.logo} alt="" className="w-full h-full object-cover" /> : <Building2 size={21} className="text-purple-400" />}
                    </div>
                    <div className="min-w-0">
                      <h2 className="text-white font-semibold truncate">{company.name}</h2>
                      <p className="text-gray-500 text-xs mt-1">{company.industry}</p>
                    </div>
                  </div>
                  <span className={`shrink-0 px-2.5 py-1 rounded-full text-[10px] ${company.isVerified ? "bg-emerald-500/10 text-emerald-400" : "bg-amber-500/10 text-amber-400"}`}>
                    {company.isVerified ? "Verified" : "Pending"}
                  </span>
                </div>

                <p className="text-gray-400 text-sm mt-4 line-clamp-3">{company.description}</p>

                <div className="space-y-2 mt-4 text-xs text-gray-500">
                  <p className="flex items-center gap-2"><MapPin size={14} />{company.location}</p>
                  <p className="flex items-center gap-2"><Globe size={14} />{company.website || "No website provided"}</p>
                  <p>Owner: <span className="text-gray-300">{company.owner?.name || "Unknown"}</span> · {company.owner?.email || "No email"}</p>
                  <p>Registered: {new Date(company.createdAt).toLocaleDateString("en-IN")}</p>
                </div>

                <button disabled={busy === company._id} onClick={() => toggleVerification(company)} className={`mt-5 w-full rounded-xl py-2.5 text-xs font-semibold flex items-center justify-center gap-2 disabled:opacity-40 ${company.isVerified ? "bg-red-500/10 text-red-400 hover:bg-red-500/15" : "bg-emerald-500/10 text-emerald-400 hover:bg-emerald-500/15"}`}>
                  {company.isVerified ? <ShieldX size={15} /> : <ShieldCheck size={15} />}
                  {company.isVerified ? "Revoke verification" : "Verify company"}
                </button>
              </article>
            ))}
          </div>
        )}
      </div>
    </DashboardLayout>
  )
}

export default AdminCompanies