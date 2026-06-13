<template>
  <header class="header" :class="{ scrolled, 'menu-open': menuOpen }">
    <div class="header-inner">
 
      <!-- Logo -->
      <RouterLink to="/" class="logo" @click="closeMenu">
        <span class="logo-text">Lev</span>
        <span class="logo-dot">.</span>
      </RouterLink>
 
      <!-- Desktop nav -->
      <nav class="nav-desktop">
        <ul>
          <li v-for="link in links" :key="link.name">
            <RouterLink
              :to="link.to"
              class="nav-link"
              :class="{ active: $route.name === link.name }"
            >
              {{ link.label }}
              <span class="nav-underline"></span>
            </RouterLink>
          </li>
        </ul>
      </nav>
 
      <!-- Right actions -->
      <div class="header-actions">
        <RouterLink to="/about" class="btn btn-contact hide-mobile" @click="closeMenu">
          Contact Me
        </RouterLink>
 
        <!-- Dark mode toggle placeholder (sun icon) -->
        <button class="icon-btn sun-btn" aria-label="Toggle theme" @click="toggleTheme">
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
            <circle cx="12" cy="12" r="5"/>
            <line x1="12" y1="1" x2="12" y2="3"/>
            <line x1="12" y1="21" x2="12" y2="23"/>
            <line x1="4.22" y1="4.22" x2="5.64" y2="5.64"/>
            <line x1="18.36" y1="18.36" x2="19.78" y2="19.78"/>
            <line x1="1" y1="12" x2="3" y2="12"/>
            <line x1="21" y1="12" x2="23" y2="12"/>
            <line x1="4.22" y1="19.78" x2="5.64" y2="18.36"/>
            <line x1="18.36" y1="5.64" x2="19.78" y2="4.22"/>
          </svg>
        </button>
 
        <!-- Burger -->
        <button
          class="burger"
          :class="{ open: menuOpen }"
          @click="toggleMenu"
          aria-label="Toggle menu"
        >
          <span></span>
          <span></span>
          <span></span>
        </button>
      </div>
    </div>
 
    <!-- Mobile nav -->
    <Transition name="slide-down">
      <nav v-if="menuOpen" class="nav-mobile">
        <ul>
          <li v-for="(link, i) in links" :key="link.name" :style="{ transitionDelay: `${i * 50}ms` }">
            <RouterLink
              :to="link.to"
              class="mobile-link"
              :class="{ active: $route.name === link.name }"
              @click="closeMenu"
            >
              <span class="mobile-num">0{{ i + 1 }}</span>
              {{ link.label }}
            </RouterLink>
          </li>
          <li>
            <RouterLink to="/about" class="btn btn-filled mobile-cta" @click="closeMenu">
              Contact Me
            </RouterLink>
          </li>
        </ul>
      </nav>
    </Transition>
  </header>
</template>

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

<style scoped>
/* ── Header shell ──────────────────────────────────────── */
.header {
  position: sticky;
  top: 0;
  z-index: 100;
  width: 100%;
  background: rgba(13, 13, 13, 0.6);
  backdrop-filter: blur(16px);
  -webkit-backdrop-filter: blur(16px);
  border-bottom: 1px solid transparent;
  transition: border-color var(--transition), background var(--transition);
}
.header.scrolled {
  border-color: var(--border);
  background: rgba(13, 13, 13, 0.85);
}
 
.header-inner {
  max-width: 1200px;
  margin: 0 auto;
  padding: 0 clamp(20px, 5vw, 80px);
  height: 70px;
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 24px;
}
 
/* ── Logo ──────────────────────────────────────────────── */
.logo {
  font-family: var(--font-display);
  font-size: 1.6rem;
  font-weight: 700;
  letter-spacing: 0.04em;
  color: var(--text);
  transition: color var(--transition);
  flex-shrink: 0;
}
.logo-dot {
  color: var(--accent);
}
.logo:hover { color: var(--accent); }
 
/* ── Desktop nav ───────────────────────────────────────── */
.nav-desktop ul {
  display: flex;
  gap: 36px;
}
 
.nav-link {
  position: relative;
  font-family: var(--font-display);
  font-size: 0.82rem;
  font-weight: 600;
  letter-spacing: 0.1em;
  text-transform: uppercase;
  color: var(--text-muted);
  transition: color var(--transition);
  padding: 4px 0;
}
.nav-link:hover,
.nav-link.active {
  color: var(--text);
}
 
.nav-underline {
  position: absolute;
  bottom: -2px;
  left: 0;
  width: 0;
  height: 2px;
  background: var(--accent);
  border-radius: 1px;
  transition: width var(--transition);
}
.nav-link:hover .nav-underline,
.nav-link.active .nav-underline {
  width: 100%;
}
 
/* ── Header actions ────────────────────────────────────── */
.header-actions {
  display: flex;
  align-items: center;
  gap: 16px;
}
 
.btn-contact {
  font-size: 0.75rem;
  padding: 9px 20px;
}
 
.icon-btn {
  width: 38px;
  height: 38px;
  border: 1px solid var(--border);
  border-radius: 50%;
  background: transparent;
  color: var(--text-muted);
  cursor: pointer;
  display: flex;
  align-items: center;
  justify-content: center;
  transition: border-color var(--transition), color var(--transition), transform var(--transition);
}
.icon-btn:hover {
  color: var(--accent);
  border-color: var(--accent);
  transform: rotate(30deg);
}
 
/* ── Burger ────────────────────────────────────────────── */
.burger {
  display: none;
  flex-direction: column;
  justify-content: center;
  gap: 5px;
  width: 38px;
  height: 38px;
  background: transparent;
  border: none;
  cursor: pointer;
  padding: 4px;
}
.burger span {
  display: block;
  height: 2px;
  background: var(--text);
  border-radius: 2px;
  transition: transform 0.3s ease, opacity 0.3s ease, width 0.3s ease;
  transform-origin: center;
}
.burger span:nth-child(2) { width: 70%; }
.burger.open span:nth-child(1) { transform: translateY(7px) rotate(45deg); }
.burger.open span:nth-child(2) { opacity: 0; width: 0; }
.burger.open span:nth-child(3) { transform: translateY(-7px) rotate(-45deg); }
 
/* ── Mobile nav ────────────────────────────────────────── */
.nav-mobile {
  border-top: 1px solid var(--border);
  background: rgba(13, 13, 13, 0.97);
  backdrop-filter: blur(20px);
  padding: 24px clamp(20px, 5vw, 80px) 32px;
}
.nav-mobile ul {
  display: flex;
  flex-direction: column;
  gap: 8px;
}
.mobile-link {
  display: flex;
  align-items: center;
  gap: 16px;
  font-family: var(--font-display);
  font-size: 1.4rem;
  font-weight: 600;
  letter-spacing: 0.04em;
  color: var(--text-muted);
  padding: 12px 0;
  border-bottom: 1px solid var(--border);
  transition: color var(--transition), padding-left var(--transition);
}
.mobile-link:hover,
.mobile-link.active {
  color: var(--accent);
  padding-left: 8px;
}
.mobile-num {
  font-size: 0.7rem;
  color: var(--accent);
  letter-spacing: 0.1em;
  min-width: 24px;
}
.mobile-cta {
  margin-top: 16px;
  width: 100%;
  justify-content: center;
}
 
/* Slide transition */
.slide-down-enter-active { transition: all 0.35s cubic-bezier(0.4, 0, 0.2, 1); }
.slide-down-leave-active { transition: all 0.25s cubic-bezier(0.4, 0, 0.2, 1); }
.slide-down-enter-from  { opacity: 0; transform: translateY(-12px); }
.slide-down-leave-to    { opacity: 0; transform: translateY(-12px); }
 
/* ── Responsive ────────────────────────────────────────── */
@media (max-width: 768px) {
  .nav-desktop { display: none; }
  .hide-mobile { display: none; }
  .burger { display: flex; }
}
 
@media (min-width: 769px) {
  .nav-mobile { display: none !important; }
}
</style>