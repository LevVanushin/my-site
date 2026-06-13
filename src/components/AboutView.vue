<template>
  <main>
    <!-- ── About Me ───────────────────────────────────── -->
    <section class="section">
      <div class="about-grid">

        <!-- Left: Bio -->
        <div class="about-bio">
          <div class="caption reveal">
            <h1>About Me</h1>
            <p>Get to know me</p>
            <div class="accent-line"></div>
          </div>

          <div class="about-text reveal reveal-delay-1">
            <p>
              Hi! I'm <strong>Lev Vanushin</strong>, a Front-End developer with a passion
              for crafting adaptive, interactive web applications. I love turning complex
              problems into clean, intuitive interfaces that users enjoy.
            </p>
            <p>
              My toolkit spans the full front-end spectrum — from pixel-perfect HTML/CSS to
              dynamic JavaScript logic, Sass architecture, and bot development with Node.js
              and Telegraf.
            </p>
            <p>
              Whether it's building a responsive portfolio, integrating HTTP requests, or
              deploying a Telegram bot — I bring thoughtful engineering and attention to
              detail to every project.
            </p>
          </div>

          <a href="#" class="btn btn-filled reveal reveal-delay-2">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
              <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/>
              <polyline points="7 10 12 15 17 10"/>
              <line x1="12" y1="15" x2="12" y2="3"/>
            </svg>
            Download Resume
          </a>
        </div>

        <!-- Right: Skills -->
        <div class="about-skills reveal reveal-delay-1">
          <h2 class="skills-title">Tech Stack</h2>
          <div class="skills-grid">
            <div v-for="skill in skills" :key="skill.name" class="skill-chip">
              <span class="skill-icon" v-html="skill.icon"></span>
              <span>{{ skill.name }}</span>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- ── Contact Form ───────────────────────────────── -->
    <section class="section contact-section">
      <div class="contact-grid">
        <div class="caption reveal">
          <h1>Get In Touch</h1>
          <p>Let's work together</p>
          <div class="accent-line"></div>
        </div>

        <form class="contact-form reveal reveal-delay-1" @submit.prevent="submitForm" novalidate>

          <div class="field-group">
            <label for="name">Name</label>
            <input
              id="name"
              v-model="form.name"
              type="text"
              maxlength="30"
              placeholder="Full name"
              :class="{ error: errors.name }"
              @focus="clearError('name')"
            />
            <span v-if="errors.name" class="field-error">{{ errors.name }}</span>
          </div>

          <div class="field-group">
            <label for="email">Email</label>
            <input
              id="email"
              v-model="form.email"
              type="email"
              maxlength="80"
              placeholder="example@email.com"
              :class="{ error: errors.email }"
              @focus="clearError('email')"
            />
            <span v-if="errors.email" class="field-error">{{ errors.email }}</span>
          </div>

          <div class="field-group">
            <label for="service">Service</label>
            <div class="custom-select" :class="{ open: selectOpen }">
              <button type="button" class="select-trigger" @click="selectOpen = !selectOpen">
                <span :class="{ placeholder: !form.service }">
                  {{ form.service || 'Select a service' }}
                </span>
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"
                  :style="{ transform: selectOpen ? 'rotate(180deg)' : 'none', transition: 'transform 0.3s ease' }">
                  <polyline points="6 9 12 15 18 9"/>
                </svg>
              </button>
              <Transition name="dropdown">
                <ul v-if="selectOpen" class="select-list">
                  <li v-for="opt in serviceOptions" :key="opt"
                    @click="selectService(opt)"
                    :class="{ selected: form.service === opt }">
                    {{ opt }}
                  </li>
                </ul>
              </Transition>
            </div>
          </div>

          <div class="field-group full">
            <label for="message">Message</label>
            <textarea
              id="message"
              v-model="form.message"
              maxlength="1000"
              placeholder="Tell me about your project..."
              :class="{ error: errors.message }"
              @focus="clearError('message')"
            ></textarea>
            <span v-if="errors.message" class="field-error">{{ errors.message }}</span>
            <span class="char-count">{{ form.message.length }} / 1000</span>
          </div>

          <Transition name="fade-msg">
            <div v-if="submitted" class="success-msg">
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                <polyline points="20 6 9 17 4 12"/>
              </svg>
              Message sent! I'll get back to you shortly.
            </div>
          </Transition>

          <button type="submit" class="btn btn-filled submit-btn" :disabled="sending">
            <span v-if="!sending">Get in Touch</span>
            <span v-else class="spinner"></span>
          </button>
        </form>
      </div>
    </section>
  </main>
</template>

<script setup>
import { ref, reactive } from 'vue';
import { useReveal } from '../useReveal.js';
import { supabase } from '../lib/supabase.js';

useReveal()

const skills = [
  { name: 'JavaScript', icon: `<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5"><rect x="2" y="2" width="20" height="20" rx="2"/><path d="M7 17c0 1.1.9 2 2 2s2-.9 2-2V11"/><path d="M15 11v4a2 2 0 0 0 4 0"/></svg>` },
  { name: 'Supabase', icon: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 40 40" fill='none' stroke-width="1.5" width="16" height="16">
  <!-- Левая часть (светло-зеленая) -->
  <path d="M20,2 L20,20 L6,20 C3,20 1,18 3,15 L17,3 C18,2 20,2 20,2 Z" fill="currentColor"/>
  
  <!-- Правая часть (с легким затемнением/градиентом объема) -->
  <path d="M20,38 L20,20 L34,20 C37,20 39,22 37,25 L23,37 C22,38 20,38 20,38 Z" fill="currentColor"/>
  
  <!-- Стыковочный квадрат по центру -->
</svg>` },
  { name: 'HTML5',      icon: `<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5"><path d="M4 3l1.5 17L12 22l6.5-2L20 3H4z"/></svg>` },
  { name: 'CSS3 / Sass',icon: `<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5"><circle cx="12" cy="12" r="10"/><path d="M8 12h8M12 8v8"/></svg>` },
  { name: 'Vue.js',     icon: `<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5"><path d="M12 2L2 19h4l6-10 6 10h4L12 2z"/></svg>` },
  { name: 'Node.js',    icon: `<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5"><path d="M12 2L3 7v10l9 5 9-5V7l-9-5z"/></svg>` },
  { name: 'Telegraf',   icon: `<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5"><path d="M22 2L11 13"/><path d="M22 2L15 22l-4-9-9-4 20-7z"/></svg>` },
  { name: 'Git',        icon: `<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5"><circle cx="18" cy="18" r="3"/><circle cx="6" cy="6" r="3"/><path d="M13 6h3a2 2 0 0 1 2 2v7"/><line x1="6" y1="9" x2="6" y2="21"/></svg>` },
  { name: 'Figma',      icon: `<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5"><path d="M5 5.5A3.5 3.5 0 0 1 8.5 2H12v7H8.5A3.5 3.5 0 0 1 5 5.5z"/><path d="M12 2h3.5a3.5 3.5 0 1 1 0 7H12V2z"/><path d="M12 12.5a3.5 3.5 0 1 1 7 0 3.5 3.5 0 0 1-7 0z"/><path d="M5 19.5A3.5 3.5 0 0 1 8.5 16H12v3.5a3.5 3.5 0 0 1-7 0z"/><path d="M5 12.5A3.5 3.5 0 0 1 8.5 9H12v7H8.5A3.5 3.5 0 0 1 5 12.5z"/></svg>` },
  { name: 'LocalStorage',icon:`<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5"><path d="M3 3h18v4H3z"/><path d="M3 7v14h18V7"/><line x1="9" y1="12" x2="15" y2="12"/></svg>` },
  { name: 'HTTP APIs',  icon: `<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5"><circle cx="12" cy="12" r="10"/><path d="M2 12h20M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z"/></svg>` },
]

const serviceOptions = ['Web Application', 'Telegram Bot', 'Landing Page', 'Bug Fix / Optimization', 'Consultation']
const selectOpen = ref(false)

const form = reactive({ name: '', email: '', service: '', message: '' })
const errors = reactive({ name: '', email: '', message: '' })
const sending = ref(false)
const submitted = ref(false)

const selectService = (opt) => {
  form.service = opt
  selectOpen.value = false
}

const clearError = (field) => { errors[field] = '' }

const validate = () => {
  let valid = true
  if (!form.name.trim()) { errors.name = 'Name is required'; valid = false }
  if (!form.email.trim()) { errors.email = 'Email is required'; valid = false }
  else if (!/\S+@\S+\.\S+/.test(form.email)) { errors.email = 'Enter a valid email'; valid = false }
  if (!form.message.trim()) { errors.message = 'Message is required'; valid = false }
  return valid
}

const submitForm = async () => {
  if (!validate()) return
  sending.value = true;
  console.log(13)
  const {error} = await supabase.from('requests').insert([{created_at: new Date().toISOString(), data: JSON.stringify(form)}])
  await new Promise(r => setTimeout(r, 1200))
  sending.value = false
  submitted.value = true
  Object.assign(form, { name: '', email: '', service: '', message: '' })
  setTimeout(() => { submitted.value = false }, 5000)
}
</script>

<style scoped>
/* ── About grid ────────────────────────────────────────── */
.about-grid {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 64px;
  align-items: start;
}

.about-text p {
  color: var(--text-muted);
  line-height: 1.8;
  margin-bottom: 20px;
}
.about-text p:last-child { margin-bottom: 32px; }
.about-text strong { color: var(--text); }

/* ── Skills ────────────────────────────────────────────── */
.skills-title {
  font-family: var(--font-display);
  font-size: 0.8rem;
  font-weight: 600;
  letter-spacing: 0.16em;
  text-transform: uppercase;
  color: var(--text-muted);
  margin-bottom: 20px;
}
.skills-grid {
  display: flex;
  flex-wrap: wrap;
  gap: 10px;
}
.skill-chip {
  display: flex;
  align-items: center;
  gap: 8px;
  padding: 8px 16px;
  background: var(--bg-card);
  border: 1px solid var(--border);
  border-radius: 100px;
  font-size: 0.82rem;
  color: var(--text-muted);
  transition: border-color var(--transition), color var(--transition), transform var(--transition);
}
.skill-chip:hover {
  border-color: var(--accent);
  color: var(--accent);
  transform: translateY(-2px);
}
.skill-icon { color: var(--accent); display: flex; }

/* ── Contact section ───────────────────────────────────── */
.contact-section {
  border-top: 1px solid var(--border);
}
.contact-grid {
  max-width: 720px;
  margin: 0 auto;
}

/* ── Form ──────────────────────────────────────────────── */
.contact-form {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 20px;
}

.field-group {
  display: flex;
  flex-direction: column;
  gap: 8px;
  position: relative;
}
.field-group.full { grid-column: 1 / -1; }

label {
  font-family: var(--font-display);
  font-size: 0.78rem;
  font-weight: 600;
  letter-spacing: 0.12em;
  text-transform: uppercase;
  color: var(--text-muted);
}

input, textarea {
  background: var(--bg-card);
  border: 1px solid var(--border);
  border-radius: var(--radius-sm);
  color: var(--text);
  font-family: var(--font-body);
  font-size: 0.9rem;
  padding: 12px 16px;
  transition: border-color var(--transition), box-shadow var(--transition);
  outline: none;
  resize: none;
}
input:focus, textarea:focus {
  border-color: var(--accent);
  box-shadow: 0 0 0 3px rgba(245,200,66,0.1);
}
input::placeholder, textarea::placeholder { color: var(--text-muted); opacity: 0.5; }
input.error, textarea.error { border-color: #e05353; }

textarea { min-height: 140px; }

.field-error {
  font-size: 0.75rem;
  color: #e05353;
  margin-top: -4px;
}
.char-count {
  font-size: 0.72rem;
  color: var(--text-muted);
  text-align: right;
}

/* ── Custom select ─────────────────────────────────────── */
.custom-select { position: relative; }
.select-trigger {
  width: 100%;
  display: flex;
  align-items: center;
  justify-content: space-between;
  background: var(--bg-card);
  border: 1px solid var(--border);
  border-radius: var(--radius-sm);
  color: var(--text);
  font-family: var(--font-body);
  font-size: 0.9rem;
  padding: 12px 16px;
  cursor: pointer;
  text-align: left;
  transition: border-color var(--transition);
}
.custom-select.open .select-trigger { border-color: var(--accent); }
.placeholder { color: rgba(136,136,136,0.5); }

.select-list {
  position: absolute;
  top: calc(100% + 4px);
  left: 0;
  right: 0;
  background: var(--bg-card-alt);
  border: 1px solid var(--accent);
  border-radius: var(--radius-sm);
  z-index: 50;
  overflow: hidden;
  box-shadow: var(--shadow);
}
.select-list li {
  padding: 11px 16px;
  font-size: 0.88rem;
  color: var(--text-muted);
  cursor: pointer;
  transition: background var(--transition), color var(--transition);
}
.select-list li:hover, .select-list li.selected {
  background: rgba(245,200,66,0.08);
  color: var(--accent);
}

.dropdown-enter-active, .dropdown-leave-active {
  transition: opacity 0.2s ease, transform 0.2s ease;
}
.dropdown-enter-from, .dropdown-leave-to {
  opacity: 0; transform: translateY(-6px);
}

/* ── Submit ────────────────────────────────────────────── */
.submit-btn {
  grid-column: 1 / -1;
  justify-content: center;
  padding: 14px;
  font-size: 0.85rem;
}
.submit-btn:disabled { opacity: 0.6; cursor: not-allowed; transform: none; }

.spinner {
  width: 18px;
  height: 18px;
  border: 2px solid rgba(13,13,13,0.3);
  border-top-color: #0d0d0d;
  border-radius: 50%;
  animation: spin 0.7s linear infinite;
}
@keyframes spin { to { transform: rotate(360deg); } }

.success-msg {
  grid-column: 1 / -1;
  display: flex;
  align-items: center;
  gap: 10px;
  padding: 14px 18px;
  background: rgba(245,200,66,0.08);
  border: 1px solid var(--accent);
  border-radius: var(--radius-sm);
  color: var(--accent);
  font-size: 0.88rem;
}
.fade-msg-enter-active, .fade-msg-leave-active { transition: opacity 0.4s ease; }
.fade-msg-enter-from, .fade-msg-leave-to { opacity: 0; }

/* ── Responsive ────────────────────────────────────────── */
@media (max-width: 900px) {
  .about-grid { grid-template-columns: 1fr; gap: 48px; }
}
@media (max-width: 600px) {
  .contact-form { grid-template-columns: 1fr; }
}
</style>