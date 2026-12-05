
import { Menu, Bell, Search, LogOut } from "lucide-react"
import { useNavigate } from "react-router-dom"
import { useAuth } from "../../context/AuthContext"

function Topbar({ onMenuClick, role }) {
  const { user, logout } = useAuth()
  const navigate = useNavigate()

  const roleName = {
    candidate: "Candidate workspace",
    employer: "Employer workspace",
    admin: "Admin workspace"
  }

  const handleLogout = () => {
    logout()
    navigate("/login", { replace: true })
  }

  const initials = user?.name
    ?.split(" ")
    .map((part) => part[0])
    .join("")
    .slice(0, 2)
    .toUpperCase() || "U"

  return (
    <header className="h-[76px] bg-[#0B1220]/90 backdrop-blur-xl border-b border-white/[0.08] flex items-center justify-between px-5 md:px-8 sticky top-0 z-30">
      <div className="flex items-center gap-4">
        <button
          onClick={onMenuClick}
          className="lg:hidden text-gray-400 hover:text-white"
          aria-label="Open sidebar"
        >
          <Menu size={22} />
        </button>

        <div>
          <h2 className="text-white text-sm font-semibold">
            {roleName[role]}
          </h2>
          <p className="text-gray-500 text-xs mt-1 hidden sm:block">
            Welcome back! Here's your overview.
          </p>
        </div>
      </div>

      <div className="flex items-center gap-3 md:gap-5">
        <button className="hidden md:flex items-center gap-2 bg-[#111C30] border border-white/[0.08] rounded-lg px-3 py-2 text-gray-500 text-xs">
          <Search size={15} />
          Quick search...
        </button>

        <button
          className="relative p-2 text-gray-400 hover:text-white transition"
          aria-label="Notifications"
        >
          <Bell size={19} />
        </button>

        <div className="flex items-center gap-3 pl-3 border-l border-white/10">
          <div className="w-9 h-9 rounded-full bg-gradient-to-br from-blue-500 to-cyan-400 flex items-center justify-center text-white text-xs font-bold">
            {initials}
          </div>

          <div className="hidden sm:block">
            <p className="text-white text-xs font-semibold">
              {user?.name || "User"}
            </p>
            <p className="text-gray-500 text-[10px] capitalize">
              {user?.role || role}
            </p>
          </div>

          <button
            onClick={handleLogout}
            title="Logout"
            aria-label="Logout"
            className="p-2 text-gray-400 hover:text-red-400 transition"
          >
            <LogOut size={17} />
          </button>
        </div>
      </div>
    </header>
  )
}

export default Topbar
