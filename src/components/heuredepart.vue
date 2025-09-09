<script setup>
import { ref } from "vue";
import Swal from "sweetalert2";
import { createdepart } from "../store/presencestore"; 
import { Clock } from "lucide-vue-next"; // Icône Lucide

const props = defineProps({
  employeeId: { type: String, required: true },
  employeeName: { type: String, required: true }
});

const emit = defineEmits(["close", "presenceSaved"]);

const heure = ref("");

// Fonction pour mettre l'heure actuelle
const maintenant = () => {
  const now = new Date();
  const h = String(now.getHours()).padStart(2, "0");
  const m = String(now.getMinutes()).padStart(2, "0");
  heure.value = `${h}:${m}`;
};

// Soumettre l'heure de départ
const submit = async () => {
  if (!heure.value) return;

  try {
    const today = new Date().toISOString().slice(0, 10); // "YYYY-MM-DD"

    // Préparer les données selon le format attendu par le store
    const payload = {
      id_employe: props.employeeId,
      date: today,
      heure_depart: heure.value
    };

    // Appeler la fonction du store
    await createdepart(payload);

    // Confirmation
    await Swal.fire({
      icon: "success",
      title: "Succès !",
      text: `Le départ de ${props.employeeName} a été enregistré.`,
      confirmButtonColor: "#34D399"
    });

    emit("presenceSaved"); // Rafraîchir la liste dans le parent
    emit("close");         // Fermer la modal
  } catch (error) {
    console.error("Erreur lors de l'enregistrement :", error);
    Swal.fire({
      icon: "error",
      title: "Erreur",
      text: "Impossible d'enregistrer le départ.",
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
        <Clock class="w-5 h-5"/> <!-- Icône Lucide -->
        Heure de départ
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
        <button @click="submit" class="bg-blue-700 text-white px-4 py-2 rounded-lg text-sm hover:bg-blue-900">
          Marquer départ
        </button>
      </div>
    </div>
  </div>
</template>
