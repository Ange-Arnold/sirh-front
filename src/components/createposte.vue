<template>
  <div class="fixed inset-0 z-50 flex items-center justify-center backdrop-blur-sm bg-black/30">
    <div class="bg-white w-full max-w-3xl rounded-xl shadow-xl p-6 relative">
      <!-- Header -->
      <div class="flex justify-between items-center mb-4">
        <button @click="$emit('close')" class="text-gray-500 hover:text-gray-700">
          <ArrowLeft class="w-5 h-5" />
        </button>
        <h2 class="text-lg font-semibold">Créer un poste</h2>
        <button @click="$emit('close')" class="text-gray-500 hover:text-gray-700">
          <X class="w-5 h-5" />
        </button>
      </div>

      <!-- Formulaire -->
      <form @submit.prevent="submitForm" class="space-y-4">
        <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
          <!-- Nom du poste -->
          <div>
            <label class="text-sm font-medium text-gray-700">Nom du poste</label>
            <input v-model="form.nom_poste" type="text" class="input mt-1" required placeholder="Ex : Responsable RH" />
          </div>

          <!-- Département -->
          <div>
            <label class="text-sm font-medium text-gray-700">Département</label>
            <select v-model="form.id_departement" class="input mt-1" required>
              <option value="" disabled>Choisir un département</option>
              <option v-for="dep in departements" :key="dep.id_departement" :value="dep.id_departement">
                {{ dep.nom_departement }}
              </option>
            </select>
          </div>

          <!-- Poste parent -->
          <div v-if="postes.length">
            <label class="text-sm font-medium text-gray-700">Poste parent (facultatif)</label>
            <select v-model="form.parent_id" class="input mt-1">
              <option :value="null">Aucun (poste principal)</option>
              <option v-for="p in postes" :key="p.id_poste" :value="p.id_poste">
                {{ p.nom_poste }}
              </option>
            </select>
          </div>
        </div>

        <!-- Description -->
        <div>
          <label class="text-sm font-medium text-gray-700">Description</label>
          <textarea v-model="form.description" rows="3" class="input mt-1" placeholder="Description du poste"></textarea>
        </div>

        <!-- Bouton -->
        <div class="flex justify-end pt-4">
          <button type="submit" class="btn-primary w-full md:w-auto" :disabled="loading">
            <Save class="w-4 h-4 inline-block mr-2" />
            {{ loading ? 'Création...' : 'Créer le poste' }}
          </button>
        </div>
      </form>
    </div>
  </div>
</template>

<script setup>
import { ref, reactive, onMounted, watch } from 'vue'
import { ArrowLeft, X, Save } from 'lucide-vue-next'
import Swal from 'sweetalert2'
import { create } from '../store/PostesStore'
import { getAllDepartements } from '../api/departement'
import { getAllPostes } from '../api/poste' 

const emit = defineEmits(['close', 'success'])

const form = reactive({
  nom_poste: '',
  description: '',
  id_departement: null,
  parent_id: null,
})

const departements = ref([])
const postes = ref([])
const loading = ref(false)

// Chargement initial des départements
onMounted(async () => {
  try {
    const res = await getAllDepartements()
    departements.value = res.data
  } catch (err) {
    console.error('Erreur chargement départements', err)
  }
})

// Quand on sélectionne un département → on charge les postes correspondants
watch(() => form.id_departement, async (newDepId) => {
  if (newDepId) {
    try {
      const res = await getAllPostes()
      postes.value = res.data.filter(p => p.id_departement === newDepId)
    } catch (err) {
      console.error('Erreur chargement postes', err)
      postes.value = []
    }
  } else {
    postes.value = []
  }
})

// Soumission du formulaire
const submitForm = async () => {
  loading.value = true
  try {
    await create({
      nom_poste: form.nom_poste,
      id_departement: form.id_departement,
      parent_id: form.parent_id,
      description: form.description || null
    })

    Swal.fire({
      icon: 'success',
      title: 'Poste créé avec succès !',
      timer: 2000,
      showConfirmButton: false
    })
    emit('success')
    emit('close')
  } catch (err) {
    Swal.fire({
      icon: 'error',
      title: 'Erreur lors de la création',
      text: err.message || 'Veuillez réessayer.'
    })
  } finally {
    loading.value = false
  }
}
</script>

<style scoped lang="postcss">
.input {
  @apply w-full border border-gray-300 rounded-lg px-4 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-teal-500;
}
.btn-primary {
  @apply bg-teal-600 text-white px-6 py-2 text-sm rounded-lg hover:bg-teal-700 transition;
}
</style>
