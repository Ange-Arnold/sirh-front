<template>
  <div v-if="employe" class="max-w-3xl mx-auto bg-white rounded-lg shadow p-6 font-sans">
    <!-- Header -->
    <div class="flex items-center justify-between mb-6">
      <h2 class="text-lg font-semibold flex items-center gap-2">
        <LucideUser class="w-5 h-5 text-gray-600" />
        Employee Details
      </h2>
      <LucideMoreHorizontal class="w-5 h-5 text-gray-600 cursor-pointer" />
    </div>

    <!-- Profile Info -->
    <div class="flex items-center gap-4 mb-6">
      <img
        src="https://randomuser.me/api/portraits/men/44.jpg"
        alt="Avatar"
        class="w-16 h-16 rounded-full object-cover"
      />
      <div>
        <div class="flex items-center gap-3">
          <h3 class="text-xl font-semibold">{{ employe.nom_employe }} {{ employe.prenom }}</h3>
          <span class="flex items-center gap-1 px-2 py-0.5 bg-green-100 text-green-600 text-sm rounded-full">
            ● {{ employe.statut }}
          </span>
        </div>
        <div class="flex items-center gap-3 text-gray-500 text-sm mt-1">
          <LucideMapPin class="w-4 h-4" /> {{ employe.sexe }}
          <LucideClock class="w-4 h-4 ml-3" /> {{ age }} ans
        </div>
      </div>
    </div>

    <!-- Tabs -->
    <div class="flex border-b border-gray-200 mb-6">
      <button
        v-for="tab in tabs"
        :key="tab"
        @click="activeTab = tab"
        class="py-2 px-4 -mb-px border-b-2 text-sm font-medium"
        :class="activeTab === tab
          ? 'border-purple-600 text-purple-600'
          : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'">
        {{ tab }}
      </button>
    </div>

    <!-- Basic information -->
    <div v-if="activeTab === 'Basic information'" class="grid grid-cols-1 sm:grid-cols-2 gap-y-5 gap-x-6 text-sm">
      <div class="flex items-center gap-2">
        <LucideUser class="w-4 h-4 text-gray-500" />
        <span class="font-medium w-32">Nom</span>
        <span class="text-gray-700">{{ employe.nom_employe }} {{ employe.prenom }}</span>
      </div>
      <div class="flex items-center gap-2">
        <LucideCalendar class="w-4 h-4 text-gray-500" />
        <span class="font-medium w-32">Date de naissance</span>
        <span class="text-gray-700">{{ employe.date_de_naissance }}</span>
      </div>

      <div class="flex items-center gap-2">
        <LucideBriefcase class="w-4 h-4 text-gray-500" />
        <span class="font-medium w-32">Date embauche</span>
        <span class="text-gray-700">{{ employe.date_embauche }}</span>
      </div>
      <div class="flex items-center gap-2">
        <LucideMail class="w-4 h-4 text-gray-500" />
        <span class="font-medium w-32">Email</span>
        <span class="text-gray-700">{{ employe.email }}</span>
      </div>

      <div class="flex items-center gap-2">
        <LucideMapPin class="w-4 h-4 text-gray-500" />
        <span class="font-medium w-32">Adresse</span>
        <span class="text-gray-700">{{ employe.adresse }}</span>
      </div>
      <div class="flex items-center gap-2">
        <LucidePhone class="w-4 h-4 text-gray-500" />
        <span class="font-medium w-32">Téléphone</span>
        <span class="text-gray-700">{{ employe.telephone }}</span>
      </div>
    </div>

    <!-- Contrat -->
    <div v-if="activeTab === 'contrat'" class="grid grid-cols-1 sm:grid-cols-2 gap-y-5 gap-x-6 text-sm">
      <div class="flex items-center gap-2">
        <LucideBriefcase class="w-4 h-4 text-gray-500" />
        <span class="font-medium w-32">Poste</span>
        <span class="text-gray-700">{{ employe.poste_nom }}</span>
      </div>
      <div class="flex items-center gap-2">
        <LucideFolder class="w-4 h-4 text-gray-500" />
        <span class="font-medium w-32">Département</span>
        <span class="text-gray-700">{{ employe.departement_nom }}</span>
      </div>

      <div class="flex items-center gap-2">
        <LucideIdCard class="w-4 h-4 text-gray-500" />
        <span class="font-medium w-32">Type contrat</span>
        <span class="text-gray-700">{{ employe.type_contrat_nom }}</span>
      </div>
      <div class="flex items-center gap-2">
        <LucideCalendar class="w-4 h-4 text-gray-500" />
        <span class="font-medium w-32">Début</span>
        <span class="text-gray-700">{{ employe.date_debut }}</span>
      </div>

      <div class="flex items-center gap-2">
        <LucideCalendar class="w-4 h-4 text-gray-500" />
        <span class="font-medium w-32">Fin</span>
        <span class="text-gray-700">{{ employe.date_fin }}</span>
      </div>
      <div class="flex items-center gap-2">
        <LucideUser class="w-4 h-4 text-gray-500" />
        <span class="font-medium w-32">Salaire</span>
        <span class="text-gray-700">{{ employe.salaire_base }} FCFA</span>
      </div>
    </div>

    <!-- Horaire -->
    <div v-if="activeTab === 'Horaire de travail'" class="grid grid-cols-1 sm:grid-cols-2 gap-y-5 gap-x-6 text-sm">
      <div class="flex items-center gap-2">
        <LucideCalendar class="w-4 h-4 text-gray-500" />
        <span class="font-medium w-32">Jours</span>
        <span class="text-gray-700">{{ JSON.parse(employe.jours_travail).join(', ') }}</span>
      </div>
      <div class="flex items-center gap-2">
        <LucideClock class="w-4 h-4 text-gray-500" />
        <span class="font-medium w-32">Heure arrivée</span>
        <span class="text-gray-700">{{ employe.heure_arrivee_prevue }}</span>
      </div>

      <div class="flex items-center gap-2">
        <LucideClock class="w-4 h-4 text-gray-500" />
        <span class="font-medium w-32">Heure départ</span>
        <span class="text-gray-700">{{ employe.heure_depart_prevue }}</span>
      </div>
    </div>
  </div>
</template>

<script setup>
import {
  User as LucideUser,
  MoreHorizontal as LucideMoreHorizontal,
  MapPin as LucideMapPin,
  Clock as LucideClock,
  Calendar as LucideCalendar,
  Briefcase as LucideBriefcase,
  Folder as LucideFolder,
  Mail as LucideMail,
  Phone as LucidePhone,
  IdCard as LucideIdCard
} from "lucide-vue-next";
import { ref, computed, onMounted } from 'vue'
import { useRoute } from 'vue-router'
import { fetchEmployeByIdApi } from '../store/employeStore' 

const tabs = ["Basic information", "contrat", "Horaire de travail"];
const activeTab = ref("Basic information");

const employe = ref(null)
const route = useRoute() // <- Récupérer la route actuelle

const age = computed(() => {
  if (!employe.value) return null
  const birthDate = new Date(employe.value.date_de_naissance);
  const diff = Date.now() - birthDate.getTime();
  const ageDt = new Date(diff);
  return Math.abs(ageDt.getUTCFullYear() - 1970);
});

onMounted(async () => {
  const id = route.params.id 
  if (id) {
    const data = await fetchEmployeByIdApi(id)
    employe.value = data
  }
})
</script>

