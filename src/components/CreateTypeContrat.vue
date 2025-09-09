<template>
  <div class="fixed inset-0 z-50 flex items-center justify-center backdrop-blur-sm bg-black/30">
    <div class="bg-white w-full max-w-2xl rounded-xl shadow-xl p-6 relative">
      <!-- Header -->
      <div class="flex justify-between items-center mb-4">
        <button @click="$emit('close')" class="text-gray-500 hover:text-gray-700">
          <ArrowLeft class="w-5 h-5" />
        </button>
        <h2 class="text-lg font-semibold">Créer un type de contrat</h2>
        <button @click="$emit('close')" class="text-gray-500 hover:text-gray-700">
          <X class="w-5 h-5" />
        </button>
      </div>

      <!-- Formulaire -->
      <form @submit.prevent="submitForm" class="space-y-4">
        <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
          <!-- Code -->
          <div>
            <label class="text-sm font-medium text-gray-700">Code</label>
            <input v-model="form.code" type="text" class="input mt-1" required placeholder="Ex : CDI" />
          </div>

          <!-- Libellé -->
          <div>
            <label class="text-sm font-medium text-gray-700">Libellé</label>
            <input v-model="form.libelle" type="text" class="input mt-1" required placeholder="Contrat à durée indéterminée" />
          </div>
        </div>

        <!-- Description -->
        <div>
          <label class="text-sm font-medium text-gray-700">Description</label>
          <textarea v-model="form.description" rows="3" class="input mt-1" placeholder="Détails du contrat..."></textarea>
        </div>

        <!-- Bouton -->
        <div class="flex justify-end pt-4">
          <button type="submit" class="btn-primary w-full md:w-auto" :disabled="loading">
            <Save class="w-4 h-4 inline-block mr-2" />
            {{ loading ? 'Enregistrement...' : 'Enregistrer' }}
          </button>
        </div>
      </form>
    </div>
  </div>
</template>

<script setup>
import { reactive, ref } from 'vue'
import { ArrowLeft, X, Save } from 'lucide-vue-next'
import Swal from 'sweetalert2'
import { create } from '../store/Type_contratStore'

const emit = defineEmits(['close', 'success'])

const form = reactive({
  code: '',
  libelle: '',
  description: '',
})

const loading = ref(false)

const submitForm = async () => {
  loading.value = true
  try {
    await create({ ...form })

    Swal.fire({
      icon: 'success',
      title: 'Type de contrat créé avec succès',
      timer: 2000,
      showConfirmButton: false,
    })

    emit('success') // pour que le parent recharge la liste
    emit('close')   // pour fermer le modal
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
