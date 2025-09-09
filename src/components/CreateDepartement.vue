<template>
  <div class="fixed inset-0 z-50 flex items-center justify-center backdrop-blur-sm bg-black/30">
    <div class="bg-white w-full max-w-4xl rounded-xl shadow-xl p-6 relative">
      <!-- Header -->
      <div class="flex justify-between items-center mb-4">
        <button @click="$emit('close')" class="text-gray-500 hover:text-gray-700">
          <ArrowLeft class="w-5 h-5" />
        </button>
        <h2 class="text-lg font-semibold">Créer un département</h2>
        <button @click="$emit('close')" class="text-gray-500 hover:text-gray-700">
          <X class="w-5 h-5" />
        </button>
      </div>

      <!-- Formulaire -->
      <form @submit.prevent="submitForm" class="space-y-4">
        <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <label class="text-sm font-medium text-gray-700">Nom du département</label>
            <input type="text" v-model="form.nom_departement" placeholder="Ex : Ressources humaines" class="input mt-1" required />
          </div>

          <!-- Autocomplete -->
          <div>
            <label class="text-sm font-medium text-gray-700">Localisation</label>
            <AutocompleteLocation @selected="onLocationSelected" />
          </div>

          <!-- Département parent -->
          <div class="md:col-span-2">
            <label class="text-sm font-medium text-gray-700">Département parent</label>
            <select v-model="form.parent_id" class="input mt-1">
              <option value="">Aucun (racine)</option>
              <option v-for="dep in departement" :key="dep.id_departement" :value="dep.id_departement">
                {{ dep.nom_departement }}
              </option>
            </select>
          </div>
        </div>

        <!-- Description -->
        <div>
          <button type="button" class="text-sm text-teal-600 hover:underline flex items-center" @click="showDescription = !showDescription">
            <Plus class="w-4 h-4 mr-1" />
            {{ showDescription ? 'Masquer la description' : 'Ajouter une description' }}
          </button>

          <Transition name="fade-slide">
            <textarea v-if="showDescription" v-model="form.description" placeholder="Description du département" rows="3" class="input mt-3"></textarea>
          </Transition>
        </div>

        <!-- Boutons -->
        <div class="flex justify-end pt-6">
          <button type="submit" class="btn-primary w-full md:w-auto flex items-center justify-center gap-2" :disabled="loading">
            <Save class="w-4 h-4" />
            <span v-if="loading">Création...</span>
            <span v-else>Créer</span>
          </button>
        </div>
      </form>
    </div>
  </div>
</template>

<script setup>
import { reactive, ref, onMounted } from 'vue'
import { ArrowLeft, X, Plus, Save } from 'lucide-vue-next'
import AutocompleteLocation from './AutocompleteLocation.vue'
import { create } from '../store/Departemantstore'
import { getAllDepartements } from '../api/departement'
import Swal from 'sweetalert2'

const emit = defineEmits(['close', 'created'])

const form = reactive({
  nom_departement: '',
  localisation: '',
  description: '',
  latitude: '',
  longitude: '',
  parent_id: null
})

const showDescription = ref(false)
const departement = ref([])
const loading = ref(false)

const fetchDepartements = async () => {
  try {
    const response = await getAllDepartements()
    departement.value = response.data
  } catch (err) {
    console.error('Erreur lors du chargement des départements', err)
  }
}

onMounted(fetchDepartements)

const onLocationSelected = (loc) => {
  form.localisation = `${loc.suburb || loc.neighbourhood}${loc.city_district ? ' - ' + loc.city_district : ''}`
  form.latitude = parseFloat(loc.latitude)
  form.longitude = parseFloat(loc.longitude)
}

const submitForm = async () => {
  loading.value = true
  try {
    await create({ ...form })

    Swal.fire({
      icon: 'success',
      title: 'Département créé avec succès !',
      timer: 2000,
      showConfirmButton: false
    })

    emit('success')
    emit('close')

    Object.assign(form, {
      nom_departement: '',
      localisation: '',
      description: '',
      latitude: '',
      longitude: '',
      parent_id: null
    })
    showDescription.value = false
  } catch (err) {
    Swal.fire({
      icon: 'error',
      title: 'Erreur lors de la création',
      text: err.message || 'Vérifiez les informations saisies.'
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
.fade-slide-enter-active,
.fade-slide-leave-active {
  transition: all 0.3s ease;
}
.fade-slide-enter-from,
.fade-slide-leave-to {
  opacity: 0;
  max-height: 0;
  overflow: hidden;
  transform: scaleY(0.95);
}
</style>
