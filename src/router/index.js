import { createRouter, createWebHistory } from 'vue-router';
import Login from '../pages/Login.vue';
import Dashboard from '../pages/Dashboard.vue';
import ProjectList from '../pages/ProjectList.vue';
import ProjectDetails from '../pages/ProjectDetails.vue';
import TaskBoard from '../pages/TaskBoard.vue';
import Register from "../pages/Register.vue"

const routes = [
  { path: '/', redirect: '/login' },
  { path: '/login', component: Login },
  { path: '/dashboard', component: Dashboard },
  { path: '/projects', component: ProjectList },
  { path: '/projects/:id', component: ProjectDetails },
  { path: '/tasks/:projectId', component: TaskBoard },
  { path: "/register", component: Register }
];

const router = createRouter({
  history: createWebHistory(),
  routes
});

export default router;