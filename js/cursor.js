/* ============================================================
   cursor.js — Custom cursor for mouse & touch devices
   ============================================================ */

(function initCursor() {
  const cursor    = document.getElementById('cursor');
  const ring      = document.getElementById('cursorRing');
  const isTouch   = window.matchMedia('(pointer: coarse)').matches;

  let mx = innerWidth  / 2;
  let my = innerHeight / 2;
  let rx = mx, ry = my;

  /* ────────────────────────────────
     DESKTOP — smooth trailing cursor
  ──────────────────────────────── */
  if (!isTouch) {

    document.addEventListener('mousemove', e => {
      mx = e.clientX;
      my = e.clientY;
      cursor.style.left    = mx + 'px';
      cursor.style.top     = my + 'px';
      cursor.style.opacity = '1';
      ring.style.opacity   = '1';
    });

    document.addEventListener('mouseleave', () => {
      cursor.style.opacity = '0';
      ring.style.opacity   = '0';
    });

    /* Lagging ring animation */
    (function animRing() {
      rx += (mx - rx) * 0.12;
      ry += (my - ry) * 0.12;
      ring.style.left = rx + 'px';
      ring.style.top  = ry + 'px';
      requestAnimationFrame(animRing);
    })();

    /* Expand cursor on hover over interactive elements */
    const interactiveEls = 'a, button, .case-card, .skill-node, .contact-btn, .cert-card';

    document.querySelectorAll(interactiveEls).forEach(el => {
      el.addEventListener('mouseenter', () => {
        ring.style.width       = '52px';
        ring.style.height      = '52px';
        ring.style.borderColor = 'rgba(0, 240, 255, 0.9)';
        cursor.style.width     = '12px';
        cursor.style.height    = '12px';
      });
      el.addEventListener('mouseleave', () => {
        ring.style.width       = '32px';
        ring.style.height      = '32px';
        ring.style.borderColor = 'rgba(0, 240, 255, 0.6)';
        cursor.style.width     = '8px';
        cursor.style.height    = '8px';
      });
    });

  /* ─────────────────────────────────────────────
     TOUCH — glowing dot + ripple on every tap
  ───────────────────────────────────────────── */
  } else {

    /* Hide the desktop cursor elements */
    cursor.style.display = 'none';
    ring.style.display   = 'none';

    /* Create a glowing trailing dot */
    const dot = document.createElement('div');
    dot.id = 'touch-dot';
    dot.style.cssText = `
      position: fixed;
      width: 10px;
      height: 10px;
      background: var(--cyan);
      border-radius: 50%;
      pointer-events: none;
      z-index: 9999;
      transform: translate(-50%, -50%);
      box-shadow: 0 0 12px var(--cyan), 0 0 28px rgba(0, 240, 255, 0.5);
      opacity: 0;
      transition: opacity 0.25s;
    `;
    document.body.appendChild(dot);

    /* Spawn a ripple at a position */
    function spawnRipple(x, y) {
      const ripple       = document.createElement('div');
      ripple.className   = 'touch-ripple';
      ripple.style.left  = x + 'px';
      ripple.style.top   = y + 'px';
      document.body.appendChild(ripple);
      setTimeout(() => ripple.remove(), 700);
    }

    /* Smooth dot movement */
    let dotX = 0, dotY = 0, targetX = 0, targetY = 0;

    (function moveDot() {
      dotX += (targetX - dotX) * 0.18;
      dotY += (targetY - dotY) * 0.18;
      dot.style.left = dotX + 'px';
      dot.style.top  = dotY + 'px';
      requestAnimationFrame(moveDot);
    })();

    /* Touch events */
    document.addEventListener('touchstart', e => {
      const t   = e.touches[0];
      targetX   = t.clientX;
      targetY   = t.clientY;
      dotX      = t.clientX;
      dotY      = t.clientY;
      dot.style.opacity = '1';
      spawnRipple(t.clientX, t.clientY);
    }, { passive: true });

    document.addEventListener('touchmove', e => {
      const t = e.touches[0];
      targetX = t.clientX;
      targetY = t.clientY;
    }, { passive: true });

    document.addEventListener('touchend', () => {
      setTimeout(() => { dot.style.opacity = '0'; }, 400);
    }, { passive: true });
  }

})();
