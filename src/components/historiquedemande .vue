<template>
  <div class="bg-white rounded-xl shadow-md p-4">
    <!-- Header avec Search -->
    <div class="flex justify-between items-center mb-4">
      <h2 class="text-lg font-semibold text-gray-700">Demandes de congés</h2>
      <input
        v-model="search"
        type="text"
        placeholder="Search..."
        class="px-3 py-2 border rounded-lg text-sm focus:ring focus:ring-green-200 focus:outline-none"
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
            <th class="px-6 py-3">Date de demande</th>
            <th class="px-6 py-3">Action</th>
          </tr>
        </thead>
        <tbody class="divide-y divide-gray-100">
          <tr
            v-for="demande in paginatedRows"
            :key="demande.id_demande"
            class="hover:bg-gray-50"
          >
            <td class="px-6 py-4">
              {{ demande.employe.nom_employe }} {{ demande.employe.prenom }}
            </td>
            <td class="px-6 py-4">{{ demande.type_conge.nom }}</td>
            <td class="px-6 py-4">{{ demande.date_debut }} → {{ demande.date_fin }}</td>
            <td class="px-6 py-4">{{ demande.duree }} jours</td>
            <td class="px-6 py-4">
              <span
                class="px-3 py-1 rounded-full text-xs font-medium"
                :class="statusClass(demande.statut)"
              >
                {{ demande.statut }}
              </span>
            </td>
            <td class="px-6 py-4">{{ formatDate(demande.date_demande) }}</td>
        <td class="px-6 py-4">
  <button
    @click="viewDemande(demande.id_demande)"
    class="p-2 rounded-full bg-green-100 hover:bg-green-200 transition"
    title="Voir"
  >
    <Eye class="w-4 h-4 text-green-600" />
  </button>
</td>
          </tr>
        </tbody>
      </table>
    </div>

    <!-- Pagination -->
    <div class="flex justify-center items-center gap-2 mt-4">
      <button
        @click="prevPage"
        :disabled="currentPage === 1"
        class="px-4 py-2 bg-gray-200 rounded-full hover:bg-gray-300 disabled:opacity-50 transition"
      >
        Prev
      </button>
      <span class="text-gray-600 font-medium">
        {{ currentPage }} / {{ totalPages }}
      </span>
      <button
        @click="nextPage"
        :disabled="currentPage === totalPages"
        class="px-4 py-2 bg-gray-200 rounded-full hover:bg-gray-300 disabled:opacity-50 transition"
      >
        Next
      </button>
    </div>

    <!-- Modal-style composant à droite -->
    <Teleport to="body">
      <transition name="slide-right">
        <div
          v-if="showModal"
          class="fixed inset-0 z-50 flex justify-end"
        >
          <!-- Fond flouté -->
          <div
            class="absolute inset-0 backdrop-blur-sm bg-black/30"
            @click="closeModal"
          ></div>

          <!-- Composant affiché à droite -->
          <div
            class="relative w-full sm:w-4/5 md:w-2/3 lg:w-1/2 xl:w-2/5 h-full overflow-y-auto bg-white shadow-2xl p-6"
          >
            <!-- Bouton fermer -->
            <button
              @click="closeModal"
              class="absolute top-3 right-3 text-gray-400 hover:text-gray-600 z-50"
            >
              ✖
            </button>

            <!-- Composant directement -->
            <DemandeDetail :id="selectedId" />
          </div>
        </div>
      </transition>
    </Teleport>
  </div>
</template>

<script setup>
import { ref, computed, onMounted } from "vue"
import { fetchAll } from "../store/Demandeconges"
import { Eye } from "lucide-vue-next"
import DemandeDetail from "./historiquedetaille.vue"

const search = ref("")
const currentPage = ref(1)
const perPage = 5
const rows = ref([])

const showModal = ref(false)
const selectedId = ref(null)

onMounted(async () => {
  rows.value = await fetchAll()
})

const filteredRows = computed(() =>
  rows.value.filter(
    (r) =>
      r.employe.nom_employe.toLowerCase().includes(search.value.toLowerCase()) ||
      r.employe.prenom.toLowerCase().includes(search.value.toLowerCase())
  )
)

const totalPages = computed(() => Math.ceil(filteredRows.value.length / perPage))

const paginatedRows = computed(() => {
  const start = (currentPage.value - 1) * perPage
  return filteredRows.value.slice(start, start + perPage)
})

const prevPage = () => { if (currentPage.value > 1) currentPage.value-- }
const nextPage = () => { if (currentPage.value < totalPages.value) currentPage.value++ }

const statusClass = (status) => {
  switch (status.toLowerCase()) {
    case "valide": return "bg-green-100 text-green-600"
    case "en_attente": return "bg-yellow-100 text-yellow-600"
    case "refuse": return "bg-red-100 text-red-600"
    default: return "bg-gray-100 text-gray-500"
  }
}

const formatDate = (date) => {
  const d = new Date(date)
  return d.toLocaleDateString("fr-FR", {
    year: "numeric", month: "short", day: "numeric",
    hour: "2-digit", minute: "2-digit",
  })
}

const viewDemande = (id) => {
  selectedId.value = id
  showModal.value = true
}

const closeModal = () => {
  showModal.value = false
  selectedId.value = null
}
</script>

<style>
/* Animation slide à droite */
.slide-right-enter-active,
.slide-right-leave-active {
  transition: transform 0.3s ease;
}
.slide-right-enter-from,
.slide-right-leave-to {
  transform: translateX(100%);
}
</style>
