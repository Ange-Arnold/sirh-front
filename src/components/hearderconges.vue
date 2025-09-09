<template>
  <div class="border border-gray-200 bg-white shadow-sm rounded-lg">
    <div class="flex items-center justify-between px-4">
      <!-- Onglets -->
      <nav class="flex space-x-8" aria-label="Tabs">
        <button
          v-for="tab in tabs"
          :key="tab.name"
          @click="$emit('update:modelValue', tab.name)"
          class="py-4 px-1 border-b-2 font-medium text-sm transition-colors duration-300"
          :class="modelValue === tab.name
            ? 'border-green-600 text-green-600'
            : 'border-transparent text-gray-500 hover:text-green-600 hover:border-green-300'"
        >
          {{ tab.label }}
        </button>
      </nav>

      <!-- Boutons actions -->
      <div class="flex items-center space-x-3">
        <button
          class="flex items-center gap-1 px-3 py-1.5 text-sm text-gray-600 bg-gray-100 rounded-md hover:bg-green-100 transition"
        >
          <Upload class="w-4 h-4 text-green-600" /> Import
        </button>
        <button
          class="flex items-center gap-1 px-3 py-1.5 text-sm text-gray-600 bg-gray-100 rounded-md hover:bg-green-100 transition"
        >
          <Download class="w-4 h-4 text-green-600" /> Export
        </button>
        <button
          @click="goToCreate"
          class="flex items-center gap-1 px-3 py-1.5 text-sm text-white bg-green-600 rounded-md shadow hover:bg-green-700 transition"
        >
          <UserPlus class="w-4 h-4" /> Voir les demandes
        </button>
      </div>
    </div>
  </div>
</template>

<script setup>
import { useRouter } from "vue-router"
import { Upload, Download, UserPlus } from "lucide-vue-next"

// Props pour v-model
const props = defineProps({
  modelValue: {
    type: String,
    required: true,
  },
})

const tabs = [
  { name: "list", label: "Congés list" },
  { name: "historique", label: "Historique de demande" },
  { name: "stats", label: "Statistiques" },
]

const router = useRouter()

function goToCreate() {
  router.push("/demandelist")
}
</script>
