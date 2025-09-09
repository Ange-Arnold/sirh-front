<template>
  <header class="flex items-center justify-between h-16 bg-white shadow px-6">
    <h1 class="text-lg font-semibold">Dashboard</h1>

    <!-- Barre de recherche -->
    <div class="flex-1 px-6">
      <div class="relative w-full max-w-md mx-auto">
        <input
          type="text"
          placeholder="Search candidate, vacancy, etc"
          class="w-full border border-gray-200 rounded-full py-2 pl-10 pr-4 focus:outline-none focus:ring-2 focus:ring-teal-700 focus:border-teal-700 text-sm"
        />
        <Search class="h-5 w-5 absolute left-3 top-2.5 text-gray-400" />
      </div>
    </div>

    <!-- Icônes -->
    <div class="flex items-center space-x-6">
      <button class="text-gray-500 hover:text-gray-700" @click="toggleTheme">
        <Sun v-if="isDark" class="w-6 h-6" />
        <Moon v-else class="w-6 h-6" />
      </button>

      <button class="relative text-gray-500 hover:text-gray-700">
        <Mail class="w-6 h-6" />
      </button>

      <!-- Cloche Notifications -->
      <button class="relative text-gray-500 hover:text-gray-700" @click="isNotifOpen = true">
        <Bell class="w-6 h-6" />
        <span class="absolute -top-1 -right-1 w-3 h-3 bg-red-500 rounded-full"></span>
      </button>

      <ProfileDropdown />
    </div>

    <!-- MODAL Notifications -->
    <teleport to="body">
  <div
    v-if="isNotifOpen"
    class="fixed inset-0 z-50 bg-black bg-opacity-20 backdrop-blur-sm"
    @click.self="isNotifOpen = false"
  >
    <Motion
      :initial="{ opacity: 0, y: -20 }"
      :animate="{ opacity: 1, y: 0 }"
      :exit="{ opacity: 0, y: -20 }"
      :transition="{ type: 'spring', stiffness: 300, damping: 24 }"
      class="absolute top-20 right-10 w-[360px] bg-white rounded-xl shadow-xl"
    >
      <NotificationDropdown />
    </Motion>
  </div>
</teleport>
  </header>
</template>

<script setup>
import { ref } from 'vue'
import { Search, Bell, Mail, Sun, Moon } from 'lucide-vue-next'
import { Motion } from '@motionone/vue'
import ProfileDropdown from './ProfileDropdown.vue'
import NotificationDropdown from './NotificationDropdown.vue'

const isDark = ref(false)
function toggleTheme() {
  isDark.value = !isDark.value
  document.documentElement.classList.toggle('dark', isDark.value)
}

const isNotifOpen = ref(false)
</script>
