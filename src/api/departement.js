// src/api/departement.js
import axios from 'axios'

const API = axios.create({
  baseURL: 'http://localhost:8000/api',
  headers: {
    Accept: 'application/json',
   
  },
})

export const createDepartement = (data) => API.post('/departement', data)
export const getAllDepartements = () => API.get('/departement')
export const getDepartementById = (id) => API.get(`/departements/${id}`)
export const updateDepartement = (id, data) => API.put(`/departement/${id}`, data)
export const deleteDepartement = (id) => API.delete(`/departement/${id}`)

export default API
