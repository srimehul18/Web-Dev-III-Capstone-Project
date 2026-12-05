
import api from "./axios"

export const getJobs = async (params = {}) => {
  const { data } = await api.get("/jobs", { params })
  return data
}

export const getJobById = async (jobId) => {
  const { data } = await api.get(`/jobs/${jobId}`)
  return data
}

export const saveJob = async (jobId) => {
  const { data } = await api.post(`/users/saved-jobs/${jobId}`)
  return data
}

export const removeSavedJob = async (jobId) => {
  const { data } = await api.delete(`/users/saved-jobs/${jobId}`)
  return data
}

export const getSavedJobs = async () => {
  const { data } = await api.get("/users/saved-jobs")
  return data
}

export const applyForJob = async (jobId, coverLetter = "") => {
  const { data } = await api.post(`/applications/job/${jobId}`, {
    coverLetter
  })

  return data
}

export const getCompanyJobs = async (companyId) => {
  const { data } = await api.get("/jobs", {
    params: {
      company: companyId,
      limit: 50
    }
  })

  return data
}

export const reportJob = async (jobId, reason, details = "") => {
  const { data } = await api.post(`/jobs/${jobId}/report`, {
    reason,
    details
  })

  return data
}
