<template>
  <div class="bg-white rounded-xl shadow p-5 flex justify-between items-start border border-gray-100">
    <div>
      <h3 class="text-sm font-semibold text-gray-800 uppercase mb-2">USEFUL TIP</h3>
      <p class="text-sm text-gray-500 leading-relaxed">
        By filling in all the details, you help in getting more applications,
        and more accurate statistics for your ads.
      </p>
    </div>
    <Lightbulb class="w-5 h-5 text-gray-400 mt-1" />
  </div>
</template>

<script setup>
import { Lightbulb } from 'lucide-vue-next'
</script>
