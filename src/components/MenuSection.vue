<template>
  <section class="section menu" id="menu">
    <div class="container">
      <div class="section-header">
        <span class="section-tag">招牌菜品</span>
        <h2>山中至味</h2>
        <div class="divider">
          <span class="divider-leaf">🍅</span>
        </div>
      </div>
      <div class="menu-grid">
        <div class="menu-card" v-for="item in menuItems" :key="item.name">
          <div class="menu-card-image">
            <img :src="item.image" :alt="item.name" loading="lazy">
          </div>
          <div class="menu-card-body">
            <div class="menu-card-header">
              <h3>{{ item.name }}</h3>
              <span class="menu-price">¥{{ item.price }}</span>
            </div>
            <p>{{ item.desc }}</p>
            <span class="menu-season">{{ item.season }}</span>
          </div>
        </div>
      </div>
      <div class="menu-cta">
        <a href="#" class="btn btn-primary">查看完整菜单</a>
      </div>
    </div>
  </section>
</template>

<script setup>
const menuItems = [
  {
    name: '松茸炖山鸡',
    price: 268,
    image: 'https://images.unsplash.com/photo-1547592166-23ac45744acd?w=600&q=80',
    desc: '云南野生松茸配以散养山鸡，文火慢炖六小时，汤清味醇',
    season: '夏秋限定'
  },
  {
    name: '山茶油焖春笋',
    price: 128,
    image: 'https://images.unsplash.com/photo-1555939594-58d7cb561ad1?w=600&q=80',
    desc: '清明前后现挖春笋，以武夷山茶油焖制，外脆里嫩，满口清香',
    season: '春季限定'
  },
  {
    name: '石板雪花牛肉',
    price: 388,
    image: 'https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?w=600&q=80',
    desc: '澳洲M7和牛在滚烫火山石上瞬间锁汁，佐以山椒海盐',
    season: '每日限量'
  },
  {
    name: '野生菌菌煲',
    price: 198,
    image: 'https://images.unsplash.com/photo-1563379926898-05f4575a45d8?w=600&q=80',
    desc: '五种时令野生菌汇聚一煲，山泉为底，鲜掉眉毛',
    season: '夏秋限定'
  },
  {
    name: '山笋腊味煲仔饭',
    price: 88,
    image: 'https://images.unsplash.com/photo-1567620905732-2d1ec7ab7445?w=600&q=80',
    desc: '高山笋干配以农家腊肉，瓦煲生煸，锅巴金黄焦脆',
    season: '四季供应'
  },
  {
    name: '山野时蔬沙拉',
    price: 68,
    image: 'https://images.unsplash.com/photo-1540189549336-e6e99c3679fe?w=600&q=80',
    desc: '当日采摘的山野蔬菜，配以野柚醋汁，清爽解腻',
    season: '四季供应'
  }
]
</script>
