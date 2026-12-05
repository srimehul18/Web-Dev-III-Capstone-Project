import { BriefcaseBusiness, Sparkles, ArrowRight } from "lucide-react";

function AuthLayout({ children, title, subtitle, isRegister = false }) {
  return (
    <div className="min-h-screen bg-[#080D19] text-white flex">

      {/* LEFT PANEL */}
      <div className="hidden lg:flex w-1/2 relative overflow-hidden
        bg-gradient-to-br from-[#102344] via-[#0B172B] to-[#080D19]
        flex-col justify-between p-12 xl:p-16">

        <div className="absolute top-20 right-0 w-96 h-96
          bg-blue-500/15 blur-[120px] rounded-full" />

        <div className="absolute bottom-0 left-0 w-80 h-80
          bg-cyan-500/10 blur-[100px] rounded-full" />

        <a href="/" className="relative flex items-center gap-3">
          <div className="w-10 h-10 bg-blue-600 rounded-xl
            flex items-center justify-center">
            <BriefcaseBusiness size={21} />
          </div>
          <span className="text-xl font-bold">
            JobPortal<span className="text-blue-400">.</span>
          </span>
        </a>

        <div className="relative max-w-lg">
          <div className="inline-flex items-center gap-2
            text-blue-300 bg-blue-500/10 border border-blue-400/20
            rounded-full px-4 py-2 text-xs font-semibold">
            <Sparkles size={14} />
            YOUR NEXT CHAPTER STARTS HERE
          </div>

          <h1 className="text-5xl xl:text-6xl font-bold
            leading-tight tracking-tight mt-8">
            {isRegister ? "Create your path." : "Welcome back."}

            <span className="block text-transparent bg-clip-text
              bg-gradient-to-r from-blue-400 to-cyan-300">
              Make your move.
            </span>
          </h1>

          <p className="text-gray-400 mt-7 leading-relaxed text-base">
            {isRegister
              ? "Join a platform designed to connect talent with meaningful opportunities."
              : "Your next opportunity could be just around the corner. Continue your journey with us."
            }
          </p>

          <div className="mt-12 p-6 rounded-2xl
            bg-white/[0.04] border border-white/10">

            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl
                bg-blue-500/15 flex items-center justify-center">
                <ArrowRight className="text-blue-400" />
              </div>
              <div>
                <p className="font-semibold text-sm">
                  One platform. New possibilities.
                </p>
                <p className="text-gray-500 text-xs mt-1">
                  Discover. Connect. Grow.
                </p>
              </div>
            </div>

          </div>
        </div>

        <p className="relative text-gray-600 text-xs">
          © 2026 JobPortal. All rights reserved.
        </p>

      </div>

      {/* RIGHT PANEL */}
      <div className="w-full lg:w-1/2 flex flex-col
        justify-center items-center px-6 py-12 sm:px-12">

        <div className="w-full max-w-md">

          <a href="/" className="lg:hidden flex items-center
            justify-center gap-2 mb-12">
            <BriefcaseBusiness className="text-blue-400" />
            <span className="font-bold text-xl">
              JobPortal<span className="text-blue-400">.</span>
            </span>
          </a>

          <div className="mb-9">
            <h2 className="text-3xl font-bold tracking-tight">
              {title}
            </h2>
            <p className="text-gray-400 text-sm mt-3">
              {subtitle}
            </p>
          </div>

          {children}

        </div>
      </div>
    </div>
  );
}

export default AuthLayout;
