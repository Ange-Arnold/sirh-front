<template>
   <div class="min-h-screen flex items-center justify-center">
    <div class="w-[900px] h-[600px] rounded-3xl shadow-2xl overflow-hidden flex">
      <!-- Left Panel -->
      <div class="w-1/2 bg-teal-50 flex flex-col justify-center items-start p-8">
        <div class="flex items-center mb-6">
          <div class="w-8 h-8 bg-teal-500 rounded-full flex items-center justify-center text-white font-bold">O</div>
          <h1 class="text-2xl font-semibold text-teal-700 ml-2">Humanae.</h1>
        </div>
        <h2 class="text-3xl font-bold text-teal-800 mb-6">Boostez l'Efficacité, <span class="text-teal-600">Construisez l'Avenir</span></h2>
        <div class="flex space-x-4">
         <img
          src="/team-illustration.svg"
          alt="Team Illustration"
          class="mt-6 w-full h-auto max-w-[800px]"
        />
        </div>
      </div>

      <!-- Right Panel -->
<div class="w-1/2 bg-white flex flex-col justify-center p-8 relative">
 
  <h3 class="text-2xl font-bold text-teal-800 mb-2">Welcome to Humanae</h3>
  <p class="text-teal-600 text-sm mb-6">Construisez l'Avenir</p> 

  <!-- Formulaire -->
  <form @submit.prevent="goToDashboard" class="space-y-4 pb-16"> <!-- pb-16 = padding bottom pour laisser de l'espace au © -->
    <!-- Email -->
    <div>
       <div class="flex items-center mb-1">
        <EnvelopeIcon class="h-5 w-5 text-teal-500" />
      <label for="email" class="text-teal-700 text-sm font-medium mr-2">Email address</label>
    </div>
      <input
        type="email"
        id="email"
        v-model="email"
        placeholder="farhanpoozan@gmail.com"
        class="w-full px-4 py-2 border border-teal-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-teal-500"
        required
      />
      
    </div>

    <!-- Password -->
    <div>
      <label for="password" class="block text-teal-700 text-sm font-medium mb-1 text-left">Password</label>
      <input
        type="password"
        id="password"
        v-model="password"
        placeholder="Enter password"
        class="w-full px-4 py-2 border border-teal-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-teal-500"
        required
      />
    </div>

   
    <div class="text-right">
      <a href="#" class="text-teal-600 text-sm hover:underline">Forgot password?</a>
    </div>

    <!-- Bouton -->
    <button
      type="submit"
      class="w-full bg-teal-600 text-white py-2 rounded-lg hover:bg-teal-700 transition duration-300 mt-4"
    >
      Login
    </button>
  </form>

  <!-- Footer en bas de la carte -->
  <p class="absolute bottom-4 right-8 text-teal-500 text-xs">© 2025 all rights reserved</p>
</div>

    </div>
  </div> 

  
</template>

<script setup>
import { ref } from 'vue'
import { LockClosedIcon, EnvelopeIcon } from '@heroicons/vue/24/outline'

const email = ref('')
const password = ref('')

const login = () => {
  if (email.value && password.value) {
    alert(`Connexion réussie pour ${email.value}! Redirection vers le dashboard...`)
    // Remplace par une navigation réelle avec Vue Router si configuré
    // this.$router.push('/dashboard')
  } else {
    alert('Veuillez remplir tous les champs!')
  }
}
function goToDashboard() {
  // Ici tu peux ajouter une vraie requête plus tard
  router.push('/dashboard') // Redirige manuellement
}
</script>

<style scoped>
@keyframes fadeInLeft {
  from {
    opacity: 0;
    transform: translateX(-50px);
  }
  to {
    opacity: 1;
    transform: translateX(0);
  }
}
@keyframes fadeInRight {
  from {
    opacity: 0;
    transform: translateX(50px);
  }
  to {
    opacity: 1;
    transform: translateX(0);
  }
}
.animate-fade-in-left {
  animation: fadeInLeft 1s ease-in-out;
}
.animate-fade-in-right {
  animation: fadeInRight 1s ease-in-out;
}
</style>