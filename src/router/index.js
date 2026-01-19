import { createRouter, createWebHistory } from 'vue-router'
import Home from '../pages/Home.vue'
import Explore from '../pages/Explore.vue'
import Concerts from '../pages/Concerts.vue'
import MyFun from '../pages/MyFun.vue'
import EventDetail from '../pages/EventDetail.vue'

const routes = [
  {
    path: '/',
    name: 'Home',
    component: Home
  },
  {
    path: '/explore',
    name: 'Explore',
    component: Explore
  },
  {
    path: '/concerts',
    name: 'Concerts',
    component: Concerts
  },
  {
    path: '/my-fun',
    name: 'MyFun',
    component: MyFun
  },
  {
    path: '/event/:id',
    name: 'EventDetail',
    component: EventDetail
  },
  {
    path: '/event/:id/tickets',
    name: 'TicketSelection',
    component: () => import('../pages/TicketSelection.vue')
  },
  {
    path: '/event/:id/checkout',
    name: 'Checkout',
    component: () => import('../pages/Checkout.vue')
  },
  {
    path: '/event/:id/success',
    name: 'CheckoutSuccess',
    component: () => import('../pages/CheckoutSuccess.vue')
  },
  {
    path: '/event-creator/register',
    name: 'EventCreatorRegister',
    component: () => import('../pages/EventCreatorRegister.vue')
  },
  {
    path: '/event-creator/login',
    name: 'EventCreatorLogin',
    component: () => import('../pages/EventCreatorLogin.vue')
  }
]

const router = createRouter({
  history: createWebHistory(),
  routes
})

export default router
