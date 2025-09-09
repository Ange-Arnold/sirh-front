// src/api/departement.js
import axios from 'axios'

const API = axios.create({
  baseURL: 'http://localhost:8000/api',
  headers: {
    Accept: 'application/json',
  },
})

// Congés
export const getAllConges = () => API.get('/conges')

// Statistiques
export const getRepartitionDemandes = () => API.get('/statistiques/repartition-demandes')
export const getTopAbsents = () => API.get('/statistiques/top-absents')
export const getSaisonnalite = () => API.get('/statistiques/saisonnalite')
export const getParDepartement = () => API.get('/statistiques/par-departement')
export const getDelaiMoyen = () => API.get('/statistiques/delai-moyen')

export default API

