<script setup>
import { ref } from "vue";
import Swal from "sweetalert2";
import { create } from "../store/presencestore"; // ta fonction store

// Props pour le nom de l'employé et l'id
const props = defineProps({
  employeeId: { type: String, required: true },
  employeeName: { type: String, required: true }
});
const emit = defineEmits(["close", "presenceSaved"]);

const heure = ref(""); // L'heure saisie

const maintenant = () => {
  const now = new Date();
  const h = String(now.getHours()).padStart(2, "0");
  const m = String(now.getMinutes()).padStart(2, "0");
  heure.value = `${h}:${m}`;
};

const submit = async () => {
  if (!heure.value) return;

  try {
    const today = new Date().toISOString().slice(0, 10); // YYYY-MM-DD
    const payload = {
      date: today,
      heure: heure.value,
      id_employe: props.employeeId
    };

    console.log("📌 Données envoyées :", payload); // <-- Affichage des données

    await create(payload);

    // Afficher confirmation avec SweetAlert2
    await Swal.fire({
      icon: "success",
      title: "Succès !",
      text: `La présence de ${props.employeeName} a été enregistrée.`,
      confirmButtonColor: "#34D399"
    });

    emit("presenceSaved"); // notifier le parent pour rafraîchir la liste
    emit("close");         // fermer la modal
  } catch (error) {
    console.error("Erreur lors de l'enregistrement :", error);
    Swal.fire({
      icon: "error",
      title: "Erreur",
      text: "Impossible d'enregistrer la présence.",
      confirmButtonColor: "#F87171"
    });
  }
};
</script>

<template>
  <div class="fixed inset-0 bg-black/30 flex items-center justify-center z-50">
    <div class="bg-white rounded-xl w-96 p-6 shadow-lg relative">
      <button @click="$emit('close')" class="absolute top-3 right-3 text-gray-400 hover:text-gray-700 text-xl">&times;</button>

      <h2 class="font-semibold text-lg flex items-center gap-2 mb-4">
        <svg xmlns="http://www.w3.org/2000/svg" class="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 8v4l3 3m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
        </svg>
        Heure d'arrivée
      </h2>

      <p class="text-gray-500 mb-4 text-sm">
        {{ props.employeeName }} - Saisissez l'heure ou utilisez l'heure actuelle
      </p>

      <div class="flex items-center gap-2 mb-4">
        <input type="time" v-model="heure" class="border rounded-lg px-3 py-2 flex-1 text-sm"/>
        <button @click="maintenant" class="bg-gray-100 text-gray-700 px-3 py-2 rounded-lg text-sm hover:bg-gray-200">
          Maintenant
        </button>
      </div>

      <div class="flex justify-end gap-2">
        <button @click="$emit('close')" class="bg-white border border-gray-300 px-4 py-2 rounded-lg text-sm hover:bg-gray-50">
          Annuler
        </button>
        <button @click="submit" class="bg-green-600 text-white px-4 py-2 rounded-lg text-sm hover:bg-green-700">
          Marquer l'arrivée
        </button>
      </div>
    </div>
  </div>
</template>
