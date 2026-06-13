<template>
  <footer class="footer">
    <div class="footer-cta">
      <div class="footer-inner">
        <p class="footer-cta-text">
          Let's<br>Work Together —
        </p>
        <a href="mailto:levvanusin@gmail.com" class="footer-email">
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
            <rect x="2" y="4" width="20" height="16" rx="2"/>
            <path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7"/>
          </svg>
          levvanusin@gmail.com
        </a>
      </div>
    </div>

    <div class="footer-bottom">
      <div class="footer-bottom-inner">
        <span class="footer-logo">Lev<span>.</span></span>
        <p class="footer-copy">© {{ year }} All rights reserved.</p>
        <div class="footer-links">
          <RouterLink to="/">Home</RouterLink>
          <RouterLink to="/about">About</RouterLink>
          <RouterLink to="/projects">Projects</RouterLink>
        </div>
      </div>
    </div>
  </footer>
</template>

<script setup>
const year = new Date().getFullYear()
</script>

<style scoped>
.footer {
  margin-top: auto;
  border-top: 1px solid var(--border);
}

/* ── CTA strip ─────────────────────────────────────────── */
.footer-cta {
  background: var(--bg-card);
  padding: 60px clamp(20px, 5vw, 80px);
}
.footer-inner {
  max-width: 1200px;
  margin: 0 auto;
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 32px;
  flex-wrap: wrap;
}

.footer-cta-text {
  font-family: var(--font-display);
  font-size: clamp(2rem, 5vw, 3.5rem);
  font-weight: 700;
  line-height: 1.15;
  letter-spacing: -0.02em;
  color: var(--text);
}

.footer-email {
  display: flex;
  align-items: center;
  gap: 10px;
  font-size: 1rem;
  color: var(--text-muted);
  transition: color var(--transition), gap var(--transition);
  border-bottom: 1px solid transparent;
  padding-bottom: 2px;
}
.footer-email:hover {
  color: var(--accent);
  border-bottom-color: var(--accent);
  gap: 14px;
}

/* ── Bottom bar ────────────────────────────────────────── */
.footer-bottom {
  padding: 20px clamp(20px, 5vw, 80px);
  border-top: 1px solid var(--border);
}
.footer-bottom-inner {
  max-width: 1200px;
  margin: 0 auto;
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 20px;
  flex-wrap: wrap;
}

.footer-logo {
  font-family: var(--font-display);
  font-weight: 700;
  font-size: 1.1rem;
  color: var(--text);
}
.footer-logo span { color: var(--accent); }

.footer-copy {
  font-size: 0.8rem;
  color: var(--text-muted);
}

.footer-links {
  display: flex;
  gap: 24px;
}
.footer-links a {
  font-size: 0.8rem;
  font-family: var(--font-display);
  letter-spacing: 0.06em;
  text-transform: uppercase;
  color: var(--text-muted);
  transition: color var(--transition);
}
.footer-links a:hover { color: var(--accent); }

@media (max-width: 600px) {
  .footer-bottom-inner { flex-direction: column; align-items: flex-start; }
}
</style>