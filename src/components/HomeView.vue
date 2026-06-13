<template>
  <main class="home">

    <!-- ── Cursor glow ─────────────────────────────────── -->
    <div class="cursor-glow" :style="glowStyle"></div>

    <!-- ── Hero ───────────────────────────────────────── -->
    <section class="hero">
      <div class="hero-inner">

        <!-- Avatar placeholder -->
        <div class="hero-avatar reveal">
          <div class="avatar-ring"></div>
          <div class="avatar-circle">
            <svg width="80" height="80" viewBox="0 0 80 80" fill="none">
              <circle cx="40" cy="32" r="18" fill="var(--accent)" fill-opacity="0.2" stroke="var(--accent)" stroke-width="1.5"/>
              <ellipse cx="40" cy="68" rx="28" ry="18" fill="var(--accent)" fill-opacity="0.15" stroke="var(--accent)" stroke-width="1.5"/>
            </svg>
          </div>
        </div>

        <!-- Text block -->
        <div class="hero-text">
          <p class="hero-eyebrow reveal">Front-End Developer</p>

          <h1 class="hero-name reveal reveal-delay-1">
            <span class="name-line">Lev</span>
            <span class="name-line accent-word">Vanushin</span>
          </h1>

          <p class="hero-desc reveal reveal-delay-2">
            Passionate about building adaptive, interactive web experiences.
            Skilled in <strong>JavaScript, HTML, CSS, Sass, Node.js</strong> and modern tooling.
            I turn ideas into fast, polished products.
          </p>

          <div class="hero-cta reveal reveal-delay-3">
            <RouterLink to="/about" class="btn btn-filled">Get in Touch</RouterLink>
            <RouterLink to="/projects" class="btn">View Projects</RouterLink>
          </div>

          <!-- Tech stack pills -->
          <div class="hero-stack reveal reveal-delay-4">
            <span v-for="tech in stack" :key="tech" class="pill">{{ tech }}</span>
          </div>
        </div>
      </div>

      <!-- Scroll indicator -->
      <div class="scroll-hint reveal">
        <span>Scroll</span>
        <div class="scroll-line"></div>
      </div>
    </section>

    <!-- ── Stats strip ─────────────────────────────────── -->
    <section class="stats">
      <div class="stats-inner">
        <div v-for="stat in stats" :key="stat.label" class="stat-card reveal">
          <span class="stat-num">{{ stat.num }}</span>
          <span class="stat-label">{{ stat.label }}</span>
        </div>
      </div>
    </section>

    <!-- ── Quick preview cards ─────────────────────────── -->
    <section class="quick-nav section">
      <div class="caption reveal">
        <h1>What I Offer</h1>
        <p>A quick overview</p>
        <div class="accent-line"></div>
      </div>

      <div class="qn-grid">
        <RouterLink
          v-for="(card, i) in quickCards"
          :key="card.title"
          :to="card.to"
          class="qn-card reveal"
          :class="`reveal-delay-${i + 1}`"
        >
          <div class="qn-icon" v-html="card.icon"></div>
          <h2>{{ card.title }}</h2>
          <p>{{ card.desc }}</p>
          <span class="qn-arrow">→</span>
        </RouterLink>
      </div>
    </section>

  </main>
</template>

<script setup>
import { ref, onMounted, onUnmounted } from 'vue'
import { useReveal } from '../useReveal.js'
useReveal()

const stack = ['JavaScript', 'Vue.js', 'HTML', 'CSS / Sass', 'Node.js', 'Git', 'Figma']

const stats = [
  { num: '3+',  label: 'Years Experience' },
  { num: '3', label: 'Projects Done' },
  { num: '5 kyu', label: 'Codewars level' },
  { num: '∞',   label: 'Cups of Coffee' },

]

const quickCards = [
  {
    title: 'About Me',
    desc:  'Learn my story, values, and what drives me as a developer.',
    to:    '/about',  
    icon:  `<svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5"><circle cx="12" cy="8" r="4"/><path d="M4 20c0-4 3.6-7 8-7s8 3 8 7"/></svg>`,
  },
  {
    title: 'Projects',
    desc:  "A showcase of real-world apps I've built from scratch.'",
    to:    '/projects',
    icon:  `<svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5"><rect x="3" y="3" width="7" height="7" rx="1"/><rect x="14" y="3" width="7" height="7" rx="1"/><rect x="14" y="14" width="7" height="7" rx="1"/><rect x="3" y="14" width="7" height="7" rx="1"/></svg>`,
  },
  {
    title: 'Services',
    desc:  'From landing pages to Telegram bots — see what I can build for you.',
    to:    '/services',
    icon:  `<svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5"><path d="M12 2L2 7l10 5 10-5-10-5z"/><path d="M2 17l10 5 10-5"/><path d="M2 12l10 5 10-5"/></svg>`,
  },
  {
    title: 'Resume',
    desc:  'My full work history, skills and education in one download.',
    to:    '/resume',
    icon:  `<svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><polyline points="14,2 14,8 20,8"/><line x1="16" y1="13" x2="8" y2="13"/><line x1="16" y1="17" x2="8" y2="17"/><line x1="10" y1="9" x2="8" y2="9"/></svg>`,
  },
]

/* Cursor glow */
const glowStyle = ref({ left: '50%', top: '40%' })
const onMouseMove = (e) => {
  glowStyle.value = { left: `${e.clientX}px`, top: `${e.clientY}px` }
}
onMounted(() => window.addEventListener('mousemove', onMouseMove))
onUnmounted(() => window.removeEventListener('mousemove', onMouseMove))
</script>

<style scoped>
.home { position: relative; overflow: hidden; }

/* ── Cursor glow ───────────────────────────────────────── */
.cursor-glow {
  pointer-events: none;
  position: fixed;
  width: 500px;
  height: 500px;
  border-radius: 50%;
  background: radial-gradient(circle, rgba(245, 200, 66, 0.07) 0%, transparent 70%);
  transform: translate(-50%, -50%);
  transition: left 0.4s ease, top 0.4s ease;
  z-index: 0;
}

/* ── Hero ──────────────────────────────────────────────── */
.hero {
  min-height: calc(100vh - 70px);
  display: flex;
  flex-direction: column;
  justify-content: center;
  padding: 80px clamp(20px, 5vw, 80px);
  max-width: 1200px;
  margin: 0 auto;
  position: relative;
  z-index: 1;
}

.hero-inner {
  display: flex;
  align-items: center;
  gap: 64px;
  flex-wrap: wrap;
}

/* ── Avatar ────────────────────────────────────────────── */
.hero-avatar {
  flex-shrink: 0;
  position: relative;
  width: 200px;
  height: 200px;
}
.avatar-ring {
  position: absolute;
  inset: 0;
  border-radius: 50%;
  border: 2px solid var(--accent);
  opacity: 0.3;
  animation: pulse-ring 3s ease-in-out infinite;
}
.avatar-circle {
  position: absolute;
  inset: 16px;
  border-radius: 50%;
  background: var(--bg-card);
  border: 1px solid var(--border);
  display: flex;
  align-items: center;
  justify-content: center;
}
@keyframes pulse-ring {
  0%, 100% { transform: scale(1);   opacity: 0.3; }
  50%       { transform: scale(1.05); opacity: 0.6; }
}

/* ── Text ──────────────────────────────────────────────── */
.hero-text { flex: 1; min-width: 280px; }

.hero-eyebrow {
  font-family: var(--font-display);
  font-size: 0.8rem;
  letter-spacing: 0.22em;
  text-transform: uppercase;
  color: var(--accent);
  margin-bottom: 16px;
}

.hero-name {
  font-family: var(--font-display);
  font-weight: 700;
  line-height: 1;
  letter-spacing: -0.03em;
  margin-bottom: 24px;
}
.name-line {
  display: block;
  font-size: clamp(3.5rem, 9vw, 7rem);
  color: var(--text);
}
.accent-word {
  color: var(--accent);
}

.hero-desc {
  font-size: 1rem;
  color: var(--text-muted);
  line-height: 1.75;
  max-width: 520px;
  margin-bottom: 36px;
}
.hero-desc strong {
  color: var(--text);
  font-weight: 600;
}

.hero-cta {
  display: flex;
  gap: 16px;
  flex-wrap: wrap;
  margin-bottom: 40px;
}

.hero-stack {
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
}

.pill {
  font-family: var(--font-display);
  font-size: 0.72rem;
  font-weight: 600;
  letter-spacing: 0.08em;
  text-transform: uppercase;
  padding: 5px 14px;
  border: 1px solid var(--border);
  border-radius: 100px;
  color: var(--text-muted);
  transition: border-color var(--transition), color var(--transition);
}
.pill:hover {
  border-color: var(--accent);
  color: var(--accent);
}

/* ── Scroll hint ───────────────────────────────────────── */
.scroll-hint {
  display: flex;
  align-items: center;
  gap: 16px;
  margin-top: 48px;
  color: var(--text-muted);
  font-size: 0.72rem;
  letter-spacing: 0.16em;
  text-transform: uppercase;
  font-family: var(--font-display);
}
.scroll-line {
  width: 60px;
  height: 1px;
  background: var(--text-muted);
  animation: scroll-pulse 2s ease-in-out infinite;
}
@keyframes scroll-pulse {
  0%, 100% { width: 60px; opacity: 0.4; }
  50%       { width: 90px; opacity: 1; }
}

/* ── Stats ─────────────────────────────────────────────── */
.stats {
  background: var(--bg-card);
  border-top: 1px solid var(--border);
  border-bottom: 1px solid var(--border);
}
.stats-inner {
  max-width: 1200px;
  margin: 0 auto;
  padding: 48px clamp(20px, 5vw, 80px);
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(140px, 1fr));
  gap: 32px;
}
.stat-card {
  text-align: center;
}
.stat-num {
  display: block;
  font-family: var(--font-display);
  font-size: clamp(2rem, 5vw, 3rem);
  font-weight: 700;
  color: var(--accent);
  line-height: 1;
  margin-bottom: 8px;
}
.stat-label {
  font-size: 0.78rem;
  color: var(--text-muted);
  letter-spacing: 0.1em;
  text-transform: uppercase;
  font-family: var(--font-display);
}

/* ── Quick nav cards ───────────────────────────────────── */
.qn-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(240px, 1fr));
  gap: 20px;
}
.qn-card {
  display: flex;
  flex-direction: column;
  gap: 12px;
  padding: 28px;
  background: var(--bg-card);
  border: 1px solid var(--border);
  border-radius: var(--radius);
  transition: border-color var(--transition), transform var(--transition), box-shadow var(--transition);
  position: relative;
  overflow: hidden;
}
.qn-card::before {
  content: '';
  position: absolute;
  inset: 0;
  background: linear-gradient(135deg, rgba(245,200,66,0.04) 0%, transparent 60%);
  opacity: 0;
  transition: opacity var(--transition);
}
.qn-card:hover {
  border-color: var(--accent);
  transform: translateY(-4px);
  box-shadow: 0 12px 40px rgba(245,200,66,0.1);
}
.qn-card:hover::before { opacity: 1; }

.qn-icon {
  color: var(--accent);
  width: 44px;
  height: 44px;
  display: flex;
  align-items: center;
  justify-content: center;
  background: rgba(245,200,66,0.08);
  border-radius: var(--radius-sm);
}
.qn-card h2 {
  font-family: var(--font-display);
  font-size: 1.1rem;
  font-weight: 600;
  color: var(--text);
  letter-spacing: 0.02em;
}
.qn-card p {
  font-size: 0.88rem;
  color: var(--text-muted);
  line-height: 1.6;
  flex: 1;
}
.qn-arrow {
  font-size: 1.1rem;
  color: var(--accent);
  transition: transform var(--transition);
}
.qn-card:hover .qn-arrow { transform: translateX(6px); }
</style>