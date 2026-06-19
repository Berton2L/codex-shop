<template>
  <section class="hero" id="hero" @mousemove="onMouseMove" @mouseleave="onMouseLeave">
    <div class="hero-overlay"></div>
    <div class="hero-bg" ref="heroBgRef"></div>
    <div class="container hero-content">
      <div class="hero-text">
        <span class="hero-badge">· 自山野而来 ·</span>
        <h1>山肴</h1>
        <p class="hero-subtitle">山中至味 · 时令珍馐</p>
        <p class="hero-desc">以山为本，以时为序。每一道菜，都是山野与节气的对话。</p>
        <div class="hero-actions">
          <a href="#reservation" class="btn btn-primary">预约席位</a>
          <a href="#menu" class="btn btn-outline">探索菜单</a>
        </div>
      </div>
    </div>
    <div class="hero-scroll">
      <span>向下探索</span>
      <div class="scroll-arrow"></div>
    </div>
  </section>
</template>

<script setup>
import { ref } from 'vue'

const heroBgRef = ref(null)

function onMouseMove(e) {
  if (!heroBgRef.value) return
  const x = ((e.clientX / window.innerWidth) - 0.5) * 6
  const y = ((e.clientY / window.innerHeight) - 0.5) * 6
  heroBgRef.value.style.transform = "scale(1.08) translate(" + x + "px, " + y + "px)"
}

function onMouseLeave() {
  if (!heroBgRef.value) return
  heroBgRef.value.style.transform = "scale(1.08)"
}
</script>
