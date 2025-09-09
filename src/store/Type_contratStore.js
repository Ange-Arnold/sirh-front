import {
  createtype_contrat,
  getAlltype_contrat,
  gettype_contratById,
  updatetype_contrat,
  deletetype_contrat
} from '../api/type_contrat'


export async function create(data) {
  const payload = {
    code: data.code,
    libelle: data.libelle,
    description: data.description || null
  }

  const response = await createtype_contrat(payload)
  return response.data
}

// 📄 Récupérer tous les types de contrat
export async function fetchAll() {
  const response = await getAlltype_contrat()
  return response.data
}

// 📄 Récupérer un type de contrat par ID
export async function fetchById(id) {
  const response = await gettype_contratById(id)
  return response.data
}

// ✏️ Mise à jour
export async function update(id, data) {
  const payload = {
    code: data.code,
    libelle: data.libelle,
    description: data.description || null
  }

  const response = await updatetype_contrat(id, payload)
  return response.data
}

// ❌ Suppression
export async function destroy(id) {
  const response = await deletetype_contrat(id)
  return response.data
}
