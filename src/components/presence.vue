<script setup>
import { ref, onMounted } from "vue";
import { Search, Check, XCircle, AlertCircle } from "lucide-vue-next";
import { fetchAll } from "../store/presencestore";
import Flatpickr from "vue-flatpickr-component";
import "flatpickr/dist/flatpickr.css";
import { Listbox } from "@headlessui/vue";

// Données
const employees = ref([]);
const filteredEmployees = ref([]);

// Filtres
const searchText = ref("");
const filterStatus = ref([]);
const selectedDate = ref(null);

// Options statut avec icône
const statusOptions = [
  { name: "Présent", value: "present", icon: Check },
  { name: "En retard", value: "en_retard", icon: AlertCircle },
  { name: "Absent", value: "absent", icon: XCircle },
];

// Fetch données
onMounted(async () => {
  const response = await fetchAll();
  employees.value = response.data.flatMap((emp) =>
    emp.presences.map((presence) => ({
      id: presence.id_presences,
      name: `${emp.prenom} ${emp.nom_employe}`,
      employeeId: emp.id_employe,
      checkIn: presence.heure_arrivee,
      checkOut: presence.heure_depart,
      duration: formatDuration(presence.duree_minutes),
      overtime: presence.duree_supplementaires
        ? formatDuration(presence.duree_supplementaires)
        : "-",
      statut: presence.statut,
      date: presence.date,
      note: presence.enregistre_par || "-",
    }))
  );
  applyFilters();
});

// Formatter durée
function formatDuration(minutes) {
  const h = Math.floor(minutes / 60);
  const m = minutes % 60;
  return `${h}h ${m}m`;
}

// Appliquer filtres
function applyFilters() {
  filteredEmployees.value = employees.value.filter(emp => {
    const matchSearch = emp.name.toLowerCase().includes(searchText.value.toLowerCase());
    const matchStatus = filterStatus.value.length
      ? filterStatus.value.includes(emp.statut)
      : true;
    const matchDate = selectedDate.value
      ? emp.date === selectedDate.value
      : true;
    return matchSearch && matchStatus && matchDate;
  });
}
</script>

<template>
  <div class="p-6 bg-white rounded-xl shadow space-y-4">
    <div class="flex justify-between items-center flex-wrap gap-4">
      <!-- Left filters: recherche + statut -->
      <div class="flex flex-wrap gap-4 items-center">
        <!-- Recherche -->
        <div class="flex items-center border rounded-lg px-3 py-2 w-64">
          <Search class="w-4 h-4 text-gray-400 mr-2" />
          <input
            type="text"
            v-model="searchText"
            @input="applyFilters"
            placeholder="Search employee"
            class="w-full focus:outline-none text-sm"
          />
        </div>

        <!-- Multi-select statut moderne -->
        <Listbox v-model="filterStatus" multiple>
          <div class="relative w-56">
            <Listbox.Button class="border rounded-lg px-3 py-2 text-sm w-full text-left flex items-center justify-between">
              <span>
                <template v-if="filterStatus.length">
                  <span
                    v-for="(status, idx) in filterStatus"
                    :key="idx"
                    class="inline-flex items-center gap-1 mr-1 px-2 py-1 rounded-full text-xs font-medium"
                    :class="{
                      'bg-green-100 text-green-800': status === 'present',
                      'bg-yellow-100 text-yellow-800': status === 'en_retard',
                      'bg-red-100 text-red-800': status === 'absent'
                    }"
                  >
                    <component :is="statusOptions.find(s => s.value === status).icon" class="w-3 h-3" />
                    {{ statusOptions.find(s => s.value === status).name }}
                  </span>
                </template>
                <span v-else>Tous les statuts</span>
              </span>
            </Listbox.Button>
            <Listbox.Options class="absolute mt-1 w-full bg-white border rounded-md shadow-lg z-10 max-h-60 overflow-auto">
              <Listbox.Option
                v-for="option in statusOptions"
                :key="option.value"
                :value="option.value"
                class="cursor-pointer select-none px-4 py-2 hover:bg-gray-100 flex items-center gap-2"
              >
                <component :is="option.icon" class="w-4 h-4 text-gray-600" />
                {{ option.name }}
              </Listbox.Option>
            </Listbox.Options>
          </div>
        </Listbox>
      </div>

      <!-- Right filter: date unique -->
      <div class="w-64">
        <Flatpickr
          v-model="selectedDate"
          :config="{ mode: 'single', dateFormat: 'Y-m-d' }"
          @on-change="applyFilters"
          class="border rounded-lg px-3 py-2 w-full text-sm"
          placeholder="Select a day"
        />
      </div>
    </div>

    <!-- Table -->
    <div class="overflow-x-auto">
j      <table class="w-full text-sm text-left border-collapse">
        <thead>
          <tr class="border-b text-gray-500">
            <th class="py-3 px-4">Employé</th>
            <th class="py-3 px-4">Heure Arrivée & Départ</th>
            <th class="py-3 px-4">Durée Supplémentaire</th>
            <th class="py-3 px-4">Statut</th>
            <th class="py-3 px-4">Date</th>
            <th class="py-3 px-4">Note</th>
            <th class="py-3 px-4">Action</th>
          </tr>
        </thead>
        <tbody>
          <tr v-for="emp in filteredEmployees" :key="emp.id" class="border-b hover:bg-gray-50">
            <td class="py-3 px-4">
              <div class="flex flex-col">
                <span class="font-medium text-gray-800">{{ emp.name }}</span>
                <span class="text-xs text-gray-400">{{ emp.employeeId }}</span>
              </div>
            </td>
            <td class="py-3 px-4">
              <div class="flex items-center gap-2">
                <span class="text-red-500 font-medium">{{ emp.checkIn }}</span>
                <span class="text-gray-400 text-xs">({{ emp.duration }})</span>
                <span class="text-orange-500 font-medium">{{ emp.checkOut }}</span>
              </div>
            </td>
            <td class="py-3 px-4">{{ emp.overtime }}</td>
            <td class="py-3 px-4">
              <span
                class="px-2 py-1 rounded-full text-xs font-medium capitalize"
                :class="{
                  'bg-green-100 text-green-800': emp.statut === 'present',
                  'bg-yellow-100 text-yellow-800': emp.statut === 'en_retard',
                  'bg-red-100 text-red-800': emp.statut === 'Absent',
                  'bg-yellow-100 text-red-800': emp.statut === 'en_conges'
                  
                }"
              >
                {{ emp.statut }}
              </span>
            </td>
            <td class="py-3 px-4 text-gray-600">{{ emp.date }}</td>
            <td class="py-3 px-4 text-gray-600">{{ emp.note }}</td>
            <td class="py-3 px-4">
              <button class="flex items-center justify-center w-8 h-8 rounded-lg bg-blue-100 text-blue-600 hover:bg-blue-200 transition">
                <svg xmlns="http://www.w3.org/2000/svg" class="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15.232 5.232l3.536 3.536M16 3l5 5-11 11H5v-5l11-11z" />
                </svg>
              </button>
            </td>
          </tr>
        </tbody>
      </table>
    </div>
  </div>
</template>
