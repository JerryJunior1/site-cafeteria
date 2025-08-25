<script setup>
import Footer from './components/Footer.vue';
import NavBar from './components/NavBar.vue';
import Acceuil from './views/Acceuil.vue';
import Apropos from './views/Apropos.vue';
import Menu from './views/Menu.vue';
import Reservation from './views/Reservation.vue';
import { RouterView } from 'vue-router';
import './assets/main.css'

</script>

<template>
  <div id="app">
  <NavBar/>
  <transition name="fade" mode="out-in">
  <RouterView />
</transition>
  <Footer></Footer>
</div>
</template>

<style scoped>
body{
    margin: 0;
}

.font-poppins {
  font-family: 'Poppins', sans-serif;
}

.relawe{
  font-family: "Raleway", sans-serif;
}

.font-badscript {
  font-family: 'Bad Script', cursive;
}

</style>