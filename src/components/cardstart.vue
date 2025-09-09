<template>
  <div class="space-y-8" v-if="loaded">
    <!-- Ligne des cards -->
    <div class="grid grid-cols-4 gap-6">
      <!-- Total Employés -->
      <div class="bg-white rounded-lg shadow p-4 flex items-center space-x-4 h-28">
        <div class="text-gray-500">
          <User class="w-6 h-6" />
        </div>
        <div>
          <p class="text-sm text-gray-500">Total Employés</p>
          <p class="text-2xl font-semibold">{{ totalEmployees }}</p>
          <p class="text-xs text-green-600">+{{ diffTotal }} depuis le mois dernier</p>
        </div>
      </div>

      <!-- Nouveaux ce mois -->
      <div class="bg-white rounded-lg shadow p-4 flex items-center space-x-4 h-28">
        <div class="text-gray-500">
          <UserPlus class="w-6 h-6" />
        </div>
        <div>
          <p class="text-sm text-gray-500">Nouveaux ce mois</p>
          <p class="text-2xl font-semibold">{{ newThisMonth }}</p>
          <p class="text-xs text-green-600">+{{ diffNew }} depuis le mois dernier</p>
        </div>
      </div>

      <!-- % Hommes / Femmes avec nombre + graphique côte à côte -->
      <div class="bg-white rounded-lg shadow p-4 flex flex-col justify-center h-28">
        <div class="flex items-center justify-between mb-1">
          <div class="flex items-center space-x-2 text-gray-500 font-medium">
            <Users class="w-6 h-6" />
            <p>% Hommes / Femmes</p>
          </div>
        </div>

        <div class="flex items-center justify-between">
          <!-- Nombres hommes/femmes -->
          <div class="text-gray-700 font-semibold text-lg min-w-[80px]">
            {{ maleCount }} / {{ femaleCount }}
          </div>

          <!-- Donut chart -->
          <div class="w-20 h-20">
            <DoughnutChart :data="chartData" :options="chartOptions" />
          </div>
        </div>
      </div>

      <!-- Âge moyen -->
      <div class="bg-white rounded-lg shadow p-4 flex items-center space-x-4 h-28">
        <div class="text-gray-500">
          <Calendar class="w-6 h-6" />
        </div>
        <div>
          <p class="text-sm text-gray-500">Âge moyen</p>
          <p class="text-2xl font-semibold">{{ avgAge }}</p>
          <p class="text-xs text-gray-500">Années</p>
        </div>
      </div>
    </div>
  </div>
  <div v-else class="text-center p-8">Chargement des statistiques...</div>
</template>

<script setup>
import { ref, onMounted } from 'vue'
import { User, UserPlus, Users, Calendar } from 'lucide-vue-next'
import { Chart as ChartJS, Title, Tooltip, Legend, ArcElement } from 'chart.js'
import { Doughnut } from 'vue-chartjs'
import { fetchEmployeStats } from '../store/employeStore' // adapte le chemin selon ton projet

ChartJS.register(Title, Tooltip, Legend, ArcElement)

const totalEmployees = ref(0)
const diffTotal = ref(0)
const newThisMonth = ref(0)
const diffNew = ref(0)
const maleCount = ref(0)
const femaleCount = ref(0)
const malePercent = ref(0)
const femalePercent = ref(0)
const avgAge = ref(0)
const loaded = ref(false)

const chartData = ref({
  labels: ['Hommes', 'Femmes'],
  datasets: [
    {
      data: [0, 0],
      backgroundColor: ['#3B82F6', '#EC4899'],
      borderWidth: 0
    }
  ]
})

const chartOptions = {
  responsive: true,
  maintainAspectRatio: false,
  plugins: {
    legend: { display: false }
  }
}

const DoughnutChart = Doughnut

onMounted(async () => {
  try {
    const stats = await fetchEmployeStats()
    totalEmployees.value = stats.totalEmployees
    diffTotal.value = stats.diffTotal
    newThisMonth.value = stats.newThisMonth
    diffNew.value = stats.diffNew
    maleCount.value = stats.maleCount
    femaleCount.value = stats.femaleCount
    malePercent.value = stats.malePercent
    femalePercent.value = stats.femalePercent
    avgAge.value = stats.avgAge

    chartData.value.datasets[0].data = [malePercent.value, femalePercent.value]

    loaded.value = true
  } catch (error) {
    console.error('Erreur lors du chargement des stats:', error)
  }
})
</script>

<style scoped>
.w-20 .chartjs-render-monitor {
  width: 100% !important;
  height: 100% !important;
}
</style>
