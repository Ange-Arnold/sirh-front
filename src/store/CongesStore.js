import API from '../api/conges'  // On importe l'instance axios
import {
  getAllConges as fetchCongesAPI,
  getRepartitionDemandes as fetchRepartitionDemandesAPI,
  getTopAbsents as fetchTopAbsentsAPI,
  getSaisonnalite as fetchSaisonnaliteAPI,
  getParDepartement as fetchParDepartementAPI,
  getDelaiMoyen as fetchDelaiMoyenAPI,
} from '../api/conges'

// Congés
export async function fetchAllConges() {
  const response = await fetchCongesAPI()
  return response.data
}

// Statistiques

export async function fetchRepartitionDemandes() {
  const response = await fetchRepartitionDemandesAPI()
  return response.data
}

export async function fetchTopAbsents() {
  const response = await fetchTopAbsentsAPI()
  return response.data
}

export async function fetchSaisonnalite() {
  const response = await fetchSaisonnaliteAPI()
  return response.data
}

export async function fetchParDepartement() {
  const response = await fetchParDepartementAPI()
  return response.data
}

export async function fetchDelaiMoyen() {
  const response = await fetchDelaiMoyenAPI()
  return response.data
}

export default {
  fetchAllConges,
  fetchRepartitionDemandes,
  fetchTopAbsents,
  fetchSaisonnalite,
  fetchParDepartement,
  fetchDelaiMoyen,
}
