<script setup>
import { ref, reactive, computed, onMounted, watch } from 'vue'

const reviews = reactive([
  { content: "Café Modern est devenu mon petit havre de paix après les cours. Leur cappuccino est juste parfait, et l’ambiance est super cosy pour bosser ou discuter entre amis !", author: 'Marie, étudiante' },
  { content: "J’y vais presque tous les matins. Le personnel est toujours souriant, et leur viennoiserie maison me rappelle celles de mon enfance.", author: 'Jean-Paul, retraité' },
  { content: "J’adore venir travailler ici. Le Wi-Fi est rapide, la déco est inspirante, et leur latte à la vanille est devenu mon carburant officiel !", author: 'Aïcha, freelance en design' },
  { content: "Endroit parfait pour un petit goûter avec ma fille. Il y a même des options pour les enfants, et le staff est très attentionné.", author: 'Thomas, jeune papa' },
])


const currentReviewIndex = ref(0)

const currentReview = computed(() => {
  return reviews[currentReviewIndex.value] || null
})

function nextReview() {
  currentReviewIndex.value = (currentReviewIndex.value + 1) % reviews.length
}

function previousReview() {
  currentReviewIndex.value = (currentReviewIndex.value - 1 + reviews.length) % reviews.length
}

</script>

<template>
  <div class="text-center py-20 px-4 bg-gradient-to-br from-indigo-100 to-purple-200 imge min-h-[80vh]  " >
    <h1 class="text-5xl font-extrabold font-poppins text-white italic mb-6">Bienvenue à Café Modern</h1>
    <p class="text-xl text-white font-medium italic tracking-wide mb-8 animate-fade-in-up">
  ☕ Détendez-vous avec un bon café, une ambiance chill et des plats délicieux.
</p>

    <RouterLink to="/menu">
      <button class="bg-gray-600 text-white px-6 py-3 mt-16 rounded-xl hover:bg-gray-700 transition-all duration-300">
        Voir le Menu
      </button>
    </RouterLink>
  </div>
  <section class="p-6 ml-10 mr-10 ">
      <div class="moonlight-section">
        <img
          class="moonlight-image bg-black"
          src="../assets/image1.jpg"
          alt="Picture showcasing the moonlight"
        />

        <div class="moonlight-text pt-2 m-4">
          <h2 class="text-4xl font-bad-script font-bold mb-8">
            Que se passe-t-il avec le caffé moderne ?
          </h2>
          <p class="text-lg">
            Café Moderne est une escale de sérénité au cœur de la nuit. Un havre pour les rêveurs, les éveillés et les passionnés de café, où le parfum intense des grains soigneusement torréfiés s’entrelace à la fraîcheur nocturne. Ici, chaque moment, même le plus tardif, mérite un bon café. Sous les étoiles scintillantes, le café devient plus qu’une boisson — il est un confident, une présence apaisante dans le silence de la nuit
          </p>
          <router-link
            to="/about"
            class="inline-block self-start mt-8 border-2 border-black bg-transparent text-lg text-black hover:bg-black hover:text-white py-2 px-4 rounded font-bad-script font-bold"
          >
            Voir plus...
          </router-link>
        </div>
      </div>
    </section>

    <section
      class="p-8 bg-black opacity-70 flex flex-col items-center"
      id="moon-section"
    >
      <p class="text-2xl text-white text-center italic max-w-lg mx-auto">
        Cafee Moderne se spécialise dans la production du café le plus frais provenant de petites fermes dévouées, offrant une utilisation maximale de l'équipement à café avec le plus haut niveau de qualité du secteur pour une expérience A1.
      </p>
      <img
        class="p-4 w-1/6 h-auto rounded-full"
        src="../assets/imge23.jpg"
        alt="Picture showcasing the moonlight"
      />
    </section>
    <section id="menu-section" class="p-6 bg-gray-800">
      <div class="max-w-md mx-auto">
        <h2
          class="text-4xl text-white font-bold mb-8 flex justify-center font-bad-script"
        >
          Menu
        </h2>
        <div class="mb-8">
          <h3 class="text-2xl text-white font-bold mb-4">Cafés Chauds</h3>
          <ul class="menu-items">
            <li class="menu-item flex justify-between items-center mb-2">
              <span class="item-name text-white">Espresso</span>
              <span class="item-price text-yellow-400">1 500 CFA</span>
            </li>
            <li class="menu-item flex justify-between items-center mb-2">
              <span class="item-name text-white">Café Touareg (avec épices)</span>
              <span class="item-price text-yellow-400">2 000 CFA</span>
            </li>
            <li class="menu-item flex justify-between items-center mb-2">
              <span class="item-name text-white">Café Latté à l’oseille</span>
              <span class="item-price text-yellow-400">2 500 CFA</span>
            </li>
            <li class="menu-item flex justify-between items-center mb-2">
              <span class="item-name text-white">Cappuccino</span>
              <span class="item-price text-yellow-400">2 200 CFA</span>
            </li>
            
          </ul>
        </div>
        <div class="mb-8">
          <h3 class="text-2xl text-white font-bold mb-4">Cafés Glacés</h3>
          <ul class="menu-items">
            <li class="menu-item flex justify-between items-center mb-2">
              <span class="item-name text-white">Iced Latte</span>
              <span class="item-price text-yellow-400">3 000 CFA</span>
            </li>
            <li class="menu-item flex justify-between items-center mb-2">
              <span class="item-name text-white">Bissap Cold Brew</span>
              <span class="item-price text-yellow-400">3 500 CFA</span>
            </li>
            <li class="menu-item flex justify-between items-center mb-2">
              <span class="item-name text-white">Mocha Frappe</span>
              <span class="item-price text-yellow-400">3 800 CFA</span>
            </li>
            
          </ul>
        </div>
        <div class="mb-8">
          <h3 class="text-2xl text-white font-bold mb-4">Gourmandises</h3>
          <ul class="menu-items">
            <li class="menu-item flex justify-between items-center mb-2">
              <span class="item-name text-white">Puff-Puff Maison</span>
              <span class="item-price text-yellow-400">1 800 CFA</span>
            </li>
            <li class="menu-item flex justify-between items-center mb-2">
              <span class="item-name text-white">Akassa & Sauce Poisson</span>
              <span class="item-price text-yellow-400">2 200 CFA</span>
            </li>
            <li class="menu-item flex justify-between items-center mb-2">
              <span class="item-name text-white">Avocado Toast</span>
              <span class="item-price text-yellow-400">2 000 CFA</span>
            </li>
            <li class="menu-item flex justify-between items-center">
              <span class="item-name text-white">Gâteau de Manioc</span>
              <span class="item-price text-yellow-400">1 700 CFA</span>
            </li>
          </ul>
        </div>
       
      </div>
      <div class="flex justify-center pt-4">
        <router-link
          to="/menu"
          class="mb-4 border-2 border-white bg-transparent text-lg text-white hover:bg-white hover:text-black py-2 px-4 rounded font-bad-script font-bold"
        >
        Découvrir tout le menu
        </router-link>
      </div>
    </section>
    <section class="p-6 bg-gray-100">
      <div class="max-w-md mx-auto">
        <h2
          class="text-4xl text-black font-bold mb-6 flex justify-center font-bad-script"
        >
          Témoignage
        </h2>

        <transition name="slide-fade" mode="out-in">
          <div
            v-if="currentReview"
            :key="currentReviewIndex"
            class="review-content tracking-wide"
          >
            <p class="text-black text-lg mb-4 font-poppins">
              {{ currentReview.content }}
            </p>
            <p class="text-black font-poppins">— {{ currentReview.author }}</p>
          </div>
        </transition>

        <div class="controls">
          <button class="control-arrow" @click="previousReview">&#8249;</button>
          <button class="control-arrow" @click="nextReview">&#8250;</button>
        </div>
      </div>
    </section>
</template>

<style scoped>
.imge{
background-image: url('../assets/close-up-delicious-coffee-cup.jpg');
background-size: cover;
background-repeat: no-repeat;
background-blend-mode: multiply;


}

.slide-fade-enter-active {
  transition: all 0.4s ease;
}
.slide-fade-leave-active {
  transition: all 0.2s cubic-bezier(1, 0.5, 0.8, 1);
}
.slide-fade-enter,
.slide-fade-leave-to {
  transform: translateX(25px);
  opacity: 0;
}
.controls {
  display: flex;
  justify-content: center;
  margin-top: 10px;
}

.control-arrow {
  background-color: transparent;
  border: none;
  color: rgb(26, 26, 26);
  font-size: 2rem;
  cursor: pointer;
  margin: 0 10px;
}

.control-arrow:hover {
  opacity: 0.8;
}
@keyframes scaleInOut {
  0% {
    transform: scale(1);
    opacity: 0.6;
  }

  50% {
    transform: scale(0.97);
    opacity: 0.8;
  }

  100% {
    transform: scale(1);
    opacity: 1;
  }
}

.fade-enter-active,
.fade-leave-active {
  animation: scaleInOut 0.5s ease-in-out forwards;
}
.fade-enter,
.fade-leave-to {
  opacity: 1;
  transform: scale(0.9);
}
.coffee-item img {
  width: 100%;
  height: auto;
  max-width: 200px;
  object-fit: cover;
}

.text-shadow {
  text-shadow: 2px 2px 3px rgba(0, 0, 0, 0.7);
}

.location-image {
  max-width: 70%;
  height: auto;
}

.moonlight-section {
  display: flex;
  align-items: flex-start; 
}

.moonlight-image {
  width: 100%;
  max-height: 300px; 
  flex: 1 1 25%; 
}

.moonlight-text {
  flex: 1 1 60%; 
  display: flex;
  flex-direction: column;
  justify-content: space-between;
}

button {
  align-self: flex-start; 
}

.arrow-button {
  font-size: 2rem; 
}
#loader {
  position: fixed;
  top: 0;
  right: 0;
  bottom: 0;
  left: 0;
  background-color: black;
  z-index: 9999;
  display: flex;
  justify-content: center;
  align-items: center;
  opacity: 1;
}

#welcomeMessage {
  text-align: center;
  color: white;
  font-size: 6em;
}

#welcomeTo,
#moonlightCoffee {
  opacity: 0;
  transition: all 0.3s ease;
}

.loader-hidden {
  display: none;
}

@media (max-width: 640px) {
  .moonlight-section {
    flex-direction: column;
  }

  .moonlight-image {
    order: -1;
    max-width: 100%;
    height: auto;
    max-height: unset; 
  }

  .moonlight-text,
  .moonlight-image {
    flex: 1 1 auto; 
  }

  #welcomeMessage {
    font-size: 4em;
  }
}
</style>