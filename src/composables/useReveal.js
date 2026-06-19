import { onMounted, onUnmounted } from 'vue'

export function useReveal() {
  let observer = null

  onMounted(() => {
    const targets = document.querySelectorAll(
      '.about-grid, .menu-card, .testimonial-card, .philosophy-item, .gallery-item'
    )

    targets.forEach((el) => {
      el.style.opacity = '0'
      el.style.transform = 'translateY(30px)'
      el.style.transition = 'opacity 0.6s ease, transform 0.6s ease'
    })

    document.querySelectorAll('.menu-card').forEach((card, i) => {
      card.style.transitionDelay = i * 0.08 + 's'
    })
    document.querySelectorAll('.testimonial-card').forEach((card, i) => {
      card.style.transitionDelay = i * 0.1 + 's'
    })
    document.querySelectorAll('.philosophy-item').forEach((item, i) => {
      item.style.transitionDelay = i * 0.08 + 's'
    })
    document.querySelectorAll('.gallery-item').forEach((item, i) => {
      item.style.transitionDelay = i * 0.05 + 's'
    })

    observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.style.opacity = '1'
            entry.target.style.transform = 'translateY(0)'
            observer.unobserve(entry.target)
          }
        })
      },
      { threshold: 0.1, rootMargin: '0px 0px -40px 0px' }
    )

    targets.forEach((el) => observer.observe(el))
  })

  onUnmounted(() => {
    if (observer) observer.disconnect()
  })
}
