<template>
  <div class="max-w-3xl mx-auto bg-white p-6 rounded-xl shadow-md space-y-6 font-sans relative">
    <!-- Loader en overlay -->
    <div
      v-if="loading"
      class="absolute inset-0 bg-white/70 flex items-center justify-center z-50"
    >
      <div class="animate-spin rounded-full h-12 w-12 border-b-2 border-green-600"></div>
    </div>

    <h2 class="text-2xl font-semibold flex items-center gap-3 text-green-600">
      <Calendar class="w-6 h-6" /> Nouvelle demande de congé
    </h2>

    <!-- Sélecteur employé -->
    <div ref="employeeWrapper" class="relative">
      <label class="block text-sm font-medium text-gray-700 mb-2">Employé</label>
      <div
        @click="openDropdown"
        :class="[
          'flex items-center gap-2 border rounded-lg p-2 transition focus-within:ring-2',
          showDropdown ? 'ring-2 ring-green-200' : 'hover:shadow-sm'
        ]"
      >
        <Search class="w-5 h-5 text-gray-400 ml-1" />
        <input
          ref="employeeInput"
          v-model="searchEmploye"
          @focus="openDropdown"
          @input="openDropdown"
          type="text"
          placeholder="Rechercher ou sélectionner un employé..."
          class="flex-1 outline-none text-sm placeholder-gray-400"
        />
        <ChevronDown
          class="w-5 h-5 text-gray-400 transition-transform duration-300"
          :class="showDropdown ? 'rotate-180' : ''"
        />
      </div>

      <!-- dropdown animé -->
      <transition name="dropdown">
        <ul
          v-if="showDropdown"
          class="absolute z-50 mt-2 w-full bg-white border rounded-lg shadow-lg max-h-56 overflow-auto py-1"
        >
          <li
            v-for="emp in filteredEmployes"
            :key="emp.id_employe"
            @click.stop="selectEmployee(emp)"
            class="px-4 py-2 hover:bg-green-50 cursor-pointer flex items-center justify-between"
          >
            <div>
              <div class="font-medium text-sm">{{ emp.nom }} {{ emp.prenom }}</div>
              <div class="text-xs text-gray-500">{{ emp.email || '' }}</div>
            </div>
            <Check
              v-if="form.id_employe === emp.id_employe"
              class="w-4 h-4 text-green-600"
            />
          </li>
          <li
            v-if="filteredEmployes.length === 0"
            class="px-4 py-2 text-sm text-gray-500"
          >
            Aucun résultat
          </li>
        </ul>
      </transition>
    </div>

    <!-- Type de congé -->
    <div>
      <label class="block text-sm font-medium text-teal-700 mb-2">Type de congé</label>
      <div class="grid grid-cols-2 md:grid-cols-3 gap-4">
        <div
          v-for="type in typesConge"
          :key="type.id_type_conge"
          @click="selectType(type)"
          class="cursor-pointer border rounded-xl p-4 flex flex-col items-center text-center transition-all duration-300 transform"
          :class="form.id_type_conge === type.id_type_conge
            ? 'border-green-600 bg-green-50 scale-105 shadow-lg'
            : 'border-gray-200 hover:border-green-300 hover:shadow-md hover:scale-[1.02]'"
        >
          <Briefcase
            :class="[
              'w-6 h-6 mb-2 transition-colors duration-300',
              form.id_type_conge === type.id_type_conge ? 'text-green-600' : 'text-green-500'
            ]"
          />
          <p class="font-medium text-sm">{{ type.nom_type }}</p>
          <p class="text-xs text-gray-500 mt-1">{{ type.description }}</p>
        </div>
      </div>
    </div>

    <!-- Date de début -->
    <div>
      <label class="block text-sm font-medium text-gray-700 mb-2">Date de début</label>
      <div
        class="flex items-center border rounded-lg p-2 focus-within:ring-2 focus-within:ring-green-200"
      >
        <Calendar class="text-teal-700 w-5 h-5 mr-2" />
        <input
          v-model="form.date_debut"
          type="date"
          class="flex-1 outline-none text-sm"
        />
      </div>
    </div>

    <!-- Motif -->
    <div>
      <label class="block text-sm font-medium text-gray-700 mb-2">Motif</label>
      <textarea
        v-model="form.motif"
        rows="4"
        placeholder="Entrez le motif du congé..."
        class="w-full border rounded-lg p-3 focus:ring-2 focus:ring-green-200 text-sm"
      ></textarea>
    </div>

    <!-- Erreurs -->
    <div v-if="error" class="text-sm text-red-600">{{ error }}</div>

    <!-- Bouton submit -->
    <button
      @click="submitForm"
      :disabled="loading"
      class="w-full bg-teal-700 hover:bg-green-700 text-white py-3 rounded-lg font-medium flex items-center justify-center gap-2 disabled:opacity-60 transition-colors duration-300"
    >
      <Send class="w-4 h-4" /> <span>Envoyer la demande</span>
    </button>
  </div>
</template>

<script setup>
import { ref, computed, onMounted, onUnmounted } from "vue"
import Swal from "sweetalert2"
import { Calendar, Search, Briefcase, ChevronDown, Check, Send } from "lucide-vue-next"
import { fetchAllEmploye } from "../store/employeStore"
import { fetchAll as fetchAllTypesConge } from "../store/typeCongeStore"
import { create as createDemande } from "../store/Demandeconges"

const employes = ref([])
const typesConge = ref([])

const searchEmploye = ref("")
const showDropdown = ref(false)
const employeeWrapper = ref(null)

const form = ref({
  id_employe: "",
  id_type_conge: "",
  date_debut: "",
  motif: ""
})

const loading = ref(false)
const error = ref("")

const filteredEmployes = computed(() => {
  if (!searchEmploye.value) return employes.value
  const term = searchEmploye.value.toLowerCase()
  return employes.value.filter(e =>
    (e.nom + " " + e.prenom + " " + (e.email || "")).toLowerCase().includes(term)
  )
})

onMounted(async () => {
  try {
    employes.value = await fetchAllEmploye()
    typesConge.value = await fetchAllTypesConge()
  } catch (err) {
    console.error("Erreur lors du chargement :", err)
    error.value = "Impossible de charger les données."
  }
  document.addEventListener("click", handleClickOutside)
})

onUnmounted(() => {
  document.removeEventListener("click", handleClickOutside)
})

function openDropdown() {
  showDropdown.value = true
}

function selectEmployee(emp) {
  form.value.id_employe = emp.id_employe
  searchEmploye.value = `${emp.nom} ${emp.prenom}`
  showDropdown.value = false
}

function selectType(type) {
  form.value.id_type_conge = type.id_type_conge
}

function handleClickOutside(e) {
  if (!employeeWrapper.value) return
  if (!employeeWrapper.value.contains(e.target)) {
    showDropdown.value = false
  }
}

async function submitForm() {
  error.value = ""
  if (!form.value.id_employe) return (error.value = "Veuillez sélectionner un employé.")
  if (!form.value.id_type_conge) return (error.value = "Veuillez choisir un type de congé.")
  if (!form.value.date_debut) return (error.value = "Veuillez sélectionner une date de début.")
  if (!form.value.motif) return (error.value = "Veuillez saisir un motif.")

  loading.value = true
  try {
    await createDemande(form.value)
    Swal.fire({
      icon: "success",
      title: "Succès",
      text: "La demande de congé a été envoyée avec succès.",
      confirmButtonColor: "#16a34a"
    })
    // Réinitialisation du formulaire
    form.value = {
      id_employe: "",
      id_type_conge: "",
      date_debut: "",
      motif: ""
    }
    searchEmploye.value = ""
  } catch (err) {
    console.error(err)
    Swal.fire({
      icon: "error",
      title: "Erreur",
      text: "Impossible d'envoyer la demande.",
      confirmButtonColor: "#dc2626"
    })
  } finally {
    loading.value = false
  }
}
</script>

<style scoped>
.dropdown-enter-active,
.dropdown-leave-active {
  transition: all 0.25s ease;
}
.dropdown-enter-from {
  opacity: 0;
  transform: translateY(-8px);
}
.dropdown-leave-to {
  opacity: 0;
  transform: translateY(-8px);
}
</style>
