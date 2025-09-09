<template>
  <div class="flex h-screen w-screen overflow-hidden">
    <!-- Sidebar -->
    <Sidebar class="fixed left-0 top-0 w-64 h-full bg-white shadow" />

    <!-- Main content area -->
    <div class="flex-1 ml-64 flex flex-col">
      
      <!-- Fixed Header -->
      <HeaderBar class="fixed top-0 left-64 w-[calc(100%-16rem)] h-16 bg-white shadow z-50" />
      <!-- Page Content -->
     <main class="flex-1 bg-gray-100 pt-20 p-6  overflow-x-hidden">
         <router-view class="w-full overflow-x-hidden" />
     </main>

    </div>
  </div>
</template>

<script setup>
import Sidebar from '../components/sidebar.vue'
import HeaderBar from '../components/HeaderBar.vue'
</script>





