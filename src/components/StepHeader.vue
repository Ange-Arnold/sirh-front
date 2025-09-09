<template>
  <div class="bg-white rounded-2xl shadow p-5 flex items-center justify-between w-full">
    <!-- Étapes -->
    <div class="flex space-x-4">
      <div
        v-for="(step, index) in steps"
        :key="index"
        class="relative w-52 border rounded-xl p-4 cursor-pointer group transition"
        :class="[
          activeStep === index
            ? 'border-pink-500 bg-pink-50'
            : isCompleted(index)
              ? 'border-green-500 bg-green-50'
              : 'border-gray-200 hover:border-gray-300'
        ]"
        @click="$emit('goToStep', index)"
      >
        <div class="flex items-center space-x-2">
          <component
            :is="step.icon"
            class="w-5 h-5"
            :class="[
              activeStep === index
                ? 'text-pink-600'
                : isCompleted(index)
                  ? 'text-green-600'
                  : 'text-gray-400'
            ]"
          />
          <h3
            :class="[
              activeStep === index
                ? 'text-gray-800 font-semibold'
                : isCompleted(index)
                  ? 'text-green-700 font-medium'
                  : 'text-gray-500 font-medium'
            ]"
          >
            {{ step.title }}
          </h3>
        </div>

        <p class="text-xs mt-1 text-gray-400">{{ step.subtitle }}</p>

        <!-- Badge étape -->
        <div
          class="absolute -bottom-3 left-1/2 transform -translate-x-1/2 px-2 py-1 rounded-md text-xs font-semibold shadow-sm"
          :class="[
            activeStep === index
              ? 'bg-pink-500 text-white'
              : isCompleted(index)
                ? 'bg-green-500 text-white'
                : 'bg-white border border-gray-300 text-gray-600'
          ]"
        >
          <span v-if="isCompleted(index)">✔</span>
          <span v-else>{{ index + 1 }}</span>
        </div>
      </div>
    </div>

    <!-- Badge droit -->
    <div class="flex items-center space-x-3 bg-purple-50 text-purple-700 font-medium rounded-xl px-4 py-2">
      <img src="../assets/em.jpg" alt="Illustration" class="w-20 h-20 hidden sm:block" />
      <span>📂 Open</span>
    </div>
  </div>
</template>

<script setup>
import { computed } from 'vue'
import {
  UserRound,
  MapPin,
  Building2,
  FileSignature,
  Clock,
} from 'lucide-vue-next'

// Props
const props = defineProps({
  activeStep: Number,
  completedSteps: {
    type: Array,
    default: () => []
  }
})

const emit = defineEmits(['goToStep'])

// Étapes
const steps = [
  {
    title: 'Détail employé',
    subtitle: 'Infos personnelles et de contact.',
    icon: UserRound
  },
  {
    title: 'Choisir l’adresse',
    subtitle: 'Adresse principale de travail.',
    icon: MapPin
  },
  {
    title: 'Département & poste',
    subtitle: 'Affectation RH de l’employé.',
    icon: Building2
  },
  {
    title: 'Contrat',
    subtitle: 'Type et durée du contrat.',
    icon: FileSignature
  },
  {
    title: 'Jour & horaire',
    subtitle: 'Disponibilités et planning.',
    icon: Clock
  }
]

// Fonction pour vérifier si une étape est complétée
const isCompleted = (index) => props.completedSteps.includes(index)
</script>
