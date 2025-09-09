<template>
  <div>
    <!-- Header avec menu -->
    <HeaderPresence @change-tab="currentTab = $event" />

    <!-- Contenu dynamique selon le tab sélectionné -->
    <div class="mt-6 p-6 bg-white rounded-lg shadow">
      <component :is="currentTabComponent" />
    </div>
  </div>
</template>

<script setup>
import { ref, computed } from 'vue';
import HeaderPresence from '../../components/hearderpresence.vue'

// Import des composants pour chaque tab
import PrenenceList from '../../components/presence.vue'
// import StatistiquePresence from '../../components/statistiquePresence.vue'
import JournalMensuel from '../../components/journalMensuel.vue'
// import Explore from '../../components/explore.vue'

// Tab par défaut
const currentTab = ref('liste presence')

// Computed pour retourner le composant à afficher
const currentTabComponent = computed(() => {
  switch (currentTab.value) {
    case 'liste presence':
      return PrenenceList
    case 'statique des presence':
      return StatistiquePresence
    case 'journal mensuelle':
      return JournalMensuel
    case 'Explore':
      return Explore
    default:
      return PrenenceList
  }
})
</script>
