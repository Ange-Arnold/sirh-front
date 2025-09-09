
import axios from 'axios'

const API = axios.create({
  baseURL: 'http://localhost:8000/api',
  headers: {
    Accept: 'application/json',
   
  },
})

export const createtype_contrat = (data) => API.post('/type_contrat', data)
export const getAlltype_contrat = () => API.get('/type_contrat')
export const gettype_contratById = (id) => API.get(`/type_contrat/${id}`)
export const updatetype_contrat = (id, data) => API.put(`/type_contrat/${id}`, data)
export const deletetype_contrat = (id) => API.delete(`/type_contrat/${id}`)

export default API
