<template>
  <main>
    <section class="section">
      <div class="caption reveal">
        <h1>Projects</h1>
        <p>Things I've built</p>
        <div class="accent-line"></div>
      </div>

      <!-- Filter tabs -->
      <div class="filters reveal reveal-delay-1">
        <button
          v-for="tag in tags"
          :key="tag"
          class="filter-btn"
          :class="{ active: activeTag === tag }"
          @click="activeTag = tag"
        >
          {{ tag }}
        </button>
      </div>

      <!-- Project cards -->
      <TransitionGroup name="project-list" tag="div" class="projects-grid">
        <div
          v-for="project in filteredProjects"
          :key="project.id"
          class="project-card"
        >
          <!-- Mock screenshot area -->
          <div class="project-preview" :style="{ background: project.gradient }">
            <div class="project-preview-inner" v-html="project.icon"></div>
          </div>

          <div class="project-body">
            <div class="project-tags">
              <span v-for="t in project.tags" :key="t" class="project-tag">{{ t }}</span>
            </div>
            <h2>{{ project.title }}</h2>
            <p>{{ project.desc }}</p>
            <div class="project-links">
              <a v-if="project.live" :href="project.live" target="_blank" class="proj-link live">
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                  <path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"/>
                  <polyline points="15 3 21 3 21 9"/>
                  <line x1="10" y1="14" x2="21" y2="3"/>
                </svg>
                Live
              </a>
              <a v-if="project.repo" :href="project.repo" target="_blank" class="proj-link repo">
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                  <path d="M9 19c-5 1.5-5-2.5-7-3m14 6v-3.87a3.37 3.37 0 0 0-.94-2.61c3.14-.35 6.44-1.54 6.44-7A5.44 5.44 0 0 0 20 4.77 5.07 5.07 0 0 0 19.91 1S18.73.65 16 2.48a13.38 13.38 0 0 0-7 0C6.27.65 5.09 1 5.09 1A5.07 5.07 0 0 0 5 4.77a5.44 5.44 0 0 0-1.5 3.78c0 5.42 3.3 6.61 6.44 7A3.37 3.37 0 0 0 9 18.13V22"/>
                </svg>
                GitHub
              </a>
            </div>
          </div>
        </div>
      </TransitionGroup>

      <p v-if="filteredProjects.length === 0" class="no-results">
        No projects in this category yet.
      </p>
    </section>
  </main>
</template>

<script setup>
import { ref, computed } from 'vue'
import { useReveal } from '../useReveal.js'
useReveal()

const tags = ['All', 'Web App', 'Telegram Bot', 'Landing Page']
const activeTag = ref('All')

const projects = [
  {
    id: 1,
    title: 'Adaptive Portfolio',
    desc: 'Personal portfolio site with dark theme, custom animations, and responsive layout. Built from scratch without frameworks.',
    tags: ['Web App', 'Landing Page'],
    gradient: 'linear-gradient(135deg, #1a1a2e 0%, #16213e 100%)',
    icon: `<svg width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="rgba(245,200,66,0.6)" stroke-width="1"><rect x="2" y="3" width="20" height="14" rx="2"/><line x1="8" y1="21" x2="16" y2="21"/><line x1="12" y1="17" x2="12" y2="21"/></svg>`,
    live: '#',
    repo: '#',
  },
  {
    id: 2,
    title: 'Telegram Quiz Bot',
    desc: 'Node.js / Telegraf / Vue & Vite / Supabase, that lets users set reminders, store them in local storage, and receive timed push notifications.',
    tags: ['Telegram Bot'],
    gradient: 'linear-gradient(135deg, #0d1b2a 0%, #1b2838 100%)',
    icon: `<svg width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="rgba(245,200,66,0.6)" stroke-width="1"><path d="M22 2L11 13"/><path d="M22 2L15 22l-4-9-9-4 20-7z"/></svg>`,
    live: 'https://t.me/lildrughillegebot',
    repo: 'https://github.com/LevVanushin/telegramMiniAppLILDRUGHILL',
  },
  {
    id: 3,
    title: 'Weather Dashboard',
    desc: 'Real-time weather app using OpenWeather HTTP API. Features geolocation, 5-day forecast, and animated weather icons.',
    tags: ['Web App'],
    gradient: 'linear-gradient(135deg, #0f2027 0%, #203a43 100%)',
    icon: `<svg width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="rgba(245,200,66,0.6)" stroke-width="1"><path d="M18 10h-1.26A8 8 0 1 0 9 20h9a5 5 0 0 0 0-10z"/></svg>`,
    live: '#',
    repo: '#',
  },
  {
    id: 4,
    title: 'Product Landing Page',
    desc: 'High-converting landing page with smooth scroll, parallax hero, and mobile-first design. Built with HTML, CSS, Sass.',
    tags: ['Landing Page'],
    gradient: 'linear-gradient(135deg, #1a0533 0%, #2d0a52 100%)',
    icon: `<svg width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="rgba(245,200,66,0.6)" stroke-width="1"><path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/><polyline points="9 22 9 12 15 12 15 22"/></svg>`,
    live: '#',
    repo: null,
  },
]

const filteredProjects = computed(() =>
  activeTag.value === 'All'
    ? projects
    : projects.filter(p => p.tags.includes(activeTag.value))
)
</script>

<style scoped>
/* ── Filters ───────────────────────────────────────────── */
.filters {
  display: flex;
  flex-wrap: wrap;
  gap: 10px;
  margin-bottom: 48px;
}
.filter-btn {
  padding: 7px 18px;
  border: 1px solid var(--border);
  border-radius: 100px;
  background: transparent;
  color: var(--text-muted);
  font-family: var(--font-display);
  font-size: 0.78rem;
  font-weight: 600;
  letter-spacing: 0.08em;
  text-transform: uppercase;
  cursor: pointer;
  transition: all var(--transition);
}
.filter-btn:hover { border-color: var(--accent); color: var(--accent); }
.filter-btn.active { background: var(--accent); border-color: var(--accent); color: #0d0d0d; }

/* ── Grid ──────────────────────────────────────────────── */
.projects-grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(300px, 1fr));
  gap: 24px;
}

.project-card {
  background: var(--bg-card);
  border: 1px solid var(--border);
  border-radius: var(--radius);
  overflow: hidden;
  transition: border-color var(--transition), transform var(--transition), box-shadow var(--transition);
}
.project-card:hover {
  border-color: var(--accent);
  transform: translateY(-5px);
  box-shadow: 0 16px 48px rgba(245,200,66,0.08);
}

.project-preview {
  height: 180px;
  display: flex;
  align-items: center;
  justify-content: center;
  position: relative;
  overflow: hidden;
}
.project-preview-inner { opacity: 0.8; }

.project-body { padding: 24px; }

.project-tags {
  display: flex;
  flex-wrap: wrap;
  gap: 6px;
  margin-bottom: 12px;
}
.project-tag {
  font-size: 0.68rem;
  font-family: var(--font-display);
  font-weight: 600;
  letter-spacing: 0.1em;
  text-transform: uppercase;
  color: var(--accent);
  background: rgba(245,200,66,0.08);
  border-radius: 4px;
  padding: 3px 8px;
}

.project-body h2 {
  font-family: var(--font-display);
  font-size: 1.15rem;
  font-weight: 700;
  color: var(--text);
  margin-bottom: 10px;
  letter-spacing: 0.02em;
}
.project-body p {
  font-size: 0.86rem;
  color: var(--text-muted);
  line-height: 1.65;
  margin-bottom: 20px;
}

.project-links { display: flex; gap: 12px; }
.proj-link {
  display: flex;
  align-items: center;
  gap: 6px;
  font-size: 0.78rem;
  font-family: var(--font-display);
  font-weight: 600;
  letter-spacing: 0.08em;
  text-transform: uppercase;
  padding: 6px 14px;
  border-radius: var(--radius-sm);
  transition: all var(--transition);
  border: 1px solid transparent;
}
.proj-link.live {
  background: var(--accent);
  color: #0d0d0d;
}
.proj-link.live:hover {
  background: var(--accent-dim);
  transform: translateY(-1px);
}
.proj-link.repo {
  border-color: var(--border);
  color: var(--text-muted);
}
.proj-link.repo:hover {
  border-color: var(--accent);
  color: var(--accent);
}

.no-results {
  text-align: center;
  color: var(--text-muted);
  padding: 48px;
  font-size: 0.9rem;
}

/* TransitionGroup animation */
.project-list-enter-active, .project-list-leave-active {
  transition: all 0.3s ease;
}
.project-list-enter-from {
  opacity: 0;
  transform: scale(0.95);
}
.project-list-leave-to {
  opacity: 0;
  transform: scale(0.95);
}
</style>