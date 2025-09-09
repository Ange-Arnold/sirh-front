<template>
  <div class="min-h-screen bg-gray-50 p-8">
    <!-- Header -->
    <header class="mb-8">
      <h1 class="text-3xl font-bold text-gray-900 flex items-center gap-2">
        <BarChart2 class="w-8 h-8 text-indigo-600" />
        Tableau de bord RH
      </h1>
      <p class="text-gray-500 mt-2">Suivi des congés, absences et délais de traitement</p>
    </header>

    <!-- Grille des cartes -->
    <div class="grid gap-6 sm:grid-cols-1 md:grid-cols-2 lg:grid-cols-2 xl:grid-cols-3">
      
      <!-- Répartition des demandes -->
      <div class="bg-white rounded-2xl shadow-md p-6 flex flex-col items-center hover:shadow-lg transition">
        <h2 class="text-lg font-semibold mb-4 text-gray-800 flex items-center gap-2">
          <PieChart class="w-5 h-5 text-indigo-600" /> Statut des demandes
        </h2>
        <PieChartComp
          v-if="isChartReady(repartitionData)"
          :data="repartitionData"
          :options="pieOptions"
          class="w-full h-64"
        />
      </div>

      <!-- Top 5 absents -->
      <div class="bg-white rounded-2xl shadow-md p-6 flex flex-col items-center hover:shadow-lg transition delay-100">
        <h2 class="text-lg font-semibold mb-4 text-gray-800 flex items-center gap-2">
          <Users class="w-5 h-5 text-indigo-600" /> Top 5 des absents
        </h2>
        <BarChartComp
          v-if="isChartReady(topAbsentsData)"
          :data="topAbsentsData"
          :options="barOptionsHorizontal"
          class="w-full h-64"
        />
      </div>

      <!-- Évolution des congés -->
      <div class="bg-white rounded-2xl shadow-md p-6 flex flex-col items-center hover:shadow-lg transition delay-200">
        <div class="flex justify-between items-center w-full mb-4">
          <h2 class="text-lg font-semibold text-gray-800 flex items-center gap-2">
            <CalendarRange class="w-5 h-5 text-indigo-600" /> Évolution des congés
          </h2>
          <!-- Sélecteur -->
          <select v-model="modeVue" class="border rounded-lg p-2 text-sm bg-gray-50">
            <option value="saison">Par saison</option>
            <option value="mois">Par mois</option>
          </select>
        </div>
        <LineChartComp
          v-if="modeVue === 'saison' && isChartReady(saisonnaliteData)"
          :data="saisonnaliteData"
          :options="lineOptions"
          class="w-full h-64"
        />
        <LineChartComp
          v-if="modeVue === 'mois' && isChartReady(parMoisData)"
          :data="parMoisData"
          :options="lineOptions"
          class="w-full h-64"
        />
      </div>

      <!-- Répartition par département -->
      <div class="bg-white rounded-2xl shadow-md p-6 flex flex-col items-center hover:shadow-lg transition delay-300">
        <h2 class="text-lg font-semibold mb-4 text-gray-800 flex items-center gap-2">
          <Building class="w-5 h-5 text-indigo-600" /> Répartition par département
        </h2>
        <BarChartComp
          v-if="isChartReady(parDeptData)"
          :data="parDeptData"
          :options="barOptionsVertical"
          class="w-full h-64"
        />
      </div>

      <!-- Délai moyen -->
      <div class="bg-white rounded-2xl shadow-md p-6 flex flex-col items-center hover:shadow-lg transition delay-400 col-span-full">
        <h2 class="text-lg font-semibold mb-4 text-gray-800 flex items-center gap-2">
          <Timer class="w-5 h-5 text-indigo-600" /> Délai moyen de traitement
        </h2>
        <LineChartComp
          v-if="isChartReady(delaiMoyenData)"
          :data="delaiMoyenData"
          :options="lineOptions"
          class="w-full h-72"
        />
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, onMounted } from "vue"
import {
  Chart as ChartJS, Title, Tooltip, Legend, ArcElement,
  CategoryScale, LinearScale, BarElement, PointElement, LineElement
} from "chart.js"
import { Pie, Bar, Line } from "vue-chartjs"

// 📌 Import Lucide icons
import { BarChart2, PieChart, Users, CalendarRange, Building, Timer } from "lucide-vue-next"

// Import store
import {
  fetchRepartitionDemandes,
  fetchTopAbsents,
  fetchSaisonnalite,
  fetchParDepartement,
  fetchDelaiMoyen
} from "../store/CongesStore"

// Chart.js modules
ChartJS.register(Title, Tooltip, Legend, ArcElement, CategoryScale, LinearScale, BarElement, PointElement, LineElement)

// Composants Chart
const PieChartComp = Pie
const BarChartComp = Bar
const LineChartComp = Line

// Mode d'affichage
const modeVue = ref("saison")

// Vérifie si le chart est prêt
const isChartReady = (chartData) => {
  return chartData &&
    chartData.labels &&
    chartData.labels.length > 0 &&
    chartData.datasets &&
    chartData.datasets[0] &&
    chartData.datasets[0].data &&
    chartData.datasets[0].data.length > 0
}

// Données réactives
const repartitionData = ref({ labels: [], datasets: [] })
const topAbsentsData = ref({ labels: [], datasets: [] })
const saisonnaliteData = ref({ labels: [], datasets: [] })
const parMoisData = ref({ labels: [], datasets: [] })
const parDeptData = ref({ labels: [], datasets: [] })
const delaiMoyenData = ref({ labels: [], datasets: [] })

// Options Chart.js
const pieOptions = { responsive: true, plugins: { legend: { position: "bottom" } } }
const barOptionsHorizontal = { responsive: true, indexAxis: "y", plugins: { legend: { display: false } } }
const barOptionsVertical = { responsive: true, indexAxis: "x", plugins: { legend: { display: false } } }
const lineOptions = { 
  responsive: true, 
  plugins: { legend: { position: "top" } }, 
  interaction: { intersect: false, mode: "index" },
  elements: { line: { borderWidth: 3 } }
}

// Chargement données
onMounted(async () => {
  try {
    // 👉 même logique de fetch que dans ton code
    const repartition = await fetchRepartitionDemandes()
    repartitionData.value = {
      labels: ["Acceptées", "Refusées", "En attente"],
      datasets: [{
        label: "Demandes",
        data: [repartition.acceptees || 0, repartition.refusees || 0, repartition.sans_reponse || 0],
        backgroundColor: ["#10B981", "#EF4444", "#F59E0B"],
      }]
    }

    const topAbsents = await fetchTopAbsents()
    topAbsentsData.value = {
      labels: topAbsents.map(e => `${e.nom} ${e.prenom}`),
      datasets: [{
        label: "Jours d'absence",
        data: topAbsents.map(e => e.jours_absents),
        backgroundColor: "#3B82F6"
      }]
    }

    const saisonnalite = await fetchSaisonnalite()
    const saisons = {
      "Saison sèche": ["11", "12", "01", "02", "03"],
      "Grande saison des pluies": ["04", "05", "06"],
      "Petite saison sèche": ["07", "08"],
      "Petite saison des pluies": ["09", "10"]
    }
    const saisonData = { "Saison sèche": 0, "Grande saison des pluies": 0, "Petite saison sèche": 0, "Petite saison des pluies": 0 }
    for (const [mois, valeur] of Object.entries(saisonnalite.par_mois || {})) {
      const month = mois.split("-")[1]
      for (const [saison, listeMois] of Object.entries(saisons)) {
        if (listeMois.includes(month)) saisonData[saison] += valeur
      }
    }
    saisonnaliteData.value = {
      labels: Object.keys(saisonData),
      datasets: [{
        label: "Congés par saison",
        data: Object.values(saisonData),
        borderColor: "#3B82F6",
        backgroundColor: "rgba(59,130,246,0.2)",
        tension: 0.4,
        fill: true
      }]
    }

    parMoisData.value = {
      labels: Object.keys(saisonnalite.par_mois || {}),
      datasets: [{
        label: "Congés par mois",
        data: Object.values(saisonnalite.par_mois || {}),
        borderColor: "#10B981",
        backgroundColor: "rgba(16,185,129,0.2)",
        tension: 0.4,
        fill: true
      }]
    }

    const parDept = await fetchParDepartement()
    parDeptData.value = {
      labels: parDept.map(d => d.departement),
      datasets: [{
        label: "Jours de congés",
        data: parDept.map(d => d.jours_conges),
        backgroundColor: ["#3B82F6", "#10B981", "#F59E0B", "#EF4444", "#8B5CF6"]
      }]
    }

    const delai = await fetchDelaiMoyen()
    delaiMoyenData.value = {
      labels: Object.keys(delai),
      datasets: [{
        label: "Délai moyen (jours)",
        data: Object.values(delai),
        borderColor: "#F43F5E",
        backgroundColor: "rgba(244,63,94,0.2)",
        tension: 0.4,
        fill: true
      }]
    }
  } catch (error) {
    console.error("Erreur lors du chargement des statistiques :", error)
  }
})
</script>
