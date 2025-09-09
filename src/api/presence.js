import axios from 'axios'

const API = axios.create({
  baseURL: 'http://localhost:8000/api',
  headers: {
    Accept: 'application/json',
   
  },
})

export const createpresence = (data) => API.post('/presence', data)
export const getAllpresence = () => API.get('/presence')
export const getpresenceById = (id) => API.get(`/presence/${id}`)
export const updatepresence = (id, data) => API.put(`/presence/${id}`, data)
export const getPresencesDuJour = () => API.get('/employes/presence');
export const createdepartjour = (data) => API.post('/presence/depart',data);
export const createabsencejour = (data) => API.post('/presences/absence',data);


