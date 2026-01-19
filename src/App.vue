<template>
  <div class="app-layout">
    <Loading />
    <Header />
    <router-view />
    <EmailSignupFooter v-if="showFooter" />
    <BottomFooter v-if="showFooter" />
  </div>
</template>

<script setup>
import { computed } from 'vue'
import { useRoute } from 'vue-router'
import Header from './components/Header.vue'
import EmailSignupFooter from './components/EmailSignupFooter.vue'
import BottomFooter from './components/BottomFooter.vue'
import Loading from './components/Loading.vue'

const route = useRoute()

const showFooter = computed(() => {
  const noFooterPages = ['TicketSelection', 'Checkout', 'CheckoutSuccess', 'EventCreatorRegister', 'EventCreatorLogin']
  return !noFooterPages.includes(route.name || '')
})
</script>
