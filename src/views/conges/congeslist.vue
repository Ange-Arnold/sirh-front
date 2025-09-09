<template>
  <div class="min-h-screen flex flex-col bg-gray-50">
    <!-- Header -->
   <Header v-model="activeTab" />


    <!-- Contenu principal -->
    <main class="flex-1 p-6">
      <!-- Onglets -->
      <CongesTabs v-model="activeTab" />

      <!-- Contenu dynamique avec transition -->
      <div class="mt-6">
        <Transition name="fade-slide" mode="out-in" appear>
          <component :is="currentTabComponent" :key="activeTab" />
        </Transition>
      </div>
    </main>
  </div>
</template>

<script setup>
import { ref, computed } from "vue"

// Header
import Header from "../../components/hearderconges.vue"


// Composants enfants
import CongesList from "../../components/congeslist.vue"
import HistoriqueConges from "../../components/historiquedemande .vue"
import StatistiquesConges from "../../components/StatistiquesConges.vue"

// Onglet actif par défaut
const activeTab = ref("list")

// Association onglet → composant
const tabComponents = {
  list: CongesList,
  historique: HistoriqueConges,
  stats: StatistiquesConges,
}

// Renvoie le composant actif
const currentTabComponent = computed(
  () => tabComponents[activeTab.value] || CongesList
)
</script>

<style scoped>
.fade-slide-enter-active,
.fade-slide-leave-active {
  transition: all 0.3s ease;
}
.fade-slide-enter-from {
  opacity: 0;
  transform: translateY(20px);
}
.fade-slide-leave-to {
  opacity: 0;
  transform: translateY(-20px);
}
</style>
