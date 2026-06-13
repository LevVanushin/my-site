import { createRouter, createWebHistory } from 'vue-router'
import HomeView from '../components/HomeView.vue'
import AboutView from '../components/AboutView.vue'
import ProjectsView from '../components/ProjectsView.vue'
import ServicesView from '../components/ServicesView.vue'
import ResumeView from '../components/ResumeView.vue'

const routes = [
  {
    path: '/',
    name: 'Home',
    component: HomeView
  },
  {
    path: '/about',
    name: 'About',
    component: AboutView
  },
  {
    path: '/projects',
    name: 'Projects',
    component: ProjectsView
  },
  {
    path: '/services',
    name: 'Services',
    component: ServicesView
  },
  {
    path: '/resume',
    name: 'Resume',
    component: ResumeView
  }
]

const router = createRouter({
  history: createWebHistory(),
  routes
})

export default router