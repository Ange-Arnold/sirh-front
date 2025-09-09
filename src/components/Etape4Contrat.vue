<template>
  <div class="bg-white rounded-2xl shadow p-6 w-full">
    <h2 class="text-gray-800 text-lg font-semibold mb-1">Informations sur le contrat</h2>
    <p class="text-sm text-gray-400 mb-6">Remplissez les détails du contrat</p>

    <div class="mt-8">
      <h3 class="text-gray-700 text-sm font-medium mb-4">Type de contrat</h3>
      <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div
          v-for="type in typesContrat"
          :key="type.id_type_contrat"
          @click="contrat.id_type_contrat = type.id_type_contrat"
          class="cursor-pointer border rounded-xl p-4 transition hover:shadow-md"
          :class="contrat.id_type_contrat === type.id_type_contrat ? 'border-green-600 bg-green-50' : 'border-gray-200 bg-white'"
        >
          <h4 class="text-sm font-semibold text-gray-800">{{ type.libelle }} ({{ type.code }})</h4>
          <p class="text-xs text-gray-500 mt-1">{{ type.description }}</p>
        </div>
      </div>
      <p v-if="erreurs.id_type_contrat" class="text-red-500 text-xs mt-2">{{ erreurs.id_type_contrat }}</p>
    </div>

    <div class="grid grid-cols-1 md:grid-cols-2 gap-5 mt-10">
      <div>
        <label class="block text-sm font-medium text-gray-600 mb-2">Salaire de base</label>
        <input
          type="number"
          v-model="contrat.salaire_base"
          class="input"
          placeholder="Ex: 500000"
        />
        <p v-if="erreurs.salaire_base" class="text-red-500 text-xs mt-1">{{ erreurs.salaire_base }}</p>
      </div>

      <div>
        <label class="block text-sm font-medium text-gray-600 mb-2">Date de début</label>
        <input type="date" v-model="contrat.date_debut" class="input" />
        <p v-if="erreurs.date_debut" class="text-red-500 text-xs mt-1">{{ erreurs.date_debut }}</p>
      </div>

      <div>
        <label class="block text-sm font-medium text-gray-600 mb-2">Date de fin</label>
        <input type="date" v-model="contrat.date_fin" class="input" />
        <p v-if="erreurs.date_fin" class="text-red-500 text-xs mt-1">{{ erreurs.date_fin }}</p>
      </div>
    </div>

    <div class="flex justify-between mt-8">
      <button
        class="bg-gray-200 hover:bg-gray-300 text-gray-800 px-6 py-2 text-sm font-medium rounded-full transition"
        @click="$emit('prevStep')"
      >
        ← Précédent
      </button>
      <button
        class="bg-green-600 hover:bg-green-700 text-white px-6 py-2 text-sm font-medium rounded-full transition"
        @click="validerEtape"
      >
        Suivant →
      </button>
    </div>
  </div>
</template>

<script setup>
import { ref, onMounted, defineEmits } from 'vue'
import { fetchAll } from '../store/Type_contratStore'

const contrat = ref({
  salaire_base: '',
  date_debut: '',
  date_fin: '',
  id_type_contrat: ''
})

const erreurs = ref({})
const typesContrat = ref([])

const emit = defineEmits(['nextStep', 'prevStep'])

onMounted(async () => {
  try {
    typesContrat.value = await fetchAll()
  } catch (err) {
    console.error('Erreur chargement types de contrat:', err)
  }
})

function validerEtape() {
  erreurs.value = {}

  if (!contrat.value.salaire_base) {
    erreurs.value.salaire_base = 'Le salaire de base est requis.'
  }

  if (!contrat.value.date_debut) {
    erreurs.value.date_debut = 'La date de début est requise.'
  }

  if (!contrat.value.date_fin) {
    erreurs.value.date_fin = 'La date de fin est requise.'
  }

  if (
    contrat.value.date_debut &&
    contrat.value.date_fin &&
    contrat.value.date_fin < contrat.value.date_debut
  ) {
    erreurs.value.date_fin = 'La date de fin doit être après la date de début.'
  }

  if (!contrat.value.id_type_contrat) {
    erreurs.value.id_type_contrat = 'Veuillez sélectionner un type de contrat.'
  }

  if (Object.keys(erreurs.value).length === 0) {
    emit('nextStep', contrat.value)
  }
}
</script>

<style scoped lang="postcss">
.input {
  @apply w-full border border-gray-300 rounded-lg px-4 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-green-500;
}
</style>
