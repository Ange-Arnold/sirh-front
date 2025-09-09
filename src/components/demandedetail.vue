<template>
  <div class="max-w-4xl mx-auto bg-gray-50 min-h-screen p-6">
    <div class="bg-white rounded-xl shadow-lg p-6 font-sans text-sm">
      <!-- Tabs -->
      <div class="flex border-b border-gray-200 mb-6">
        <button
          v-for="tab in tabs"
          :key="tab"
          class="px-4 py-2 text-gray-600 text-sm font-medium"
          :class="tab === activeTab ? 'border-b-2 border-blue-500 text-blue-600' : ''"
          @click="activeTab = tab"
        >
          {{ tab }}
        </button>
      </div>

      <!-- Loader global -->
      <div v-if="loading" class="text-center py-10 text-gray-400">
        Traitement en cours...
      </div>

      <!-- Détails demande -->
      <div v-else-if="demande" class="space-y-6">
        <!-- Employé + Badge -->
        <div class="flex justify-between items-center">
          <div>
            <h2 class="text-2xl font-semibold text-gray-800 flex items-center gap-3">
              {{ demande.employe.nom_employe }} {{ demande.employe.prenom }}
              <span
                v-if="demande.statut === 'en_attente'"
                class="px-3 py-1 rounded-full bg-yellow-100 text-yellow-700 text-sm font-semibold"
              >
                ⏳ En attente
              </span>
            </h2>
            <p class="text-gray-500 mt-1">{{ demande.employe.sexe }}</p>
          </div>
          <div class="text-right">
            <span class="text-gray-700 font-medium text-lg">{{ demande.type_conge.nom }}</span>
            <p class="text-xs text-gray-400">Max: {{ demande.type_conge.duree_max }} jrs</p>
          </div>
        </div>

        <!-- Grid détails -->
        <div class="grid grid-cols-1 md:grid-cols-2 gap-6 text-gray-700">
          <div class="space-y-2">
            <p><span class="font-medium">Poste:</span> {{ demande.employe.poste.nom }}</p>
            <p><span class="font-medium">Département:</span> {{ demande.employe.departement.nom }}</p>
          </div>
          <div class="space-y-2">
            <p><span class="font-medium">Durée:</span> {{ demande.duree }} jour(s)</p>
            <p><span class="font-medium">Période:</span> {{ formatDate(demande.date_debut) }} → {{ formatDate(demande.date_fin) }}</p>
          </div>
        </div>

        <!-- Motif -->
        <div class="bg-gray-50 p-4 rounded-lg shadow-inner">
          <h3 class="font-medium text-gray-800 mb-2">Motif :</h3>
          <p class="text-gray-700 whitespace-pre-line">{{ demande.motif }}</p>
        </div>

        <!-- Actions -->
        <div class="flex justify-end gap-3 mt-4">
          <button
            :disabled="processing"
            class="bg-green-500 hover:bg-green-600 text-white px-5 py-2 rounded-lg shadow flex items-center gap-2 disabled:opacity-50"
            @click="handleApprouver(demande.id_demande)"
          >
            <Check class="w-5 h-5" />
            <span v-if="!processing">Approuver</span>
            <span v-else>Patientez...</span>
          </button>
          <button
            :disabled="processing"
            class="bg-red-500 hover:bg-red-600 text-white px-5 py-2 rounded-lg shadow flex items-center gap-2 disabled:opacity-50"
            @click="handleRejeter(demande.id_demande)"
          >
            <X class="w-5 h-5" />
            <span v-if="!processing">Rejeter</span>
            <span v-else>Patientez...</span>
          </button>
        </div>
      </div>

      <!-- Loader si pas encore chargé -->
      <div v-else class="text-center py-10 text-gray-400">
        Chargement des détails...
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, watch } from "vue";
import { fetchById, validate, refus } from "../store/Demandeconges"; 
import dayjs from "dayjs";
import Swal from "sweetalert2";
import { Check, X } from "lucide-vue-next";

const props = defineProps({
  id: {
    type: [String, Number],
    required: true
  }
});

const tabs = ["Détails", "Historique conges", "Departement"];
const activeTab = ref("Détails");
const demande = ref(null);
const loading = ref(false);
const processing = ref(false);

// Format date
const formatDate = (date) => dayjs(date).format("DD/MM/YYYY");

// Fonction pour récupérer la demande
const loadDemande = async (id) => {
  loading.value = true;
  demande.value = null;
  try {
    const data = await fetchById(id);
    demande.value = data;
  } catch (error) {
    Swal.fire("Erreur", "Impossible de charger la demande", "error");
  } finally {
    loading.value = false;
  }
};

// Watcher pour détecter les changements d'id
watch(
  () => props.id,
  (newId) => {
    if (newId) loadDemande(newId);
  },
  { immediate: true }
);

// Valider la demande
const handleApprouver = async (id) => {
  processing.value = true;
  try {
    await validate(id); 
    Swal.fire("Succès", "Demande approuvée avec succès", "success");
    loadDemande(id); 
  } catch (error) {
    Swal.fire("Erreur", "Impossible d'approuver la demande", "error");
  } finally {
    processing.value = false;
  }
};

// Rejeter la demande avec confirmation et loader
const handleRejeter = async (id) => {
  const result = await Swal.fire({
    title: "Êtes-vous sûr ?",
    text: "Cette action va refuser la demande de congé.",
    icon: "warning",
    showCancelButton: true,
    confirmButtonColor: "#d33",
    cancelButtonColor: "#3085d6",
    confirmButtonText: "Oui, refuser",
    cancelButtonText: "Annuler"
  });

  if (result.isConfirmed) {
    processing.value = true;

    Swal.fire({
      title: "Traitement en cours...",
      allowOutsideClick: false,
      didOpen: () => {
        Swal.showLoading();
      }
    });

    try {
      await refus(id); 
      Swal.close();
      Swal.fire("Succès", "Demande rejetée avec succès", "success");
      loadDemande(id);
    } catch (error) {
      Swal.close();
      Swal.fire("Erreur", "Impossible de rejeter la demande", "error");
    } finally {
      processing.value = false;
    }
  }
};
</script>

<style scoped>
button:hover {
  transform: translateY(-1px);
  transition: 0.2s;
}
</style>
