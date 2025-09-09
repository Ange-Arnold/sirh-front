<template>
  <div class="bg-white rounded-2xl shadow p-6 w-full">
    <h2 class="text-gray-800 text-lg font-semibold mb-1">Horaires de travail</h2>
    <p class="text-sm text-gray-400 mb-6">Configurez les horaires et jours de travail</p>

    <!-- Jours de travail -->
    <div class="mb-6">
      <label class="block text-sm font-medium text-gray-600 mb-2">Jours de travail</label>
      <div class="flex flex-wrap gap-2">
        <button
          v-for="jour in joursDisponibles"
          :key="jour"
          type="button"
          @click="toggleJour(jour)"
          class="px-4 py-2 rounded-full text-sm font-medium border transition"
          :class="horaire.jours_travail.includes(jour)
            ? 'bg-green-600 text-white border-green-600'
            : 'bg-white text-gray-600 border-gray-300 hover:bg-gray-100'"
        >
          {{ jour }}
        </button>
      </div>
      <p v-if="erreurs.jours_travail" class="text-red-500 text-xs mt-1">{{ erreurs.jours_travail }}</p>
    </div>

    <!-- Heures -->
    <div class="grid grid-cols-1 md:grid-cols-2 gap-5">
      <div>
        <label class="block text-sm font-medium text-gray-600 mb-2">Heure d'arrivée prévue</label>
        <input type="time" v-model="horaire.heure_arrivee_prevue" class="input" />
        <p v-if="erreurs.heure_arrivee_prevue" class="text-red-500 text-xs mt-1">{{ erreurs.heure_arrivee_prevue }}</p>
      </div>
      <div>
        <label class="block text-sm font-medium text-gray-600 mb-2">Heure de départ prévue</label>
        <input type="time" v-model="horaire.heure_depart_prevue" class="input" />
        <p v-if="erreurs.heure_depart_prevue" class="text-red-500 text-xs mt-1">{{ erreurs.heure_depart_prevue }}</p>
      </div>
    </div>

    <!-- Navigation -->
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
        Enregistrer →
      </button>
    </div>
  </div>
</template>

<script setup>
import { ref, defineEmits } from 'vue'

const emit = defineEmits(['prevStep', 'finish'])

const joursDisponibles = ['Lundi', 'Mardi', 'Mercredi', 'Jeudi', 'Vendredi', 'Samedi']

const horaire = ref({
  jours_travail: [],
  heure_arrivee_prevue: '',
  heure_depart_prevue: ''
})

const erreurs = ref({})

function toggleJour(jour) {
  const index = horaire.value.jours_travail.indexOf(jour)
  if (index >= 0) {
    horaire.value.jours_travail.splice(index, 1)
  } else {
    horaire.value.jours_travail.push(jour)
  }
}

function validerEtape() {
  erreurs.value = {}

  if (horaire.value.jours_travail.length === 0) {
    erreurs.value.jours_travail = 'Veuillez sélectionner au moins un jour.'
  }

  if (!horaire.value.heure_arrivee_prevue) {
    erreurs.value.heure_arrivee_prevue = "Heure d'arrivée requise."
  }

  if (!horaire.value.heure_depart_prevue) {
    erreurs.value.heure_depart_prevue = 'Heure de départ requise.'
  }

  if (
    horaire.value.heure_arrivee_prevue &&
    horaire.value.heure_depart_prevue &&
    horaire.value.heure_depart_prevue <= horaire.value.heure_arrivee_prevue
  ) {
    erreurs.value.heure_depart_prevue = "Doit être après l'heure d'arrivée."
  }

  if (Object.keys(erreurs.value).length === 0) {
    emit('finish', horaire.value)
  }
}
</script>

<style scoped lang="postcss">
.input {
  @apply w-full border border-gray-300 rounded-lg px-4 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-green-500;
}
</style>
