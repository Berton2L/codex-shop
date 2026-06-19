<template>
  <section class="section gallery" id="gallery">
    <div class="container">
      <div class="section-header">
        <span class="section-tag">餐厅雅境</span>
        <h2>食在山水间</h2>
        <div class="divider">
          <span class="divider-leaf">🎇</span>
        </div>
      </div>
    </div>
    <div class="gallery-grid">
      <div class="gallery-item gallery-item-large" v-for="item in galleryItems.slice(0, 1)" :key="item.label">
        <img :src="item.image" :alt="item.label" loading="lazy">
        <div class="gallery-overlay"><span>{{ item.label }}</span></div>
      </div>
      <div class="gallery-item" v-for="item in galleryItems.slice(1)" :key="item.label">
        <img :src="item.image" :alt="item.label" loading="lazy">
        <div class="gallery-overlay"><span>{{ item.label }}</span></div>
      </div>
    </div>
  </section>
</template>

<script setup>
const galleryItems = [
  { image: 'https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?w=800&q=80', label: '主厅 · 禅意空间' },
  { image: 'https://images.unsplash.com/photo-1559339352-11d035aa65de?w=600&q=80', label: '雅间 · 听竹' },
  { image: 'https://images.unsplash.com/photo-1414235077428-338989a2e8c0?w=600&q=80', label: '明厨 · 匠心可见' },
  { image: 'https://images.unsplash.com/photo-1559329007-40df8a9345d8?w=600&q=80', label: '茶阁 · 品茗候餐' },
  { image: 'https://images.unsplash.com/photo-1466978913421-dad2ebd01d17?w=600&q=80', label: '庭院 · 露天雅座' }
]
</script>
