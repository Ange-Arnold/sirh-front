<template>
  <div class="space-y-6">
    <!-- Champ de recherche -->
    <div class="flex items-center gap-3">
      <input
        v-model="searchQuery"
        @keyup.enter="searchLocation"
        type="text"
        placeholder="Ex : Carrefour Logbessou, IUC Logbessou..."
        class="flex-1 border border-gray-300 rounded-lg px-4 py-2 shadow-sm text-sm focus:outline-none focus:ring-2 focus:ring-pink-500"
      />
      <button
        @click="searchLocation"
        class="bg-pink-600 text-white text-sm font-medium px-5 py-2 rounded-lg hover:bg-pink-700 transition"
      >
        Rechercher
      </button>
    </div>

    <!-- Carte -->
    <div id="map" class="rounded-xl h-[400px] w-full shadow-lg border" />

    <!-- Résultat d'adresse -->
    <div
      v-if="address"
      class="bg-gray-50 border border-gray-200 rounded-xl p-4 shadow-inner space-y-1 text-gray-700 text-sm"
    >
      <p><strong>Adresse exacte :</strong> {{ address }}</p>
      <p><strong>Latitude :</strong> {{ localLatitude }}</p>
      <p><strong>Longitude :</strong> {{ localLongitude }}</p>
    </div>

    <!-- Bouton suivant -->
    <div class="flex justify-end">
      <button
        class="bg-gradient-to-r from-pink-500 to-rose-500 text-white px-6 py-2 text-sm font-semibold rounded-full shadow-lg hover:scale-105 transition-transform duration-200"
        @click="nextStep"
      >
        Suivant →
      </button>
    </div>
  </div>
</template>

<script setup>
import { ref, onMounted, watch } from 'vue'
import L from 'leaflet'
import 'leaflet/dist/leaflet.css'

// Correction des icônes Leaflet
delete L.Icon.Default.prototype._getIconUrl
L.Icon.Default.mergeOptions({
  iconRetinaUrl: new URL('leaflet/dist/images/marker-icon-2x.png', import.meta.url).href,
  iconUrl: new URL('leaflet/dist/images/marker-icon.png', import.meta.url).href,
  shadowUrl: new URL('leaflet/dist/images/marker-shadow.png', import.meta.url).href
})

// Props du parent avec valeurs par défaut
const props = defineProps({
  quartier: { type: String, default: '' },
  latitude: { type: Number, default: 4.05 },
  longitude: { type: Number, default: 9.7 }
})

const emit = defineEmits(['update:quartier', 'update:latitude', 'update:longitude', 'next-step'])

// Valeurs locales synchronisées avec props
const localQuartier = ref(props.quartier)
const localLatitude = ref(
  typeof props.latitude === 'number' && !isNaN(props.latitude)
    ? props.latitude
    : 4.05
)
const localLongitude = ref(
  typeof props.longitude === 'number' && !isNaN(props.longitude)
    ? props.longitude
    : 9.7
)
const address = ref('')
const searchQuery = ref('')

let map, marker

// Watchers pour mettre à jour local quand les props changent
watch(() => props.latitude, (val) => {
  if (typeof val === 'number' && !isNaN(val) && val !== localLatitude.value) {
    localLatitude.value = val
    updateMapView(val, localLongitude.value)
  }
})

watch(() => props.longitude, (val) => {
  if (typeof val === 'number' && !isNaN(val) && val !== localLongitude.value) {
    localLongitude.value = val
    updateMapView(localLatitude.value, val)
  }
})

watch(() => props.quartier, (val) => {
  if (val !== localQuartier.value) {
    localQuartier.value = val
  }
})

onMounted(() => {
  map = L.map('map').setView([localLatitude.value, localLongitude.value], 13)

  L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
    attribution: '© OpenStreetMap contributors'
  }).addTo(map)

  marker = L.marker([localLatitude.value, localLongitude.value], { draggable: true }).addTo(map)

  marker.on('dragend', () => {
    const { lat, lng } = marker.getLatLng()
    updateLocation(lat, lng)
  })

  map.on('click', (e) => {
    const { lat, lng } = e.latlng
    marker.setLatLng([lat, lng])
    updateLocation(lat, lng)
  })

  reverseGeocode(localLatitude.value, localLongitude.value)
})

function updateMapView(lat, lng) {
  if (!map) return
  if (typeof lat === 'number' && typeof lng === 'number') {
    map.setView([lat, lng], 13)
    if (marker) marker.setLatLng([lat, lng])
    reverseGeocode(lat, lng)
  }
}

function updateLocation(lat, lng) {
  if (typeof lat === 'number' && typeof lng === 'number') {
    localLatitude.value = lat
    localLongitude.value = lng
    emit('update:latitude', lat)
    emit('update:longitude', lng)
    reverseGeocode(lat, lng)
  }
}

function searchLocation() {
  if (!searchQuery.value.trim()) return
  const url = `https://nominatim.openstreetmap.org/search?q=${encodeURIComponent(
    searchQuery.value
  )}, Cameroon&format=json&limit=1`

  fetch(url)
    .then((res) => res.json())
    .then((data) => {
      if (data && data.length > 0) {
        const { lat, lon } = data[0]
        const latitude = parseFloat(lat)
        const longitude = parseFloat(lon)
        updateLocation(latitude, longitude)
        updateMapView(latitude, longitude)
      } else {
        alert('Adresse non trouvée')
      }
    })
    .catch((err) => console.error(err))
}

function reverseGeocode(lat, lng) {
  if (typeof lat !== 'number' || typeof lng !== 'number') return

  const url = `https://nominatim.openstreetmap.org/reverse?lat=${lat}&lon=${lng}&format=json`

  fetch(url)
    .then((res) => res.json())
    .then((data) => {
      const quartier =
        data.address?.suburb ||
        data.address?.neighbourhood ||
        data.address?.village ||
        data.address?.city_district ||
        'Inconnu'
      const fullAddress = data.display_name || quartier
      address.value = fullAddress
      localQuartier.value = quartier
      emit('update:quartier', quartier)
    })
    .catch(() => {
      address.value = 'Erreur lors de la récupération'
    })
}

function nextStep() {
  emit('next-step', {
    quartier: localQuartier.value,
    latitude: localLatitude.value,
    longitude: localLongitude.value
  })
}
</script>

<style scoped>
#map {
  z-index: 1;
  min-height: 400px;
}
</style>
