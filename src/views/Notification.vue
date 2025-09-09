\<template>
  <div class="p-6 bg-gray-50 min-h-screen">
    <!-- Header -->
    <div class="flex items-center justify-between mb-6">
      <button class="flex items-center space-x-2 text-sm text-gray-600">
        <ChevronLeft class="w-4 h-4" />
        <span>Back to Dashboard</span>
      </button>
      <div class="flex space-x-3">
        <button class="text-sm px-4 py-2 bg-indigo-600 text-white rounded-full hover:bg-indigo-700">
          Mark All as Read
        </button>
        <button class="bg-white px-4 py-2 rounded-full border text-sm text-gray-700 flex items-center">
          <Settings class="w-4 h-4 mr-2" /> Settings
        </button>
      </div>
    </div>

    <!-- Title and Description -->
    <div class="mb-4">
      <h2 class="text-xl font-bold">Notifications</h2>
      <p class="text-sm text-gray-500">Stay updated with your latest activities and messages</p>
    </div>

    <!-- Search and Filters -->
    <div class="flex items-center space-x-4 mb-4">
      <div class="flex items-center w-full max-w-md relative">
        <Search class="absolute left-3 w-4 h-4 text-gray-400" />
        <input
          type="text"
          placeholder="Search notifications..."
          class="pl-10 pr-4 py-2 w-full border border-gray-200 rounded-md focus:ring-indigo-600 focus:outline-none"
        />
      </div>
      <button class="flex items-center space-x-1 text-sm border px-3 py-2 rounded-md bg-white">
        <Filter class="w-4 h-4" />
        <span>Filter</span>
      </button>
      <button class="flex items-center space-x-1 text-sm border px-3 py-2 rounded-md bg-white">
        <Tag class="w-4 h-4" />
        <span>Type</span>
      </button>
      <button class="flex items-center space-x-1 text-sm border px-3 py-2 rounded-md bg-white">
        <BarChart class="w-4 h-4" />
        <span>Analytics</span>
      </button>
    </div>

    <!-- Notifications Table -->
    <div class="bg-white shadow rounded-xl overflow-hidden">
      <div class="grid grid-cols-4 px-6 py-3 text-sm font-medium text-gray-500 border-b">
        <span>Notification</span>
        <span>Type</span>
        <span>Time</span>
        <span>Status</span>
      </div>

      <div v-for="(notif, i) in notifications" :key="i" :class="['grid grid-cols-4 px-6 py-4 text-sm border-b', i === 0 ? 'bg-indigo-50' : '']">
        <div class="flex space-x-3 items-start">
          <component :is="notif.icon" class="w-5 h-5 mt-1" :class="notif.color" />
          <div>
            <p class="font-semibold">{{ notif.title }}</p>
            <p class="text-gray-500">{{ notif.description }}</p>
          </div>
        </div>
        <div>
          <span class="text-gray-600">{{ notif.type }}</span>
        </div>
        <div>
          <span class="text-gray-600">{{ notif.time }}</span>
        </div>
        <div>
          <span :class="notif.status === 'unread' ? 'text-indigo-600 font-semibold' : 'text-gray-400'">
            {{ notif.status }}
          </span>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref } from 'vue'
import { Search, ChevronLeft, Settings, Filter, Tag, BarChart, Mail, Ticket, Users } from 'lucide-vue-next'

const notifications = ref([
  {
    title: 'New Ticket Assigned',
    description: 'You have been assigned to ticket #1234 - Website Redesign',
    type: 'Ticket',
    time: '5 minutes ago',
    status: 'unread',
    icon: Ticket,
    color: 'text-blue-600'
  },
  {
    title: 'New Message',
    description: 'Sarah Johnson sent you a message in the Website Redesign project',
    type: 'Message',
    time: '1 hour ago',
    status: 'unread',
    icon: Mail,
    color: 'text-green-600'
  },
  {
    title: 'Team Update',
    description: 'New team member John Smith has joined the project',
    type: 'Team',
    time: '2 hours ago',
    status: 'read',
    icon: Users,
    color: 'text-purple-600'
  },
  {
    title: 'Ticket Status Update',
    description: 'Ticket #1235 - Bug Fix has been marked as completed',
    type: 'Ticket',
    time: '3 hours ago',
    status: 'read',
    icon: Ticket,
    color: 'text-blue-600'
  },
  {
    title: 'New Message',
    description: 'Michael Brown mentioned you in a comment on ticket #1236',
    type: 'Message',
    time: '5 hours ago',
    status: 'read',
    icon: Mail,
    color: 'text-green-600'
  },
  {
    title: 'Team Update',
    description: 'Project deadline has been updated to June 15, 2024',
    type: 'Team',
    time: '1 day ago',
    status: 'read',
    icon: Users,
    color: 'text-purple-600'
  },
  {
    title: 'New Ticket Created',
    description: 'A new ticket has been created: #1237 - API Integration',
    type: 'Ticket',
    time: '1 day ago',
    status: 'read',
    icon: Ticket,
    color: 'text-blue-600'
  },
  {
    title: 'New Message',
    description: 'Emily Davis shared a document in the Website Redesign project',
    type: 'Message',
    time: '2 days ago',
    status: 'read',
    icon: Mail,
    color: 'text-green-600'
  }
])
</script>

<style scoped>
</style>
