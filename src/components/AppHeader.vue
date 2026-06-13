<script setup>
import { ref, onMounted, onUnmounted } from 'vue'

// Объявляем до использования
const links = [
  { name: 'Home', label: 'Home', to: '/' },
  { name: 'About', label: 'About', to: '/about' },
  { name: 'Projects', label: 'Projects', to: '/projects' },
  { name: 'Services', label: 'Services', to: '/services' },
  { name: 'Resume', label: 'Resume', to: '/resume' },
]

const menuOpen = ref(false)
const scrolled = ref(false)

const toggleMenu = () => { menuOpen.value = !menuOpen.value }
const closeMenu = () => { menuOpen.value = false }
const toggleTheme = () => { 
  console.log('Theme toggle - implement your logic')
}

const onScroll = () => { 
  scrolled.value = window.scrollY > 40 
}

onMounted(() => {
  window.addEventListener('scroll', onScroll)
  // Проверка
  console.log('Links loaded:', links)
})

onUnmounted(() => {
  window.removeEventListener('scroll', onScroll)
})
</script>