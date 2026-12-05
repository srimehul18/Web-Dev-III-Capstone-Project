import api from "./axios"

export const getMyJobs = async () => {
  const { data } = await api.get("/jobs/my-jobs")
  return data
}

export const createJob = async (payload) => {
  const { data } = await api.post("/jobs", payload)
  return data
}

export const updateJob = async (id, payload) => {
  const { data } = await api.put(`/jobs/${id}`, payload)
  return data
}

export const closeJob = async (id) => {
  const { data } = await api.delete(`/jobs/${id}`)
  return data
}

export const getMyCompany = async () => {
  const { data } = await api.get("/companies/my-company")
  return data.company
}

export const createCompany = async (payload) => {
  const { data } = await api.post("/companies", payload)
  return data.company
}

export const updateCompany = async (id, payload) => {
  const { data } = await api.put(`/companies/${id}`, payload)
  return data.company
}

export const getApplicants = async (jobId) => {
  const { data } = await api.get(`/applications/job/${jobId}`)
  return data
}

export const updateApplicantStatus = async (id, payload) => {
  const { data } = await api.patch(`/applications/${id}/status`, payload)
  return data
}
