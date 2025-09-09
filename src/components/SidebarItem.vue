<template>
  <router-link
    :to="to"
    class="flex items-center text-gray-700 hover:text-teal-500 text-sm py-1"
  >
    <!-- Icône -->
    <component :is="icon" class="w-4 h-4 text-gray-500 mr-2" />
    <!-- Libellé -->
    <span class="ml-1">{{ label }}</span>
  </router-link>
</template>

<script setup>
defineProps({
  label: String,
  icon: Object,
  to: String // Ajoute la prop pour passer le lien
})
</script>

