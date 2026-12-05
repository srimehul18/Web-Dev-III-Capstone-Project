
import {
  BriefcaseBusiness,
  Users,
  Eye,
  UserCheck,
  Plus,
  ArrowRight,
  MapPin,
  Clock3
} from "lucide-react";

import DashboardLayout from "../../layouts/DashboardLayout";
import StatCard from "../../components/dashboard/StatCard";

const jobs = [
  {
    title: "Frontend Developer",
    department: "Engineering",
    applicants: 24,
    views: 156,
    status: "Active",
    date: "Dec 02, 2026"
  },
  {
    title: "UI/UX Designer Intern",
    department: "Design",
    applicants: 18,
    views: 112,
    status: "Active",
    date: "Dec 01, 2026"
  },
  {
    title: "Backend Developer",
    department: "Engineering",
    applicants: 12,
    views: 87,
    status: "Closed",
    date: "Nov 25, 2026"
  }
];

function RecruiterDashboard() {
  return (
    <DashboardLayout role="recruiter">

      <div className="flex flex-col md:flex-row
        justify-between md:items-center gap-4 mb-8">

        <div>
          <p className="text-emerald-400 text-xs font-semibold tracking-wider">
            EMPLOYER OVERVIEW
          </p>

          <h1 className="text-white text-2xl md:text-3xl font-bold mt-2">
            Welcome back, Alex!
          </h1>

          <p className="text-gray-400 text-sm mt-2">
            Here's an overview of your hiring activity.
          </p>
        </div>

        <a href="/recruiter/jobs/new"
          className="bg-blue-600 hover:bg-blue-500
          text-white px-5 py-3 rounded-xl text-sm
          font-semibold flex items-center justify-center gap-2">
          <Plus size={17} /> Post a new job
        </a>

      </div>

      {/* STATISTICS */}
      <div className="grid sm:grid-cols-2 xl:grid-cols-4 gap-5">

        <StatCard title="Active Listings" value="08"
          change="+2" icon={BriefcaseBusiness} color="blue" />

        <StatCard title="Total Applicants" value="64"
          change="+12" icon={Users} color="green" />

        <StatCard title="Profile Views" value="355"
          change="+18%" icon={Eye} color="purple" />

        <StatCard title="Shortlisted" value="14"
          change="+4" icon={UserCheck} color="orange" />

      </div>

      {/* HIRING OVERVIEW */}
      <div className="mt-8 grid lg:grid-cols-3 gap-6">

        <div className="lg:col-span-2 bg-[#111C30]
          border border-white/[0.08] rounded-2xl p-6">

          <div className="flex justify-between items-center mb-6">
            <div>
              <h3 className="text-white font-semibold">
                Your job listings
              </h3>
              <p className="text-gray-500 text-xs mt-1">
                Manage your current openings.
              </p>
            </div>

            <a href="/recruiter/jobs"
              className="text-blue-400 text-xs font-semibold">
              View all
            </a>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-left min-w-[570px]">
              <thead>
                <tr className="text-gray-500 text-xs border-b border-white/10">
                  <th className="pb-4 font-medium">Job title</th>
                  <th className="pb-4 font-medium">Applicants</th>
                  <th className="pb-4 font-medium">Posted</th>
                  <th className="pb-4 font-medium">Status</th>
                </tr>
              </thead>

              <tbody>
                {jobs.map(job => (
                  <tr key={job.title}
                    className="border-b border-white/[0.05]">
                    <td className="py-5">
                      <p className="text-white text-sm font-semibold">
                        {job.title}
                      </p>
                      <p className="text-gray-500 text-xs mt-1">
                        {job.department}
                      </p>
                    </td>

                    <td className="py-5 text-gray-300 text-sm">
                      {job.applicants}
                    </td>

                    <td className="py-5 text-gray-400 text-xs">
                      {job.date}
                    </td>

                    <td className="py-5">
                      <span className={`px-3 py-1.5 rounded-full text-[10px] ${
                        job.status === "Active"
                          ? "bg-emerald-500/10 text-emerald-400"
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
        </div>

        {/* QUICK ACTIONS */}
        <div className="bg-[#111C30] border border-white/[0.08]
          rounded-2xl p-6">

          <h3 className="text-white font-semibold">
            Quick actions
          </h3>

          <p className="text-gray-500 text-xs mt-1 mb-6">
            Manage your hiring workflow.
          </p>

          {[
            ["Post a job", "Create a new opening", BriefcaseBusiness, "/recruiter/jobs/new"],
            ["Review applicants", "View candidate applications", Users, "/recruiter/applicants"],
            ["Company profile", "Update company information", Eye, "/recruiter/company"]
          ].map(([title, description, Icon, path]) => (
            <a href={path} key={title}
              className="flex items-center gap-3 p-4
              rounded-xl bg-[#0A1220] border border-white/[0.06]
              hover:border-blue-500/30 transition mb-3">

              <div className="w-10 h-10 rounded-lg bg-blue-500/10
                flex items-center justify-center">
                <Icon size={19} className="text-blue-400" />
              </div>

              <div className="flex-1">
                <p className="text-white text-xs font-semibold">
                  {title}
                </p>
                <p className="text-gray-500 text-[10px] mt-1">
                  {description}
                </p>
              </div>

              <ArrowRight size={15} className="text-gray-500" />
            </a>
          ))}

        </div>
      </div>

      {/* RECENT APPLICANTS */}
      <div className="mt-8 bg-[#111C30]
        border border-white/[0.08] rounded-2xl p-6">

        <div className="flex justify-between items-center mb-5">
          <div>
            <h3 className="text-white font-semibold">
              Hiring activity
            </h3>
            <p className="text-gray-500 text-xs mt-1">
              Monitor your recruitment process.
            </p>
          </div>
          <Clock3 size={19} className="text-gray-500" />
        </div>

        <div className="flex flex-col md:flex-row gap-4
          justify-between items-start md:items-center
          bg-[#0A1220] p-5 rounded-xl border border-white/[0.06]">

          <div>
            <p className="text-white text-sm font-semibold">
              New applications received
            </p>
            <p className="text-gray-500 text-xs mt-1">
              Your active listings have received new applications.
            </p>
          </div>

          <a href="/recruiter/applicants"
            className="text-blue-400 text-xs font-semibold flex items-center gap-2">
            Review applicants <ArrowRight size={15} />
          </a>
        </div>

      </div>

    </DashboardLayout>
  );
}

export default RecruiterDashboard;
