<template>
  <div class="relative" ref="dropdownRef">
    <!-- Avatar + nom + poste + chevron -->
    <button
      @click="toggleDropdown"
      class="flex items-center space-x-3 focus:outline-none"
    >
      <img
        src="https://i.pravatar.cc/40?img=4"
        alt="User avatar"
        class="w-10 h-10 rounded-full object-cover border-2 border-white shadow"
      />
      <div class="hidden sm:block text-left">
        <p class="text-sm font-medium text-gray-900">Andrew Sebastian</p>
        <p class="text-xs text-gray-500">Lead HR</p>
      </div>
      <ChevronDown
        class="w-4 h-4 text-gray-500 transition-transform duration-200"
        :class="{ 'rotate-180': open }"
      />
    </button>

    <!-- Dropdown -->
    <transition
      enter-active-class="transition ease-out duration-200"
      enter-from-class="opacity-0 scale-95"
      enter-to-class="opacity-100 scale-100"
      leave-active-class="transition ease-in duration-150"
      leave-from-class="opacity-100 scale-100"
      leave-to-class="opacity-0 scale-95"
    >
      <div
        v-if="open"
        class="absolute right-0 mt-3 w-56 bg-white shadow-lg rounded-xl overflow-hidden border border-gray-100 z-50"
      >
        <!-- Section 1 -->
        <div class="py-2">
          <a href="#" class="block px-4 py-2 text-sm font-medium text-gray-900 hover:bg-gray-100">
            View Profile
          </a>
          <a href="#" class="block px-4 py-2 text-sm text-gray-700 hover:bg-gray-100">
            Profile Settings
          </a>
        </div>

        <div class="border-t my-1"></div>

        <!-- Section 2 -->
        <div class="py-2">
          <a href="#" class="flex items-center px-4 py-2 text-sm text-gray-700 hover:bg-gray-100 space-x-2">
            <Package class="w-5 h-5 text-gray-500" />
            <span>Explore products</span>
          </a>
          <a href="#" class="flex items-center px-4 py-2 text-sm text-gray-700 hover:bg-gray-100 space-x-2">
            <Building2 class="w-5 h-5 text-gray-500" />
            <span>Manage institutions</span>
          </a>
          <a href="#" class="flex items-center px-4 py-2 text-sm text-gray-700 hover:bg-gray-100 space-x-2">
            <Users class="w-5 h-5 text-gray-500" />
            <span>Invite admins</span>
          </a>
        </div>

        <div class="border-t my-1"></div>

        <!-- Logout -->
        <div class="py-2">
          <a href="#" class="block px-4 py-2 text-sm font-medium text-red-500 hover:bg-red-50">
            Logout
          </a>
        </div>
      </div>
    </transition>
  </div>
</template>

<script setup>
import { ref } from 'vue'
import { onClickOutside } from '@vueuse/core'
import { ChevronDown, Package, Building2, Users } from 'lucide-vue-next'

const open = ref(false)
const dropdownRef = ref(null)

function toggleDropdown() {
  open.value = !open.value
}

// Fermer uniquement quand clic à l'extérieur
onClickOutside(dropdownRef, () => {
  open.value = false
})
</script>
