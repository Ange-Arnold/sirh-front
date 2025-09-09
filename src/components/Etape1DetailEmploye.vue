<template>
  <div class="bg-white rounded-2xl shadow p-6 w-full">
    <h2 class="text-gray-800 text-lg font-semibold mb-1">Détails de l'employé</h2>
    <p class="text-sm text-gray-400 mb-6">Remplissez les informations personnelles de l'employé.</p>

    <div class="grid grid-cols-1 md:grid-cols-2 gap-5">
      <div>
        <label class="label">Nom</label>
        <input v-model="localForm.nom_employe" type="text" class="input" placeholder="Ex: Kamga" />
      </div>

      <div>
        <label class="label">Prénom</label>
        <input v-model="localForm.prenom" type="text" class="input" placeholder="Ex: Arnold" />
      </div>

      <div>
        <label class="label">Date de naissance</label>
        <input v-model="localForm.date_de_naissance" type="date" class="input" />
      </div>

      <div>
        <label class="label">Sexe</label>
        <select v-model="localForm.sexe" class="input">
          <option disabled value="">Sélectionnez</option>
          <option>Homme</option>
          <option>Femme</option>
        </select>
      </div>

      <div>
        <label class="label">Téléphone</label>
        <input v-model="localForm.telephone" type="tel" class="input" placeholder="Ex: 690112233" />
      </div>

      <div>
        <label class="label">Email</label>
        <input v-model="localForm.email" type="email" class="input" placeholder="Ex: arnoldkamga06@gmail.com" />
      </div>

      <div>
        <label class="label">Date d'embauche</label>
        <input v-model="localForm.date_embauche" type="date" class="input" />
      </div>
    </div>

    <div class="flex justify-between mt-8">
      <button
        class="bg-gray-200 hover:bg-gray-300 text-gray-800 px-6 py-2 text-sm font-medium rounded-full transition"
        @click="$emit('prevStep')"
        v-if="showPrev"
      >
        ← Précédent
      </button>

      <button
        class="bg-pink-600 hover:bg-pink-700 text-white px-6 py-2 text-sm font-medium rounded-full transition"
        @click="validerEtape"
      >
        Suivant →
      </button>
    </div>

    <div v-if="Object.keys(erreurs).length" class="mt-4 text-red-600 text-sm">
      <ul>
        <li v-for="(msg, field) in erreurs" :key="field">{{ msg }}</li>
      </ul>
    </div>
  </div>
</template>

<script setup>
import { reactive, toRefs } from 'vue'

const props = defineProps({
  form: {
    type: Object,
    required: true,
    default: () => ({}),
  },
  showPrev: {
    type: Boolean,
    default: false,
  }
})

const emit = defineEmits(['nextStep', 'prevStep'])

const localForm = reactive({
  nom_employe: props.form.nom_employe || '',
  prenom: props.form.prenom || '',
  date_de_naissance: props.form.date_de_naissance || '',
  sexe: props.form.sexe || '',
  telephone: props.form.telephone || '',
  email: props.form.email || '',
  date_embauche: props.form.date_embauche || '',
})

const erreurs = reactive({})

function validerEtape() {
  // reset erreurs
  Object.keys(erreurs).forEach(key => delete erreurs[key])

  if (!localForm.nom_employe) erreurs.nom_employe = 'Le nom est requis.'
  if (!localForm.prenom) erreurs.prenom = 'Le prénom est requis.'
  if (!localForm.date_de_naissance) erreurs.date_de_naissance = 'La date de naissance est requise.'
  if (!localForm.sexe) erreurs.sexe = 'Le sexe est requis.'
  if (!localForm.telephone) erreurs.telephone = 'Le téléphone est requis.'
  if (!localForm.email) erreurs.email = 'L\'email est requis.'
  if (!localForm.date_embauche) erreurs.date_embauche = 'La date d\'embauche est requise.'

  if (Object.keys(erreurs).length === 0) {
    // transmet au parent la version validée
    emit('nextStep', { ...localForm })
  }
}
</script>

<style scoped lang="postcss">
.input {
  @apply w-full border border-gray-300 rounded-lg px-4 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-pink-500;
}
.label {
  @apply block text-sm font-medium text-gray-600 mb-2;
}
</style>
