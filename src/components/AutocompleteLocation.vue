<template>
  <div class="relative">
    <input
      type="text"
      v-model="query"
      @input="search"
      @focus="showDropdown = true"
      @blur="hideDropdown"
      class="w-full rounded border border-gray-300 px-4 py-2 shadow-sm text-sm focus:outline-none focus:ring-2 focus:ring-teal-500"
      placeholder="Ex : Bonamoussadi, Akwa, Bépanda..."
    />

    <ul
      v-if="showDropdown && results.length"
      class="absolute z-10 w-full bg-white border mt-1 rounded-lg shadow max-h-60 overflow-y-auto text-sm"
    >
      <li
        v-for="(item, index) in results"
        :key="index"
        @mousedown.prevent="selectLocation(item)"
        class="px-4 py-2 hover:bg-teal-100 cursor-pointer"
      >
        <div class="font-medium text-gray-800">
          {{ formatQuartier(item.address) }}
        </div>
        <div class="text-gray-500 text-xs">
          {{ formatAdresseComplete(item.address) }}
        </div>
      </li>
    </ul>

    <div v-if="showDropdown && !results.length && query.length > 3" class="mt-1 text-sm text-gray-400 italic">
      Aucune localisation trouvée.
    </div>
  </div>
</template>

<script setup>
import { ref } from 'vue'

const emit = defineEmits(['selected'])

const query = ref('')
const results = ref([])
const showDropdown = ref(false)
let timeout

// Fonction de recherche Nominatim
const search = () => {
  clearTimeout(timeout)

  if (query.value.length < 3) {
    results.value = []
    return
  }

  timeout = setTimeout(async () => {
    try {
      const res = await fetch(
        `https://nominatim.openstreetmap.org/search?q=${encodeURIComponent(query.value + ', Douala, Cameroun')}&format=json&addressdetails=1&limit=7`
      )
      const data = await res.json()
      results.value = data
    } catch (error) {
      console.error('Erreur lors de la recherche de localisation :', error)
      results.value = []
    }
  }, 300)
}

// Sélection d'un résultat
const selectLocation = (item) => {
  query.value = formatQuartier(item.address)
  showDropdown.value = false

  emit('selected', {
    suburb: item.address.suburb || null,
    neighbourhood: item.address.neighbourhood || null,
    city_district: item.address.city_district || null,
    city: item.address.city || item.address.town || item.address.village || null,
    latitude: item.lat,
    longitude: item.lon
  })
}

// Fallback pour format d’affichage
const formatQuartier = (address) => {
  return (
    address.suburb ||
    address.neighbourhood ||
    address.village ||
    address.town ||
    'Localisation inconnue'
  )
}

const formatAdresseComplete = (address) => {
  return [
    address.neighbourhood,
    address.suburb,
    address.city_district,
    address.city || address.town,
    address.state,
    address.country
  ]
    .filter(Boolean)
    .join(', ')
}

const hideDropdown = () => {
  setTimeout(() => {
    showDropdown.value = false
  }, 200)
}
</script>

<style scoped>
input::placeholder {
  color: #94a3b8;
}
</style>
