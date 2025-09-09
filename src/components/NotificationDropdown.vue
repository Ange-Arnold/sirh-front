<template>
  <div class="w-[400px] bg-white rounded-xl shadow-lg border text-sm">
    <!-- Header -->
    <div class="flex items-center justify-between px-4 py-3 border-b">
      <div class="text-base font-medium">Notifications(1)</div>
      <div class="flex items-center space-x-2">
        <button class="text-gray-500 hover:text-gray-700">
          <FilterIcon class="w-4 h-4" />
        </button>
        <button class="text-gray-500 hover:text-gray-700">
          <XIcon class="w-4 h-4" />
        </button>
      </div>
    </div>

    <!-- Tabs -->
    <div class="flex border-b text-gray-500 text-sm">
      <button class="flex-1 px-4 py-2 hover:text-black">View all</button>
      <button class="flex-1 px-4 py-2 text-black font-medium border-b-2 border-black relative">
        Mentioned <span class="ml-1 px-2 text-xs bg-gray-200 rounded-full">6</span>
      </button>
      <button class="flex-1 px-4 py-2 hover:text-black">Archived</button>
    </div>

    <!-- Notification list -->
    <div class="divide-y">
      <!-- Notification item -->
      <div class="px-4 py-4 flex space-x-3 bg-blue-50">
        <img src="https://via.placeholder.com/32" class="rounded-full w-8 h-8" />
        <div class="flex-1">
          <p class="text-sm text-gray-800">
            <span class="font-semibold">@jessica_bell</span> commented on <span class="font-semibold">Evreteam</span>
          </p>
          <p class="mt-1 text-gray-700 border p-2 rounded bg-white">
            <span class="text-blue-600 font-medium">@ralianz</span> Great work on the release of first application to production! A huge milestone for the company.
          </p>
          <div class="text-xs text-gray-400 mt-1 flex items-center justify-between">
            <span>Monday 11:41am</span>
            <span class="text-blue-600 font-medium">Now</span>
          </div>
        </div>
        <div class="mt-1">
          <span class="w-2 h-2 bg-blue-600 rounded-full block"></span>
        </div>
      </div>

      <!-- Notification item -->
      <div class="px-4 py-4 flex space-x-3">
        <img src="https://via.placeholder.com/32" class="rounded-full w-8 h-8" />
        <div class="flex-1">
          <p class="text-sm text-gray-800">
            <span class="font-semibold">@devon_lane</span> commented on <span class="font-semibold">Evreteam</span>
          </p>
          <p class="mt-1 text-gray-700 border p-2 rounded bg-white">
            Sending a heartfelt appreciation to <span class="text-blue-600 font-medium">@ralianz</span> for their exceptional work in bringing about positive transformations.
          </p>
          <div class="text-xs text-gray-400 mt-1 flex items-center justify-between">
            <span>Monday 11:50am</span>
            <span>9 min</span>
          </div>
        </div>
      </div>
    </div>

    <!-- Footer Buttons -->
    <div class="flex justify-between items-center px-4 py-3 border-t">
       <button class="text-sm text-blue-700 bg-blue-100 px-4 py-2 rounded hover:bg-blue-700">
        Mark all as read
      </button>
      <button class="text-sm text-white bg-blue-600 px-4 py-2 rounded hover:bg-blue-700">
        View all notifications
      </button>
    </div>
  </div>
</template>

<script setup>
import { FilterIcon, XIcon } from 'lucide-vue-next'
</script>
