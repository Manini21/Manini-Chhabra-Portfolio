/* ============================================================
   intro.js — Opening cinematic screen removal
   ============================================================ */

(function initIntro() {
  // Remove the intro overlay from the DOM after its animation ends
  setTimeout(() => {
    const intro = document.getElementById('intro');
    if (intro) intro.remove();
  }, 4000);
})();
