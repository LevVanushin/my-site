<template>
  <div class="app" :class="{ loaded }">
    <!-- Page-load curtain -->
    <Transition name="curtain">
      <div v-if="!loaded" class="loader">
        <span class="loader-name">Lev</span>
        <div class="loader-bar"><div class="loader-bar-fill"></div></div>
      </div>
    </Transition>

    <AppHeader />

    <router-view v-slot="{ Component }">
      <Transition name="fade" mode="out-in">
        <component :is="Component" />
      </Transition>
    </router-view>

    <AppFooter />
  </div>
</template>

<script setup>
import { ref, onMounted } from 'vue'
import AppHeader from './components/AppHeader.vue'
import AppFooter from './components/AppFooter.vue'

const loaded = ref(false)

onMounted(() => {
  setTimeout(() => { loaded.value = true }, 1400)
})
</script>

<style scoped>
.app {
  min-height: 100vh;
  display: flex;
  flex-direction: column;
}

/* ── Loader curtain ──────────────────────────────────────── */
.loader {
  position: fixed;
  inset: 0;
  z-index: 9999;
  background: var(--bg);
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: 24px;
}

.loader-name {
  font-family: var(--font-display);
  font-size: clamp(3rem, 10vw, 7rem);
  font-weight: 700;
  color: var(--accent);
  letter-spacing: 0.1em;
  animation: flicker 1.2s ease forwards;
}

@keyframes flicker {
  0%   { opacity: 0; transform: scale(0.9); }
  40%  { opacity: 1; transform: scale(1.04); }
  70%  { opacity: 0.7; transform: scale(0.98); }
  100% { opacity: 1; transform: scale(1); }
}

.loader-bar {
  width: 160px;
  height: 2px;
  background: rgba(245, 200, 66, 0.15);
  border-radius: 2px;
  overflow: hidden;
}

.loader-bar-fill {
  height: 100%;
  background: var(--accent);
  border-radius: 2px;
  animation: fill 1.2s ease forwards;
}

@keyframes fill {
  from { width: 0; }
  to   { width: 100%; }
}

/* Curtain exit */
.curtain-leave-active {
  transition: opacity 0.5s ease, transform 0.5s ease;
}
.curtain-leave-to {
  opacity: 0;
  transform: translateY(-20px);
}

.fade-enter-active,
.fade-leave-active {
  transition: opacity 0.3s ease;
}
.fade-enter-from,
.fade-leave-to {
  opacity: 0;
}
</style>