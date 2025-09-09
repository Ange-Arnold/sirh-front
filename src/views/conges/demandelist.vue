<template>
  <div class="flex gap-4">
    <!-- Sidebar à gauche (20%) -->
    <div class="w-1/5">
      <FilterSidebar />
    </div>

    <!-- Contenu principal (80%) -->
    <div class="w-4/5">
      <!-- On passe la date de demain en prop (si besoin) -->
      <demandelist :tomorrow="tomorrow" />
    </div>
  </div>
</template>

<script setup>
import FilterSidebar from "../../components/filtre.vue";
import demandelist from "../../components/demandelist.vue";
import dayjs from "dayjs";

// Calcul de la date de demain pour réutilisation dans l’enfant
const tomorrow = dayjs().add(1, "day").format("YYYY-MM-DD");
</script>


