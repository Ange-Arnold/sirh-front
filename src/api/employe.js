import axios from 'axios'

const API = axios.create({
  baseURL: 'http://localhost:8000/api',
  headers: {
    Accept: 'application/json',
  },
})

// Création d'un employé
export const createEmployeApi = (data) => API.post('/employe', data)

// Récupérer tous les employés
export const getAllEmployesApi = () => API.get('/employe')

// Récupérer un employé par ID
export const getEmployeByIdApi = (id) => API.get(`/employe/${id}`)

// Mise à jour d'un employé par ID
export const updateEmployeApi = (id, data) => API.put(`/employe/${id}`, data)

// Suppression d'un employé par ID
export const deleteEmployeApi = (id) => API.delete(`/employe/${id}`)
// recupere les cardstats
export const getEmployeStatsApi = () => API.get('/stats-employes')


export default API
