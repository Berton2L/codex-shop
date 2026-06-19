<template>
  <NavBar
    :is-scrolled="isScrolled"
    :active-section="activeSection"
    :mobile-menu-open="mobileMenuOpen"
    @toggle-menu="toggleMobileMenu"
    @close-menu="closeMobileMenu"
  />
  <HeroSection />
  <AboutSection />
  <MenuSection />
  <TestimonialsSection />
  <GallerySection />
  <ReservationSection />
  <FooterSection />
</template>

<script setup>
import { useScrollNav } from './composables/useScrollNav'
import { useReveal } from './composables/useReveal'

import NavBar from './components/NavBar.vue'
import HeroSection from './components/HeroSection.vue'
import AboutSection from './components/AboutSection.vue'
import MenuSection from './components/MenuSection.vue'
import TestimonialsSection from './components/TestimonialsSection.vue'
import GallerySection from './components/GallerySection.vue'
import ReservationSection from './components/ReservationSection.vue'
import FooterSection from './components/FooterSection.vue'

const {
  isScrolled,
  activeSection,
  mobileMenuOpen,
  toggleMobileMenu,
  closeMobileMenu
} = useScrollNav()

useReveal()
</script>
