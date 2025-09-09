// store/demandeCongeStore.js
import {
  createDemandeconges,
  getAllDemandeconges,
  getDemandecongesById,
  updateDemandeconges,
  getAllDemandecongesenattante,
  validateDemandeconges,
  refusDemandeconges,
} from '../api/demandeconges'

// Créer une nouvelle demande de congé
export async function create(data) {
  const payload = {
    id_employe: data.id_employe,
    id_type_conge: data.id_type_conge,
    date_debut: data.date_debut,
    motif: data.motif || null,
  }

  const response = await createDemandeconges(payload)
  return response.data
}

export async function validate(id) {
  const response = await validateDemandeconges(id);
  return response.data;
}

// demande refuser 
export async function refus(id) {
  const response = await refusDemandeconges(id);
  return response.data;
}

// Récupérer toutes les demandes de congé
export async function fetchAll() {
  const response = await getAllDemandeconges()
  return response.data
}
export async function fetchAllenattente() {
  const response = await getAllDemandecongesenattante()
  return response.data
}

// Récupérer une demande par ID
export async function fetchById(id) {
  const response = await getDemandecongesById(id)
  return response.data
}

// Mettre à jour une demande
export async function update(id, data) {
  const payload = {
    id_employe: data.id_employe,
    id_type_conge: data.id_type_conge,
    date_debut: data.date_debut,
    motif: data.motif || null,
  }
  const response = await updateDemandeconges(id, payload)
  return response.data
}

