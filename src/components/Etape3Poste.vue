<template>
  <div class="min-h-screen bg-white p-6 md:p-10 space-y-6 font-sans">
    <!-- Header -->
    <header class="flex justify-between items-center">
      <h1 class="text-2xl font-bold text-gray-800">Département & Poste</h1>
    </header>

    <!-- Barre de recherche pleine largeur -->
    <div class="w-full flex items-center border border-gray-300 rounded-full px-4 py-2">
      <input
        v-model="search"
        type="text"
        placeholder="Rechercher un département..."
        class="w-full outline-none text-sm"
      />
      <svg xmlns="http://www.w3.org/2000/svg" class="h-5 w-5 text-gray-500 ml-2" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2"
              d="M21 21l-4.35-4.35m0 0A7.5 7.5 0 104.5 4.5a7.5 7.5 0 0012.15 12.15z" />
      </svg>
    </div>

    <!-- Alphabet -->
    <div class="flex justify-start border-t border-b py-3 space-x-2 text-sm text-gray-500">
      <button
        v-for="letter in alphabet"
        :key="letter"
        class="w-6 h-6 rounded-full flex items-center justify-center hover:bg-gray-100"
        :class="letter === activeLetter ? 'text-green-600 font-bold border border-green-600' : ''"
        @click="activeLetter = letter"
      >
        {{ letter }}
      </button>
    </div>

    <!-- Postes ajoutés -->
    <div class="border-t border-b py-3 flex items-center flex-wrap gap-2 text-sm">
      <span class="text-gray-600 font-medium">Postes Choisis:</span>
      <template v-if="selectedPoste">
        <span class="bg-green-100 text-green-600 px-3 py-1 rounded-full text-xs">
          ★ {{ selectedPoste.nom_poste }}
        </span>
      </template>
      <template v-if="addedPostes.length > 1">
        <span class="bg-green-100 text-green-600 px-3 py-1 rounded-full text-xs">
          +{{ addedPostes.length - 1 }}
        </span>
      </template>
    </div>

    <!-- Section principale -->
    <div class="grid grid-cols-1 md:grid-cols-3 gap-6 mt-4">
      <!-- Postes -->
      <div class="md:col-span-2">
        <h2 class="text-lg font-semibold mb-4 text-gray-700">Veuillez choisir un poste</h2>
        <div v-if="loadingPostes" class="text-sm text-gray-500">Chargement...</div>
        <div v-else-if="!postesParDepartement.length" class="text-sm text-gray-400">Aucun poste trouvé.</div>

        <div class="grid md:grid-cols-2 gap-4">
          <div
            v-for="poste in postesParDepartement"
            :key="poste.id_poste"
            class="border rounded-xl p-4 shadow-sm cursor-pointer hover:shadow-md transition duration-300 ease-out transform hover:-translate-y-1"
            :class="selectedPoste?.id_poste === poste.id_poste
              ? 'border-green-600 bg-green-50'
              : 'border-gray-200 bg-white'"
            @click="selectPoste(poste)"
          >
            <h3 class="font-semibold text-sm text-gray-800 mb-1">{{ poste.nom_poste }}</h3>
            <p class="text-xs text-gray-500">{{ poste.description || 'Aucune description.' }}</p>
          </div>
        </div>

        <div class="mt-6 flex items-center space-x-4" v-if="selectedPoste">
          <button
            class="bg-gray-200 text-gray-700 px-6 py-2 rounded-full text-sm hover:bg-gray-300 transition"
            @click="goPrevStep"
          >
            ← Précédent
          </button>
          <button
            class="bg-green-600 text-white px-6 py-2 rounded-full text-sm hover:bg-green-700 transition"
            @click="validerEtape"
          >
            Suivant →
          </button>
        </div>
      </div>

      <!-- Départements -->
      <div>
        <h2 class="text-lg font-semibold mb-4 text-gray-700">Liste des départements</h2>
        <ul class="space-y-2">
          <li
            v-for="dep in filteredDepartements"
            :key="dep.id_departement"
            class="cursor-pointer px-4 py-2 rounded-full border hover:bg-gray-100 transition text-sm"
            :class="selectedDepartement?.id_departement === dep.id_departement ? 'bg-green-100 border-green-600 text-green-600' : ''"
            @click="selectDepartement(dep)"
          >
            {{ dep.nom_departement }}
          </li>
        </ul>
      </div>
    </div>

    <div v-if="Object.keys(erreurs).length" class="mt-4 text-red-600 text-sm">
      <ul>
        <li v-for="(msg, field) in erreurs" :key="field">{{ msg }}</li>
      </ul>
    </div>
  </div>
</template>

<script setup>
import { ref, computed, onMounted, watch, defineEmits, defineProps, reactive } from 'vue'
import { fetchAllDepartements } from '../store/Departemantstore'
import { fetchAllPostes } from '../store/PostesStore'

const emit = defineEmits(['nextStep', 'prevStep'])

const props = defineProps({
  initialDepartement: Object,
  initialPoste: Object
})

const departements = ref([])
const postes = ref([])

const search = ref('')
const activeLetter = ref('#')
const alphabet = ['#', ...'ABCDEFGHIJKLMNOPQRSTUVWXYZ'.split('')]

const selectedDepartement = ref(props.initialDepartement || null)
const selectedPoste = ref(props.initialPoste || null)
const addedPostes = ref([])

const loadingPostes = ref(false)

const erreurs = reactive({})

onMounted(async () => {
  loadingPostes.value = true
  try {
    departements.value = await fetchAllDepartements()
    postes.value = await fetchAllPostes()
  } catch (e) {
    console.error('Erreur de chargement:', e)
  } finally {
    loadingPostes.value = false
  }
})

watch(() => props.initialDepartement, val => {
  if(val) selectedDepartement.value = val
})
watch(() => props.initialPoste, val => {
  if(val) selectedPoste.value = val
})

const filteredDepartements = computed(() => {
  return departements.value.filter(dep => {
    const name = dep.nom_departement?.toLowerCase() || ''
    const matchesSearch = name.includes(search.value.toLowerCase())
    const firstLetter = name[0]?.toUpperCase()
    if (!matchesSearch) return false
    if (activeLetter.value === '#') return true
    return firstLetter === activeLetter.value
  })
})

const postesParDepartement = computed(() => {
  return postes.value.filter(p => selectedDepartement.value?.id_departement === p.id_departement)
})

function selectDepartement(dep) {
  selectedDepartement.value = dep
  selectedPoste.value = null
}

function selectPoste(poste) {
  selectedPoste.value = poste
  if (!addedPostes.value.find(p => p.id_poste === poste.id_poste)) {
    addedPostes.value.unshift(poste)
  }
}

function validerEtape() {
  // Reset erreurs
  Object.keys(erreurs).forEach(key => delete erreurs[key])

  if (!selectedDepartement.value) erreurs.departement = 'Veuillez sélectionner un département.'
  if (!selectedPoste.value) erreurs.poste = 'Veuillez sélectionner un poste.'

  if (Object.keys(erreurs).length === 0) {
    emit('nextStep', {
      id_departement: selectedDepartement.value.id_departement,
      id_poste: selectedPoste.value.id_poste
    })
  }
}

function goPrevStep() {
  emit('prevStep')
}
</script>
