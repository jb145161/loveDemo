import { createRouter, createWebHashHistory } from 'vue-router';
import Home from '../views/Home.vue';
import Album from '../views/Album.vue';
import Game from '../views/Game.vue';
import Diary from '../views/Diary.vue';
import Settings from '../views/Settings.vue';

const routes = [
  {
    path: '/',
    name: 'Home',
    component: Home
  },
  {
    path: '/album',
    name: 'Album',
    component: Album
  },
  {
    path: '/game',
    name: 'Game',
    component: Game
  },
  {
    path: '/diary',
    name: 'Diary',
    component: Diary
  },
  {
    path: '/settings',
    name: 'Settings',
    component: Settings
  }
];

const router = createRouter({
  history: createWebHashHistory(),
  routes
});

export default router;