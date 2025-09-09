<template>
  <div class="bg-white rounded-xl p-2 flex space-x-3">
    <button
      :class="tabClass('Department')"
      @click="$emit('update:modelValue', 'Department')"
    >
      Department
    </button>

    <button
      :class="tabClass('Postes')"
      @click="$emit('update:modelValue', 'Postes')"
    >
      Postes
    </button>

    <button
      :class="tabClass('type_contrat')"
      @click="$emit('update:modelValue', 'type_contrat')"
    >
      Type contrat
    </button>

    <button
      :class="tabClass('type_conges')"
      @click="$emit('update:modelValue', 'type_conges')"
    >
      Type congés
    </button>
  </div>
</template>

<script setup>
const props = defineProps({
  modelValue: String // Reçoit la valeur depuis le parent
})

function tabClass(tab) {
  return [
    'px-5 py-2 rounded-full text-sm font-medium transition-colors duration-200',
    props.modelValue === tab
      ? 'bg-black text-white shadow'
      : 'bg-white text-gray-600 border border-gray-200 hover:bg-gray-100'
  ]
}
</script>
