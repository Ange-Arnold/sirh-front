import { defineStore } from 'pinia'
import { createEmployeApi, getAllEmployesApi,getEmployeStatsApi ,getEmployeByIdApi } from '../api/employe' 

export const useEmployeStore = defineStore('employe', {
  state: () => ({
    employes: [],
    loading: false,
    error: null
  }),

  actions: {
    async create(data) {
      this.loading = true
      this.error = null
      try {
        const payload = {
          nom_employe: data.detailEmploye.nom_employe || '',
          prenom: data.detailEmploye.prenom || '',
          date_de_naissance: data.detailEmploye.date_de_naissance || '',
          sexe: data.detailEmploye.sexe || '',
          telephone: data.detailEmploye.telephone || '',
          email: data.detailEmploye.email || '',
          date_embauche: data.detailEmploye.date_embauche || '',
          adresse:  data.adresse.quartier || '',
          latitude: data.adresse.latitude || null,
          longitude: data.adresse.longitude || null,

          statut: 'Actif',               // fixe ou récupéré si variable
          prime: data.contrat.prime || 0,
          statut_contrat: 'Actif',      // fixe ou récupéré

          salaire_base: data.contrat.salaire_base || 0,
          date_debut: data.contrat.date_debut || '',
          date_fin: data.contrat.date_fin || '',

          // Idem au format string/number comme dans ton exemple (id_poste en string)
          id_poste: data.posteDepartement.selectedPoste?.id_poste ? String(data.posteDepartement.selectedPoste.id_poste) : null,
          id_type_contrat: data.contrat.id_type_contrat || null,

          jours_travail: data.horaire.jours_travail || [],
          heure_arrivee_prevue: data.horaire.heure_arrivee_prevue || '',
          heure_depart_prevue: data.horaire.heure_depart_prevue || '',
        }
        
           

        const response = await createEmployeApi(payload)
        return response.data
      } catch (error) {
        this.error = error
        throw error
      } finally {
        this.loading = false
      }
    },
  }
})
export async function fetchAllEmploye() {
  const response = await getAllEmployesApi()
  return response.data
  
}
export async function fetchEmployeStats() {
  const response = await getEmployeStatsApi()
  return response.data
}
export async function fetchEmployeByIdApi(id) {
  const response = await getEmployeByIdApi(id)
  return response.data
}
