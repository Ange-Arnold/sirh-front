<template>
  <div class="fixed inset-0 z-50 flex items-center justify-center backdrop-blur-sm bg-black/30">
    <div class="bg-white w-full max-w-2xl rounded-xl shadow-xl p-6 relative">
      <!-- Header -->
      <div class="flex justify-between items-center mb-4">
        <button @click="$emit('close')" class="text-gray-500 hover:text-gray-700">
          <ArrowLeft class="w-5 h-5" />
        </button>
        <h2 class="text-lg font-semibold">
          {{ props.existingData ? 'Modifier le type de congé' : 'Créer un type de congé' }}
        </h2>
        <button @click="$emit('close')" class="text-gray-500 hover:text-gray-700">
          <X class="w-5 h-5" />
        </button>
      </div>

      <!-- Formulaire -->
      <form @submit.prevent="submitForm" class="space-y-4">
        <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
          <!-- Nom du type -->
          <div>
            <label class="text-sm font-medium text-gray-700">Nom du type</label>
            <input v-model="form.nom_type" type="text" class="input mt-1" required placeholder="Ex : Congé maternité" />
          </div>

          <!-- Durée max -->
          <div>
            <label class="text-sm font-medium text-gray-700">Durée maximale (jours)</label>
            <input v-model.number="form.duree_max" type="number" min="1" class="input mt-1" required placeholder="Ex : 30" />
          </div>
        </div>

        <!-- Sexe autorisé -->
        <div>
          <label class="text-sm font-medium text-gray-700">Sexe autorisé</label>
          <select v-model="form.sexe_autorise" class="input mt-1" required>
            <option value="" disabled>Choisissez</option>
            <option value="Homme">Homme</option>
            <option value="Femme">Femme</option>
            <option value="Tous">Tous</option>
          </select>
        </div>

        <!-- Description -->
        <div>
          <label class="text-sm font-medium text-gray-700">Description</label>
          <textarea v-model="form.description" rows="3" class="input mt-1" placeholder="Ex : Pour les pères de famille..."></textarea>
        </div>

        <!-- Bouton -->
        <div class="flex justify-end pt-4">
          <button type="submit" class="btn-primary w-full " :disabled="loading">
            <Save class="w-4 h-4 inline-block mr-2" />
            {{ loading ? (form.id ? 'Mise à jour...' : 'Enregistrement...') : (form.id ? 'Mettre à jour' : 'enregistrer') }}
          </button>
        </div>
      </form>
    </div>
  </div>
</template>

<script setup>
import { reactive, ref, watch } from 'vue'
import { ArrowLeft, X, Save } from 'lucide-vue-next'
import Swal from 'sweetalert2'
import { create, update } from '../store/typeCongeStore'

const emit = defineEmits(['close', 'success'])

const props = defineProps({
  existingData: Object
})

const form = reactive({
  nom_type: '',
  description: '',
  duree_max: '',
  sexe_autorise: '',
  id: null
})

watch(
  () => props.existingData,
  (val) => {
    if (val) {
      form.nom_type = val.nom_type || ''
      form.description = val.description || ''
      form.duree_max = val.duree_max || ''
      form.sexe_autorise = val.sexe_autorise || ''
      form.id = val.id
    }
  },
  { immediate: true }
)

const loading = ref(false)

const submitForm = async () => {
  loading.value = true
  try {
    if (form.id) {
      await update(form.id, { ...form })
      Swal.fire({
        icon: 'success',
        title: 'Type de congé mis à jour avec succès',
        timer: 2000,
        showConfirmButton: false,
      })
    } else {
      await create({ ...form })
      Swal.fire({
        icon: 'success',
        title: 'Type de congé créé avec succès',
        timer: 2000,
        showConfirmButton: false,
      })
    }

    emit('success')
    emit('close')
  } catch (err) {
    Swal.fire({
      icon: 'error',
      title: 'Erreur lors de la soumission',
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
