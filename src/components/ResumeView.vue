<template>
  <main>
    <section class="section">
      <div class="resume-header reveal">
        <div class="caption">
          <h1>Resume</h1>
          <p>My experience & education</p>
          <div class="accent-line"></div>
        </div>
        <a href="#" class="btn btn-filled">
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
            <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/>
            <polyline points="7 10 12 15 17 10"/>
            <line x1="12" y1="15" x2="12" y2="3"/>
          </svg>
          Download PDF
        </a>
      </div>

      <div class="resume-grid">

        <!-- Left column -->
        <div class="resume-col">

          <!-- Experience -->
          <div class="resume-block reveal">
            <h2 class="block-title">
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                <rect x="2" y="7" width="20" height="14" rx="2"/>
                <path d="M16 7V5a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v2"/>
              </svg>
              Experience
            </h2>
            <div class="timeline">
              <div
                v-for="(exp, i) in experience"
                :key="exp.title"
                class="timeline-item reveal"
                :class="`reveal-delay-${i + 1}`"
              >
                <div class="tl-dot"></div>
                <div class="tl-content">
                  <div class="tl-meta">
                    <span class="tl-date">{{ exp.period }}</span>
                    <span class="tl-badge">{{ exp.type }}</span>
                  </div>
                  <h3>{{ exp.title }}</h3>
                  <p class="tl-company">{{ exp.company }}</p>
                  <p class="tl-desc">{{ exp.desc }}</p>
                  <div class="tl-tags">
                    <span v-for="t in exp.tags" :key="t" class="tl-tag">{{ t }}</span>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <!-- Education -->
          <div class="resume-block reveal">
            <h2 class="block-title">
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                <path d="M22 10v6M2 10l10-5 10 5-10 5z"/>
                <path d="M6 12v5c3 3 9 3 12 0v-5"/>
              </svg>
              Education
            </h2>
            <div class="timeline">
              <div
                v-for="(edu, i) in education"
                :key="edu.degree"
                class="timeline-item reveal"
                :class="`reveal-delay-${i + 1}`"
              >
                <div class="tl-dot"></div>
                <div class="tl-content">
                  <span class="tl-date">{{ edu.period }}</span>
                  <h3>{{ edu.degree }}</h3>
                  <p class="tl-company">{{ edu.school }}</p>
                  <p class="tl-desc">{{ edu.desc }}</p>
                </div>
              </div>
            </div>
          </div>
        </div>

        <!-- Right column: Skills & Languages -->
        <div class="resume-col">
          <!-- <div class="resume-block reveal">
            <h2 class="block-title">
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                <polyline points="16 18 22 12 16 6"/>
                <polyline points="8 6 2 12 8 18"/>
              </svg>
              Technical Skills
            </h2>
            <div class="skill-bars">
              <div v-for="skill in skillBars" :key="skill.name" class="skill-bar-item reveal">
                <div class="skill-bar-label">
                  <span>{{ skill.name }}</span>
                  <span class="skill-pct">{{ skill.level }}%</span>
                </div>
                <div class="skill-bar-track">
                  <div class="skill-bar-fill" :style="{ width: skill.level + '%' }"></div>
                </div>
              </div>
            </div>
          </div> -->

          <div class="resume-block reveal reveal-delay-2">
            <h2 class="block-title">
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                <path d="M5 8l6 6M4 14l6-6 2-3M2 5h12M7 2h1M22 22l-5-10-5 10M14 18h6"/>
              </svg>
              Languages
            </h2>
            <div class="languages">
              <div v-for="lang in languages" :key="lang.name" class="lang-item">
                <div class="lang-info">
                  <span class="lang-name">{{ lang.name }}</span>
                  <span class="lang-level">{{ lang.level }}</span>
                </div>
                <div class="lang-dots">
                  <span v-for="n in 5" :key="n" class="lang-dot" :class="{ filled: n <= lang.score }"></span>
                </div>
              </div>
            </div>
          </div>

          <!-- Contact block -->
          <div class="resume-block contact-block reveal reveal-delay-3">
            <h2 class="block-title">
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07A19.5 19.5 0 0 1 4.69 13a19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 3.6 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"/>
              </svg>
              Contact
            </h2>
            <div class="contact-list">
              <a href="mailto:levvanusin@gmail.com" class="contact-item">
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                  <rect x="2" y="4" width="20" height="16" rx="2"/>
                  <path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7"/>
                </svg>
                levvanusin@gmail.com
              </a>
              <a href="#" class="contact-item">
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                  <path d="M9 19c-5 1.5-5-2.5-7-3m14 6v-3.87a3.37 3.37 0 0 0-.94-2.61c3.14-.35 6.44-1.54 6.44-7A5.44 5.44 0 0 0 20 4.77 5.07 5.07 0 0 0 19.91 1S18.73.65 16 2.48a13.38 13.38 0 0 0-7 0C6.27.65 5.09 1 5.09 1A5.07 5.07 0 0 0 5 4.77a5.44 5.44 0 0 0-1.5 3.78c0 5.42 3.3 6.61 6.44 7A3.37 3.37 0 0 0 9 18.13V22"/>
                </svg>
                github.com/lev-dev
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  </main>
</template>

<script setup>
import { useReveal } from '../useReveal.js'
useReveal()

const experience = [
  {
    period: '2023 — Present',
    type: 'Projects',
    title: 'Front-End Developer',
    company: 'Self-employed',
    desc: 'Can write a website or application with a front-end and back-end section with a database and other.',
    tags: ['HTML', 'CSS','JavaScript','Vue.js','Node.js', 'Sass / Scss', 'Canvas',  "Git", "Telegraf", 'Work with LLM', 'DataBase'],
  },
  {
    period: '2024',
    type: 'Stydying',
    title: 'Front-End Developer',
    desc: 'I started learning Front-End development and a little bit Back-End.',
    tags: ['HTML', 'CSS', 'JavaScript', 'Sass', 'Scss', 'Telegraf', 'Bootstrap', 'Canvas', "Git"],
  },
  {
    period: '2023',
    type: 'Stydying',
    title: 'Beginner Front-End Developer',
    desc: 'I started learning Front-End development and a little bit Back-End.',
    tags: ['HTML', 'CSS', 'JavaScript', "Git"],
  },
]

const education = [
  {
    period: 'April 2025 - November 2025',
    degree: 'Front-End Advanced Course',
    school: 'Innopolis',
    desc: 'Reinforced my knowledge of Html, CSS, Sass, JS, Vue.js, REST requests etc.',
  },
  {
    period: '2024',
    degree: 'Front-End',
    school: 'Self-Study',
    desc: 'Learned about SASS and SCSS, how to use Git. Also tried canvas and bootstrap. Started solving tasks in CodeWars',
  },
  {
    period: '2023',
    degree: 'Start learn Front-End',
    school: 'Self-Study',
    desc: 'Learned about HTML, CSS, and JS. Learned how to create layouts.',
  },
]

const skillBars = [
  { name: 'JavaScript', level: 80 },
  { name: 'HTML / CSS', level: 90 },
  { name: 'Sass',       level: 75 },
  { name: 'Vue.js',     level: 70 },
  { name: 'Node.js',    level: 65 },
  { name: 'Git',        level: 75 },
  { name: 'Figma',      level: 60 },
]

const languages = [
  { name: 'Russian', level: 'Native',       score: 5 },
  { name: 'English', level: 'Intermediate', score: 3 },
]
</script>

<style scoped>
/* ── Resume header ─────────────────────────────────────── */
.resume-header {
  display: flex;
  align-items: flex-start;
  justify-content: space-between;
  gap: 24px;
  flex-wrap: wrap;
  margin-bottom: 64px;
}

/* ── Grid ──────────────────────────────────────────────── */
.resume-grid {
  display: grid;
  grid-template-columns: 1.2fr 1fr;
  gap: 48px;
  align-items: start;
}

/* ── Block ─────────────────────────────────────────────── */
.resume-block {
  margin-bottom: 48px;
}
.block-title {
  display: flex;
  align-items: center;
  gap: 10px;
  font-family: var(--font-display);
  font-size: 0.78rem;
  font-weight: 700;
  letter-spacing: 0.16em;
  text-transform: uppercase;
  color: var(--accent);
  margin-bottom: 28px;
  padding-bottom: 12px;
  border-bottom: 1px solid var(--border);
}

/* ── Timeline ──────────────────────────────────────────── */
.timeline {
  position: relative;
  padding-left: 24px;
  border-left: 1px solid var(--border);
}
.timeline-item {
  position: relative;
  margin-bottom: 36px;
}
.timeline-item:last-child { margin-bottom: 0; }

.tl-dot {
  position: absolute;
  left: -30px;
  top: 4px;
  width: 10px;
  height: 10px;
  border-radius: 50%;
  background: var(--accent);
  border: 2px solid var(--bg);
  box-shadow: 0 0 0 2px var(--accent);
}

.tl-meta {
  display: flex;
  align-items: center;
  gap: 10px;
  margin-bottom: 6px;
}
.tl-date {
  font-size: 0.72rem;
  font-family: var(--font-display);
  letter-spacing: 0.08em;
  color: var(--text-muted);
  text-transform: uppercase;
}
.tl-badge {
  font-size: 0.66rem;
  font-family: var(--font-display);
  font-weight: 600;
  letter-spacing: 0.08em;
  text-transform: uppercase;
  padding: 2px 8px;
  border-radius: 100px;
  background: rgba(245,200,66,0.1);
  color: var(--accent);
}

.tl-content h3 {
  font-family: var(--font-display);
  font-size: 1rem;
  font-weight: 700;
  color: var(--text);
  margin-bottom: 4px;
}
.tl-company {
  font-size: 0.82rem;
  color: var(--accent);
  margin-bottom: 8px;
}
.tl-desc {
  font-size: 0.84rem;
  color: var(--text-muted);
  line-height: 1.65;
  margin-bottom: 12px;
}
.tl-tags {
  display: flex;
  flex-wrap: wrap;
  gap: 6px;
}
.tl-tag {
  font-size: 0.66rem;
  font-family: var(--font-display);
  letter-spacing: 0.06em;
  text-transform: uppercase;
  padding: 3px 8px;
  border: 1px solid var(--border);
  border-radius: 4px;
  color: var(--text-muted);
}

/* ── Skill bars ────────────────────────────────────────── */
.skill-bars {
  display: flex;
  flex-direction: column;
  gap: 16px;
}
.skill-bar-item { }
.skill-bar-label {
  display: flex;
  justify-content: space-between;
  margin-bottom: 6px;
  font-size: 0.82rem;
  color: var(--text-muted);
  font-family: var(--font-display);
}
.skill-pct { color: var(--accent); font-weight: 600; }

.skill-bar-track {
  height: 4px;
  background: var(--bg-card-alt);
  border-radius: 2px;
  overflow: hidden;
}
.skill-bar-fill {
  height: 100%;
  background: linear-gradient(90deg, var(--accent-dim), var(--accent));
  border-radius: 2px;
  transform-origin: left;
  animation: bar-grow 1s ease forwards;
}
@keyframes bar-grow {
  from { width: 0 !important; }
}

/* ── Languages ─────────────────────────────────────────── */
.languages { display: flex; flex-direction: column; gap: 16px; }
.lang-item { display: flex; flex-direction: column; gap: 6px; }
.lang-info {
  display: flex;
  justify-content: space-between;
  font-size: 0.84rem;
  font-family: var(--font-display);
}
.lang-name { color: var(--text); font-weight: 600; }
.lang-level { color: var(--text-muted); }
.lang-dots { display: flex; gap: 6px; }
.lang-dot {
  width: 28px;
  height: 4px;
  border-radius: 2px;
  background: var(--bg-card-alt);
  transition: background var(--transition);
}
.lang-dot.filled { background: var(--accent); }

/* ── Contact block ─────────────────────────────────────── */
.contact-list { display: flex; flex-direction: column; gap: 12px; }
.contact-item {
  display: flex;
  align-items: center;
  gap: 10px;
  font-size: 0.88rem;
  color: var(--text-muted);
  transition: color var(--transition);
}
.contact-item:hover { color: var(--accent); }

@media (max-width: 900px) {
  .resume-grid { grid-template-columns: 1fr; }
  .resume-header { flex-direction: column; }
}
</style>