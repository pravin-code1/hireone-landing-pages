/* Direction 1: Software Collage Studio Interactive Controls */
(function () {
  'use strict';

  /* 1. Hero App Window Sidebar Filter */
  const sideBtns = document.querySelectorAll('.d-side__btn');
  const dRows = document.querySelectorAll('.d-win .d-row');
  sideBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      const mode = btn.getAttribute('data-win-filter');
      sideBtns.forEach((b) => b.classList.toggle('is-on', b === btn));
      dRows.forEach((row) => {
        const tier = row.getAttribute('data-tier');
        row.hidden = mode === 'shortlist' && tier !== 'shortlist';
      });
    });
  });

  /* 2. Pipeline Board Interactive Stage Filter */
  const pipeTabs = document.querySelectorAll('.pipe-tab');
  const pipeCols = document.querySelectorAll('.pipe-col');
  pipeTabs.forEach((tab) => {
    tab.addEventListener('click', () => {
      const target = tab.getAttribute('data-pipe-focus');
      pipeTabs.forEach((t) => t.classList.toggle('is-active', t === tab));
      pipeCols.forEach((col, i) => {
        col.classList.toggle('is-highlight', target === 'all' ? i === 0 : col.getAttribute('data-pipe-col') === target);
      });
    });
  });

  /* 3. Top-Tabbed App Showcase (One Workspace) */
  const MODS = {
    'applications': {
      title: 'Applications',
      desc: 'Capture, organize, and track every applicant across active roles in a single structured intake stream.',
      cards: [
        { h: 'Centralized intake', b: 'All channels feed directly into one role pipeline.' },
        { h: 'Zero manual sorting', b: 'Profiles are structured automatically as they arrive.' }
      ]
    },
    'ai-screening': {
      title: 'AI Screening',
      desc: 'Evaluate candidates against job requirements at scale before recruiters spend hours reading mismatched resumes.',
      cards: [
        { h: 'Criteria-based review', b: 'Assess skills and experience against every requirement.' },
        { h: 'Consistent evaluation', b: 'Apply structured standards across high volume.' }
      ]
    },
    'candidate-screening': {
      title: 'Candidate Screening',
      desc: 'Filter large applicant pools against must-have criteria so recruiters review stronger matches first.',
      cards: [
        { h: 'Rapid triage', b: 'Turn hundreds of resumes into a focused queue.' },
        { h: 'Early gap checks', b: 'Flag missing skills before booking interviews.' }
      ]
    },
    'candidate-ranking': {
      title: 'Candidate Ranking',
      desc: 'Surface the profiles that deserve recruiter attention first, ready to validate and submit.',
      cards: [
        { h: 'Prioritized queue', b: 'Top-matching candidates rise straight to the top.' },
        { h: 'Faster client delivery', b: 'Submit stronger shortlists ahead of competing teams.' }
      ]
    },
    'ai-ranking': {
      title: 'AI Ranking',
      desc: 'Prioritize candidates by role fit with clear evidence so your team knows who to review first.',
      cards: [
        { h: 'Transparent reasoning', b: 'Understand why each candidate ranks where they do.' },
        { h: 'Time saved', b: 'Skip reviewing profiles that never fit the role.' }
      ]
    },
    'candidate-insights': {
      title: 'Candidate Insights',
      desc: 'Understand candidate fit, strengths, and gaps before making contact or sharing with hiring managers.',
      cards: [
        { h: 'Fit & gap summary', b: 'Clear strengths and missing criteria at a glance.' },
        { h: 'Unified context', b: 'Resumes, notes, and screening aligned in one dossier.' }
      ]
    },
    'video-screening': {
      title: 'Video Screening',
      desc: 'Gather deeper candidate responses asynchronously before committing recruiter or client calendar time.',
      cards: [
        { h: 'Deeper signal', b: 'Review communication and role readiness early.' },
        { h: 'Fewer wasted calls', b: 'Advance only validated candidates to live interviews.' }
      ]
    },
    'video-interviews': {
      title: 'Video Interviews',
      desc: 'Collect structured candidate video responses alongside resumes and evaluation notes.',
      cards: [
        { h: 'Structured prompts', b: 'Compare candidate answers consistently across the shortlist.' },
        { h: 'Async review', b: 'Hiring managers review responses on their own schedule.' }
      ]
    },
    'interview-scheduling': {
      title: 'Interview Scheduling',
      desc: 'Move qualified candidates forward without unnecessary delays or back-and-forth calendar messages.',
      cards: [
        { h: 'Direct coordination', b: 'Schedule interviews straight from the candidate queue.' },
        { h: 'Candidate momentum', b: 'Reduce drop-off between screening and live panels.' }
      ]
    },
    'candidate-communication': {
      title: 'Candidate Communication',
      desc: 'Keep candidates updated at every stage across multiple active client mandates.',
      cards: [
        { h: 'Responsive updates', b: 'Prevent qualified talent from going cold.' },
        { h: 'Full history', b: 'Every outreach message stays attached to the profile.' }
      ]
    },
    'communication': {
      title: 'Communication',
      desc: 'Keep candidates informed and collect hiring-manager feedback without chasing five email threads.',
      cards: [
        { h: 'Candidate clarity', b: 'Timely stage updates built into the workflow.' },
        { h: 'Manager feedback', b: 'Fast shortlist approvals without inbox clutter.' }
      ]
    },
    'recruitment-analytics': {
      title: 'Recruitment Analytics',
      desc: 'Track time-to-shortlist, pipeline movement, source effectiveness, and recruiter capacity in real time.',
      cards: [
        { h: 'Spot slowdowns', b: 'See exactly where candidates stall or drop out.' },
        { h: 'Capacity visibility', b: 'Balance active role load across the team.' }
      ]
    }
  };

  document.querySelectorAll('[data-app-showcase]').forEach((box) => {
    const tabs = box.querySelectorAll('[data-mod]');
    const titleEl = box.querySelector('[data-mod-title]');
    const descEl = box.querySelector('[data-mod-desc]');
    const cardsEl = box.querySelector('[data-mod-cards]');
    tabs.forEach((tab) => {
      tab.addEventListener('click', () => {
        const mod = MODS[tab.getAttribute('data-mod')];
        if (!mod) return;
        tabs.forEach((t) => t.setAttribute('aria-selected', String(t === tab)));
        if (titleEl) titleEl.textContent = mod.title;
        if (descEl) descEl.textContent = mod.desc;
        if (cardsEl) {
          cardsEl.innerHTML = mod.cards.map((c) => `<div class="app-showcase__card"><strong>${c.h}</strong><span>${c.b}</span></div>`).join('');
        }
      });
    });
  });

  /* 4. Modal */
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
