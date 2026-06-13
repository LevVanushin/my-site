<template>
  <main>
    <section class="section">
      <div class="caption reveal">
        <h1>What I Do</h1>
        <p>My Services</p>
        <div class="accent-line"></div>
      </div>

      <!-- Services grid -->
      <div class="services-grid">
        <div
          v-for="(service, i) in services"
          :key="service.title"
          class="service-card reveal"
          :class="`reveal-delay-${(i % 4) + 1}`"
        >
          <div class="service-num">0{{ i + 1 }}</div>
          <div class="service-icon" v-html="service.icon"></div>
          <h2>{{ service.title }}</h2>
          <p>{{ service.desc }}</p>
          <ul class="service-features">
            <li v-for="f in service.features" :key="f">
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5">
                <polyline points="20 6 9 17 4 12"/>
              </svg>
              {{ f }}
            </li>
          </ul>
        </div>
      </div>

      <!-- Process timeline -->
      <div class="process reveal" style="margin-top: 100px;">
        <div class="caption">
          <h1>How I Work</h1>
          <p>My process</p>
          <div class="accent-line"></div>
        </div>
        <div class="process-steps">
          <div
            v-for="(step, i) in process"
            :key="step.title"
            class="process-step reveal"
            :class="`reveal-delay-${i + 1}`"
          >
            <div class="step-num">{{ String(i + 1).padStart(2, '0') }}</div>
            <div class="step-connector" v-if="i < process.length - 1"></div>
            <h3>{{ step.title }}</h3>
            <p>{{ step.desc }}</p>
          </div>
        </div>
      </div>
    </section>
  </main>
</template>

<script setup>
import { useReveal } from '../useReveal.js'
useReveal()

const services = [
  {
    title: 'Web Application',
    desc: 'Full-featured, adaptive web apps with logic, animations, and a clean UX. Built mobile-first with semantic HTML.',
    icon: `<svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5"><rect x="2" y="3" width="20" height="14" rx="2"/><line x1="8" y1="21" x2="16" y2="21"/><line x1="12" y1="17" x2="12" y2="21"/></svg>`,
    features: ['Responsive layout', 'Multi-Page web-site', 'Form validation', 'Local data storage', "DataBase"],
  },
  {
    title: 'Telegram Bot',
    desc: 'Automated bots for business, reminders, data collection, and more — built with Node.js + Telegraf.',
    icon: `<svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5"><path d="M22 2L11 13"/><path d="M22 2L15 22l-4-9-9-4 20-7z"/></svg>`,
    features: ['Command handling', 'Mini-Apps', 'User sessions', 'API integrations', 'Scheduled messages'],
  },
  {
    title: 'Landing Page',
    desc: 'High-converting, visually striking landing pages with smooth scroll, parallax, and CTA optimization.',
    icon: `<svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5"><path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/><polyline points="9 22 9 12 15 12 15 22"/></svg>`,
    features: ['Pixel-perfect design', 'Cross-browser', 'SEO basics', "Adaptive layout", 'Fast loading'],
  },
  {
    title: 'HTTP API Integration',
    desc: 'Seamlessly connect your front-end to any REST or third-party API — weather, maps, payment, and beyond.',
    icon: `<svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5"><circle cx="12" cy="12" r="10"/><path d="M2 12h20M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z"/></svg>`,
    features: ['Fetch / Axios', 'Error handling', 'Auth headers', 'Response caching'],
  },
]

const process = [
  { title: 'Discovery',   desc: 'We align on goals, scope, and timeline via a brief call or written questionnaire.' },
  { title: 'Planning',    desc: 'Wireframes, tech stack decision, and a clear project roadmap are established.' },
  { title: 'Development', desc: 'I build iteratively, committing code to Git and sharing progress updates.' },
  { title: 'Review',      desc: "You test the result, give feedback, and I polish every detail until you're happy." },
  { title: 'Launch',      desc: 'Deployment, final checks, and a handoff of all source files and documentation.' },
]
</script>

<style scoped>
/* ── Services grid ─────────────────────────────────────── */
.services-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(260px, 1fr));
  gap: 24px;
}

.service-card {
  background: var(--bg-card);
  border: 1px solid var(--border);
  border-radius: var(--radius);
  padding: 36px 28px;
  position: relative;
  overflow: hidden;
  transition: border-color var(--transition), transform var(--transition), box-shadow var(--transition);
}
.service-card::after {
  content: '';
  position: absolute;
  bottom: 0; left: 0; right: 0;
  height: 2px;
  background: var(--accent);
  transform: scaleX(0);
  transform-origin: left;
  transition: transform 0.4s ease;
}
.service-card:hover {
  border-color: rgba(245,200,66,0.3);
  transform: translateY(-4px);
  box-shadow: 0 16px 48px rgba(245,200,66,0.06);
}
.service-card:hover::after { transform: scaleX(1); }

.service-num {
  font-family: var(--font-display);
  font-size: 0.7rem;
  letter-spacing: 0.2em;
  color: var(--accent);
  opacity: 0.6;
  margin-bottom: 16px;
}
.service-icon {
  color: var(--accent);
  margin-bottom: 20px;
  width: 56px;
  height: 56px;
  display: flex;
  align-items: center;
  justify-content: center;
  background: rgba(245,200,66,0.07);
  border-radius: var(--radius-sm);
  transition: background var(--transition);
}
.service-card:hover .service-icon {
  background: rgba(245,200,66,0.14);
}

.service-card h2 {
  font-family: var(--font-display);
  font-size: 1.15rem;
  font-weight: 700;
  color: var(--text);
  letter-spacing: 0.02em;
  margin-bottom: 12px;
}
.service-card p {
  font-size: 0.86rem;
  color: var(--text-muted);
  line-height: 1.7;
  margin-bottom: 20px;
}
.service-features {
  display: flex;
  flex-direction: column;
  gap: 8px;
  border-top: 1px solid var(--border);
  padding-top: 20px;
}
.service-features li {
  display: flex;
  align-items: center;
  gap: 8px;
  font-size: 0.82rem;
  color: var(--text-muted);
}
.service-features li svg { color: var(--accent); flex-shrink: 0; }

/* ── Process ───────────────────────────────────────────── */
.process-steps {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(160px, 1fr));
  gap: 0;
  margin-top: 40px;
  position: relative;
}

.process-step {
  position: relative;
  padding: 0 24px 32px 0;
}

.step-num {
  font-family: var(--font-display);
  font-size: 2.5rem;
  font-weight: 700;
  color: var(--accent);
  opacity: 0.15;
  line-height: 1;
  margin-bottom: 12px;
  transition: opacity var(--transition);
}
.process-step:hover .step-num { opacity: 0.5; }

.step-connector {
  position: absolute;
  top: 18px;
  right: 0;
  width: 100%;
  height: 1px;
  background: var(--border);
  display: none;
}

.process-step h3 {
  font-family: var(--font-display);
  font-size: 0.95rem;
  font-weight: 700;
  color: var(--text);
  letter-spacing: 0.04em;
  margin-bottom: 8px;
}
.process-step p {
  font-size: 0.82rem;
  color: var(--text-muted);
  line-height: 1.6;
}

@media (max-width: 600px) {
  .process-steps { grid-template-columns: 1fr; }
}
</style>