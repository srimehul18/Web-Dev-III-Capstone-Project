import { useEffect, useState } from "react"
import { Search, Users, RefreshCw, ShieldCheck, ShieldOff } from "lucide-react"
import DashboardLayout from "../../layouts/DashboardLayout"
import { getAdminUsers, updateUserStatus } from "../../api/admin"

function AdminUsers() {
  const [users, setUsers] = useState([])
  const [search, setSearch] = useState("")
  const [role, setRole] = useState("")
  const [page, setPage] = useState(1)
  const [pages, setPages] = useState(1)
  const [total, setTotal] = useState(0)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState("")
  const [busy, setBusy] = useState("")

  const loadUsers = async (nextPage = page) => {
    try {
      setLoading(true)
      setError("")
      const data = await getAdminUsers({ search, role, page: nextPage, limit: 10 })
      setUsers(data.users || [])
      setPages(data.pages || 1)
      setTotal(data.total || 0)
      setPage(nextPage)
    } catch (err) {
      setError(err.response?.data?.message || "Unable to load users")
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    loadUsers(1)
  }, [])

  const handleSearch = (event) => {
    event.preventDefault()
    loadUsers(1)
  }

  const toggleStatus = async (user) => {
    try {
      setBusy(user._id)
      setError("")
      const data = await updateUserStatus(user._id, !user.isActive)
      setUsers(current => current.map(item =>
        item._id === user._id ? { ...item, isActive: data.user.isActive } : item
      ))
    } catch (err) {
      setError(err.response?.data?.message || "Unable to update user")
    } finally {
      setBusy("")
    }
  }

  return (
    <DashboardLayout role="admin">
      <div className="space-y-6">
        <div>
          <p className="text-purple-400 text-xs font-bold uppercase tracking-wider">Platform administration</p>
          <h1 className="text-white text-2xl md:text-3xl font-bold mt-2">Manage Users</h1>
          <p className="text-gray-400 text-sm mt-2">Search accounts and manage access to the platform.</p>
        </div>

        <form onSubmit={handleSearch} className="bg-[#111C30] border border-white/[0.08] rounded-2xl p-4 flex flex-col md:flex-row gap-3">
          <div className="relative flex-1">
            <Search size={17} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-500" />
            <input value={search} onChange={e => setSearch(e.target.value)} placeholder="Search name or email..." className="w-full bg-[#0B1220] border border-white/10 rounded-xl pl-10 pr-4 py-3 text-sm text-white outline-none focus:border-purple-500" />
          </div>
          <select value={role} onChange={e => setRole(e.target.value)} className="bg-[#0B1220] border border-white/10 rounded-xl px-4 py-3 text-sm text-gray-300 outline-none">
            <option value="">All roles</option>
            <option value="candidate">Candidates</option>
            <option value="employer">Employers</option>
            <option value="admin">Admins</option>
          </select>
          <button className="bg-purple-600 hover:bg-purple-500 text-white rounded-xl px-5 py-3 text-sm font-semibold">Search</button>
          <button type="button" onClick={() => { setSearch(""); setRole(""); setTimeout(() => loadUsers(1), 0) }} className="p-3 border border-white/10 rounded-xl text-gray-400 hover:text-white" title="Refresh">
            <RefreshCw size={17} />
          </button>
        </form>

        {error && <div className="p-3 rounded-xl bg-red-500/10 border border-red-500/20 text-red-400 text-sm">{error}</div>}

        <div className="bg-[#111C30] border border-white/[0.08] rounded-2xl overflow-hidden">
          <div className="p-5 border-b border-white/[0.08] flex items-center justify-between">
            <div className="flex items-center gap-2 text-white font-semibold"><Users size={18} className="text-purple-400" />User accounts</div>
            <span className="text-gray-500 text-xs">{total} users</span>
          </div>

          {loading ? <div className="p-10 text-center text-gray-500 text-sm">Loading users...</div> : users.length === 0 ? (
            <div className="p-12 text-center text-gray-500 text-sm">No users found.</div>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full text-left min-w-[700px]">
                <thead className="bg-[#0D1728] text-gray-500 text-xs">
                  <tr>
                    <th className="px-5 py-4 font-medium">User</th>
                    <th className="px-5 py-4 font-medium">Role</th>
                    <th className="px-5 py-4 font-medium">Joined</th>
                    <th className="px-5 py-4 font-medium">Status</th>
                    <th className="px-5 py-4 font-medium">Action</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-white/[0.06]">
                  {users.map(user => (
                    <tr key={user._id}>
                      <td className="px-5 py-4">
                        <p className="text-white text-sm font-medium">{user.name}</p>
                        <p className="text-gray-500 text-xs mt-1">{user.email}</p>
                      </td>
                      <td className="px-5 py-4 text-gray-300 text-xs capitalize">{user.role}</td>
                      <td className="px-5 py-4 text-gray-500 text-xs">{new Date(user.createdAt).toLocaleDateString("en-IN")}</td>
                      <td className="px-5 py-4">
                        <span className={`px-2.5 py-1 rounded-full text-[10px] ${user.isActive ? "bg-emerald-500/10 text-emerald-400" : "bg-red-500/10 text-red-400"}`}>
                          {user.isActive ? "Active" : "Inactive"}
                        </span>
                      </td>
                      <td className="px-5 py-4">
                        {user.role === "admin" ? (
                          <span className="text-gray-600 text-xs">Protected</span>
                        ) : (
                          <button disabled={busy === user._id} onClick={() => toggleStatus(user)} className={`text-xs flex items-center gap-2 disabled:opacity-40 ${user.isActive ? "text-red-400 hover:text-red-300" : "text-emerald-400 hover:text-emerald-300"}`}>
                            {user.isActive ? <ShieldOff size={14} /> : <ShieldCheck size={14} />}
                            {user.isActive ? "Deactivate" : "Activate"}
                          </button>
                        )}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>

        <div className="flex justify-center items-center gap-4">
          <button disabled={page <= 1 || loading} onClick={() => loadUsers(page - 1)} className="px-4 py-2 border border-white/10 rounded-lg text-gray-300 text-sm disabled:opacity-30">Previous</button>
          <span className="text-gray-500 text-sm">Page {page} of {pages}</span>
          <button disabled={page >= pages || loading} onClick={() => loadUsers(page + 1)} className="px-4 py-2 border border-white/10 rounded-lg text-gray-300 text-sm disabled:opacity-30">Next</button>
        </div>
      </div>
    </DashboardLayout>
  )
}

export default AdminUsers