
import { BriefcaseBusiness, Menu, X, ArrowUpRight } from "lucide-react";
import { useState } from "react";

function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <nav className="sticky top-0 z-50 border-b border-white/[0.08] bg-[#080D19]/85 backdrop-blur-2xl">
      <div className="max-w-7xl mx-auto px-6 lg:px-10 h-[76px] flex items-center justify-between">

        {/* LOGO */}
        <a href="/" className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-blue-500 to-cyan-400 flex items-center justify-center shadow-lg shadow-blue-500/20">
            <BriefcaseBusiness size={21} className="text-white" />
          </div>

          <span className="text-xl font-bold tracking-tight text-white">
            JobPortal<span className="text-blue-400">.</span>
          </span>
        </a>

        {/* DESKTOP NAVIGATION */}
        <div className="hidden md:flex items-center gap-9 text-sm font-medium text-gray-400">
          <a href="#jobs" className="hover:text-white transition-colors">
            Find Jobs
          </a>

          <a href="#features" className="hover:text-white transition-colors">
            Features
          </a>

          <a href="#about" className="hover:text-white transition-colors">
            About
          </a>
        </div>

        {/* ACTIONS */}
        <div className="hidden md:flex items-center gap-5">
          <a href="/login"
            className="text-sm font-medium text-gray-300 hover:text-white transition">
            Log in
          </a>

          <a href="/register"
            className="group flex items-center gap-2 bg-blue-600 hover:bg-blue-500 text-white px-5 py-3 rounded-xl text-sm font-semibold transition-all shadow-lg shadow-blue-600/20">
            Get Started
            <ArrowUpRight size={16} className="group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
          </a>
        </div>

        {/* MOBILE MENU BUTTON */}
        <button
          onClick={() => setMenuOpen(!menuOpen)}
          className="md:hidden text-white p-2"
          aria-label="Toggle navigation"
          aria-expanded={menuOpen}
        >
          {menuOpen ? <X size={23} /> : <Menu size={23} />}
        </button>
      </div>

      {/* MOBILE MENU */}
      {menuOpen && (
        <div className="md:hidden border-t border-white/10 bg-[#0B1220] px-6 py-6 space-y-5">
          <a href="#jobs" onClick={() => setMenuOpen(false)}
            className="block text-gray-300 hover:text-white">
            Find Jobs
          </a>

          <a href="#features" onClick={() => setMenuOpen(false)}
            className="block text-gray-300 hover:text-white">
            Features
          </a>

          <a href="#about" onClick={() => setMenuOpen(false)}
            className="block text-gray-300 hover:text-white">
            About
          </a>

          <div className="pt-4 border-t border-white/10 flex gap-4">
            <a href="/login" className="text-gray-300 py-2">
              Log in
            </a>

            <a href="/register"
              className="bg-blue-600 px-5 py-2.5 rounded-lg text-white font-semibold">
              Get Started
            </a>
          </div>
        </div>
      )}
    </nav>
  );
}

export default Navbar;
