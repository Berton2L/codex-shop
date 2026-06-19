import { ref, onMounted, onUnmounted } from 'vue'

export function useScrollNav() {
  const isScrolled = ref(false)
  const activeSection = ref('hero')
  const mobileMenuOpen = ref(false)
  const sectionIds = ['hero', 'about', 'menu', 'testimonials', 'gallery', 'reservation']

  let scrollListener = null
  let observer = null

  function toggleMobileMenu() {
    mobileMenuOpen.value = !mobileMenuOpen.value
  }

  function closeMobileMenu() {
    mobileMenuOpen.value = false
  }

  function handleEscape(e) {
    if (e.key === 'Escape' && mobileMenuOpen.value) {
      closeMobileMenu()
    }
  }

  onMounted(() => {
    scrollListener = () => {
      isScrolled.value = window.scrollY > 60
    }
    window.addEventListener('scroll', scrollListener, { passive: true })
    scrollListener()

    observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            activeSection.value = entry.target.id
          }
        })
      },
      { rootMargin: '-120px 0px -40% 0px' }
    )

    sectionIds.forEach((id) => {
      const el = document.getElementById(id)
      if (el) observer.observe(el)
    })

    document.addEventListener('keydown', handleEscape)
  })

  onUnmounted(() => {
    if (scrollListener) window.removeEventListener('scroll', scrollListener)
    if (observer) observer.disconnect()
    document.removeEventListener('keydown', handleEscape)
  })

  return {
    isScrolled,
    activeSection,
    mobileMenuOpen,
    toggleMobileMenu,
    closeMobileMenu
  }
}
