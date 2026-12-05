import api from "./axios"

export const getCompanies = async () => {
  const { data } = await api.get("/companies")
  return data
}

export const getCompanyById = async (companyId) => {
  const { data } = await api.get(`/companies/${companyId}`)
  return data
}
