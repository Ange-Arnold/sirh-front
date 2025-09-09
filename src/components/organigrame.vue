<template>
  <div class="h-screen w-full flex flex-col font-sans bg-gray-50">
    <!-- Top Navbar -->
    <div class="flex items-center justify-between bg-white px-6 py-3 border-b">
      <div class="flex items-center space-x-6">
        <button class="text-blue-600 font-semibold">Organization chart</button>
        <button class="text-gray-500">Calendar</button>
        <button class="text-gray-500">Employees</button>
        <button class="text-gray-500">Absence & Leave</button>
      </div>
      <div class="flex items-center space-x-4">
        <input
          type="text"
          placeholder="Search"
          class="rounded-md border px-3 py-1 text-sm focus:outline-none"
        />
        <button class="p-2 bg-blue-600 text-white rounded-md text-sm">Add Employee</button>
        <div class="h-8 w-8 rounded-full bg-yellow-500"></div>
      </div>
    </div>

    <!-- Main Content -->
    <div class="flex flex-1 overflow-hidden">
    

      <!-- Organization Chart -->
      <div class="flex-1 p-6 overflow-auto">
        <h2 class="text-lg font-semibold mb-4">Organization chart | sitemap</h2>

        <!-- Root -->
        <div class="flex justify-center">
          <div class="bg-white border rounded-lg shadow px-4 py-2 text-center">
            <p class="font-semibold">Kathryn Murphy</p>
            <p class="text-sm text-gray-500">CEO</p>
          </div>
        </div>

        <!-- Level 1 -->
        <div class="flex justify-center mt-6 space-x-8">
          <div class="bg-white border rounded-lg shadow px-4 py-2 text-center">
            <p class="font-semibold">Mike Perkins</p>
            <p class="text-sm text-gray-500">Head of Sales</p>
          </div>
          <div class="bg-white border rounded-lg shadow px-4 py-2 text-center">
            <p class="font-semibold">Albert Slater</p>
            <p class="text-sm text-gray-500">Head of Design</p>
          </div>
          <div class="bg-white border rounded-lg shadow px-4 py-2 text-center">
            <p class="font-semibold">Jane Doe</p>
            <p class="text-sm text-gray-500">Head of Marketing</p>
          </div>
        </div>

        <!-- Level 2 -->
        <div class="flex justify-center mt-6 space-x-8">
          <div class="bg-orange-50 border border-orange-400 rounded-lg shadow px-4 py-2 text-center">
            <p class="font-semibold">Susan Smith</p>
            <p class="text-sm text-gray-500">UI Team Lead</p>
          </div>
          <div class="bg-white border rounded-lg shadow px-4 py-2 text-center">
            <p class="font-semibold">Esther Howard</p>
            <p class="text-sm text-gray-500">Brand Team Lead</p>
          </div>
        </div>

        <!-- Level 3 -->
        <div class="flex justify-center mt-6 space-x-6">
          <div class="bg-white border rounded-lg shadow px-4 py-2 text-center">
            <p class="font-semibold">Mark Durden</p>
            <p class="text-sm text-gray-500">Product Designer</p>
          </div>
          <div class="bg-white border rounded-lg shadow px-4 py-2 text-center">
            <p class="font-semibold">Kirsten Drucker</p>
            <p class="text-sm text-gray-500">UI Designer</p>
          </div>
          <div class="bg-white border rounded-lg shadow px-4 py-2 text-center">
            <p class="font-semibold">Chris Blair</p>
            <p class="text-sm text-gray-500">UI Designer</p>
          </div>
          <div class="bg-white border rounded-lg shadow px-4 py-2 text-center">
            <p class="font-semibold">Hannah Perkins</p>
            <p class="text-sm text-gray-500">UX Designer</p>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { Folder, Calendar, Users, Settings } from "lucide-vue-next";
</script>
