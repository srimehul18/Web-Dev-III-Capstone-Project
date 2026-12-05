
import { useState } from "react";
import Sidebar from "../components/dashboard/Sidebar";
import Topbar from "../components/dashboard/Topbar";

function DashboardLayout({ role, children }) {
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <div className="min-h-screen bg-[#080D19]">

      <Sidebar
        role={role}
        mobileOpen={mobileOpen}
        setMobileOpen={setMobileOpen}
      />

      <div className="lg:ml-64 min-h-screen">

        <Topbar
          role={role}
          onMenuClick={() => setMobileOpen(true)}
        />

        <main className="p-5 md:p-8 max-w-[1600px] mx-auto">
          {children}
        </main>

      </div>
    </div>
  );
}

export default DashboardLayout;
