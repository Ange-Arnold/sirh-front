<template>
  <div class="border-b border-gray-200 bg-white shadow-sm">
    <div class="flex items-center justify-between px-4">
      
      <!-- Onglets -->
      <nav class="flex space-x-8" aria-label="Tabs">
        <button
          v-for="tab in tabs"
          :key="tab.name"
          @click="activeTab = tab.name"
          class="py-4 px-1 border-b-2 font-medium text-sm transition-colors duration-300"
          :class="activeTab === tab.name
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
          <UserPlus class="w-4 h-4" /> Add Employer
        </button>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref } from "vue"
import { useRouter } from "vue-router"
import { Upload, Download, UserPlus } from "lucide-vue-next"

const tabs = [
  { name: "list", label: "Employee List" },
  { name: "chart", label: "Organization Chart" },
  { name: "profiles", label: "Employee Profiles" },
]

const activeTab = ref("list")

const router = useRouter()

function goToCreate() {
  router.push('/employes/creer')
}
</script>
