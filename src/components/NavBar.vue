<template>
  <nav class="navbar" id="navbar" :class="{ scrolled: isScrolled }">
    <div class="container nav-container">
      <a href="#" class="nav-logo">
        <span class="logo-icon">𠮟</span>
        <span class="logo-text">山肴</span>
      </a>
      <ul class="nav-links" :class="{ open: mobileMenuOpen }" @click="closeMenu">
        <li><a href="#hero" :class="{ active: activeSection === 'hero' }">首页</a></li>
        <li><a href="#about" :class="{ active: activeSection === 'about' }">故事</a></li>
        <li><a href="#menu" :class="{ active: activeSection === 'menu' }">招牌</a></li>
        <li><a href="#gallery" :class="{ active: activeSection === 'gallery' }">雅境</a></li>
        <li><a href="#reservation" :class="{ active: activeSection === 'reservation' }">预订</a></li>
      </ul>
      <button
        class="nav-toggle"
        :class="{ open: mobileMenuOpen }"
        aria-label="菜单"
        @click.stop="toggleMenu"
      >
        <span></span>
        <span></span>
        <span></span>
      </button>
    </div>
  </nav>
</template>

<script setup>
defineProps({
  isScrolled: Boolean,
  activeSection: String,
  mobileMenuOpen: Boolean
})

const emit = defineEmits(['toggleMenu', 'closeMenu'])
function toggleMenu() { emit('toggleMenu') }
function closeMenu() { emit('closeMenu') }
</script>
