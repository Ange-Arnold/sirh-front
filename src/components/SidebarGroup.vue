<template>
  <div>
    <div class="flex items-center text-gray-500 font-semibold uppercase text-xs mb-1">
      <component
        v-if="icon"
        :is="icon"
        class="h-4 w-4 mr-2 text-teal-600"
        aria-hidden="true"
      />
      {{ label }}
    </div>
    <div class="ml-4 space-y-1">
      <slot />
    </div>
  </div>
</template>

<script setup>
defineProps({
  label: String,
  icon: [Object, Function] // accepte un composant d'icône comme <Home />
})
</script>
