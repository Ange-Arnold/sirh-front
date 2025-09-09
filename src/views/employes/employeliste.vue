<template>
  <div class="min-h-screen bg-white p-1 space-y-6">
    
    <!-- HEADER -->
    <div class="p-1">
      <HeaderEmployee />
    </div>

    <!-- TITRE + BOUTON -->
    <div class="flex items-center justify-between px-6">
      <h2 class="text-xl font-semibold text-gray-800">Employee List</h2>
      <button 
        @click="showStats = !showStats"
        class="px-4 py-2 bg-blue-600 text-white text-sm font-medium rounded-lg shadow hover:bg-blue-700 transition"
      >
        {{ showStats ? "Masquer les stats" : "Afficher les stats" }}
      </button>
    </div>

    <!-- CARDS STAT (Avec animation) -->
    <transition
      enter-active-class="transition ease-out duration-500"
      enter-from-class="opacity-0 -translate-y-4"
      enter-to-class="opacity-100 translate-y-0"
      leave-active-class="transition ease-in duration-300"
      leave-from-class="opacity-100 translate-y-0"
      leave-to-class="opacity-0 -translate-y-4"
    >
      <div v-if="showStats" class="p-6">
        <StatsCards />
      </div>
    </transition>

    <!-- TABLEAU -->
    <div class="p-6">
      <EmployeeTable />
    </div>
    
  </div>
</template>

<script setup>
import { ref } from "vue"
import HeaderEmployee from "../../components/hearderemployer.vue"
import StatsCards from "../../components/cardstart.vue"
import EmployeeTable from "../../components/employelist.vue"

const showStats = ref(false)
</script>
