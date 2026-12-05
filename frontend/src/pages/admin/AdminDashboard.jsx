
import {
  Users,
  Building2,
  BriefcaseBusiness,
  Flag,
  CheckCircle2,
  Clock3,
  ArrowRight,
  ShieldCheck
} from "lucide-react";

import DashboardLayout from "../../layouts/DashboardLayout";
import StatCard from "../../components/dashboard/StatCard";

const pendingCompanies = [
  {
    name: "NextGen Technologies",
    email: "hr@nextgen.example",
    date: "Dec 03, 2026"
  },
  {
    name: "Creative Labs",
    email: "admin@creative.example",
    date: "Dec 02, 2026"
  },
  {
    name: "CloudSphere",
    email: "jobs@cloudsphere.example",
    date: "Dec 01, 2026"
  }
];

function AdminDashboard() {
  return (
    <DashboardLayout role="admin">

      {/* HEADER */}
      <div className="mb-8">
        <p className="text-purple-400 text-xs font-semibold tracking-wider">
          PLATFORM ADMINISTRATION
        </p>

        <h1 className="text-white text-2xl md:text-3xl font-bold mt-2">
          Platform overview
        </h1>

        <p className="text-gray-400 text-sm mt-2">
          Monitor users, companies and platform activity.
        </p>
      </div>

      {/* STATISTICS */}
      <div className="grid sm:grid-cols-2 xl:grid-cols-4 gap-5">

        <StatCard title="Total Users" value="1,248"
          change="+86" icon={Users} color="blue" />

        <StatCard title="Companies" value="86"
          change="+12" icon={Building2} color="green" />

        <StatCard title="Published Jobs" value="324"
          change="+24" icon={BriefcaseBusiness} color="purple" />

        <StatCard title="Pending Reports" value="07"
          icon={Flag} color="orange" />

      </div>

      {/* ADMIN ACTIONS */}
      <div className="grid md:grid-cols-2 xl:grid-cols-4 gap-4 mt-8">

        {[
          {
            title: "Manage Users",
            description: "Review and manage accounts.",
            icon: Users,
            path: "/admin/users"
          },
          {
            title: "Verify Companies",
            description: "Review company registrations.",
            icon: ShieldCheck,
            path: "/admin/companies"
          },
          {
            title: "Manage Jobs",
            description: "Monitor published listings.",
            icon: BriefcaseBusiness,
            path: "/admin/jobs"
          },
          {
            title: "Review Reports",
            description: "Handle reported listings.",
            icon: Flag,
            path: "/admin/reports"
          }
        ].map(item => {
          const Icon = item.icon;

          return (
            <a key={item.title} href={item.path}
              className="bg-[#111C30] border border-white/[0.08]
              hover:border-purple-500/30 rounded-2xl p-5
              transition group">

              <div className="w-11 h-11 bg-purple-500/10
                rounded-xl flex items-center justify-center">
                <Icon size={21} className="text-purple-400" />
              </div>

              <h3 className="text-white font-semibold mt-5">
                {item.title}
              </h3>

              <p className="text-gray-500 text-xs mt-2">
                {item.description}
              </p>

              <ArrowRight size={16}
                className="text-gray-500 mt-5 group-hover:text-purple-400 transition" />

            </a>
          );
        })}

      </div>

      {/* COMPANY VERIFICATION */}
      <div className="mt-8 bg-[#111C30]
        border border-white/[0.08] rounded-2xl overflow-hidden">

        <div className="p-6 flex justify-between items-center
          border-b border-white/[0.08]">

          <div>
            <h3 className="text-white font-semibold">
              Pending company verification
            </h3>
            <p className="text-gray-500 text-xs mt-1">
              Companies awaiting administrative review.
            </p>
          </div>

          <span className="bg-amber-500/10 text-amber-400
            px-3 py-1.5 rounded-full text-xs">
            3 Pending
          </span>
        </div>

        <div className="divide-y divide-white/[0.06]">
          {pendingCompanies.map(company => (
            <div key={company.name}
              className="p-5 flex flex-col sm:flex-row
              sm:items-center justify-between gap-4">

              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl
                  bg-purple-500/10 flex items-center justify-center">
                  <Building2 size={19} className="text-purple-400" />
                </div>

                <div>
                  <p className="text-white text-sm font-semibold">
                    {company.name}
                  </p>
                  <p className="text-gray-500 text-xs mt-1">
                    {company.email}
                  </p>
                </div>
              </div>

              <div className="flex items-center justify-between sm:justify-end gap-5">
                <span className="text-gray-500 text-xs">
                  {company.date}
                </span>

                <span className="text-amber-400 bg-amber-500/10
                  px-3 py-1.5 rounded-full text-[10px]">
                  Pending review
                </span>
              </div>

            </div>
          ))}
        </div>

      </div>

      {/* PLATFORM HEALTH */}
      <div className="mt-8 bg-gradient-to-r
        from-[#171536] to-[#111C30] border
        border-purple-500/20 rounded-2xl p-6">

        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-purple-500/15
            flex items-center justify-center">
            <CheckCircle2 className="text-purple-400" />
          </div>

          <div>
            <h3 className="text-white text-sm font-semibold">
              Platform administration
            </h3>
            <p className="text-gray-400 text-xs mt-1">
              Review reports and keep the platform organized.
            </p>
          </div>
        </div>

      </div>

    </DashboardLayout>
  );
}

export default AdminDashboard;
