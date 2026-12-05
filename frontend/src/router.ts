import { createRouter, createWebHistory, type RouteRecordRaw } from "vue-router";
import Home from "./views/Home.vue";
import { basePath } from "./lib/runtime-config";

const routes: RouteRecordRaw[] = [
  { path: "/", name: "home", component: Home },
  { path: "/create", name: "create", component: () => import("./views/Clip.vue") },
  { path: "/clip", redirect: "/create" },
  { path: "/rooms/:roomID?", name: "rooms", component: () => import("./views/Rooms.vue") },
];

export default createRouter({
  history: createWebHistory(basePath),
  routes,
});
