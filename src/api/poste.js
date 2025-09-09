
import axios from 'axios'

const API = axios.create({
  baseURL: 'http://localhost:8000/api',
  headers: {
    Accept: 'application/json',
   
  },
})

export const createPoste = (data) => API.post('/postes', data)
export const getAllPostes = () => API.get('/postes')
export const getPostesById = (id) => API.get(`/postes/${id}`)
export const updatePostes = (id, data) => API.put(`/postes/${id}`, data)
export const deletePostes = (id) => API.delete(`/postes/${id}`)

export default API
