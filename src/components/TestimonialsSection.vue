<template>
  <section class="section testimonials">
    <div class="container">
      <div class="section-header">
        <span class="section-tag">食客心声</span>
        <h2>他们这样说</h2>
        <div class="divider">
          <span class="divider-leaf">猸</span>
        </div>
      </div>
      <div class="testimonials-grid">
        <div class="testimonial-card" v-for="(t, i) in testimonials" :key="i">
          <div class="testimonial-stars">★★★★★</div>
          <p>{{ t.text }}</p>
          <div class="testimonial-author">
            <div class="author-avatar" :style="{ background: t.color }">{{ t.initial }}</div>
            <div>
              <strong>{{ t.name }}</strong>
              <span>{{ t.title }}</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>

<script setup>
const testimonials = [
  {
    text: '一次惊艳的山野味觉之旅。松茸炖鸡的鲜度让人难忘，仿佛能闻到雨后的森林气息。',
    name: '陈逸',
    title: '美食评论家',
    color: '#C4A265',
    initial: '陈'
  },
  {
    text: '环境与食物的完美融合。每道菜都像一幅山水画，入口更是惊喜。煲仔饭的锅巴是点睛之笔。',
    name: '林悦',
    title: '生活方式博主',
    color: '#8B4513',
    initial: '林'
  },
  {
    text: '食材的品质无可挑剔。茶油春笋让我想起了小时候外婆做的味道，朴实却有温度。',
    name: '张明远',
    title: '回头客',
    color: '#2C1810',
    initial: '张'
  }
]
</script>
