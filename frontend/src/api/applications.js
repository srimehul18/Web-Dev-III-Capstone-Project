import api from "./axios"

export const getMyApplications = async () => {
  const { data } = await api.get("/applications/my-applications")
  return data
}
