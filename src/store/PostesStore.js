import {
  createPoste,
  getAllPostes,
  getPostesById,
  updatePostes,
  deletePostes
} from '../api/poste'

export async function create(data) {
  const payload = {
    nom_poste: data.nom_poste,
    description: data.description || null,
    niveau: data.niveau || 1,
    is_chef: data.is_chef || false,
    parent_id: data.parent_id || null,
    id_departement: data.id_departement
  }

  const response = await createPoste(payload)
  return response.data
}

export async function fetchAllPostes() {
  const response = await getAllPostes()
  return response.data
}

export async function fetchPosteById(id) {
  const response = await getPostesById(id)
  return response.data
}

export async function update(id, data) {
  const payload = {
    nom_poste: data.nom_poste,
    description: data.description || null,
    niveau: data.niveau,
    is_chef: data.is_chef,
    parent_id: data.parent_id || null,
    id_departement: data.id_departement
  }

  const response = await updatePostes(id, payload)
  return response.data
}

export async function destroy(id) {
  const response = await deletePostes(id)
  return response.data
}
