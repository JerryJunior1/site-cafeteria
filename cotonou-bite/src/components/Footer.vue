<script setup>
import logo from "@/assets/logoCafe-removebg-preview.png"
</script>

<template>
   <footer class="bg-amber-800 text-white px-4 py-8 space-y-6">
    
    <div class="flex justify-center">
      <img :src="logo" alt="Logo Cotonou Bite" class="h-16 w-auto" />
    </div>

    <section class="text-white text-center space-y-2">
      <h2 class="text-lg font-semibold">Inscris-toi à notre Newsletter</h2>
      <form class="flex justify-center">
        <input
          type="email"
          v-model="email"
          placeholder="Votre email"
          class="p-2 rounded-l-md text-black"
        />
        <button type="submit" class="p-2 bg-white text-amber-800 rounded-r-md">
          S'inscrire
        </button>
      </form>
    </section>

    <!-- Créateur & Copyright -->
    <div class="text-center space-y-1 text-sm">
      <p>
        Made with  by
        <a
          href="http://www.JerryJunior.com"
          class="transition duration-500 ease-in-out transform hover:-translate-y-1 hover:scale-110 underline"
          target="_blank"
        >
          JerryJunior
        </a>
      </p>
      <p>&copy; {{ new Date().getFullYear() }} Cotonou Bite Coffee. Tous droits réservés.</p>
    </div>
  </footer>
</template>

<style scoped>

</style>