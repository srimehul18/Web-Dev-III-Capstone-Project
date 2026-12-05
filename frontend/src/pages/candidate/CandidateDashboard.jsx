
import {
  BriefcaseBusiness,
  FileText,
  Bookmark,
  CheckCircle2,
  MapPin,
  ArrowRight,
  Clock3,
  Sparkles
} from "lucide-react";

import DashboardLayout from "../../layouts/DashboardLayout";
import StatCard from "../../components/dashboard/StatCard";

const applications = [
  {
    company: "TechNova",
    position: "Frontend Developer",
    date: "Dec 02, 2026",
    status: "Under Review",
    color: "amber"
  },
  {
    company: "DesignLabs",
    position: "UI/UX Intern",
    date: "Dec 01, 2026",
    status: "Shortlisted",
    color: "green"
  },
  {
    company: "CloudWorks",
    position: "Backend Developer",
    date: "Nov 28, 2026",
    status: "Applied",
    color: "blue"
  }
];

const recommendedJobs = [
  {
    title: "React Developer Intern",
    company: "PixelWorks",
    location: "Remote",
    type: "Internship",
    salary: "₹18K/month"
  },
  {
    title: "Junior Web Developer",
    company: "CodeSphere",
    location: "Delhi",
    type: "Full-time",
    salary: "₹4–6 LPA"
  }
];

function CandidateDashboard() {
  return (
    <DashboardLayout role="candidate">

      {/* HEADER */}
      <div className="flex flex-col md:flex-row
        justify-between md:items-center gap-4 mb-8">

        <div>
          <p className="text-blue-400 text-xs font-semibold tracking-wider">
            CANDIDATE OVERVIEW
          </p>
          <h1 className="text-white text-2xl md:text-3xl
            font-bold mt-2">
            Welcome back, John!
          </h1>
          <p className="text-gray-400 text-sm mt-2">
            Here's what's happening with your career journey.
          </p>
        </div>

        <a href="/candidate/jobs"
          className="bg-blue-600 hover:bg-blue-500
          text-white px-5 py-3 rounded-xl text-sm
          font-semibold flex items-center justify-center gap-2">
          Find opportunities <ArrowRight size={16} />
        </a>

      </div>

      {/* STATISTICS */}
      <div className="grid sm:grid-cols-2 xl:grid-cols-4 gap-5">

        <StatCard title="Applications" value="12"
          change="+3" icon={FileText} color="blue" />

        <StatCard title="Shortlisted" value="04"
          change="+2" icon={CheckCircle2} color="green" />

        <StatCard title="Saved Jobs" value="08"
          icon={Bookmark} color="purple" />

        <StatCard title="Interviews" value="02"
          change="+1" icon={BriefcaseBusiness} color="orange" />

      </div>

      {/* PROFILE COMPLETION */}
      <div className="mt-8 bg-gradient-to-r
        from-[#142B4D] to-[#111C30] border
        border-blue-500/20 rounded-2xl p-6">

        <div className="flex flex-col md:flex-row
          justify-between md:items-center gap-5">

          <div>
            <div className="flex items-center gap-2">
              <Sparkles size={17} className="text-blue-400" />
              <h3 className="text-white font-semibold">
                Complete your profile
              </h3>
            </div>

            <p className="text-gray-400 text-sm mt-2">
              A complete profile helps recruiters understand your potential.
            </p>

            <div className="mt-5 w-full md:w-72 h-2
              bg-white/10 rounded-full overflow-hidden">
              <div className="w-[75%] h-full bg-blue-500 rounded-full" />
            </div>

            <p className="text-blue-300 text-xs mt-2">
              75% completed
            </p>
          </div>

          <a href="/candidate/profile"
            className="border border-blue-400/30
            text-blue-300 hover:bg-blue-500/10
            px-5 py-3 rounded-xl text-sm font-semibold
            flex items-center justify-center gap-2">
            Complete profile <ArrowRight size={15} />
          </a>

        </div>
      </div>

      {/* APPLICATIONS + RECOMMENDATIONS */}
      <div className="grid xl:grid-cols-3 gap-6 mt-8">

        {/* APPLICATION TABLE */}
        <div className="xl:col-span-2 bg-[#111C30]
          border border-white/[0.08] rounded-2xl overflow-hidden">

          <div className="p-6 flex justify-between items-center
            border-b border-white/[0.08]">

            <div>
              <h3 className="text-white font-semibold">
                Recent applications
              </h3>
              <p className="text-gray-500 text-xs mt-1">
                Track your latest job applications.
              </p>
            </div>

            <a href="/candidate/applications"
              className="text-blue-400 text-xs font-semibold">
              View all
            </a>
          </div>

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
                {applications.map((app) => (
                  <tr key={app.company}
                    className="border-b border-white/[0.05]
                    hover:bg-white/[0.02] transition">

                    <td className="p-5">
                      <p className="text-white text-sm font-semibold">
                        {app.position}
                      </p>
                      <p className="text-gray-500 text-xs mt-1">
                        {app.company}
                      </p>
                    </td>

                    <td className="p-5 text-gray-400 text-xs">
                      {app.date}
                    </td>

                    <td className="p-5">
                      <span className={`px-3 py-1.5 rounded-full
                        text-[10px] font-medium ${
                          app.color === "green"
                            ? "bg-emerald-500/10 text-emerald-400"
                            : app.color === "amber"
                            ? "bg-amber-500/10 text-amber-400"
                            : "bg-blue-500/10 text-blue-400"
                        }`}>
                        {app.status}
                      </span>
                    </td>

                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* RECOMMENDED JOBS */}
        <div className="bg-[#111C30] border
          border-white/[0.08] rounded-2xl p-6">

          <h3 className="text-white font-semibold">
            Recommended jobs
          </h3>

          <p className="text-gray-500 text-xs mt-1 mb-5">
            Opportunities to explore.
          </p>

          <div className="space-y-5">
            {recommendedJobs.map((job) => (
              <div key={job.title}
                className="border-b border-white/[0.07] pb-5 last:border-0">

                <div className="flex justify-between items-start">
                  <div>
                    <h4 className="text-white text-sm font-semibold">
                      {job.title}
                    </h4>
                    <p className="text-gray-500 text-xs mt-1">
                      {job.company}
                    </p>
                  </div>

                  <BriefcaseBusiness size={18}
                    className="text-blue-400" />
                </div>

                <div className="flex items-center gap-2
                  text-gray-500 text-xs mt-3">
                  <MapPin size={13} /> {job.location}
                </div>

                <div className="flex justify-between items-center mt-3">
                  <span className="text-blue-300 text-[10px]">
                    {job.type} · {job.salary}
                  </span>

                  <ArrowRight size={15} className="text-gray-500" />
                </div>

              </div>
            ))}
          </div>

          <a href="/candidate/jobs"
            className="text-blue-400 text-xs font-semibold
            mt-3 flex items-center gap-2">
            Explore more <ArrowRight size={14} />
          </a>

        </div>
      </div>

    </DashboardLayout>
  );
}

export default CandidateDashboard;
