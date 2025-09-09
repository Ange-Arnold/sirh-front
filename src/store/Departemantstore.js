
import {
  createDepartement,
  getAllDepartements,
  getDepartementById,
  updateDepartement,
  deleteDepartement
} from '../api/departement'

export async function create(data) {
  // ici tu peux ajouter des traitements, validations, nettoyage...
  const payload = {
    nom_departement: data.nom_departement,
    localisation: data.localisation,
    description: data.description || null,
    latitude: data.latitude || null,
    longitude: data.longitude || null,
    parent_id: data.parent_id || null,
  }

  const response = await createDepartement(payload)
  return response.data
}

export async function fetchAllDepartements() {
  const response = await getAllDepartements()
  return response.data
}
