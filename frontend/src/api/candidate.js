import api from "./axios"

export const getMyApplications = async () => {
  const { data } = await api.get("/applications/my-applications")
  return data
}

export const getSavedJobs = async () => {
  const { data } = await api.get("/users/saved-jobs")
  return data
}

export const removeSavedJob = async (jobId) => {
  const { data } = await api.delete(`/users/saved-jobs/${jobId}`)
  return data
}

export const getMyProfile = async () => {
  const { data } = await api.get("/users/profile")
  return data.user || data
}

export const updateMyProfile = async (profile) => {
  const { data } = await api.put("/users/profile", profile)
  return data
}

export const uploadMyResume = async (file) => {
  const formData = new FormData()
  formData.append("resume", file)
  const { data } = await api.post("/users/resume", formData, {
    headers: { "Content-Type": "multipart/form-data" }
  })
  return data
}
