
import { NavLink, Link } from "react-router-dom";
import {
  BriefcaseBusiness,
  LayoutDashboard,
  Search,
  FileText,
  Bookmark,
  UserRound,
  Building2,
  PlusCircle,
  Users,
  ShieldCheck,
  Settings,
  LogOut,
  X
} from "lucide-react";

const menuConfig = {
  candidate: [
    { label: "Overview", path: "/candidate", icon: LayoutDashboard },
    { label: "Find Jobs", path: "/candidate/jobs", icon: Search },
    { label: "My Applications", path: "/candidate/applications", icon: FileText },
    { label: "Saved Jobs", path: "/candidate/saved", icon: Bookmark },
    { label: "My Profile", path: "/candidate/profile", icon: UserRound }
  ],

  recruiter: [
    { label: "Overview", path: "/recruiter", icon: LayoutDashboard },
    { label: "My Job Listings", path: "/recruiter/jobs", icon: BriefcaseBusiness },
    { label: "Post a Job", path: "/recruiter/jobs/new", icon: PlusCircle },
    { label: "Applicants", path: "/recruiter/applicants", icon: Users },
    { label: "Company Profile", path: "/recruiter/company", icon: Building2 }
  ],

  admin: [
    { label: "Overview", path: "/admin", icon: LayoutDashboard },
    { label: "Manage Users", path: "/admin/users", icon: Users },
    { label: "Companies", path: "/admin/companies", icon: Building2 },
    { label: "Job Listings", path: "/admin/jobs", icon: BriefcaseBusiness },
    { label: "Reports", path: "/admin/reports", icon: ShieldCheck }
  ]
};

const roleDetails = {
  candidate: { label: "Candidate", color: "text-blue-400" },
  recruiter: { label: "Employer", color: "text-emerald-400" },
  admin: { label: "Administrator", color: "text-purple-400" }
};

function Sidebar({ role, mobileOpen, setMobileOpen }) {
  const menus = menuConfig[role] || menuConfig.candidate;
  const details = roleDetails[role] || roleDetails.candidate;

  return (
    <>
      {mobileOpen && (
        <div
          onClick={() => setMobileOpen(false)}
          className="fixed inset-0 bg-black/60 z-40 lg:hidden"
        />
      )}

      <aside className={`
        fixed inset-y-0 left-0 z-50 w-64
        bg-[#0B1220] border-r border-white/[0.08]
        flex flex-col transition-transform duration-300
        ${mobileOpen ? "translate-x-0" : "-translate-x-full"}
        lg:translate-x-0
      `}>

        {/* BRAND */}
        <div className="h-[76px] px-6 flex items-center
          justify-between border-b border-white/[0.08]">

          <Link to="/" className="flex items-center gap-3">
            <div className="w-9 h-9 rounded-xl bg-blue-600
              flex items-center justify-center">
              <BriefcaseBusiness size={19} className="text-white" />
            </div>

            <span className="text-lg font-bold text-white">
              JobPortal<span className="text-blue-400">.</span>
            </span>
          </Link>

          <button
            onClick={() => setMobileOpen(false)}
            className="lg:hidden text-gray-400"
            aria-label="Close sidebar"
          >
            <X size={20} />
          </button>
        </div>

        {/* ROLE */}
        <div className="px-5 py-6">
          <p className="text-gray-600 text-[10px]
            uppercase tracking-[0.18em] font-bold mb-3">
            Workspace
          </p>

          <div className="flex items-center gap-3
            bg-[#111C30] border border-white/[0.07]
            rounded-xl p-3">

            <div className="w-9 h-9 rounded-lg bg-blue-500/15
              flex items-center justify-center">
              <UserRound size={18} className="text-blue-400" />
            </div>

            <div>
              <p className="text-white text-xs font-semibold">
                My Workspace
              </p>
              <p className={`text-[10px] mt-1 ${details.color}`}>
                {details.label}
              </p>
            </div>
          </div>
        </div>

        {/* NAVIGATION */}
        <div className="flex-1 px-4 overflow-y-auto">
          <p className="text-gray-600 text-[10px]
            uppercase tracking-[0.18em] font-bold px-3 mb-3">
            Main menu
          </p>

          <nav className="space-y-1">
            {menus.map((item) => {
              const Icon = item.icon;

              return (
                <NavLink
                  key={item.path}
                  to={item.path}
                  end={item.path === `/${role}`}
                  onClick={() => setMobileOpen(false)}
                  className={({ isActive }) => `
                    flex items-center gap-3 px-3 py-3
                    rounded-xl text-sm transition-all
                    ${isActive
                      ? "bg-blue-600/15 text-blue-400 border border-blue-500/15"
                      : "text-gray-400 hover:text-white hover:bg-white/[0.04]"
                    }
                  `}
                >
                  <Icon size={18} />
                  <span className="font-medium">{item.label}</span>
                </NavLink>
              );
            })}
          </nav>
        </div>

        {/* BOTTOM */}
        <div className="p-4 border-t border-white/[0.08] space-y-1">
          <button className="w-full flex items-center gap-3
            px-3 py-3 rounded-xl text-sm text-gray-400
            hover:bg-white/[0.04] hover:text-white transition">
            <Settings size={18} />
            Settings
          </button>

          <Link to="/login"
            className="flex items-center gap-3 px-3 py-3
            rounded-xl text-sm text-gray-400
            hover:bg-red-500/10 hover:text-red-400 transition">
            <LogOut size={18} />
            Sign out
          </Link>
        </div>

      </aside>
    </>
  );
}

export default Sidebar;
