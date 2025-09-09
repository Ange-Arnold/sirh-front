// src/api/departement.js
import axios from 'axios'

const API = axios.create({
  baseURL: 'http://localhost:8000/api',
  headers: {
    Accept: 'application/json',
   
  },
})

export const createDemandeconges = (data) => API.post('/demandeconges', data)
export const getAllDemandeconges = () => API.get('/demandeconges')
export const getDemandecongesById = (id) => API.get(`/demandeconges/${id}`)
export const updateDemandeconges = (id, data) => API.put(`/demandeconges/${id}`, data)
export const getAllDemandecongesenattante = () => API.get('/demandeconnges/en-attente')
export const validateDemandeconges = (id) => API.post(`/conges/${id}/valider`)
export const refusDemandeconges = (id) => API.post(`/conges/${id}/refuser`)
export const getAllconges = () => API.get('/conges')
export default API
