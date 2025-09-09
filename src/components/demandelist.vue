<template>
  <div class="space-y-4">
    <!-- Boucle sur toutes les demandes -->
    <div
      v-for="demande in demandes"
      :key="demande.id_demande"
      class="bg-white shadow-md hover:shadow-lg transition rounded-xl p-5 border border-gray-100 flex justify-between items-start"
    >
      <!-- Partie gauche -->
      <div class="flex-1 pr-4">
        <div class="flex justify-between items-center">
          <h3 class="text-base font-semibold text-gray-800 flex items-center gap-1">
            <User class="w-4 h-4 text-gray-500" />
            Employé :
            <span class="text-blue-600 ml-1">
              {{ demande.employe.nom_employe }} {{ demande.employe.prenom }}
            </span>
            ({{ demande.employe.sexe }})
          </h3>

          <!-- Badge urgent -->
          <span
            v-if="demande.statut === 'en_attente' && shouldBlink(demande)"
            class="animate-blink bg-red-500 text-white px-3 py-1 rounded-full text-xs font-semibold shadow flex items-center gap-1 ml-3"
          >
            ⚠️ Urgent : répondre
          </span>
        </div>

        <h4 class="text-sm font-medium text-blue-700 mt-1 flex items-center gap-1">
          <Briefcase class="w-4 h-4 text-gray-500" />
          Type : {{ demande.type_conge.nom }}
          <span class="text-gray-500">(Max: {{ demande.type_conge.duree_max }} jrs)</span>
        </h4>

        <p class="text-sm text-gray-600 mt-2 truncate max-w-md">
          <span class="font-medium">Motif :</span>
          {{ truncateText(demande.motif, 80) }}
        </p>

        <p class="text-sm text-gray-700 mt-2 flex items-center gap-1">
          <Clock class="w-4 h-4 text-gray-500" />
          Durée :
          <span class="font-semibold text-gray-900">{{ demande.duree }} jour(s)</span>
        </p>
      </div>

      <!-- Partie droite -->
      <div class="flex flex-col items-end gap-2">
        <div class="text-xs text-gray-500 space-y-1 text-right">
          <p class="flex items-center gap-2 justify-end">
            <Calendar class="w-4 h-4 text-gray-500" />
            <span class="font-medium">Période :</span>
            {{ formatDate(demande.date_debut) }} → {{ formatDate(demande.date_fin) }}
          </p>

          <p class="flex items-center gap-1 justify-end">
            <Send class="w-4 h-4 text-gray-500" />
            <span class="font-medium">Formulaire envoyé le :</span>
            {{ formatDate(demande.date_demande) }}
          </p>
        </div>

        <div class="flex flex-col items-end gap-2 mt-3">
          <!-- Statuts -->
          <span
            v-if="demande.statut === 'approuve'"
            class="bg-green-100 text-green-700 px-3 py-1 rounded-full text-sm font-medium flex items-center gap-1"
          >
            <Check class="w-4 h-4" /> Approuvée
          </span>

          <span
            v-else-if="demande.statut === 'rejete'"
            class="bg-red-100 text-red-700 px-3 py-1 rounded-full text-sm font-medium flex items-center gap-1"
          >
            <X class="w-4 h-4" /> Rejetée
          </span>

          <!-- Actions si en attente -->
          <template v-else>
            <div class="flex items-center gap-2 mt-2">
              <button
                class="bg-green-500 hover:bg-green-600 text-white px-3 py-1 rounded-lg text-sm shadow-sm transition flex items-center gap-1"
                @click="approuver(demande.id_demande)"
              >
                <Check class="w-4 h-4" /> Approuver
              </button>
              <button
                class="bg-red-500 hover:bg-red-600 text-white px-3 py-1 rounded-lg text-sm shadow-sm transition flex items-center gap-1"
                @click="rejeter(demande.id_demande)"
              >
                <X class="w-4 h-4" /> Rejeter
              </button>
              <button
                @click="openDrawer(demande.id_demande)"
                class="flex items-center bg-blue-100 hover:bg-blue-200 text-blue-600 px-3 py-1 rounded-full text-xs font-medium transition"
              >
                <Eye class="w-4 h-4 mr-1" />
                Voir
              </button>
            </div>
          </template>
        </div>
      </div>
    </div>

    <!-- Drawer modal -->
    <transition name="slide-left">
      <div
        v-if="selectedDemande"
        class="fixed inset-0 bg-black bg-opacity-40 z-40 flex justify-end"
        @click.self="closeDrawer"
      >
        <!-- Drawer plus large -->
        <div class="w-full max-w-5xl md:w-4/5 lg:w-3/4 bg-white h-full shadow-lg p-6 z-50 overflow-y-auto">
          <div class="flex justify-between items-center mb-4">
            <h2 class="text-xl font-semibold text-gray-800">
              Détails de la demande
            </h2>
            <button @click="closeDrawer" class="text-gray-500 hover:text-gray-700 text-lg">
              ✖
            </button>
          </div>

          <!-- ⚡ Composant de détail -->
          <DemandeDetail :id="selectedDemande" />
        </div>
      </div>
    </transition>
  </div>
</template>

<script setup>
import { ref, onMounted } from "vue";
import dayjs from "dayjs";
import { fetchAllenattente } from "../store/Demandeconges";

// Lucide icons
import { User, Briefcase, Eye, Clock, Calendar, Send, Check, X } from "lucide-vue-next";

// Composant détail
import DemandeDetail from "./demandedetail.vue";

const demandes = ref([]);
const selectedDemande = ref(null);

// Format date
const formatDate = (date) => dayjs(date).format("DD/MM/YYYY");

// Tronquer texte
const truncateText = (text, maxLength) =>
  text.length > maxLength ? text.slice(0, maxLength) + "..." : text;

// Drawer
const openDrawer = (id_demande) => {
  selectedDemande.value = id_demande;
};
const closeDrawer = () => {
  selectedDemande.value = null;
};

// Badge clignotant si urgent
const shouldBlink = (demande) => {
  if (demande.statut !== "en_attente") return false;
  const veille = dayjs(demande.date_debut).subtract(1, "day");
  return dayjs().isAfter(veille);
};

// Charger les demandes
onMounted(async () => {
  demandes.value = await fetchAllenattente();
});

// Actions
const approuver = (id) => console.log("Approuvé :", id);
const rejeter = (id) => console.log("Rejeté :", id);
</script>

<style scoped>
:deep(.animate-blink) {
  animation: blink 1.5s infinite;
}

@keyframes blink {
  0%, 100% {
    opacity: 1;
    transform: scale(1);
  }
  50% {
    opacity: 0.75;
    transform: scale(1.05);
  }
}

.slide-left-enter-active,
.slide-left-leave-active {
  transition: all 0.3s ease;
}
.slide-left-enter-from,
.slide-left-leave-to {
  transform: translateX(100%);
  opacity: 0;
}
</style>
