
import { useEffect, useState } from "react"
import { useNavigate } from "react-router-dom"
import { useAuth } from "../context/AuthContext"
import { getJobs } from "../api/jobs"
import {
  ArrowRight,
  ArrowUpRight,
  Search,
  MapPin,
  BriefcaseBusiness,
  Sparkles,
  Code2,
  Palette,
  Database,
  BarChart3,
  Clock3,
  CheckCircle2,
  TrendingUp,
  Users,
  Zap,
  GraduationCap,
  Send
} from "lucide-react"
import Navbar from "../components/Navbar"

const heroPhrases = [
  "moves you forward.",
  "builds your future.",
  "connects you to opportunity."
]

const features = [
  {
    icon: Search,
    title: "Discover opportunities",
    description: "Find jobs and internships that align with your skills, interests and career goals.",
    color: "blue"
  },
  {
    icon: Users,
    title: "Build your profile",
    description: "Showcase your education, experience, skills and professional achievements.",
    color: "purple"
  },
  {
    icon: Send,
    title: "Apply with ease",
    description: "Submit applications and keep your resume and details organized.",
    color: "cyan"
  },
  {
    icon: TrendingUp,
    title: "Track your progress",
    description: "Follow application updates and stay informed throughout your journey.",
    color: "green"
  }
]

const colorStyles = {
  blue: "bg-blue-500/10 text-blue-400 border-blue-500/20",
  purple: "bg-purple-500/10 text-purple-400 border-purple-500/20",
  cyan: "bg-cyan-500/10 text-cyan-400 border-cyan-500/20",
  orange: "bg-orange-500/10 text-orange-400 border-orange-500/20",
  green: "bg-emerald-500/10 text-emerald-400 border-emerald-500/20"
}

function HeroPreview() {
  return (
    <div className="relative w-full max-w-[540px] mx-auto">
      <div className="absolute inset-0 bg-blue-600/20 blur-[100px] rounded-full" />

      <div className="absolute -top-8 -right-2 md:right-0 z-20 bg-[#17243A] border border-white/10 rounded-2xl px-4 py-3 shadow-2xl animate-float">
        <div className="flex items-center gap-3">
          <div className="w-9 h-9 rounded-xl bg-emerald-500/15 flex items-center justify-center">
            <CheckCircle2 className="text-emerald-400" size={19} />
          </div>
          <div>
            <p className="text-white text-xs font-semibold">Application sent!</p>
            <p className="text-gray-500 text-[10px] mt-1">Your journey begins here</p>
          </div>
        </div>
      </div>

      <div className="relative z-10 rounded-3xl border border-white/10 bg-[#111C30]/95 backdrop-blur-xl shadow-2xl shadow-black/50 p-5 md:p-7 rotate-1 hover:rotate-0 transition-transform duration-500">
        <div className="flex items-center justify-between border-b border-white/10 pb-5">
          <div className="flex items-center gap-2">
            <div className="w-3 h-3 rounded-full bg-red-400/80" />
            <div className="w-3 h-3 rounded-full bg-yellow-400/80" />
            <div className="w-3 h-3 rounded-full bg-emerald-400/80" />
          </div>

          <span className="text-gray-500 text-xs">Your career dashboard</span>

          <div className="w-7 h-7 rounded-lg bg-blue-500/15 flex items-center justify-center">
            <BriefcaseBusiness size={14} className="text-blue-400" />
          </div>
        </div>

        <div className="pt-6">
          <div className="flex justify-between items-center">
            <div>
              <p className="text-gray-400 text-xs">Good morning,</p>
              <h3 className="text-white text-xl font-bold mt-1">
                Mehul Srivastava <span className="text-xl">✦</span>
              </h3>
            </div>

            <div className="w-11 h-11 rounded-full bg-gradient-to-br from-blue-500 to-cyan-400 flex items-center justify-center text-white font-bold">
              AM
            </div>
          </div>

          <div className="grid grid-cols-3 gap-3 mt-7">
            {[
              { label: "Applications", value: "12", icon: Send },
              { label: "Shortlisted", value: "04", icon: CheckCircle2 },
              { label: "Interviews", value: "02", icon: Users }
            ].map((stat) => (
              <div key={stat.label} className="bg-[#0A1220] border border-white/[0.07] rounded-xl p-3">
                <stat.icon size={15} className="text-blue-400 mb-3" />
                <p className="text-white text-xl font-bold">{stat.value}</p>
                <p className="text-gray-500 text-[10px] mt-1">{stat.label}</p>
              </div>
            ))}
          </div>

          <div className="mt-6 bg-gradient-to-r from-blue-600/15 to-cyan-500/10 border border-blue-500/20 rounded-2xl p-4">
            <div className="flex justify-between items-center">
              <div className="flex items-center gap-2">
                <Sparkles size={16} className="text-cyan-400" />
                <span className="text-white text-xs font-semibold">Your opportunity match</span>
              </div>
              <span className="text-emerald-400 text-xs font-bold">92%</span>
            </div>

            <div className="w-full bg-white/10 h-1.5 rounded-full mt-4 overflow-hidden">
              <div className="w-[92%] h-full bg-gradient-to-r from-blue-500 to-cyan-400 rounded-full" />
            </div>

            <p className="text-gray-400 text-[10px] mt-3">
              Example skill-match preview
            </p>
          </div>

          <div className="mt-6">
            <div className="flex justify-between items-center mb-4">
              <p className="text-white text-sm font-semibold">Recent activity</p>
              <span className="text-blue-400 text-[10px]">View all</span>
            </div>

            <div className="flex items-center gap-3 bg-[#0A1220] rounded-xl p-3 border border-white/[0.06]">
              <div className="w-10 h-10 bg-purple-500/15 rounded-xl flex items-center justify-center">
                <Code2 size={19} className="text-purple-400" />
              </div>

              <div className="flex-1 min-w-0">
                <p className="text-white text-xs font-semibold">Software Developer</p>
                <p className="text-gray-500 text-[10px] mt-1">NovaTech · Applied recently</p>
              </div>

              <span className="text-amber-400 bg-amber-400/10 border border-amber-400/10 rounded-full px-2 py-1 text-[9px]">
                Pending
              </span>
            </div>
          </div>
        </div>
      </div>

      <div className="absolute -bottom-7 -left-3 md:-left-8 z-20 bg-[#17243A] border border-white/10 rounded-2xl p-4 shadow-2xl animate-float-delayed">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-cyan-500/15 flex items-center justify-center">
            <Zap size={20} className="text-cyan-400" />
          </div>
          <div>
            <p className="text-white text-xs font-bold">New opportunities</p>
            <p className="text-gray-500 text-[10px] mt-1">Discover your next move</p>
          </div>
        </div>
      </div>
    </div>
  )
}

const formatSalary = (salary) => {
  if (!salary || (!salary.min && !salary.max)) return "Salary not specified"

  const format = (value) => {
    if (value >= 100000) return `₹${(value / 100000).toFixed(1)} LPA`
    return `₹${value.toLocaleString("en-IN")}`
  }

  if (salary.min && salary.max) return `${format(salary.min)} - ${format(salary.max)}`
  return salary.max ? `Up to ${format(salary.max)}` : `From ${format(salary.min)}`
}

function JobCard({ job, onOpen }) {
  const Icon = job.icon
  const companyName = job.company?.name || "Company"
  const location = job.location || "Location not specified"
  const workMode = job.workMode || "Not specified"
  const salary = formatSalary(job.salary)

  const listingType = job.type === "internship"
    ? "Internship"
    : job.employmentType || "Full-time"

  return (
    <button
      type="button"
      onClick={() => onOpen(job._id)}
      className="group relative w-full text-left bg-[#101A2B] border border-white/[0.08] hover:border-blue-500/40 rounded-2xl p-5 transition-all duration-300 hover:-translate-y-1 hover:shadow-xl hover:shadow-blue-950/30"
    >
      <div className="flex items-start justify-between">
        <div className={`w-12 h-12 rounded-xl border flex items-center justify-center ${colorStyles[job.color]}`}>
          <Icon size={22} />
        </div>
        <ArrowUpRight size={18} className="text-gray-500 group-hover:text-blue-400 transition-colors" />
      </div>

      <div className="mt-5">
        <p className="text-gray-500 text-xs">{companyName}</p>
        <h3 className="text-white font-semibold text-lg mt-1 group-hover:text-blue-400 transition-colors">
          {job.title}
        </h3>

        <div className="flex flex-wrap items-center gap-x-3 gap-y-2 mt-4 text-gray-400 text-xs">
          <span className="flex items-center gap-1">
            <MapPin size={13} /> {location}
          </span>
          <span className="flex items-center gap-1">
            <Clock3 size={13} /> {workMode}
          </span>
        </div>
      </div>

      <div className="mt-5 pt-4 border-t border-white/[0.08]">
        <div className="flex flex-wrap gap-2">
          <span className="text-blue-300 bg-blue-500/10 border border-blue-500/10 rounded-full px-3 py-1.5 text-[10px] font-medium">
            {listingType}
          </span>
          <span className="text-gray-300 bg-white/[0.05] rounded-full px-3 py-1.5 text-[10px]">
            {salary}
          </span>
        </div>

        <div className="flex items-center justify-between mt-4">
          <span className="text-gray-600 text-[10px]">
            {job.createdAt
              ? new Date(job.createdAt).toLocaleDateString("en-IN", {
                  day: "numeric",
                  month: "short"
                })
              : "Recently posted"}
          </span>

          <span className="flex items-center gap-1 text-blue-400 text-xs font-semibold group-hover:gap-2 transition-all">
            View details <ArrowUpRight size={14} />
          </span>
        </div>
      </div>
    </button>
  )
}

function Home() {
  const navigate = useNavigate()
  const { user } = useAuth()

  const [featuredJobs, setFeaturedJobs] = useState([])
  const [jobsLoading, setJobsLoading] = useState(true)
  const [jobsError, setJobsError] = useState("")

  const [phraseIndex, setPhraseIndex] = useState(0)
  const [typedText, setTypedText] = useState("")
  const [isDeleting, setIsDeleting] = useState(false)

  useEffect(() => {
    const loadFeaturedJobs = async () => {
      try {
        setJobsLoading(true)
        const data = await getJobs({ page: 1, limit: 4 })

        const icons = [Code2, Palette, Database, BarChart3]
        const colors = ["blue", "purple", "cyan", "orange"]

        setFeaturedJobs(
          (data.jobs || []).slice(0, 4).map((job, index) => ({
            ...job,
            icon: icons[index % icons.length],
            color: colors[index % colors.length]
          }))
        )
      } catch (error) {
        setJobsError(
          error.response?.data?.message ||
          "Unable to load opportunities right now"
        )
      } finally {
        setJobsLoading(false)
      }
    }

    loadFeaturedJobs()
  }, [])

  const openJob = (jobId) => {
    const destination = `/jobs/${jobId}`

    if (!user) {
      navigate("/login", { state: { from: destination } })
      return
    }

    navigate(destination)
  }

  useEffect(() => {
    const currentPhrase = heroPhrases[phraseIndex]
    let timeout

    if (!isDeleting && typedText === currentPhrase) {
      timeout = setTimeout(() => {
        setIsDeleting(true)
      }, 1600)
    } else if (isDeleting && typedText === "") {
      setIsDeleting(false)
      setPhraseIndex((current) => (current + 1) % heroPhrases.length)
    } else {
      timeout = setTimeout(() => {
        setTypedText(
          currentPhrase.slice(
            0,
            typedText.length + (isDeleting ? -1 : 1)
          )
        )
      }, isDeleting ? 35 : 75)
    }

    return () => clearTimeout(timeout)
  }, [typedText, isDeleting, phraseIndex])

  return (
    <div className="min-h-screen bg-[#080D19] text-white overflow-hidden">
      <Navbar />

      <section className="relative min-h-[680px] flex items-center">
        <div className="absolute inset-0 pointer-events-none">
          <div className="absolute top-10 left-[-150px] w-[500px] h-[500px] bg-blue-600/10 blur-[140px] rounded-full" />
          <div className="absolute bottom-0 right-[-100px] w-[500px] h-[500px] bg-cyan-500/[0.08] blur-[140px] rounded-full" />

          <div
            className="absolute inset-0 opacity-[0.035]"
            style={{
              backgroundImage: "linear-gradient(rgba(255,255,255,.4) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,.4) 1px, transparent 1px)",
              backgroundSize: "60px 60px",
              maskImage: "linear-gradient(to bottom, black, transparent)"
            }}
          />
        </div>

        <div className="relative max-w-7xl mx-auto px-6 lg:px-10 py-24 w-full grid lg:grid-cols-2 gap-16 items-center">
          <div className="text-center lg:text-left">
            <div className="inline-flex items-center gap-2 bg-blue-500/[0.08] border border-blue-400/20 text-blue-300 px-4 py-2 rounded-full text-xs font-semibold mb-8">
              <Sparkles size={14} />
              YOUR NEXT OPPORTUNITY STARTS HERE
            </div>

            <h1 className="text-5xl md:text-6xl xl:text-[68px] font-bold tracking-tight leading-[1.12]">
              <span className="block">Find work that</span>

              <span className="block mt-3 min-h-[1.2em] text-transparent bg-clip-text bg-gradient-to-r from-blue-400 via-cyan-300 to-blue-300">
                {typedText}
                <span className="inline-block ml-1 w-[3px] h-[0.85em] align-middle bg-cyan-300 animate-pulse" />
              </span>
            </h1>

            <p className="mt-7 text-gray-400 text-base md:text-lg max-w-xl mx-auto lg:mx-0 leading-relaxed">
              Your skills deserve the right opportunity. Discover meaningful jobs, explore internships and connect with employers who see your potential.
            </p>

            <div className="mt-9 flex flex-col sm:flex-row justify-center lg:justify-start gap-4">
              <a
                href="#jobs"
                className="group flex items-center justify-center gap-3 bg-blue-600 hover:bg-blue-500 px-7 py-4 rounded-xl font-semibold shadow-xl shadow-blue-600/20 transition-all"
              >
                Explore opportunities
                <ArrowRight size={18} className="group-hover:translate-x-1 transition-transform" />
              </a>

              <a
                href="/register"
                className="flex items-center justify-center gap-2 border border-white/10 hover:bg-white/[0.05] hover:border-white/20 px-7 py-4 rounded-xl font-semibold transition"
              >
                I'm hiring
                <ArrowUpRight size={17} />
              </a>
            </div>

            <div className="mt-9 flex flex-wrap justify-center lg:justify-start gap-6 text-gray-500 text-xs">
              <span className="flex items-center gap-2">
                <CheckCircle2 size={14} className="text-emerald-400" />
                Discover opportunities
              </span>
              <span className="flex items-center gap-2">
                <CheckCircle2 size={14} className="text-emerald-400" />
                Track applications
              </span>
            </div>
          </div>

          <div className="relative py-8 lg:py-0">
            <HeroPreview />
          </div>
        </div>
      </section>

      <section className="relative z-20 max-w-6xl mx-auto px-6 lg:px-10 -mt-2 pb-20">
        <div className="bg-[#111C30] border border-white/10 rounded-2xl p-5 md:p-6 shadow-2xl shadow-black/30">
          <div className="flex items-center gap-2 mb-5">
            <Search size={17} className="text-blue-400" />
            <h2 className="text-white text-sm font-semibold">Find your next opportunity</h2>
          </div>

          <form onSubmit={(e) => e.preventDefault()} className="grid md:grid-cols-[1fr_1fr_auto] gap-3">
            <label className="flex items-center gap-3 bg-[#080D19] border border-white/[0.08] focus-within:border-blue-500/50 rounded-xl px-4 py-4 transition">
              <Search size={19} className="text-gray-500 shrink-0" />
              <input
                type="text"
                placeholder="Job title, skills or keyword"
                className="bg-transparent outline-none w-full text-sm text-white placeholder:text-gray-600"
              />
            </label>

            <label className="flex items-center gap-3 bg-[#080D19] border border-white/[0.08] focus-within:border-blue-500/50 rounded-xl px-4 py-4 transition">
              <MapPin size={19} className="text-gray-500 shrink-0" />
              <input
                type="text"
                placeholder="City or remote"
                className="bg-transparent outline-none w-full text-sm text-white placeholder:text-gray-600"
              />
            </label>

            <button
              type="submit"
              className="bg-blue-600 hover:bg-blue-500 px-8 py-4 rounded-xl text-sm font-semibold transition flex items-center justify-center gap-2"
            >
              Search jobs <ArrowRight size={16} />
            </button>
          </form>
        </div>
      </section>

      <section id="jobs" className="py-24 border-t border-white/[0.06]">
        <div className="max-w-7xl mx-auto px-6 lg:px-10">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
            <div>
              <div className="flex items-center gap-2 text-blue-400 text-xs font-bold tracking-[0.2em] mb-4">
                <span className="w-7 h-px bg-blue-500" />
                EXPLORE OPPORTUNITIES
              </div>

              <h2 className="text-3xl md:text-4xl font-bold tracking-tight">
                Find your next big move.
              </h2>

              <p className="text-gray-400 mt-3 text-sm md:text-base">
                Explore roles that match your ambitions.
              </p>
            </div>

            <a
              href="/candidate/jobs"
              className="flex items-center gap-2 text-blue-400 hover:text-blue-300 text-sm font-semibold transition"
            >
              View all opportunities <ArrowRight size={16} />
            </a>
          </div>

          {jobsLoading ? (
            <div className="grid sm:grid-cols-2 xl:grid-cols-4 gap-5">
              {[1, 2, 3, 4].map((item) => (
                <div key={item} className="h-64 rounded-2xl border border-white/[0.08] bg-[#101A2B] animate-pulse" />
              ))}
            </div>
          ) : jobsError ? (
            <p className="text-center text-sm text-gray-400 py-12">{jobsError}</p>
          ) : featuredJobs.length ? (
            <div className="grid sm:grid-cols-2 xl:grid-cols-4 gap-5">
              {featuredJobs.map((job) => (
                <JobCard key={job._id} job={job} onOpen={openJob} />
              ))}
            </div>
          ) : (
            <p className="text-center text-sm text-gray-400 py-12">
              No active opportunities are available right now. Please check back soon.
            </p>
          )}

          <div className="mt-8 text-center">
            <a
              href="/candidate/jobs"
              className="inline-flex items-center gap-2 border border-white/10 hover:border-blue-500/40 hover:bg-blue-500/[0.05] rounded-xl px-6 py-3 text-gray-300 hover:text-white text-sm font-medium transition"
            >
              Explore all opportunities <ArrowUpRight size={17} />
            </a>
          </div>
        </div>
      </section>

      <section id="features" className="py-24 bg-[#0B1322] border-y border-white/[0.06]">
        <div className="max-w-7xl mx-auto px-6 lg:px-10">
          <div className="max-w-2xl mb-14">
            <div className="flex items-center gap-2 text-blue-400 text-xs font-bold tracking-[0.2em] mb-4">
              <span className="w-7 h-px bg-blue-500" />
              BUILT AROUND YOU
            </div>

            <h2 className="text-3xl md:text-5xl font-bold tracking-tight leading-tight">
              Everything you need to
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-cyan-300"> move forward.</span>
            </h2>

            <p className="text-gray-400 mt-5 leading-relaxed">
              From discovering your next role to tracking every application, manage your career journey in one place.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-5">
            <div className="lg:col-span-2 lg:row-span-2 relative overflow-hidden bg-gradient-to-br from-[#142847] to-[#101A2B] border border-blue-500/20 rounded-3xl p-7 md:p-9 group">
              <div className="absolute -right-20 -top-20 w-64 h-64 bg-blue-500/15 blur-[90px] rounded-full" />

              <div className="relative z-10">
                <div className="w-12 h-12 rounded-2xl bg-blue-500/15 border border-blue-400/20 flex items-center justify-center">
                  <GraduationCap className="text-blue-400" size={25} />
                </div>

                <h3 className="text-2xl font-bold mt-7">
                  Your profile. Your potential.
                </h3>

                <p className="text-gray-400 text-sm leading-relaxed mt-4 max-w-sm">
                  Build a professional candidate profile, highlight your skills, showcase your experience and make your resume stand out.
                </p>

                <div className="mt-9 bg-[#0A1425]/80 border border-white/10 rounded-2xl p-5 max-w-sm group-hover:border-blue-400/30 transition">
                  <div className="flex items-center gap-3">
                    <div className="w-11 h-11 rounded-full bg-gradient-to-br from-blue-500 to-cyan-400 flex items-center justify-center font-bold">
                      AM
                    </div>
                    <div>
                      <p className="text-white text-sm font-semibold">Your professional profile</p>
                      <p className="text-gray-500 text-xs mt-1">Skills · Education · Experience</p>
                    </div>
                  </div>

                  <div className="mt-5 flex gap-2 flex-wrap">
                    {["React", "JavaScript", "Node.js", "UI Design"].map(skill => (
                      <span key={skill} className="bg-blue-500/10 border border-blue-500/10 text-blue-300 text-[10px] px-3 py-1.5 rounded-full">
                        {skill}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </div>

            {features.filter(f => f.title !== "Build your profile").map((feature) => {
              const Icon = feature.icon

              return (
                <div
                  key={feature.title}
                  className="bg-[#111C30] border border-white/[0.08] hover:border-blue-500/30 rounded-3xl p-6 transition-all duration-300 hover:-translate-y-1"
                >
                  <div className={`w-11 h-11 rounded-xl border flex items-center justify-center ${colorStyles[feature.color]}`}>
                    <Icon size={21} />
                  </div>

                  <h3 className="text-white font-semibold text-lg mt-6">
                    {feature.title}
                  </h3>

                  <p className="text-gray-400 text-sm leading-relaxed mt-3">
                    {feature.description}
                  </p>

                  <div className="mt-6 flex items-center text-blue-400 text-xs font-semibold gap-2">
                    Made simple <ArrowRight size={14} />
                  </div>
                </div>
              )
            })}
          </div>
        </div>
      </section>

      <section id="about" className="py-24 px-6 lg:px-10">
        <div className="relative max-w-7xl mx-auto overflow-hidden rounded-[32px] border border-blue-400/20 bg-gradient-to-br from-[#142D53] via-[#10203B] to-[#0D182B] p-10 md:p-16 text-center">
          <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[500px] h-[300px] bg-blue-500/20 blur-[120px] rounded-full" />

          <div className="relative z-10 max-w-2xl mx-auto">
            <div className="inline-flex items-center gap-2 border border-blue-300/20 bg-blue-400/10 text-blue-300 rounded-full px-4 py-2 text-xs font-semibold mb-7">
              <Sparkles size={14} />
              YOUR NEXT CHAPTER STARTS HERE
            </div>

            <h2 className="text-3xl md:text-5xl font-bold leading-tight tracking-tight">
              Your next opportunity is closer than you think.
            </h2>

            <p className="text-blue-100/60 mt-5 leading-relaxed">
              Take the first step towards your next career move. Create your profile and start exploring opportunities.
            </p>

            <div className="mt-9 flex flex-col sm:flex-row justify-center gap-4">
              <a
                href="/register"
                className="inline-flex items-center justify-center gap-2 bg-blue-500 hover:bg-blue-400 text-white px-7 py-4 rounded-xl font-semibold transition shadow-lg shadow-blue-500/20"
              >
                Get started today <ArrowRight size={17} />
              </a>

              <a
                href="/candidate/jobs"
                className="inline-flex items-center justify-center gap-2 border border-white/15 hover:bg-white/5 text-white px-7 py-4 rounded-xl font-semibold transition"
              >
                Browse jobs <BriefcaseBusiness size={17} />
              </a>
            </div>
          </div>
        </div>
      </section>

      <footer className="border-t border-white/[0.08] bg-[#070B14]">
        <div className="max-w-7xl mx-auto px-6 lg:px-10 py-10">
          <div className="flex flex-col md:flex-row justify-between gap-8">
            <div>
              <a href="/" className="flex items-center gap-3">
                <div className="w-9 h-9 rounded-xl bg-blue-600 flex items-center justify-center">
                  <BriefcaseBusiness size={19} />
                </div>
                <span className="text-lg font-bold">
                  JobPortal<span className="text-blue-400">.</span>
                </span>
              </a>

              <p className="text-gray-500 text-sm mt-4 max-w-xs leading-relaxed">
                Connecting talent with opportunity. Your journey, your next move.
              </p>
            </div>

            <div className="flex flex-wrap gap-12 text-sm">
              <div className="space-y-3">
                <p className="text-white font-semibold">Explore</p>
                <a href="#jobs" className="block text-gray-500 hover:text-white transition">Find Jobs</a>
                <a href="#features" className="block text-gray-500 hover:text-white transition">Features</a>
              </div>

              <div className="space-y-3">
                <p className="text-white font-semibold">Account</p>
                <a href="/login" className="block text-gray-500 hover:text-white transition">Log in</a>
                <a href="/register" className="block text-gray-500 hover:text-white transition">Register</a>
              </div>
            </div>
          </div>

          <div className="border-t border-white/[0.08] mt-10 pt-6 flex flex-col sm:flex-row justify-between gap-3 text-xs text-gray-600">
            <p>© 2026 JobPortal. All rights reserved.</p>
            <p>Built to connect talent with opportunity.</p>
          </div>
        </div>
      </footer>
    </div>
  )
}

export default Home
