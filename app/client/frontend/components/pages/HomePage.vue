<script setup>
import HeroSearch from '../HeroSearch.vue'
import HotDeals from '../HotDeals.vue'
import Destinations from '../Destinations.vue'
import Features from '../Features.vue'
import Testimonials from '../Testimonials.vue'
</script>

<template>
  <HeroSearch />
  <HotDeals />
  <Destinations :limit="6" :show-filters="false" />
  <Features />
  <Testimonials />
</template>
