/* ============================================================
   animations.js — Scroll reveal + timeline stagger animations
   ============================================================ */

(function initAnimations() {

  /* ── SCROLL REVEAL ──
     Any element with class .reveal fades + slides in
     when it enters the viewport.
  ── */
  const revealObserver = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        revealObserver.unobserve(entry.target); // Fire once only
      }
    });
  }, {
    threshold:   0.1,
    rootMargin: '0px 0px -50px 0px'
  });

  document.querySelectorAll('.reveal').forEach(el => {
    revealObserver.observe(el);
  });

  /* ── TIMELINE STAGGER ──
     Timeline items animate in one by one with a delay.
  ── */
  const timelineObserver = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        // Get position among siblings for stagger delay
        const siblings = Array.from(
          entry.target.parentElement.querySelectorAll('.timeline-item')
        );
        const index = siblings.indexOf(entry.target);

        setTimeout(() => {
          entry.target.classList.add('visible');
        }, index * 150);

        timelineObserver.unobserve(entry.target);
      }
    });
  }, { threshold: 0.2 });

  document.querySelectorAll('.timeline-item').forEach(item => {
    timelineObserver.observe(item);
  });

  /* ── SKILL BAR ANIMATION ──
     Skill bars animate their width when section scrolls into view.
     We reset them to 0 initially so they can animate in.
  ── */
  const skillBars = document.querySelectorAll('.skill-bar');

  // Store target widths and reset to 0
  skillBars.forEach(bar => {
    bar._targetWidth = bar.style.width;
    bar.style.width  = '0%';
  });

  const skillObserver = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const bar = entry.target.querySelector('.skill-bar');
        if (bar && bar._targetWidth) {
          // Small delay so the reveal animation is visible first
          setTimeout(() => {
            bar.style.width = bar._targetWidth;
          }, 300);
        }
        skillObserver.unobserve(entry.target);
      }
    });
  }, { threshold: 0.3 });

  document.querySelectorAll('.skill-node').forEach(node => {
    skillObserver.observe(node);
  });

})();
