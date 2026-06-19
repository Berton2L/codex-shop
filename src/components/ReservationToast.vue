<template>
  <div class="reservation-toast" :class="{ show: visible }">
    <span>✓</span>
    <span>预订已提交，我们将尽快与您确认</span>
  </div>
</template>

<script setup>
defineProps({
  visible: Boolean
})
</script>
