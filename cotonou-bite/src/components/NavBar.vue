<script setup>
import logo from "@/assets/logoCafe-removebg-preview.png"
import '../assets/main.css'
</script>

<template>
  <nav class="bg-black text-white font-bold relawe italic p-4">
    <div  class="container mx-auto flex flex-col sm:flex-row items-center justify-between">
        <router-link :to="{name:'Acceuil'}" class="text-2xl font-bold">
            <img :src="logo" alt="Cotonou Bite" class="logo">
        </router-link>

        <div class="mt-4 sm:mt-0 sm:space-x-12 flex flex-col sm:flex-row">
            <router-link :to="{name:'Menu'}" class="menu-link hover:text-gray-500 text-lg sm:text-xl">
                <div v-if="$route.path === '/menu'" class="slide-indicator"></div>
                MENU
            </router-link>
            <router-link :to="{name:'A-Propos'}" class="menu-link hover:text-gray-500 text-lg sm:text-xl">
                <div v-if="$route.path === '/a-propos'" class="slide-indicator"></div>
                A PROPOS
            </router-link>
            <router-link :to="{name:'Reservation'}" class="menu-link hover:text-gray-500 text-lg sm:text-xl">
                <div v-if="$route.path === '/reservation'" class="slide-indicator"></div>
                RESERVATION
            </router-link>
        
        </div>
    </div>
  </nav>
</template>

<style scoped>

.slide-indicator {
  position: absolute;
  bottom: -2px;
  left: 0;
  height: 2px;
  /* background: white; */
  width: 0;
  transition: width 0.3s ease;
}

.menu-link:hover .slide-indicator,
.router-link-exact-active .slide-indicator {
  width: 100%;
}

.logo{
    height: 4.5rem;
     width: auto;
     
}


</style>
