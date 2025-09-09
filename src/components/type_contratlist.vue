<template>
  <div class="bg-white p-4 rounded-xl shadow-sm">
    <!-- En-tête -->
    <div class="flex justify-between items-center mb-4">
      <h2 class="text-xl font-semibold">Liste des types de contrat</h2>
      <div class="flex items-center space-x-2">
        <input
          type="text"
          placeholder="Recherche"
          class="border px-5 py-2 rounded-full text-sm"
          v-model="search"
        />
        <button
          class="bg-green-500 text-white px-5 py-2 rounded-full text-sm hover:bg-green-600"
          @click="showModal = true"
        >
          + Ajouter un type
        </button>
      </div>
    </div>

    <!-- Tableau -->
    <div class="overflow-auto rounded-lg border">
      <table class="w-full text-sm text-left">
        <thead class="bg-gray-100 text-gray-700">
          <tr>
            <th class="px-3 py-2">#</th>
            <th class="px-3 py-2">Code</th>
            <th class="px-3 py-2">Libellé</th>
            <th class="px-3 py-2">Description</th>
            <th class="px-3 py-2">Actions</th>
          </tr>
        </thead>
        <tbody>
          <tr
            v-for="(type, index) in filteredTypeContrats"
            :key="type.id"
            class="border-t hover:bg-gray-50"
          >
            <td class="px-3 py-2">{{ index + 1 }}</td>
            <td class="px-3 py-2">{{ type.code }}</td>
            <td class="px-3 py-2">{{ type.libelle }}</td>
            <td class="px-3 py-2">{{ type.description || '-' }}</td>
            <td class="px-3 py-2 flex space-x-2">
              
  <button
    class="p-1.5 rounded-full bg-yellow-100 hover:bg-yellow-200 transition duration-200"
    @click="editTypeContrat(type)"
    title="Modifier"
  >
    <Pencil class="w-4 h-4 text-yellow-600" />
  </button>
  <button
    class="p-1.5 rounded-full bg-red-100 hover:bg-red-200 transition duration-200"
    @click="deleteTypeContrat(type.id)"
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
    <CreateTypeContrat
      v-if="showModal"
      @close="showModal = false"
      @success="handleRefresh"
    />
  </div>
</template>

<script setup>
import { ref, computed, onMounted } from 'vue'
import { Eye, Pencil, Trash } from 'lucide-vue-next'
import { fetchAll } from '../store/Type_contratStore'
import CreateTypeContrat from './CreateTypeContrat.vue'

const typeContrats = ref([])
const search = ref('')
const showModal = ref(false)

const page = ref(1)
const perPage = 10

const loadTypeContrats = async () => {
  try {
    const res = await fetchAll()
    typeContrats.value = Array.isArray(res) ? res : res.data || []
  } catch (err) {
    console.error('Erreur de chargement des types de contrat', err)
    typeContrats.value = [] // fallback de sécurité
  }
}

const handleRefresh = async () => {
  await loadTypeContrats()
  showModal.value = false
}

onMounted(() => {
  loadTypeContrats()
})
const editTypeContrat = (type) => {
  console.log('Édition de :', type)
  // Tu peux ici ouvrir un modal ou injecter les données dans un formulaire
}

const deleteTypeContrat = async (id) => {
  if (confirm('Voulez-vous vraiment supprimer ce type de contrat ?')) {
    // Appelle la méthode de suppression
    await destroy(id)
    await loadTypeContrats()
  }
}

const filteredTypeContrats = computed(() => {
  const start = (page.value - 1) * perPage
  const end = start + perPage
  return typeContrats.value
    .filter((t) =>
      t.libelle.toLowerCase().includes(search.value.toLowerCase()) ||
      t.code.toLowerCase().includes(search.value.toLowerCase())
    )
    .slice(start, end)
})

const totalPages = computed(() =>
  Math.ceil(typeContrats.value.length / perPage)
)
</script>
