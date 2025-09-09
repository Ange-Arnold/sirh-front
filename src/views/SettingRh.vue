<template>
  <div>
    <!-- Onglets -->
    <RhTabs v-model="activeTab" />

    <!-- Contenu dynamique avec animation -->
    <div class="mt-6">
      <Transition
        name="fade-slide"
        mode="out-in"
        appear
      >
        <component :is="currentTabComponent" :key="activeTab" />
      </Transition>
    </div>
  </div>
</template>

<script setup>
import { ref, computed } from 'vue'

// Onglets + composants enfants
import RhTabs from '../components/RhTabs.vue'
import DepartementList from '../components/DepartementList.vue'
import PosteList from '../components/postelist.vue'
import TypeContratList from '../components/type_contratlist.vue'
import TypeCongeList from '../components/type_congeslist.vue'

// Onglet actif (par défaut)
const activeTab = ref('Department')

// Association entre les onglets et leurs composants
const tabComponents = {
  Department: DepartementList,
  Postes: PosteList,
  type_contrat: TypeContratList,
  type_conges: TypeCongeList
}

// Renvoie le composant actif
const currentTabComponent = computed(() => tabComponents[activeTab.value] || DepartementList)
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
