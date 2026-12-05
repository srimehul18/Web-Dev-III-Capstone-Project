import { BrowserRouter, Routes, Route, Navigate, useLocation } from "react-router-dom"
import Home from "./pages/Home"
import Login from "./pages/Login"
import Register from "./pages/Register"
import CandidateDashboard from "./pages/candidate/CandidateDashboard"
import Jobs from "./pages/candidate/Jobs"
import Applications from "./pages/candidate/Applications"
import SavedJobs from "./pages/candidate/SavedJobs"
import Profile from "./pages/candidate/Profile"
import RecruiterDashboard from "./pages/recruiter/RecruiterDashboard"
import EmployerJobs from "./pages/recruiter/EmployerJobs"
import JobForm from "./pages/recruiter/JobForm"
import Applicants from "./pages/recruiter/Applicants"
import CompanyProfile from "./pages/recruiter/CompanyProfile"
import AdminDashboard from "./pages/admin/AdminDashboard"
import AdminUsers from "./pages/admin/AdminUsers"
import AdminCompanies from "./pages/admin/AdminCompanies"
import AdminJobs from "./pages/admin/AdminJobs"
import ProtectedRoute from "./components/ProtectedRoute"
import { AuthProvider, useAuth, getDashboardPath } from "./context/AuthContext"
import Settings from "./pages/Settings"
import JobDetails from "./pages/JobDetails"
import CompanyDetails from "./pages/CompanyDetails"

function GuestRoute({ children }) {
  const { user } = useAuth()
  const location = useLocation()

  return user ? (
    <Navigate
      to={
        typeof location.state?.from === "string"
          ? location.state.from
          : getDashboardPath(user.role)
      }
      replace
    />
  ) : children
}

function AppRoutes() {
  return (
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/login" element={<GuestRoute><Login /></GuestRoute>} />
      <Route path="/register" element={<GuestRoute><Register /></GuestRoute>} />

      <Route element={<ProtectedRoute allowedRoles={["candidate"]} />}>
        <Route path="/candidate" element={<CandidateDashboard />} />
        <Route path="/candidate/jobs" element={<Jobs />} />
        <Route path="/candidate/applications" element={<Applications />} />
        <Route path="/candidate/saved" element={<SavedJobs />} />
        <Route path="/candidate/profile" element={<Profile />} />
        <Route path="/candidate/settings" element={<Settings role="candidate" />} />
      </Route>

      <Route element={<ProtectedRoute allowedRoles={["employer"]} />}>
        <Route path="/employer" element={<RecruiterDashboard />} />
        <Route path="/employer/jobs" element={<EmployerJobs />} />
        <Route path="/employer/jobs/new" element={<JobForm />} />
        <Route path="/employer/jobs/:id/edit" element={<JobForm />} />
        <Route path="/employer/applicants" element={<Applicants />} />
        <Route path="/employer/company" element={<CompanyProfile />} />
        <Route path="/employer/settings" element={<Settings role="recruiter" />} />
      </Route>

      <Route element={<ProtectedRoute allowedRoles={["admin"]} />}>
        <Route path="/admin" element={<AdminDashboard />} />
        <Route path="/admin/users" element={<AdminUsers />} />
        <Route path="/admin/companies" element={<AdminCompanies />} />
        <Route path="/admin/jobs" element={<AdminJobs />} />
        <Route path="/admin/settings" element={<Settings role="admin" />} />
      </Route>

      <Route path="/recruiter/*" element={<Navigate to="/employer" replace />} />
      <Route path="/companies/:id" element={<CompanyDetails />} />
      <Route path="/jobs/:id" element={<JobDetails />} />
      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  )
}

function App() {
  return (
    <BrowserRouter>
      <AuthProvider>
        <AppRoutes />
      </AuthProvider>
    </BrowserRouter>
  )
}

export default App