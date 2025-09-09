<script setup>
import { ref, computed, onMounted, watch } from "vue";
import { Calendar, Check, ArrowRight, Search } from "lucide-vue-next";
import Flatpickr from "vue-flatpickr-component";
import "flatpickr/dist/flatpickr.css";
import Swal from "sweetalert2";
import { fetchAllPresence, createabsence } from "../store/presencestore";
import ArrivalModal from './heure.vue';
import HeureDepart from './heuredepart.vue';

const employees = ref([]);
const filteredEmployees = ref([]);
const selectedDate = ref(new Date());
const searchQuery = ref("");

// Pour gérer la modal
const showModal = ref(false);
const modalEmployee = ref(null);
const modalType = ref('arrival');

// Charger les présences
async function loadPresences() {
  const data = await fetchAllPresence();
  employees.value = data.map(emp => {
    let joursTravail = [];
    if (emp.horaire && emp.horaire.jours_travail) {
      try { joursTravail = JSON.parse(emp.horaire.jours_travail); } 
      catch (e) { joursTravail = []; }
    }

    let status = "not_marked";
    if (emp.presence === "en_conges") status = "en_conges";
    else if (emp.presence === "Absent") status = "absent";  // Respecte la casse exacte de la DB
    else if (emp.details_presence?.heure_arrivee && emp.details_presence?.heure_depart) status = "present";
    else if (emp.details_presence?.heure_arrivee) status = "arrived";
    else if (joursTravail.includes(new Intl.DateTimeFormat('fr-FR', { weekday: 'long' }).format(selectedDate.value))) status = "not_marked";
    else status = "day_off";

    return {
      id: emp.id_employe,
      name: emp.nom + " " + emp.prenom,
      position: emp.poste + " - " + emp.departement,
      hours: emp.horaire ? `${emp.horaire.heure_arrivee_prevue} - ${emp.horaire.heure_depart_prevue}` : "-",
      status,
      presence: emp.presence,
      arrival: emp.details_presence?.heure_arrivee,
      departure: emp.details_presence?.heure_depart,
    };
  });
  filteredEmployees.value = employees.value;
}

// Filtrer les employés selon la recherche
watch(searchQuery, (val) => {
  const query = val.toLowerCase();
  filteredEmployees.value = employees.value.filter(emp =>
    emp.name.toLowerCase().includes(query) || emp.position.toLowerCase().includes(query)
  );
});

onMounted(() => { loadPresences(); });

// Statistiques
const stats = computed(() => {
  const total = employees.value.length;
  const present = employees.value.filter(e => e.status === "present" || e.status === "arrived").length;
  const notMarked = employees.value.filter(e => e.status === "not_marked").length;
  const enConges = employees.value.filter(e => e.status === "en_conges").length;
  const absent = employees.value.filter(e => e.status === "absent").length;
  return { total, present, notMarked, enConges, absent };
});

// Ouvrir / fermer la modal
function openModal(emp, type) {
  modalEmployee.value = emp;
  modalType.value = type;
  showModal.value = true;
}
function closeModal() {
  showModal.value = false;
  modalEmployee.value = null;
}

// Marquer l'heure
async function markTime(heure) {
  try {
    await Swal.fire({
      icon: 'success',
      title: 'Succès',
      text: `${modalType.value === 'arrival' ? 'Arrivée' : 'Départ'} enregistrée pour ${modalEmployee.value.name}`,
      timer: 2000,
      showConfirmButton: false
    });
    closeModal();
    await loadPresences();
  } catch (err) {
    Swal.fire({ icon: 'error', title: 'Erreur', text: 'Impossible d’enregistrer l’heure.' });
  }
}

// Marquer Absence
async function markAbsence(emp) {
  const result = await Swal.fire({
    title: `Confirmer l'absence de ${emp.name} ?`,
    text: `La présence sera enregistrée comme "Absent" pour le ${selectedDate.value.toLocaleDateString('fr-FR')}.`,
    icon: "warning",
    showCancelButton: true,
    confirmButtonText: "Oui, marquer absent",
    cancelButtonText: "Annuler",
    confirmButtonColor: "#F87171",
  });

  if (result.isConfirmed) {
    try {
      const payload = {
        id_employe: emp.id,
        date: selectedDate.value.toISOString().split('T')[0]
      };
      const response = await createabsence(payload);
      await Swal.fire({ icon: "success", title: "Succès !", text: response.message, confirmButtonColor: "#34D399" });
      await loadPresences();
    } catch (error) {
      Swal.fire({ icon: "error", title: "Erreur", text: error?.message || "Impossible d'enregistrer l'absence.", confirmButtonColor: "#F87171" });
    }
  }
}
</script>

<template>
<div class="p-6 space-y-6 bg-gray-50 min-h-screen">
  <!-- Date + Stats -->
  <div class="grid grid-cols-1 md:grid-cols-2 gap-6">
    <div class="bg-white shadow-sm rounded-xl p-4 flex flex-col gap-2">
      <label class="font-medium flex items-center gap-2 text-gray-700">
        <Calendar class="w-5 h-5"/> Date de Présence
      </label>
      <Flatpickr v-model="selectedDate" :config="{ dateFormat: 'd/m/Y' }"
                  class="border rounded-lg px-3 py-2 w-full text-sm" />
      <span class="text-gray-500 text-sm">
        {{ selectedDate ? selectedDate.toLocaleDateString('fr-FR', { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' }) : '' }}
      </span>
    </div>

    <div class="bg-white shadow-sm rounded-xl p-4 grid grid-cols-5 gap-4">
      <div class="flex flex-col gap-1">
        <span class="text-gray-500 text-sm">Employés au travail</span>
        <span class="text-blue-600 font-bold text-lg">{{ stats.total }}</span>
      </div>
      <div class="flex flex-col gap-1">
        <span class="text-gray-500 text-sm">Présents</span>
        <span class="text-green-600 font-bold text-lg">{{ stats.present }}</span>
      </div>
      <div class="flex flex-col gap-1">
        <span class="text-gray-500 text-sm">En congés</span>
        <span class="text-yellow-600 font-bold text-lg">{{ stats.enConges }}</span>
      </div>
      <div class="flex flex-col gap-1">
        <span class="text-gray-500 text-sm">Non marqués</span>
        <span class="text-yellow-800 font-bold text-lg">{{ stats.notMarked }}</span>
      </div>
      <div class="flex flex-col gap-1">
        <span class="text-gray-500 text-sm">Absents</span>
        <span class="text-red-600 font-bold text-lg">{{ stats.absent }}</span>
      </div>
    </div>
  </div>

  <!-- Liste + recherche -->
  <div class="space-y-4">
    <div class="flex items-center justify-between mb-2">
      <h2 class="font-medium text-lg text-gray-800">Présence des Employés</h2>
      <div class="relative">
        <input v-model="searchQuery" type="text" placeholder="Rechercher..."
               class="border rounded-lg pl-10 pr-3 py-2 text-sm w-64 focus:outline-none focus:ring-1 focus:ring-blue-500"/>
        <Search class="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400"/>
      </div>
    </div>

    <div v-for="emp in filteredEmployees" :key="emp.id"
         class="bg-white shadow-sm rounded-xl p-4 flex flex-col md:flex-row md:items-center md:justify-between gap-3">
      <div class="flex flex-col">
        <span class="font-medium text-gray-800">{{ emp.name }}</span>
        <span class="text-gray-500 text-sm">{{ emp.position }}</span>
        <span class="text-gray-400 text-xs">Horaires: {{ emp.hours }}</span>
      </div>

      <div class="flex flex-wrap items-center gap-2">
        <template v-if="emp.status === 'present'">
          <span class="flex items-center gap-1 bg-green-100 text-green-800 px-3 py-1 rounded-full text-xs font-medium">
            <Check class="w-3 h-3"/> Présent ({{ emp.arrival }} - {{ emp.departure }})
          </span>
        </template>

        <template v-else-if="emp.status === 'arrived'">
          <span class="flex items-center gap-1 bg-blue-100 text-blue-800 px-3 py-1 rounded-full text-xs font-medium">
            <ArrowRight class="w-3 h-3"/> Arrivé à {{ emp.arrival }}
          </span>
          <button class="bg-blue-600 text-white px-3 py-1 rounded-lg text-xs hover:bg-blue-700 transition"
                  @click="openModal(emp, 'departure')">Départ</button>
        </template>

        <template v-else-if="emp.status === 'en_conges'">
          <span class="flex items-center gap-1 bg-yellow-100 text-yellow-800 px-3 py-1 rounded-full text-xs font-medium">
            <Calendar class="w-3 h-3"/> En congés
          </span>
        </template>

        <template v-else-if="emp.status === 'absent'">
          <span class="bg-red-100 text-red-800 px-3 py-1 rounded-full text-xs font-medium">Absent</span>
        </template>

        <template v-else>
          <span class="bg-yellow-100 text-yellow-800 px-3 py-1 rounded-full text-xs font-medium">Non marqué</span>
          <button class="bg-green-100 text-green-800 px-3 py-1 rounded-lg text-xs hover:bg-green-200"
                  @click="openModal(emp, 'arrival')">Arrivée</button>
          <button class="bg-red-100 text-red-800 px-3 py-1 rounded-lg text-xs hover:bg-red-200"
                  @click="markAbsence(emp)">Absent</button>
        </template>
      </div>
    </div>
  </div>

  <!-- Modal -->
  <component
    v-if="showModal"
    :is="modalType === 'arrival' ? ArrivalModal : HeureDepart"
    :employeeName="modalEmployee?.name"
    :employeeId="modalEmployee?.id"
    @close="closeModal"
    @presenceSaved="loadPresences"
    @markArrival="markTime"
  />
</div>
</template>
