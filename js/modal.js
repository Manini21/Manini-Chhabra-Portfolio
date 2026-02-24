/* ============================================================
   modal.js — Case Dossier popup open / close / populate
   ============================================================ */

(function initModal() {

  const overlay    = document.getElementById('caseModal');
  const modalBox   = document.getElementById('modalBox');
  const closeBtn   = document.getElementById('modalClose');

  if (!overlay || !modalBox || !closeBtn) return;
  if (typeof CASES === 'undefined') return;

  /* ── POPULATE + OPEN ── */
  function openModal(caseIndex) {
    const c = CASES[caseIndex];
    if (!c) return;

    // Fill content
    document.getElementById('m-casenum').textContent  = c.num;
    document.getElementById('m-title').textContent    = c.title;
    document.getElementById('m-intro').textContent    = c.intro;
    document.getElementById('m-problem').textContent  = c.problem;
    document.getElementById('m-approach').textContent = c.approach;

    // Status badge
    const statusEl    = document.getElementById('m-status');
    statusEl.textContent = c.statusText;
    statusEl.className   = 'modal-status ' + c.status;

    // Tech stack tags
    const tagsEl = document.getElementById('m-tags');
    tagsEl.innerHTML = c.tags
      .map(tag => `<span class="modal-tag">${tag}</span>`)
      .join('');

    // Action links
    const linksEl = document.getElementById('m-links');
    linksEl.innerHTML = '';

    if (c.github) {
      linksEl.innerHTML += `
        <a href="${c.github}" target="_blank" rel="noopener" class="modal-link primary">
          ⚙ GitHub Repository
        </a>`;
    }

    if (c.live) {
      linksEl.innerHTML += `
        <a href="${c.live}" target="_blank" rel="noopener" class="modal-link secondary">
          ↗ Live Deployment
        </a>`;
    } else {
      linksEl.innerHTML += `
        <span class="modal-link secondary disabled">
          ◐ Deployment Pending
        </span>`;
    }

    // Open overlay
    overlay.classList.add('open');
    document.body.style.overflow = 'hidden';
    modalBox.scrollTop = 0;
  }

  /* ── CLOSE ── */
  function closeModal() {
    overlay.classList.remove('open');
    document.body.style.overflow = '';
  }

  /* ── EVENT LISTENERS ── */

  // Open on card click
  document.querySelectorAll('.case-card').forEach(card => {
    card.addEventListener('click', () => {
      openModal(parseInt(card.dataset.case, 10));
    });

    // Touch support
    card.addEventListener('touchend', e => {
      e.preventDefault();
      openModal(parseInt(card.dataset.case, 10));
    });
  });

  // Close button
  closeBtn.addEventListener('click', closeModal);
  closeBtn.addEventListener('touchend', e => { e.preventDefault(); closeModal(); });

  // Click outside modal box
  overlay.addEventListener('click', e => {
    if (e.target === overlay) closeModal();
  });

  // Keyboard escape
  document.addEventListener('keydown', e => {
    if (e.key === 'Escape') closeModal();
  });

})();
