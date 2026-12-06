import { Link } from "react-router-dom";
import { BriefcaseBusiness } from "lucide-react";

function Footer() {
  return (
    <footer className="border-t border-white/[0.08] bg-[#070B14] text-white">
      <div className="max-w-7xl mx-auto px-6 lg:px-10 py-10">

        <div className="flex flex-col md:flex-row justify-between gap-8">

          {/* Brand */}
          <div>
            <Link to="/" className="flex items-center gap-3">
              <div className="w-9 h-9 rounded-xl bg-blue-600 flex items-center justify-center">
                <BriefcaseBusiness size={19} />
              </div>

              <span className="text-lg font-bold">
                Nexvanta<span className="text-blue-400">.</span>
              </span>
            </Link>

            <p className="text-gray-500 text-sm mt-4 max-w-xs leading-relaxed">
              Connecting talent with opportunity. Your journey, your next move.
            </p>
          </div>

          {/* Navigation */}
          <div className="flex flex-wrap gap-12 text-sm">

            <div className="space-y-3">
              <p className="text-white font-semibold">Explore</p>

              <Link
                to="/candidate/jobs"
                className="block text-gray-500 hover:text-white transition"
              >
                Find Jobs
              </Link>

              <Link
                to="/#features"
                className="block text-gray-500 hover:text-white transition"
              >
                Features
              </Link>
            </div>

            <div className="space-y-3">
              <p className="text-white font-semibold">Account</p>

              <Link
                to="/login"
                className="block text-gray-500 hover:text-white transition"
              >
                Log in
              </Link>

              <Link
                to="/register"
                className="block text-gray-500 hover:text-white transition"
              >
                Register
              </Link>
            </div>

          </div>
        </div>

        {/* Copyright */}
        <div className="border-t border-white/[0.08] mt-10 pt-6 flex flex-col sm:flex-row justify-between gap-3 text-xs text-gray-600">
          <p>© 2026 Nexvanta. All rights reserved.</p>
          <p>Built to connect talent with opportunity.</p>
        </div>

      </div>
    </footer>
  );
}

export default Footer;
