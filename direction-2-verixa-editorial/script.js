/* Direction 2: Editorial Photography Studio — Accordion & Modal */
(function () {
  'use strict';

  /* 1. Expandable Workspace Spec Accordion */
  const triggers = document.querySelectorAll('.acc-trigger');
  triggers.forEach((btn) => {
    btn.addEventListener('click', () => {
      const expanded = btn.getAttribute('aria-expanded') === 'true';
      const panelId = btn.getAttribute('aria-controls');
      const panel = panelId ? document.getElementById(panelId) : null;

      triggers.forEach((other) => {
        if (other !== btn) {
          other.setAttribute('aria-expanded', 'false');
          const oid = other.getAttribute('aria-controls');
          const op = oid ? document.getElementById(oid) : null;
          if (op) op.hidden = true;
        }
      });

      btn.setAttribute('aria-expanded', String(!expanded));
      if (panel) panel.hidden = expanded;
    });
  });

  /* 2. Modal */
  const modal = document.getElementById('cta-modal');
  if (!modal) return;
  const mTitle = document.getElementById('modal-title');
  const mSub = document.getElementById('modal-sub');
  const mBtn = document.getElementById('modal-submit-btn');
  const form = document.getElementById('cta-form');
  const success = document.getElementById('modal-success');
  const sTitle = document.getElementById('modal-success-title');
  const sBody = document.getElementById('modal-success-body');
  const nameIn = document.getElementById('lead-name');
  let lastFocus = null;

  function openModal(mode, trigger) {
    lastFocus = trigger || document.activeElement;
    const isTrial = mode === 'trial';
    if (mTitle) mTitle.textContent = isTrial ? 'Start for Free' : 'Book a Demo';
    if (mSub) mSub.textContent = isTrial ? 'Create your HireOne workspace and start screening candidates faster.' : 'See how HireOne helps your team shortlist and move qualified candidates faster.';
    if (mBtn) mBtn.textContent = isTrial ? 'Start for Free' : 'Book a Demo';
    if (form) { form.hidden = false; form.reset(); }
    if (success) success.classList.remove('is-visible');
    modal.classList.add('is-open');
    modal.setAttribute('aria-hidden', 'false');
    document.body.style.overflow = 'hidden';
    if (nameIn) setTimeout(() => nameIn.focus(), 60);
  }

  function closeModal() {
    modal.classList.remove('is-open');
    modal.setAttribute('aria-hidden', 'true');
    document.body.style.overflow = '';
    if (lastFocus && typeof lastFocus.focus === 'function') lastFocus.focus();
  }

  document.querySelectorAll('[data-modal-open]').forEach((b) => b.addEventListener('click', () => openModal(b.getAttribute('data-modal-open'), b)));
  modal.querySelectorAll('[data-modal-close]').forEach((b) => b.addEventListener('click', closeModal));
  modal.addEventListener('click', (e) => { if (e.target === modal) closeModal(); });
  document.addEventListener('keydown', (e) => { if (e.key === 'Escape' && modal.classList.contains('is-open')) closeModal(); });

  if (form) {
    form.addEventListener('submit', (e) => {
      e.preventDefault();
      const isTrial = mBtn && mBtn.textContent.trim() === 'Start for Free';
      form.hidden = true;
      if (sTitle) sTitle.textContent = isTrial ? 'Workspace ready to set up' : 'Demo request received';
      if (sBody) sBody.textContent = isTrial ? 'Check your work email to activate your free HireOne workspace.' : 'Our team will reach out shortly to schedule your walkthrough.';
      if (success) success.classList.add('is-visible');
    });
  }
})();
