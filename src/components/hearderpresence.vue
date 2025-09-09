\<template>
  <header class="w-full bg-white shadow-sm px-6 py-3 flex items-center justify-between">
    <!-- Logo / Titre -->
    <h1 class="text-xl font-bold text-gray-800">Presence</h1>

    <!-- Menu navigation -->
    <nav class="flex items-center space-x-6">
      <button
        v-for="item in menu"
        :key="item.label"
        @click="setActive(item)"
        class="px-4 py-1 rounded-full text-sm font-medium transition
               hover:bg-green-50 focus:outline-none flex items-center"
        :class="item.active ? 'bg-green-100 text-green-700' : 'text-gray-600'"
      >
        <component :is="item.icon" class="w-4 h-4 mr-1" />
        {{ item.label }}
      </button>
    </nav>
  </header>
</template>

<script setup>
import { ref } from "vue";
import { Book, Compass, Home } from "lucide-vue-next";

const menu = ref([
  { label: "liste presence", icon: Home, active: true },
  { label: "statique des presence", icon: Book, active: false },
  { label: "journal mensuelle", icon: Compass, active: false },
  { label: "Explore", icon: Compass, active: false },
]);

const emit = defineEmits(['change-tab']);

const setActive = (item) => {
  menu.value.forEach((i) => (i.active = false));
  item.active = true;

  // Émettre le nom du tab vers le parent
  emit('change-tab', item.label);
};
</script>
