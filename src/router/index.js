import { createRouter, createWebHistory } from 'vue-router'
import Home from '../views/Home.vue'
import ProgramDetail from '../views/ProgramDetail.vue'
import Gallery from '../views/Gallery.vue'
import Contact from '../views/Contact.vue'
import Programs from '../views/Programs.vue'

const routes = [
  {
    path: '/',
    name: 'Home',
    component: Home
  },
  {
    path: '/program/:id',
    name: 'ProgramDetail',
    component: ProgramDetail,
    props: true
  },
  {
    path: '/programs',
    name: 'Programs',
    component: Programs,
    props: true
  },
  {
    path: '/gallery',
    name: 'Gallery',
    component: Gallery,
    props: true
  },
  {
    path: '/contact',
    name: 'Contact',
    component: Contact
  }
]

const router = createRouter({
  history: createWebHistory(),
  routes,
  scrollBehavior(to, from, savedPosition) {
    // If there's a saved position (e.g., browser back/forward), use it
    if (savedPosition) {
      return savedPosition
    }
    // Otherwise, scroll to top
    return { top: 0, behavior: 'smooth' }
  }
})

export default router
