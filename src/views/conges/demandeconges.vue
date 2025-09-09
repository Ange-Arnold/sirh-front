<template>
  <div class="min-h-screen  flex flex-col">
    <!-- Back link -->


    <div class="flex flex-1 px-6 pb-6 space-x-8">
      <!-- Left column (Form) -->
      <div class="flex-1 bg-white rounded-lg shadow p-8">
        <demandeconges />
      </div>

      <!-- Right column (Eligibility Advice) -->
      <div class="w-1/3 flex flex-col space-y-4">
        <h1 class="text-2xl font-bold text-blue-900 flex items-center space-x-2">
          <Info class="h-6 w-6 text-blue-600" />
          <span>Conseils pour être éligible au congé</span>
        </h1>
        <p class="text-gray-700 text-sm leading-relaxed">
          Avant de soumettre votre demande, assurez-vous de respecter les critères d’éligibilité pour éviter les refus.
        </p>

        <ul class="space-y-3">
          <li class="flex items-start space-x-2 text-sm text-gray-700">
            <UserCheck class="h-4 w-4 text-green-600 mt-0.5" />
            <span>Avoir terminé la période d’essai (souvent 3 à 6 mois).</span>
          </li>
          <li class="flex items-start space-x-2 text-sm text-gray-700">
            <CalendarCheck class="h-4 w-4 text-green-600 mt-0.5" />
            <span>Vérifier que votre solde de congés est suffisant.</span>
          </li>
          <li class="flex items-start space-x-2 text-sm text-gray-700">
            <Clock class="h-4 w-4 text-yellow-500 mt-0.5" />
            <span>Respecter le délai de préavis prévu par la politique RH (par ex. 2 semaines).</span>
          </li>
          <li class="flex items-start space-x-2 text-sm text-gray-700">
            <FileText class="h-4 w-4 text-blue-500 mt-0.5" />
            <span>Fournir les justificatifs si c’est un congé spécial (maternité, maladie, formation...).</span>
          </li>
          <li class="flex items-start space-x-2 text-sm text-gray-700">
            <ShieldAlert class="h-4 w-4 text-red-500 mt-0.5" />
            <span>S’assurer qu’aucun projet critique ne sera impacté par votre absence.</span>
          </li>
        </ul>

        <div class="mt-8 bg-green-50 p-4 rounded-lg border border-green-200 space-y-2">
          <h2 class="text-sm font-semibold text-gray-800 flex items-center space-x-2">
            <Lightbulb class="h-4 w-4 text-green-600" />
            <span>Astuce RH</span>
          </h2>
          <p class="text-sm text-gray-700">
            Planifiez vos congés en début d’année avec votre manager pour optimiser vos chances d’approbation.
          </p>
        </div>

        <a href="#" class="text-blue-600 text-sm font-semibold flex items-center space-x-1 mt-4">
          <span>Consulter la politique complète des congés</span>
          <ArrowRight class="h-4 w-4" />
        </a>
      </div>
    </div>
  </div>
</template>

<script setup>
import demandeconges from '../../components/demandeconges.vue';
import {
  ArrowLeft,
  ArrowRight,
  Info,
  UserCheck,
  CalendarCheck,
  Clock,
  FileText,
  ShieldAlert,
  Lightbulb
} from 'lucide-vue-next';
</script>

