<template>
  <aside
    :class="[
      'h-screen bg-white border-r shadow-md flex flex-col justify-between fixed top-0 left-0 z-50 transition-all duration-300 ', 
      isCollapsed ? 'w-20' : 'w-64'
    ]"
  >
    <!-- Top Section -->
    <div class="flex-1 overflow-y-auto">
      <!-- Header -->
      <div class="p-4 flex items-center justify-between">
        <div class="flex items-center space-x-2" v-if="!isCollapsed">
          <svg xmlns="http://www.w3.org/2000/svg" class="h-6 w-6 text-teal-700" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2"
              d="M12 6V4m0 16v-2m8-8h-2m-12 0H4m2.93-5.07l-1.41 1.41M18.36 18.36l-1.41-1.41m0-11.31l1.41 1.41M6.34 17.66l1.41-1.41" />
          </svg>
          <h1 class="font-bold text-xl text-teal-700">Humanae</h1>
        </div>
        <button @click="toggleSidebar" class="text-gray-600 hover:text-teal-700 focus:outline-none">
          <svg xmlns="http://www.w3.org/2000/svg" class="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 6h16M4 12h16M4 18h7" />
          </svg>
        </button>
      </div>

      <!-- Menu -->
      <nav class="px-4 space-y-6">
        <SidebarGroup label="Dashboard" icon="Home" :collapsed="isCollapsed">
          <SidebarItem label="Dashboard" icon="Activity" :collapsed="isCollapsed" />
          <SidebarItem label="organigrame" icon="ChartBar" :collapsed="isCollapsed" to="/organigramme"/>
        </SidebarGroup>
         <SidebarGroup label="main menu" icon="Home" :collapsed="isCollapsed">
          <SidebarItem label="Référentiel" icon="ChartBar" :collapsed="isCollapsed" to="/settingRh"/>
        </SidebarGroup>

        <SidebarGroup label="gestion du personnel" icon="UsersRound" :collapsed="isCollapsed">
          <SidebarItem label="creer employer" icon="UserPlus" :collapsed="isCollapsed" to="/employes/creer"/>
          <SidebarItem label="liste employer" icon="list-start" :collapsed="isCollapsed " to="/employes/liste"/>
          <SidebarItem label="contract" icon="BookUser" :collapsed="isCollapsed" />
        </SidebarGroup>

        <SidebarGroup label="suivie" icon="Hourglass" :collapsed="isCollapsed">
          <SidebarItem label="presence" icon="History" :collapsed="isCollapsed" to="/presencelist" />
          <SidebarItem label="ajouter une pressence" icon="History" :collapsed="isCollapsed" to="/addpresence" />
           <SidebarItem label="demande conges" icon="CalendarHeart" :collapsed="isCollapsed" to="/demandeconges"/>
          <SidebarItem label="Conges" icon="CalendarHeart" :collapsed="isCollapsed" to="/congeslist" />
        </SidebarGroup>

        <SidebarGroup label="Rule Management" icon="Sliders" :collapsed="isCollapsed">
          <SidebarItem label="Decision Rule" :collapsed="isCollapsed" />
          <SidebarItem label="Risk Grading" :collapsed="isCollapsed" />
          <SidebarItem label="Scoring" :collapsed="isCollapsed" />
          <SidebarItem label="Decision Flow" :collapsed="isCollapsed" />
        </SidebarGroup>

        <SidebarGroup label="Admin" icon="Shield" :collapsed="isCollapsed">
          <SidebarItem label="Role and Permission" :collapsed="isCollapsed" />
          <SidebarItem label="Security Settings" :collapsed="isCollapsed" />
        </SidebarGroup>

        <SidebarGroup label="Reports" icon="FileText" :collapsed="isCollapsed">
          <SidebarItem label="Credit Cards Reports" :collapsed="isCollapsed" />
          <SidebarItem label="Cars Reports" :collapsed="isCollapsed" />
          <SidebarItem label="Property Reports" :collapsed="isCollapsed" />
        </SidebarGroup>
      </nav>
    </div>

    <!-- Bottom Help Section -->
    <div v-if="!isCollapsed" class="p-4 text-center">
      <div class="bg-gray-100 p-4 rounded-lg">
        <img src="https://cdn-icons-png.flaticon.com/512/1828/1828817.png" alt="Help" class="mx-auto h-8 mb-2" />
        <p class="text-sm text-gray-700 font-medium">Need help?</p>
        <a href="#" class="text-xs text-purple-600 hover:underline">Go to Help Center →</a>
      </div>
    </div>
  </aside>
</template>

<script setup>
import { ref } from 'vue'
import SidebarGroup from './SidebarGroup.vue'
import SidebarItem from './SidebarItem.vue'

const isCollapsed = ref(false)
const toggleSidebar = () => {
  isCollapsed.value = !isCollapsed.value
}
</script>
