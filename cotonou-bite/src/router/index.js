import Acceuil from "@/views/Acceuil.vue";
import Apropos from "@/views/Apropos.vue";
import Menu from "@/views/Menu.vue";
import Reservation from "@/views/Reservation.vue";
import { createRouter, createWebHistory } from "vue-router";

const routes = [
    {
        path: "/",
        name:"Acceuil",
        component: Acceuil,
    },
    {
        path: "/menu",
        name:"Menu",
        component: Menu,
    },
    {
        path: "/a-propos",
        name:"A-Propos",
        component: Apropos,
    },
    {
        path: "/reservation",
        name:"Reservation",
        component: Reservation,
    },
];

const router = createRouter({
    history: createWebHistory(), // utilise l'historique HTML5
    routes
  })


export default router;