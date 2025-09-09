<template>
  <div class="bg-white rounded-xl shadow border border-gray-200 p-4">
    <!-- Header -->
    <div class="flex justify-between items-center mb-4">
      <div class="flex items-center space-x-2 text-gray-700">
        <Users class="w-4 h-4" />
        <span>Total Employee: <strong>{{ employees.length }} employees</strong></span>
      </div>
      <div class="flex space-x-2">
        <div class="relative">
          <Search class="absolute left-3 top-2.5 w-4 h-4 text-gray-400" />
          <input
            v-model="search"
            type="text"
            placeholder="Search employee"
            class="border border-gray-300 rounded-lg pl-9 pr-3 py-1.5 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
        </div>
        <button
          class="flex items-center border border-gray-300 rounded-lg px-3 py-1.5 text-sm hover:bg-gray-50"
        >
          <Filter class="w-4 h-4 mr-1" /> Filter
        </button>
      </div>
    </div>

    <!-- Table -->
    <table class="w-full text-sm text-left text-gray-600">
      <thead class="border-b text-gray-500">
        <tr>
          <th class="px-4 py-3"><input type="checkbox" @change="toggleSelectAll" /></th>
          <th class="px-4 py-3">Name</th>
          <th class="px-4 py-3">Sexe</th>
          <th class="px-4 py-3">Téléphone</th>
          <th class="px-4 py-3">Email</th>
          <th class="px-4 py-3">Department</th>
          <th class="px-4 py-3">Position</th>
          <th class="px-4 py-3">Status</th>
          <th class="px-4 py-3">Join Date</th>
          <th class="px-4 py-3">Actions</th>
        </tr>
      </thead>
      <tbody>
        <tr
          v-for="(emp, index) in filteredEmployees"
          :key="emp.id"
          class="border-b hover:bg-gray-50"
        >
          <td class="px-4 py-3">
            <input type="checkbox" v-model="selected" :value="emp.id" />
          </td>
          <td class="px-4 py-3 flex items-center space-x-2">
            <img
              :src="emp.avatar"
              alt=""
              class="w-7 h-7 rounded-full object-cover"
            />
            <span>{{ emp.name }}</span>
          </td>
          <td class="px-4 py-3">{{ emp.sexe }}</td>
          <td class="px-4 py-3">{{ emp.telephone }}</td>
          <td class="px-4 py-3">{{ emp.email }}</td>
          <td class="px-4 py-3">{{ emp.department }}</td>
          <td class="px-4 py-3">{{ emp.position }}</td>
          <td class="px-4 py-3">
            <span
              class="px-2 py-0.5 rounded-full text-xs font-medium"
              :class="statusClass(emp.status)"
            >
              {{ emp.status }}
            </span>
          </td>
          <td class="px-4 py-3">{{ emp.joinDate }}</td>
          <td class="px-4 py-3 relative">
            <button
              @click="toggleMenu(index)"
              class="p-1 hover:bg-gray-100 rounded-full"
            >
              <MoreVertical class="w-4 h-4 text-gray-500" />
            </button>
            <div
              v-if="openMenu === index"
              class="absolute right-0 mt-2 w-56 bg-white rounded-lg shadow-lg border z-10"
            >
              <ul class="py-1 text-sm text-gray-700">
                <li
                  class="px-4 py-2 flex items-center space-x-2 hover:bg-gray-100 cursor-pointer"
                  @click="$router.push(`/employes/detail/${emp.id}`)"
                >
                  <Eye class="w-4 h-4" /> <span>View Profile</span>
                </li>
                <li
                  class="px-4 py-2 flex items-center space-x-2 hover:bg-gray-100 cursor-pointer"
                  @click="$router.push(`/employees/${emp.id}/edit`)"
                >
                  <Edit class="w-4 h-4" /> <span>Edit Details</span>
                </li>
                <li
                  class="px-4 py-2 flex items-center space-x-2 hover:bg-gray-100 cursor-pointer"
                  @click="$router.push(`/employees/${emp.id}/performance`)"
                >
                  <BarChart2 class="w-4 h-4" /> <span>View Sales Performance</span>
                </li>
                <li
                  class="px-4 py-2 flex items-center space-x-2 text-red-500 hover:bg-gray-100 cursor-pointer"
                  @click="deleteEmployee(emp.id)"
                >
                  <Trash2 class="w-4 h-4" /> <span>Delete Employee</span>
                </li>
              </ul>
            </div>
          </td>
        </tr>
      </tbody>
    </table>
  </div>
</template>

<script setup>
import { ref, computed, onMounted } from "vue"
import { useRouter } from "vue-router"
import {
  Users,
  Search,
  Filter,
  MoreVertical,
  Eye,
  Edit,
  BarChart2,
  Trash2
} from "lucide-vue-next"
import { fetchAllEmploye } from "../store/employeStore"

const router = useRouter()
const search = ref("")
const selected = ref([])
const openMenu = ref(null)
const employees = ref([])

// Charger les données depuis l'API
onMounted(async () => {
  const data = await fetchAllEmploye()
  employees.value = data.map((emp, index) => ({
    id: emp.id_employe,
    name: `${emp.nom_employe} ${emp.prenom}`,
    sexe: emp.sexe,
    telephone: emp.telephone,
    email: emp.email,
    department: emp.departement,
    position: emp.poste,
    status: emp.statut, 
    joinDate: emp["date embauche"],
    avatar: `https://i.pravatar.cc/150?img=${index + 1}`
  }))
})

const filteredEmployees = computed(() => {
  return employees.value.filter((emp) =>
    emp.name.toLowerCase().includes(search.value.toLowerCase())
  )
})

const toggleSelectAll = (event) => {
  selected.value = event.target.checked
    ? employees.value.map((emp) => emp.id)
    : []
}

const toggleMenu = (index) => {
  openMenu.value = openMenu.value === index ? null : index
}

const deleteEmployee = (id) => {
  if (confirm("Are you sure you want to delete this employee?")) {
    employees.value = employees.value.filter((emp) => emp.id !== id)
    // Ici tu pourrais aussi appeler ton API pour supprimer côté backend
  }
}

const statusClass = (status) => {
  switch (status) {
    case "Actif":
      return "bg-green-100 text-green-600"
    case "en_conge":
      return "bg-yellow-100 text-yellow-600"
    case "Inactive":
      return "bg-red-100 text-red-600"
    default:
      return "bg-gray-100 text-gray-600"
  }
}
</script>
