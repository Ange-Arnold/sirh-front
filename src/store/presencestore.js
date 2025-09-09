import {
  createpresence,
  getAllpresence,
  getpresenceById,
  updatepresence,
  getPresencesDuJour,
  createdepartjour,
  createabsencejour,
} from '../api/presence';

export async function create(data) {
  try {
    const payload = {
      date: data.date,           // ex: "2025-08-21"
      heure_arrivee: data.heure, // ex: "12:05"
      id_employe: data.id_employe
    };

    const response = await createpresence(payload);
    return response.data; // contient message et éventuellement la présence
  } catch (error) {
    // retourne le message du backend
    throw error.response?.data || { message: 'Erreur serveur' };
  }
}

export async function createdepart(data) {
  try {
    const payload = {
      id_employe: data.id_employe,
      date: data.date,
      heure_depart: data.heure_depart
    };

    const response = await createdepartjour(payload);
    return response.data;
  } catch (error) {
    throw error.response?.data || { message: 'Erreur serveur' };
  }
}

export async function createabsence(data) {
  try {
    const payload = {
      id_employe: data.id_employe,
      date: data.date
    };

    const response = await createabsencejour(payload);
    return response.data;
  } catch (error) {
    throw error.response?.data || { message: 'Erreur serveur' };
  }
}

export async function fetchAll() {
  try {
    const response = await getAllpresence();
    return response.data;
  } catch (error) {
    throw error.response?.data || { message: 'Erreur serveur' };
  }
}

export async function fetchAllPresence() {
  try {
    const response = await getPresencesDuJour();
    return response.data;
  } catch (error) {
    throw error.response?.data || { message: 'Erreur serveur' };
  }
}

export async function fetchById(id) {
  try {
    const response = await getpresenceById(id);
    return response.data;
  } catch (error) {
    throw error.response?.data || { message: 'Erreur serveur' };
  }
}

export async function update(id, data) {
  try {
    const payload = {
      code: data.code,
      libelle: data.libelle,
      description: data.description || null
    };

    const response = await updatepresence(id, payload);
    return response.data;
  } catch (error) {
    throw error.response?.data || { message: 'Erreur serveur' };
  }
}
