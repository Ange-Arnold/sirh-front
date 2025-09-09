<template>  
  <div class="p-1 space-y-8 relative">
    <!-- Loader plein écran -->
    <div
      v-if="loading"
      class="fixed inset-0 bg-black bg-opacity-40 flex items-center justify-center z-50"
    >
      <div class="bg-white p-6 rounded-xl flex flex-col items-center shadow-lg">
        <svg
          class="animate-spin h-8 w-8 text-blue-500 mb-3"
          xmlns="http://www.w3.org/2000/svg"
          fill="none"
          viewBox="0 0 24 24"
        >
          <circle
            class="opacity-25"
            cx="12"
            cy="12"
            r="10"
            stroke="currentColor"
            stroke-width="4"
          ></circle>
          <path
            class="opacity-75"
            fill="currentColor"
            d="M4 12a8 8 0 018-8v4a4 4 0 00-4 4H4z"
          ></path>
        </svg>
        <p class="text-gray-700 font-medium">Enregistrement en cours...</p>
      </div>
    </div>

    <!-- Header des étapes -->
    <StepHeader
      :activeStep="currentStep"
      :completedSteps="completedSteps"
      @goToStep="goToStep"
    />

    <!-- Contenu principal -->
    <div class="flex flex-col lg:flex-row gap-6">
      <!-- Formulaire étape (gauche) -->
      <div class="flex-1 bg-white rounded-xl shadow p-1">
        <!-- Étape active -->
        <component
          :is="steps[currentStep]"
          v-bind="stepProps[currentStep]"
          @next-step="handleNextStep"
          @prev-step="prevStep"
          @finish="handleFinish"
        />
      </div>

      <!-- Tips utiles (droite) -->
      <div class="w-full lg:w-1/3">
        <userfull />
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, reactive } from 'vue'
import Swal from 'sweetalert2'
import { useRouter } from 'vue-router'

// Composants
import StepHeader from '../../components/StepHeader.vue'
import Etape1DetailEmploye from '../../components/Etape1DetailEmploye.vue'
import Etape2AdresseMap from '../../components/Etape2Adresse.vue'
import Etape3PosteDepartement from '../../components/Etape3Poste.vue'
import Etape4Contrat from '../../components/Etape4Contrat.vue'
import Etape5Horaire from '../../components/Etape5Horaire.vue'
import userfull from '../../components/UsefulTip.vue'

// Store Pinia
import { useEmployeStore } from '../../store/employeStore'
const employeStore = useEmployeStore()

const router = useRouter()

const currentStep = ref(0)
const completedSteps = ref([])

const formData = reactive({
  detailEmploye: {},
  adresse: { quartier: '', latitude: null, longitude: null },
  posteDepartement: { selectedPoste: null, selectedDepartement: null },
  contrat: {},
  horaire: {},
})

const steps = [
  Etape1DetailEmploye,
  Etape2AdresseMap,
  Etape3PosteDepartement,
  Etape4Contrat,
  Etape5Horaire,
]

const stepProps = [
  { form: formData.detailEmploye },
  { quartier: formData.adresse.quartier, latitude: formData.adresse.latitude, longitude: formData.adresse.longitude },
  { selectedPoste: formData.posteDepartement.selectedPoste, selectedDepartement: formData.posteDepartement.selectedDepartement },
  { contrat: formData.contrat },
  { horaire: formData.horaire },
]

const loading = ref(false)
const errorMessage = ref('')

function goToStep(index) {
  currentStep.value = index
}

function nextStep() {
  if (!completedSteps.value.includes(currentStep.value)) {
    completedSteps.value.push(currentStep.value)
  }
  if (currentStep.value < steps.length - 1) {
    currentStep.value++
  }
}

function prevStep() {
  if (currentStep.value > 0) {
    currentStep.value--
  }
}

function handleNextStep(data) {
  errorMessage.value = ''
  switch (currentStep.value) {
    case 0:
      formData.detailEmploye = { ...data }
      break
    case 1:
      formData.adresse = { ...data }
      break
    case 2:
      formData.posteDepartement.selectedPoste = data
      break
    case 3:
      formData.contrat = { ...data }
      break
  }
  nextStep()
}

async function handleFinish(horaireData) {
  errorMessage.value = ''
  formData.horaire = { ...horaireData }

  const result = await Swal.fire({
    title: 'Confirmer la création',
    text: 'Voulez-vous vraiment créer cet employé ?',
    icon: 'warning',
    showCancelButton: true,
    confirmButtonColor: '#22c55e',
    cancelButtonColor: '#d33',
    confirmButtonText: 'Oui, créer',
    cancelButtonText: 'Annuler',
  })

  if (!result.isConfirmed) return

  loading.value = true
  try {
    await employeStore.create(formData)
    await Swal.fire({
      icon: 'success',
      title: 'Succès',
      text: 'Employé créé avec succès !',
      timer: 2000,
      showConfirmButton: false,
    })

    currentStep.value = 0
    completedSteps.value = []
    Object.keys(formData).forEach(key => {
      if (typeof formData[key] === 'object' && formData[key] !== null) {
        formData[key] = {}
      } else {
        formData[key] = null
      }
    })

    router.push('/employes/liste')
  } catch (error) {
    console.error(error)
    errorMessage.value = 'Erreur lors de la création de l’employé. Veuillez réessayer.'
  } finally {
    loading.value = false
  }
}
</script>
