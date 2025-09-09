<template>
  <div class="bg-white p-4 rounded-xl shadow-sm relative">
    <!-- En-tête -->
    <div class="flex justify-between items-center mb-4">
      <h2 class="text-xl font-semibold">Liste des Départements</h2>
      <div class="flex items-center space-x-2">
        <input
          type="text"
          placeholder="Nom du département"
          class="border px-5 py-2 rounded-full text-sm"
          v-model="search"
        />
        <button
          class="bg-green-500 text-white px-5 py-2 rounded-full text-sm hover:bg-green-600"
          @click="showModal = true"
        >
          + Ajouter Département
        </button>
      </div>
    </div>

    <!-- Alerte succès -->
    <Transition name="fade">
      <div
        v-if="successMessage"
        class="mb-4 bg-green-100 text-green-700 rounded-md p-3 text-sm"
      >
        {{ successMessage }}
      </div>
    </Transition>

    <!-- Tableau -->
    <div class="overflow-auto rounded-lg border">
      <table class="w-full text-sm text-left">
        <thead class="bg-gray-100 text-gray-700">
          <tr>
            <th class="px-3 py-2">#</th>
            <th class="px-3 py-2">ID</th>
            <th class="px-3 py-2">Nom</th>
            <th class="px-3 py-2">Description</th>
            <th class="px-3 py-2">Localisation</th>
            <th class="px-3 py-2">Status</th>
            <th class="px-3 py-2">Actions</th>
          </tr>
        </thead>
        <tbody>
          <tr
            v-for="(dep, index) in filteredDepartements"
            :key="dep.id_departement"
            class="border-t hover:bg-gray-50"
          >
            <td class="px-3 py-2">{{ index + 1 + (page - 1) * perPage }}</td>
            <td class="px-3 py-2">{{ dep.id_departement }}</td>
            <td class="px-3 py-2">{{ dep.nom_departement }}</td>
            <td class="px-3 py-2">{{ dep.description || '—' }}</td>
            <td class="px-3 py-2">{{ dep.localisation || '—' }}</td>
            <td class="px-3 py-2">
              <span class="bg-green-100 text-green-700 px-2 py-1 rounded text-xs">
                Actif
              </span>
            </td>
           <td class="px-3 py-2 flex space-x-2">
  <!-- Voir -->
  <button
    class="p-2 rounded-full bg-blue-100 hover:bg-blue-200 transition duration-200"
    title="Voir"
  >
    <Eye class="w-4 h-4 text-blue-600" />
  </button>

  <!-- Modifier -->
  <button
    class="p-2 rounded-full bg-yellow-100 hover:bg-yellow-200 transition duration-200"
    title="Modifier"
  >
    <Pencil class="w-4 h-4 text-yellow-600" />
  </button>

  <!-- Supprimer -->
  <button
    class="p-2 rounded-full bg-red-100 hover:bg-red-200 transition duration-200"
    title="Supprimer"
  >
    <Trash class="w-4 h-4 text-red-600" />
  </button>
</td>

          </tr>
        </tbody>
      </table>
    </div>

    <!-- Pagination -->
    <div class="flex justify-center mt-4 space-x-1 text-sm">
      <button
        v-for="n in totalPages"
        :key="n"
        class="px-3 py-1 rounded-md"
        :class="page === n ? 'bg-green-500 text-white' : 'bg-gray-100 hover:bg-gray-200'"
        @click="page = n"
      >
        {{ n }}
      </button>
    </div>

    <!-- Modal -->
    <Teleport to="body">
      <div
        v-if="showModal"
        class="fixed inset-0 z-50 flex items-center justify-center backdrop-blur-sm bg-black/30"
      >
        <div class="bg-white w-full max-w-4xl rounded-xl shadow-xl p-8 relative">
          <button
            class="absolute top-4 right-4 text-gray-400 hover:text-gray-700"
            @click="showModal = false"
          >
            <X class="w-6 h-6" />
          </button>
          <CreateDepartement @close="showModal = false" @success="handleSuccess" />
        </div>
      </div>
    </Teleport>
  </div>
</template>

<script setup>
import { ref, computed, onMounted } from 'vue'
import { Eye, Pencil, Trash, X } from 'lucide-vue-next'
import CreateDepartement from './CreateDepartement.vue'
import { fetchAllDepartements } from '../store/Departemantstore' 

const departements = ref([])
const search = ref('')
const page = ref(1)
const perPage = 8
const showModal = ref(false)
const successMessage = ref('')

// Chargement initial
onMounted(() => {
  loadDepartements()
})

// Fetch API
const loadDepartements = async () => {
  try {
    departements.value = await fetchAllDepartements()
  } catch (err) {
    console.error('❌ Erreur lors du chargement des départements :', err)
  }
}

// Gestion succès création
const handleSuccess = (message) => {
  successMessage.value = message || 'Département ajouté avec succès !'
  showModal.value = false
  loadDepartements()

  setTimeout(() => {
    successMessage.value = ''
  }, 4000)
}

// Recherche + pagination
const filteredDepartements = computed(() => {
  const filtered = departements.value.filter(dep =>
    dep.nom_departement.toLowerCase().includes(search.value.toLowerCase())
  )
  const start = (page.value - 1) * perPage
  return filtered.slice(start, start + perPage)
})

const totalPages = computed(() => {
  const count = departements.value.filter(dep =>
    dep.nom_departement.toLowerCase().includes(search.value.toLowerCase())
  ).length
  return Math.ceil(count / perPage)
})
</script>

<style scoped>
.fade-enter-active,
.fade-leave-active {
  transition: opacity 0.3s ease;
}
.fade-enter-from,
.fade-leave-to {
  opacity: 0;
}
</style>
