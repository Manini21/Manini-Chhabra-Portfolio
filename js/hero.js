/* ============================================================
   hero.js — Typing animation + parallax scroll effect
   ============================================================ */

(function initHero() {

  /* ── TYPING ANIMATION ── */
  const typingEl = document.getElementById('typing-text');
  if (!typingEl || typeof TYPING_WORDS === 'undefined') return;

  let wordIndex    = 0;
  let charIndex    = 0;
  let isDeleting   = false;

  function typeLoop() {
    const currentWord = TYPING_WORDS[wordIndex];

    if (!isDeleting) {
      // Typing forward
      typingEl.textContent = currentWord.slice(0, ++charIndex);
      if (charIndex === currentWord.length) {
        isDeleting = true;
        setTimeout(typeLoop, 1800);
        return;
      }
    } else {
      // Deleting
      typingEl.textContent = currentWord.slice(0, --charIndex);
      if (charIndex === 0) {
        isDeleting  = false;
        wordIndex   = (wordIndex + 1) % TYPING_WORDS.length;
      }
    }

    setTimeout(typeLoop, isDeleting ? 60 : 90);
  }

  // Start after intro animation completes
  setTimeout(typeLoop, 4200);

  /* ── PARALLAX ── */
  const skyline     = document.querySelector('.skyline');
  const heroContent = document.querySelector('.hero-content');

  window.addEventListener('scroll', () => {
    const sy = window.scrollY;
    if (skyline)     skyline.style.transform     = `translateY(${sy * 0.3}px)`;
    if (heroContent) heroContent.style.transform = `translateY(${sy * 0.2}px)`;
  }, { passive: true });

})();
