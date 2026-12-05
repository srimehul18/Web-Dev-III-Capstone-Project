import { useEffect, useState } from "react"
import { Building2, Save, Globe, MapPin } from "lucide-react"
import DashboardLayout from "../../layouts/DashboardLayout"
import { getMyCompany, createCompany, updateCompany } from "../../api/employer"

const blank = { name: "", description: "", website: "", industry: "", location: "", companySize: "1-10", logo: "" }

function CompanyProfile() {
  const [company, setCompany] = useState(null)
  const [form, setForm] = useState(blank)
  const [loading, setLoading] = useState(true)
  const [saving, setSaving] = useState(false)
  const [error, setError] = useState("")
  const [message, setMessage] = useState("")

  useEffect(() => {
    const load = async () => {
      try {
        const data = await getMyCompany()
        setCompany(data)
        setForm({
          name: data.name || "", description: data.description || "",
          website: data.website || "", industry: data.industry || "",
          location: data.location || "", companySize: data.companySize || "1-10",
          logo: data.logo || ""
        })
      } catch (err) {
        if (err.response?.status !== 404) setError(err.response?.data?.message || "Unable to load company profile")
      } finally {
        setLoading(false)
      }
    }
    load()
  }, [])

  const change = (key, value) => setForm(current => ({ ...current, [key]: value }))
  const field = "w-full bg-[#0B1220] border border-white/[0.08] rounded-xl px-4 py-3 text-sm text-white outline-none focus:border-blue-500"

  const submit = async (event) => {
    event.preventDefault()
    try {
      setSaving(true)
      setError("")
      setMessage("")
      const result = company ? await updateCompany(company._id, form) : await createCompany(form)
      setCompany(result)
      setMessage(company ? "Company profile updated" : "Company profile created")
    } catch (err) {
      setError(err.response?.data?.message || "Unable to save company profile")
    } finally {
      setSaving(false)
    }
  }

  if (loading) return <DashboardLayout role="recruiter"><div className="h-80 rounded-2xl bg-[#111C30] animate-pulse"/></DashboardLayout>

  return (
    <DashboardLayout role="recruiter">
      <div className="max-w-4xl space-y-6">
        <div><p className="text-emerald-400 text-xs font-bold uppercase tracking-wider">Your organization</p><h1 className="text-white text-2xl md:text-3xl font-bold mt-2">Company Profile</h1><p className="text-gray-400 text-sm mt-2">Employers need a company profile before posting jobs.</p></div>
        {message && <div className="p-3 rounded-xl bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 text-sm">{message}</div>}
        {error && <div className="p-3 rounded-xl bg-red-500/10 border border-red-500/20 text-red-400 text-sm">{error}</div>}
        <form onSubmit={submit} className="bg-[#111C30] border border-white/[0.08] rounded-2xl p-5 md:p-7 space-y-5">
          <div className="flex items-center gap-3 pb-4 border-b border-white/[0.08]"><div className="w-11 h-11 rounded-xl bg-blue-500/10 text-blue-400 flex items-center justify-center"><Building2 size={21}/></div><div><h2 className="text-white font-semibold">Organization details</h2><p className="text-gray-500 text-xs mt-1">{company ? "Update your company information" : "Create your company profile"}</p></div></div>
          <div className="grid md:grid-cols-2 gap-4">
            <label className="space-y-2"><span className="text-gray-400 text-xs">Company name *</span><input required value={form.name} onChange={e => change("name", e.target.value)} className={field}/></label>
            <label className="space-y-2"><span className="text-gray-400 text-xs">Industry *</span><input required value={form.industry} onChange={e => change("industry", e.target.value)} className={field} placeholder="Technology, Finance..."/></label>
            <label className="space-y-2"><span className="text-gray-400 text-xs">Location *</span><input required value={form.location} onChange={e => change("location", e.target.value)} className={field}/></label>
            <label className="space-y-2"><span className="text-gray-400 text-xs">Company size</span><select value={form.companySize} onChange={e => change("companySize", e.target.value)} className={field}><option>1-10</option><option>11-50</option><option>51-200</option><option>201-500</option><option>500+</option></select></label>
            <label className="space-y-2 md:col-span-2"><span className="text-gray-400 text-xs">Website</span><input type="url" value={form.website} onChange={e => change("website", e.target.value)} className={field} placeholder="https://example.com"/></label>
            <label className="space-y-2 md:col-span-2"><span className="text-gray-400 text-xs">Logo URL</span><input type="url" value={form.logo} onChange={e => change("logo", e.target.value)} className={field} placeholder="https://..."/></label>
          </div>
          <label className="block space-y-2"><span className="text-gray-400 text-xs">Company description *</span><textarea required rows={5} value={form.description} onChange={e => change("description", e.target.value)} className={`${field} resize-y`}/></label>
          {company?.isVerified !== undefined && <p className={`text-xs ${company.isVerified ? "text-emerald-400" : "text-amber-400"}`}>Verification: {company.isVerified ? "Verified" : "Pending verification"}</p>}
          <button disabled={saving} className="bg-blue-600 hover:bg-blue-500 disabled:opacity-50 text-white rounded-xl px-5 py-3 text-sm font-semibold flex items-center gap-2"><Save size={16}/>{saving ? "Saving..." : company ? "Save company profile" : "Create company profile"}</button>
        </form>
      </div>
    </DashboardLayout>
  )
}

export default CompanyProfile