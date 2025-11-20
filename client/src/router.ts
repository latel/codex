import { createRouter, createWebHistory } from 'vue-router';
import DashboardPage from './views/DashboardPage.vue';

const router = createRouter({
  history: createWebHistory(),
  routes: [
    { path: '/', name: 'home', component: DashboardPage },
    { path: '/projects/:projectId?/reports/:reportId?', name: 'project', component: DashboardPage, props: true },
  ],
});

export default router;
