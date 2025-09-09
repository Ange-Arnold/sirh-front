<template>
  <div class="p-6">
    <div class="flex justify-between items-center mb-4">
      <h2 class="text-xl font-bold flex items-center gap-2">
        <FileText class="w-5 h-5 text-blue-500" />
        Journal Mensuel
      </h2>

      <!-- Bouton Exporter -->
      <button
        @click="exportPDF"
        class="flex items-center gap-2 px-4 py-2 bg-green-500 text-white rounded-lg hover:bg-green-600 transition"
      >
        <Download class="w-4 h-4" />
        Exporter PDF
      </button>
    </div>

    <!-- Loading -->
    <p v-if="loading" class="flex items-center gap-2 text-gray-600">
      <Loader2 class="w-4 h-4 animate-spin" />
      Chargement...
    </p>

    <!-- Erreur -->
    <p v-else-if="error" class="flex items-center gap-2 text-red-500">
      <XCircle class="w-5 h-5" />
      {{ error }}
    </p>

    <!-- Journal affichage -->
    <div v-else>
      <div v-for="employe in journal.journal" :key="employe.nom" class="mb-8">
        <h3 class="text-lg font-semibold flex items-center gap-2">
          <User class="w-5 h-5 text-gray-700" />
          {{ employe.nom }} - {{ employe.poste }} ({{ employe.departement }})
        </h3>

        <!-- Tableau des jours -->
        <table class="w-full border-collapse mt-3 text-sm">
          <thead>
            <tr class="bg-gray-200">
              <th class="border p-2">📅 Date</th>
              <th class="border p-2">📌 Statut</th>
              <th class="border p-2">🕘 Arrivée</th>
              <th class="border p-2">🕔 Départ</th>
              <th class="border p-2">⏱ Durée (min)</th>
              <th class="border p-2">➕ Suppl.</th>
              <th class="border p-2">👤 Enregistré par</th>
            </tr>
          </thead>
          <tbody>
            <tr v-for="(jour, date) in employe.jours" :key="date">
              <td class="border p-2">{{ date }}</td>
              <td class="border p-2">{{ jour.statut }}</td>
              <td class="border p-2">{{ jour.heure_arrivee ?? '-' }}</td>
              <td class="border p-2">{{ jour.heure_depart ?? '-' }}</td>
              <td class="border p-2">{{ jour.duree_minutes }}</td>
              <td class="border p-2">{{ jour.duree_supplementaires }}</td>
              <td class="border p-2">{{ jour.enregistre_par ?? '-' }}</td>
            </tr>
          </tbody>
        </table>

        <!-- Totaux -->
        <div class="mt-4 bg-gray-100 p-3 rounded grid grid-cols-2 sm:grid-cols-4 gap-4">
          <p class="flex items-center gap-2">
            <CheckCircle class="w-5 h-5 text-green-600" />
            <strong>Présences :</strong> {{ employe.total_presences }}
          </p>
          <p class="flex items-center gap-2">
            <XCircle class="w-5 h-5 text-red-600" />
            <strong>Absences :</strong> {{ employe.total_absences }}
          </p>
          <p class="flex items-center gap-2">
            <AlertCircle class="w-5 h-5 text-yellow-600" />
            <strong>Non marqués :</strong> {{ employe.total_non_marque }}
          </p>
          <p class="flex items-center gap-2">
            <Clock class="w-5 h-5 text-blue-600" />
            <strong>Total heures :</strong> {{ employe.total_heures }}
          </p>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, onMounted } from "vue";
import axios from "axios";
import { 
  FileText, Download, Loader2, XCircle, User, CheckCircle, 
  AlertCircle, Clock 
} from "lucide-vue-next";

const journal = ref(null);
const error = ref(null);
const loading = ref(true);

// Variables année/mois
const year = "2025";
const month = "08";

onMounted(async () => {
  try {
    const response = await axios.get(`http://127.0.0.1:8000/api/journal-presence/${year}/${month}`);
    journal.value = response.data;
  } catch (err) {
    error.value = err.message;
    console.error("Erreur lors de la récupération du journal :", err);
  } finally {
    loading.value = false;
  }
});

// Fonction pour exporter le PDF
const exportPDF = async () => {
  try {
    const response = await axios.get(`http://127.0.0.1:8000/api/journal-presences/pdf/compact/${year}/${month}`, {
      responseType: "blob",
    });

    const url = window.URL.createObjectURL(new Blob([response.data]));
    const link = document.createElement("a");
    link.href = url;
    link.setAttribute("download", `journal-${year}-${month}.pdf`);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  } catch (err) {
    console.error("Erreur lors de l'export PDF :", err);
    alert("Impossible d'exporter le PDF.");
  }
};
</script>
