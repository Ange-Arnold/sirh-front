<template>
  <div class="bg-white rounded-xl shadow-md p-4">
    <!-- Header avec Search -->
    <div class="flex justify-between items-center mb-4">
      <h2 class="text-lg font-semibold text-gray-700">Congés</h2>
      <input
        v-model="search"
        type="text"
        placeholder="Search..."
        class="px-3 py-2 border rounded-lg text-sm focus:ring focus:ring-blue-200 focus:outline-none"
      />
    </div>

    <!-- Table -->
    <div class="overflow-x-auto">
      <table class="min-w-full text-sm text-left">
        <thead class="bg-gray-50 text-gray-600 uppercase text-xs">
          <tr>
            <th class="px-6 py-3">Employé</th>
            <th class="px-6 py-3">Type de congé</th>
            <th class="px-6 py-3">Dates</th>
            <th class="px-6 py-3">Durée</th>
            <th class="px-6 py-3">Statut</th>
            <th class="px-6 py-3">Progression</th>
            <th class="px-6 py-3">Actions</th>
          </tr>
        </thead>
        <tbody class="divide-y divide-gray-100">
          <tr
            v-for="(row, index) in paginatedRows"
            :key="row.id_conge"
            class="hover:bg-gray-50"
          >
            <!-- Employé -->
            <td class="px-6 py-4">
              {{ row.employe.nom_employe }} {{ row.employe.prenom }}
            </td>

            <!-- Type de congé -->
            <td class="px-6 py-4">
              {{ row.type_conge.nom }}
            </td>

            <!-- Dates -->
            <td class="px-6 py-4">
              {{ row.date_debut }} → {{ row.date_fin }}
            </td>

            <!-- Durée -->
            <td class="px-6 py-4">
              {{ row.duree }} jours
            </td>

            <!-- Statut -->
            <td class="px-6 py-4">
              <span
                class="px-3 py-1 rounded-full text-xs font-medium"
                :class="statusClass(row.statut)"
              >
                {{ row.statut }}
              </span>
            </td>

            <!-- Progression -->
            <td class="px-6 py-4">
              <div class="flex items-center gap-2">
                <div class="w-32 h-2 bg-gray-200 rounded-full overflow-hidden">
                  <div
                    class="h-full rounded-full"
                    :class="progressColor(calcProgress(row))"
                    :style="{ width: calcProgress(row) + '%' }"
                  ></div>
                </div>
                <span class="text-xs text-gray-600">{{ calcProgress(row) }}%</span>
              </div>
            </td>

            <!-- Actions -->
            <td class="px-6 py-4 flex gap-2">
              <!-- Voir -->
              <button
                @click="viewRow(row)"
                class="p-2 rounded-full bg-blue-100 hover:bg-blue-200 transition duration-200"
                title="Voir"
              >
                <Eye class="w-4 h-4 text-blue-600" />
              </button>

              <!-- Annuler -->
              <button
                @click="cancelRow(row)"
                class="p-2 rounded-full bg-red-100 hover:bg-red-200 transition duration-200"
                title="Annuler"
              >
                <XCircle class="w-4 h-4 text-red-600" />
              </button>
            </td>
          </tr>
        </tbody>
      </table>
    </div>

    <!-- Pagination -->
    <div class="flex justify-between items-center mt-4">
      <button
        @click="prevPage"
        :disabled="currentPage === 1"
        class="px-3 py-1 text-sm border rounded-lg disabled:opacity-50"
      >
        Prev
      </button>
      <span class="text-sm text-gray-600">
        Page {{ currentPage }} of {{ totalPages }}
      </span>
      <button
        @click="nextPage"
        :disabled="currentPage === totalPages"
        class="px-3 py-1 text-sm border rounded-lg disabled:opacity-50"
      >
        Next
      </button>
    </div>
  </div>
</template>

<script setup>
import { ref, computed, onMounted } from "vue"
import { fetchAllConges } from "../store/CongesStore"
import { Eye, XCircle } from "lucide-vue-next"

const search = ref("")
const currentPage = ref(1)
const perPage = 5
const rows = ref([])

// Charger les congés depuis le store
onMounted(async () => {
  rows.value = await fetchAllConges()
})

// Filtrer par nom ou prénom
const filteredRows = computed(() =>
  rows.value.filter(
    (r) =>
      r.employe.nom_employe.toLowerCase().includes(search.value.toLowerCase()) ||
      r.employe.prenom.toLowerCase().includes(search.value.toLowerCase())
  )
)

const totalPages = computed(() =>
  Math.ceil(filteredRows.value.length / perPage)
)

const paginatedRows = computed(() => {
  const start = (currentPage.value - 1) * perPage
  return filteredRows.value.slice(start, start + perPage)
})

const prevPage = () => {
  if (currentPage.value > 1) currentPage.value--
}
const nextPage = () => {
  if (currentPage.value < totalPages.value) currentPage.value++
}

// Couleurs pour le statut
const statusClass = (status) => {
  switch (status) {
    case "en_attente":
      return "bg-yellow-100 text-yellow-600"
    case "valide":
      return "bg-green-100 text-green-600"
    case "refuse":
      return "bg-red-100 text-red-600"
    default:
      return "bg-gray-100 text-gray-500"
  }
}

// Couleurs pour la barre de progression
const progressColor = (progress) => {
  if (progress === 100) return "bg-green-500"
  if (progress >= 50) return "bg-orange-500"
  return "bg-red-400"
}

// Calculer la progression en % du congé
const calcProgress = (row) => {
  const now = new Date()
  const debut = new Date(row.date_debut)
  const fin = new Date(row.date_fin)

  if (row.statut === "en_attente") return 0
  if (now >= fin) return 100

  const total = fin - debut
  const elapsed = now - debut
  const percent = Math.floor((elapsed / total) * 100)
  return percent < 0 ? 0 : percent
}

// Actions
const viewRow = (row) => {
  console.log("Voir la demande :", row)
  // Ici tu peux ouvrir le modal ou rediriger
}

const cancelRow = (row) => {
  console.log("Annuler la demande :", row)
  // Ici tu peux déclencher la suppression ou changer le statut
}
</script>
