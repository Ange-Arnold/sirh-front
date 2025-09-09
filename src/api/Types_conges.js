
import axios from 'axios'

const API = axios.create({
  baseURL: 'http://localhost:8000/api',
  headers: {
    Accept: 'application/json',
   
  },
})

export const createtype_conge = (data) => API.post('/type_conge', data)
export const getAlltype_conge = () => API.get('/type_conge')
export const gettype_congeById = (id) => API.get(`/type_conge/${id}`)
export const updatettype_conge = (id, data) => API.put(`/type_conge/${id}`, data)
export const deletetype_conge = (id) => API.delete(`/type_conge/${id}`)

export default API