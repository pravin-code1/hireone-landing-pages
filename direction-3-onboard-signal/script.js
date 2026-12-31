/* Direction 3: Obsidian Atmospheric Software — Thread Switcher, Hub & Modal */
(function () {
  'use strict';

  const THREADS = {
    'maya': {
      q: 'Screening Maya Lin against Mandate #418 (Senior Product Designer)',
      a: '96% Match · B2B SaaS design systems (7 yrs). Strong portfolio alignment across enterprise workflows. No requirement gaps flagged — ready for client submission.'
    },
    'daniel': {
      q: 'Screening Daniel Okafor against Mandate #418',
      a: '92% Match · Fintech product lead (6 yrs). AI video screen confirmed stakeholder alignment and complex workflow depth. Interview scheduled.'
    },
    'priya': {
      q: 'Screening Priya Nair against Mandate #418',
      a: '88% Match · Enterprise UX (5 yrs). Strong systems thinking; 1 yr below target tenure noted for recruiter validation.'
    },
    'lucas': {
      q: 'Screening Lucas Meyer against Mandate #418',
      a: 'Gap flagged · Agency brand background lacks B2B SaaS product systems requirement. Deprioritized from shortlist automatically.'
    },
    'elena': {
      q: 'Evaluating Elena Rostova for Staff Backend Engineer',
      a: 'Strong Match · 9 yrs distributed systems. Built high-throughput Go & Postgres pipelines; video screen confirms architecture depth.'
    },
    'marcus': {
      q: 'Evaluating Marcus Vance for Staff Backend Engineer',
      a: 'Role Aligned · 8 yrs platform APIs and multi-region scaling. Context brief ready for hiring manager review.'
    },
    'sana': {
      q: 'Evaluating Sana Al-Mansoor for Staff Backend Engineer',
      a: 'Shortlisted · 7 yrs cloud architecture & observability. Live technical interview already coordinated.'
    },
    'app184': {
      q: 'Evaluating Applicant #184 for Staff Backend Engineer',
      a: 'Gap flagged early · Missing production database scaling requirement — surfaced before live interview time was spent.'
    }
  };

  /* 1. Dark Window Thread Switcher */
  const inboxBtns = document.querySelectorAll('.inbox__btn');
  const qEl = document.querySelector('[data-thread-q]');
  const aEl = document.querySelector('[data-thread-a]');
  inboxBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      const data = THREADS[btn.getAttribute('data-thread')];
      if (!data) return;
      inboxBtns.forEach((b) => b.classList.toggle('is-on', b === btn));
      if (qEl) qEl.textContent = data.q;
      if (aEl) aEl.textContent = data.a;
    });
  });

  /* 2. Interactive Hub-and-Spoke Readout */
  const MODS = {
    'applications': {
      title: 'Applications',
      desc: 'Capture, organize, and track every applicant across active roles in a single structured intake stream.',
      cards: [{ h: 'Centralized intake', b: 'All channels feed directly into one role pipeline.' }, { h: 'Zero manual sorting', b: 'Profiles are structured automatically as they arrive.' }]
    },
    'ai-screening': {
      title: 'AI Screening',
      desc: 'Evaluate candidates against job requirements at scale before recruiters spend hours reading mismatched resumes.',
      cards: [{ h: 'Criteria-based review', b: 'Assess skills and experience against every requirement.' }, { h: 'Consistent evaluation', b: 'Apply structured standards across high volume.' }]
    },
    'candidate-screening': {
      title: 'Candidate Screening',
      desc: 'Filter large applicant pools against must-have criteria so recruiters review stronger matches first.',
      cards: [{ h: 'Rapid triage', b: 'Turn hundreds of resumes into a focused queue.' }, { h: 'Early gap checks', b: 'Flag missing skills before booking interviews.' }]
    },
    'candidate-ranking': {
      title: 'Candidate Ranking',
      desc: 'Surface the profiles that deserve recruiter attention first, ready to validate and submit.',
      cards: [{ h: 'Prioritized queue', b: 'Top-matching candidates rise straight to the top.' }, { h: 'Faster client delivery', b: 'Submit stronger shortlists ahead of competing teams.' }]
    },
    'ai-ranking': {
      title: 'AI Ranking',
      desc: 'Prioritize candidates by role fit with clear evidence so your team knows who to review first.',
      cards: [{ h: 'Transparent reasoning', b: 'Understand why each candidate ranks where they do.' }, { h: 'Time saved', b: 'Skip reviewing profiles that never fit the role.' }]
    },
    'candidate-insights': {
      title: 'Candidate Insights',
      desc: 'Understand candidate fit, strengths, and gaps before making contact or sharing with hiring managers.',
      cards: [{ h: 'Fit & gap summary', b: 'Clear strengths and missing criteria at a glance.' }, { h: 'Unified context', b: 'Resumes, notes, and screening aligned in one dossier.' }]
    },
    'video-screening': {
      title: 'Video Screening',
      desc: 'Gather deeper candidate responses asynchronously before committing recruiter or client calendar time.',
      cards: [{ h: 'Deeper signal', b: 'Review communication and role readiness early.' }, { h: 'Fewer wasted calls', b: 'Advance only validated candidates to live interviews.' }]
    },
    'video-interviews': {
      title: 'Video Interviews',
      desc: 'Collect structured candidate video responses alongside resumes and evaluation notes.',
      cards: [{ h: 'Structured prompts', b: 'Compare candidate answers consistently across the shortlist.' }, { h: 'Async review', b: 'Hiring managers review responses on their own schedule.' }]
    },
    'interview-scheduling': {
      title: 'Interview Scheduling',
      desc: 'Move qualified candidates forward without unnecessary delays or back-and-forth calendar messages.',
      cards: [{ h: 'Direct coordination', b: 'Schedule interviews straight from the candidate queue.' }, { h: 'Candidate momentum', b: 'Reduce drop-off between screening and live panels.' }]
    },
    'candidate-communication': {
      title: 'Candidate Communication',
      desc: 'Keep candidates updated at every stage across multiple active client mandates.',
      cards: [{ h: 'Responsive updates', b: 'Prevent qualified talent from going cold.' }, { h: 'Full history', b: 'Every outreach message stays attached to the profile.' }]
    },
    'communication': {
      title: 'Communication',
      desc: 'Keep candidates informed and collect hiring-manager feedback without chasing five email threads.',
      cards: [{ h: 'Candidate clarity', b: 'Timely stage updates built into the workflow.' }, { h: 'Manager feedback', b: 'Fast shortlist approvals without inbox clutter.' }]
    },
    'recruitment-analytics': {
      title: 'Recruitment Analytics',
      desc: 'Track time-to-shortlist, pipeline movement, source effectiveness, and recruiter capacity in real time.',
      cards: [{ h: 'Spot slowdowns', b: 'See exactly where candidates stall or drop out.' }, { h: 'Capacity visibility', b: 'Balance active role load across the team.' }]
    }
  };

  document.querySelectorAll('[data-hub]').forEach((hub) => {
    const nodes = hub.querySelectorAll('[data-mod]');
    const titleEl = hub.querySelector('[data-mod-title]');
    const descEl = hub.querySelector('[data-mod-desc]');
    const cardsEl = hub.querySelector('[data-mod-cards]');
    nodes.forEach((node) => {
      node.addEventListener('click', () => {
        const mod = MODS[node.getAttribute('data-mod')];
        if (!mod) return;
        nodes.forEach((n) => n.setAttribute('aria-selected', String(n === node)));
        if (titleEl) titleEl.textContent = mod.title;
        if (descEl) descEl.textContent = mod.desc;
        if (cardsEl) {
          cardsEl.innerHTML = mod.cards.map((c) => `<div class="hub-card"><strong>${c.h}</strong><span>${c.b}</span></div>`).join('');
        }
      });
    });
  });

  /* 3. Modal */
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
