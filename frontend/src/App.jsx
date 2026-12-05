import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom"
import Home from "./pages/Home"
import Login from "./pages/Login"
import Register from "./pages/Register"
import CandidateDashboard from "./pages/candidate/CandidateDashboard"
import Jobs from "./pages/candidate/Jobs"
import Applications from "./pages/candidate/Applications"
import SavedJobs from "./pages/candidate/SavedJobs"
import Profile from "./pages/candidate/Profile"
import RecruiterDashboard from "./pages/recruiter/RecruiterDashboard"
import AdminDashboard from "./pages/admin/AdminDashboard"
import ProtectedRoute from "./components/ProtectedRoute"
import { AuthProvider, useAuth, getDashboardPath } from "./context/AuthContext"

function GuestRoute({ children }) {
  const { user } = useAuth()
  return user ? <Navigate to={getDashboardPath(user.role)} replace /> : children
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
      </Route>

      <Route element={<ProtectedRoute allowedRoles={["employer"]} />}>
        <Route path="/employer" element={<RecruiterDashboard />} />
      </Route>

      <Route element={<ProtectedRoute allowedRoles={["admin"]} />}>
        <Route path="/admin" element={<AdminDashboard />} />
      </Route>

      <Route path="/recruiter" element={<Navigate to="/employer" replace />} />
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
