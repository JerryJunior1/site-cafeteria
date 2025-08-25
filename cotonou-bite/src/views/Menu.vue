<script setup>
import { ref, computed } from 'vue'

import espressoImg from "../assets/espresso.jpg"
import cafeTou from "../assets/cafetouareg.jpg"
import cafelate from "../assets/caffelate.jpg"
import cappucino from "../assets/Cappuccino.jpg"
import icelate from "../assets/Iced Latte.jpg"
import bissapcold from "../assets/BissapMartini.jpg"
import mocafrappe from "../assets/MochaFrappe.jpg"
import puffpuff from "../assets/Puff-PuffMaison.jpg"
import akassa from "../assets/Akassa.jpg"
import avocado from "../assets/AvocadoToast.webp"
import gatteau from "../assets/GâteauManioc.jpg"

const categories = ['Cafés', 'Boissons Spéciales', 'Snacks & Repas']
const selectedCategory = ref('Cafés')

const menu = [
  { name: "Espresso", price: "1 500", image: espressoImg, category: 'Cafés' },
  { name: "Café Touareg (avec épices)", price: "2 000", image: cafeTou, category: 'Cafés' },
  { name: "Café Latté à l’oseille", price: "2 500", image: cafelate, category: 'Cafés' },
  { name: "Cappuccino", price: "2 200", image: cappucino, category: 'Cafés' },
  { name: "Iced Latte", price: "3 000", image: icelate, category: 'Boissons Spéciales' },
  { name: "Bissap Cold Brew", price: "3 500", image: bissapcold, category: 'Boissons Spéciales' },
  { name: "Mocha Frappe", price: "3 800", image: mocafrappe, category: 'Boissons Spéciales' },
  { name: "Puff-Puff Maison", price: "1 800", image: puffpuff, category: 'Snacks & Repas' },
  { name: "Akassa & Sauce Poisson", price: "2 200", image: akassa, category: 'Snacks & Repas' },
  { name: "Avocado Toast", price: "2 000", image: avocado, category: 'Snacks & Repas' },
  { name: "Gâteau de Manioc", price: "1 700", image: gatteau, category: 'Snacks & Repas' },
]

const filteredMenu = computed(() =>
  menu.filter(item => item.category === selectedCategory.value)
)

</script>

<template>
  <div class="p-8">
    <h2 class="text-3xl font-bold text-center mb-10 text-gray-600">Notre Menu</h2>

    <div class="flex justify-center gap-4 mb-8">
      <button
        v-for="category in categories"
        :key="category"
        @click="selectedCategory = category"
        class="px-4 py-2 rounded-full border font-semibold"
        :class="selectedCategory === category ? 'bg-gray-800 text-white' : 'bg-gray-200 text-gray-700'"
      >
        {{ category }}
      </button>
    </div>

    <div class="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
      <div
        v-for="item in filteredMenu"
        :key="item.name"
        class="bg-white rounded-xl shadow-md p-4 text-center"
      >
        <img :src="item.image" alt="food" class="w-full h-150 object-cover rounded-md mb-4" />
        <h3 class="text-xl font-semibold text-gray-800">{{ item.name }}</h3>
        <p class="text-gray-600">{{ item.price }} CFA</p>
      </div>
    </div>
  </div>
</template>

<style scoped>

button {
  transition: all 0.3s ease;
}
</style>
