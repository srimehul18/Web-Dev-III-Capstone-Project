
import api from "./axios"

export const getAdminStats = async () => {
  const { data } = await api.get("/admin/stats")
  return data
}

export const getAdminUsers = async (params = {}) => {
  const { data } = await api.get("/admin/users", { params })
  return data
}

export const updateUserStatus = async (id, isActive) => {
  const { data } = await api.patch(`/admin/users/${id}/status`, {
    isActive
  })

  return data
}

export const getAdminCompanies = async () => {
  const { data } = await api.get("/admin/companies")
  return data
}

export const verifyCompany = async (id, isVerified) => {
  const { data } = await api.patch(`/admin/companies/${id}/verify`, {
    isVerified
  })

  return data
}

export const getAdminJobs = async () => {
  const { data } = await api.get("/admin/jobs")
  return data
}

export const updateAdminJobStatus = async (id, status) => {
  const { data } = await api.patch(`/admin/jobs/${id}/status`, {
    status
  })

  return data
}

export const getAdminJobReports = async () => {
  const { data } = await api.get("/jobs/reports")
  return data
}

export const updateAdminJobReport = async (reportId, payload) => {
  const { data } = await api.patch(
    `/jobs/reports/${reportId}`,
    payload
  )

  return data
}
