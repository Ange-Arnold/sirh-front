<template>
  <div class="bg-white p-4 rounded-xl shadow-sm">
    <!-- En-tête -->
    <div class="flex justify-between items-center mb-4">
      <h2 class="text-xl font-semibold">Liste des types de congés</h2>
      <div class="flex items-center space-x-2">
        <input
          type="text"
          placeholder="Rechercher par nom"
          class="border px-5 py-2 rounded-full text-sm"
          v-model="search"
        />
        <button @click="openCreateModal" class="bg-green-500 text-white px-5 py-2 rounded-full text-sm hover:bg-green-600">
          + Ajouter un type de congé
        </button>
      </div>
    </div>

    <!-- Tableau -->
    <div class="overflow-auto rounded-lg border">
      <table class="w-full text-sm text-left">
        <thead class="bg-gray-100 text-gray-700">
          <tr>
            <th class="px-3 py-2">#</th>
            <th class="px-3 py-2">Nom</th>
            <th class="px-3 py-2">Description</th>
            <th class="px-3 py-2">Durée max</th>
            <th class="px-3 py-2">Sexe autorisé</th>
            <th class="px-3 py-2">Action</th>
          </tr>
        </thead>
        <tbody>
          <tr
            v-for="(item, index) in filteredList"
            :key="item.id_type_conge"
            class="border-t hover:bg-gray-50"
          >
            <td class="px-3 py-2">{{ index + 1 + (page - 1) * perPage }}</td>
            <td class="px-3 py-2">{{ item.nom_type }}</td>
            <td class="px-3 py-2">{{ item.description }}</td>
            <td class="px-3 py-2">{{ item.duree_max }} jours</td>
            <td class="px-3 py-2">{{ item.sexe_autorise }}</td>
            <td class="px-3 py-2 flex space-x-2">
            
              <button
                class="p-2 rounded-full bg-yellow-100 hover:bg-yellow-200 transition"
                title="Modifier"
                @click="editTypeConge(item)"
              >
                <Pencil class="w-4 h-4 text-yellow-600" />
              </button>
              <button
                class="p-2 rounded-full bg-red-100 hover:bg-red-200 transition"
                title="Supprimer"
                @click="deleteTypeConge(item)"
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

    <!-- Modal création / modification -->
    <CreateTypeConges
      v-if="showModal"
      :existingData="editingData"
      @close="closeModal"
      @success="loadData"
    />
  </div>
</template>

<script setup>
import Swal from 'sweetalert2'
import { ref, computed, onMounted } from 'vue'
import { Eye, Pencil, Trash } from 'lucide-vue-next'
import { fetchAll, destroy } from '../store/typeCongeStore'
import CreateTypeConges from './CreateTypeConges.vue'

const search = ref('')
const page = ref(1)
const perPage = 5
const list = ref([])
const showModal = ref(false)
const editingData = ref(null)

const loadData = async () => {
  try {
    const data = await fetchAll()
    list.value = data
  } catch (err) {
    console.error('Erreur chargement des types de congé :', err)
  }
}

onMounted(loadData)

const filteredList = computed(() => {
  const start = (page.value - 1) * perPage
  const end = start + perPage
  return list.value
    .filter((item) =>
      item.nom_type.toLowerCase().includes(search.value.toLowerCase())
    )
    .slice(start, end)
})

const totalPages = computed(() => Math.ceil(list.value.length / perPage))

const deleteTypeConge = async (item) => {
  if (!item.id_type_conge) {
    console.warn('ID manquant pour la suppression', item)
    return
  }

  const confirm = await Swal.fire({
    title: 'Supprimer ce type de congé ?',
    text: `Cette action est irréversible.`,
    icon: 'warning',
    showCancelButton: true,
    confirmButtonText: 'Oui, supprimer',
    cancelButtonText: 'Annuler',
    confirmButtonColor: '#e3342f',
    cancelButtonColor: '#6c757d',
  })

  if (confirm.isConfirmed) {
    try {
      console.log('ID à supprimer :', item.id_type_conge) // pour débogage
      await destroy(item.id_type_conge)

      Swal.fire({
        icon: 'success',
        title: 'Supprimé !',
        text: `"${item.nom_type}" a été supprimé.`,
        timer: 2000,
        showConfirmButton: false,
      })

      await loadData()
    } catch (err) {
      Swal.fire({
        icon: 'error',
        title: 'Erreur',
        text: err?.response?.data?.message || 'Échec de la suppression',
      })
    }
  }
}

const openCreateModal = () => {
  editingData.value = null
  showModal.value = true
}

const editTypeConge = (item) => {
  editingData.value = { ...item }
  showModal.value = true
}

const closeModal = () => {
  showModal.value = false
  editingData.value = null
}
</script>
