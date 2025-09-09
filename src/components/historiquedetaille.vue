#<template>
  <div class="bg-white rounded-xl shadow-lg p-6 font-sans text-sm">
    <!-- Loader -->
    <div v-if="loading" class="text-center py-10 text-gray-400">
      Chargement des détails...
    </div>

    <!-- Détails -->
    <div v-else-if="demande" class="space-y-6">
      <!-- Employé + Statut -->
      <div class="flex justify-between items-center">
        <div>
          <h2 class="text-2xl font-semibold text-gray-800 flex items-center gap-3">
            <User class="w-6 h-6 text-blue-500" />
            {{ demande.employe.nom_employe }} {{ demande.employe.prenom }}
          </h2>
          <p class="text-gray-500 mt-1 flex items-center gap-2">
            <UserCircle class="w-4 h-4" /> {{ demande.employe.sexe }}
          </p>
        </div>
        <div class="text-right">
          <span class="text-gray-700 font-medium text-lg flex items-center gap-2">
            <Briefcase class="w-5 h-5 text-indigo-500" /> {{ demande.type_conge.nom }}
          </span>
          <p class="text-xs text-gray-400">Max: {{ demande.type_conge.duree_max }} jrs</p>

          <!-- Statut -->
          <div class="mt-2">
            <span
              v-if="demande.statut === 'en_attente'"
              class="px-3 py-1 rounded-full bg-yellow-100 text-yellow-700 text-sm font-semibold flex items-center gap-1"
            >
              <Clock class="w-4 h-4" /> En attente
            </span>
            <span
              v-else-if="demande.statut === 'valider'"
              class="px-3 py-1 rounded-full bg-green-100 text-green-700 text-sm font-semibold flex items-center gap-1"
            >
              <CheckCircle class="w-4 h-4" /> Validée
            </span>
            <span
              v-else-if="demande.statut === 'refuser'"
              class="px-3 py-1 rounded-full bg-red-100 text-red-700 text-sm font-semibold flex items-center gap-1"
            >
              <XCircle class="w-4 h-4" /> Refusée
            </span>
          </div>
        </div>
      </div>

      <!-- Grid détails -->
      <div class="grid grid-cols-1 md:grid-cols-2 gap-6 text-gray-700">
        <div class="space-y-2">
          <p class="flex items-center gap-2">
            <BriefcaseBusiness class="w-4 h-4 text-gray-500" />
            <span class="font-medium">Poste:</span> {{ demande.employe.poste.nom }}
          </p>
          <p class="flex items-center gap-2">
            <Building class="w-4 h-4 text-gray-500" />
            <span class="font-medium">Département:</span> {{ demande.employe.departement.nom }}
          </p>
        </div>
        <div class="space-y-2">
          <p class="flex items-center gap-2">
            <Calendar class="w-4 h-4 text-gray-500" />
            <span class="font-medium">Durée:</span> {{ demande.duree }} jour(s)
          </p>
          <p class="flex items-center gap-2">
            <CalendarRange class="w-4 h-4 text-gray-500" />
            <span class="font-medium">Période:</span> 
            {{ formatDate(demande.date_debut) }} → {{ formatDate(demande.date_fin) }}
          </p>
        </div>
      </div>

      <!-- Motif -->
      <div class="bg-gray-50 p-4 rounded-lg shadow-inner">
        <h3 class="font-medium text-gray-800 mb-2 flex items-center gap-2">
          <MessageSquare class="w-4 h-4 text-gray-500" /> Motif :
        </h3>
        <p class="text-gray-700 whitespace-pre-line">{{ demande.motif }}</p>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, watch } from "vue";
import { fetchById } from "../store/Demandeconges"; 
import dayjs from "dayjs";
import Swal from "sweetalert2";
import { 
  User, UserCircle, Briefcase, BriefcaseBusiness, 
  Building, Calendar, CalendarRange, MessageSquare, 
  Clock, CheckCircle, XCircle 
} from "lucide-vue-next";

const props = defineProps({
  id: {
    type: [String, Number],
    required: true
  }
});

const demande = ref(null);
const loading = ref(false);

const formatDate = (date) => dayjs(date).format("DD/MM/YYYY");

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

watch(
  () => props.id,
  (newId) => {
    if (newId) loadDemande(newId);
  },
  { immediate: true }
);
</script>
