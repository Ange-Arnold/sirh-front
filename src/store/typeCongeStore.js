import {
  createtype_conge,
  getAlltype_conge,
  gettype_congeById,
  updatettype_conge,
  deletetype_conge
} from '../api/Types_conges' 

export const fetchAll = async () => {
  const response = await getAlltype_conge()
  return response.data
}

export const create = async (data) => {
  const response = await createtype_conge(data)
  return response.data
}

export const fetchById = async (id) => {
  const response = await gettype_congeById(id)
  return response.data
}

export const update = async (id, data) => {
  const response = await updatettype_conge(id, data)
  return response.data
}

export const destroy = async (id) => {
  const response = await deletetype_conge(id)
  return response.data
}
