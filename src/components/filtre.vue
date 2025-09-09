<template>
  <div class="bg-white p-4 rounded-lg shadow-md space-y-6">
    <h2 class="text-lg font-semibold text-gray-700">Filtres</h2>

    <!-- Statut -->
    <div>
      <label class="block text-sm font-medium text-gray-600">Statut</label>
      <select v-model="filters.statut" @change="emitFilters"
        class="w-full mt-1 border rounded-lg p-2 text-sm">
        <option value="">Tous</option>
        <option value="en_attente">En attente</option>
        <option value="approuve">Approuvé</option>
        <option value="rejete">Rejeté</option>
      </select>
    </div>

    <!-- Type de congé -->
    <div>
      <label class="block text-sm font-medium text-gray-600">Type de congé</label>
      <select v-model="filters.typeConge" @change="emitFilters"
        class="w-full mt-1 border rounded-lg p-2 text-sm">
        <option value="">Tous</option>
        <option v-for="type in typeConges" :key="type.id" :value="type.nom">
          {{ type.nom }}
        </option>
      </select>
    </div>

    <!-- Durée -->
    <div>
      <label class="block text-sm font-medium text-gray-600">Durée (jours)</label>
      <input type="number" v-model.number="filters.minDuree" @input="emitFilters"
        class="w-full mt-1 border rounded-lg p-2 text-sm" placeholder="Min" />
      <input type="number" v-model.number="filters.maxDuree" @input="emitFilters"
        class="w-full mt-2 border rounded-lg p-2 text-sm" placeholder="Max" />
    </div>

    <button @click="resetFilters"
      class="w-full bg-gray-200 hover:bg-gray-300 text-gray-700 p-2 rounded-lg text-sm">
      Réinitialiser
    </button>
  </div>
</template>

<script setup>
import { ref, onMounted } from "vue";
import axios from "axios";

const filters = ref({
  statut: "",
  typeConge: "",
  minDuree: null,
  maxDuree: null,
});

const typeConges = ref([]);

const emit = defineEmits(["update:filters"]);

function emitFilters() {
  emit("update:filters", { ...filters.value });
}

function resetFilters() {
  filters.value = { statut: "", typeConge: "", minDuree: null, maxDuree: null };
  emitFilters();
}

// Charger les types de congé au montage
onMounted(async () => {
  try {
    const res = await axios.get("");
    typeConges.value = res.data;
  } catch (err) {
    console.error("Erreur chargement types de congés", err);
  }
});
</script>
