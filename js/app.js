/* ==========================================================================
   Portfolio behavior: Mao Miguel V. Arcebuche
   1. Editable content (PROJECTS)      ← edit this section only
   2. Diagram builders (inline SVG)
   3. Rendering, filter and view toggle
   4. Mobile menu
   5. Copy email
   6. Init
   ========================================================================== */

/* Lets the stylesheet apply its JS-only rules (collapsed menu, toggle button). */
document.documentElement.classList.add('js');

/* --------------------------------------------------------------------------
   1. EDITABLE CONTENT
   Replace the [X] tokens and bracketed text with real details, then set
   placeholder: false to remove the PLACEHOLDER badge from that card.
   category must be one of: "Data Analysis", "Databases & Systems",
   "Web Engineering" (it drives the filter buttons).
   diagram.type must be: "bars", "er", or "architecture".
   -------------------------------------------------------------------------- */
const PROJECTS = [
  {
    id: 'scin-analysis',
    title: 'SCIN dataset: coverage analysis',
    category: 'Data Analysis',
    problem:
      'Dermatology image datasets can under-represent some skin tones and conditions. How well does the SCIN dataset cover different groups?',
    constraints:
      'Public dataset with self-reported, crowdsourced labels and no clinical ground truth. This is a coverage analysis, not a diagnostic or medical claim.',
    decision:
      'Analyze metadata and label distributions (skin tone, demographics, condition labels) instead of training a diagnostic model.',
    contribution:
      '[PLACEHOLDER: describe your actual part: cleaning, exploratory analysis, visualizations.]',
    result:
      '[PLACEHOLDER: X% of records with usable skin-tone labels; X condition categories; key finding.]',
    lesson:
      '[PLACEHOLDER: e.g. patterns in missing labels can matter as much as the labels themselves.]',
    diagram: {
      type: 'bars',
      caption: 'Placeholder: record counts by skin-tone group. Replace with the real chart.'
    },
    evidence: {
      stack: ['Python', 'Pandas', 'NumPy', 'Matplotlib'],
      notes: '[PLACEHOLDER: link to notebook or repository]'
    },
    placeholder: true
  },
  {
    id: 'calorie-database',
    title: 'Calorie database from Quezon City franchise disclosures',
    category: 'Databases & Systems',
    problem:
      'Franchise calorie counts are scattered across menus and formats, so they cannot be compared or queried.',
    constraints:
      'Inconsistent serving sizes and item names; data is self-declared by franchises. [PLACEHOLDER: cite the ordinance and its coverage.]',
    decision:
      'A normalized relational schema (franchise, menu item, nutrition facts) with SQL checks for missing or implausible values.',
    contribution:
      '[PLACEHOLDER: schema design, data entry or ETL, QA queries.]',
    result:
      '[PLACEHOLDER: X franchises, X items, X QA rules, X issues caught.]',
    lesson:
      '[PLACEHOLDER: e.g. normalizing serving sizes early prevented unfair comparisons.]',
    diagram: {
      type: 'er',
      caption: 'Placeholder: entity-relationship sketch. Replace with the final schema.'
    },
    evidence: {
      stack: ['MySQL', 'SQL QA', 'Schema normalization'],
      notes: '[PLACEHOLDER: link to schema file or repository]'
    },
    placeholder: true
  },
  {
    id: 'calorie-web-app',
    title: 'Calorie database web app',
    category: 'Web Engineering',
    problem:
      'A database nobody can browse has little practical use. This app makes the calorie data searchable for ordinary users.',
    constraints:
      '[PLACEHOLDER: hosting limits, mobile use, data freshness.]',
    decision:
      '[PLACEHOLDER: e.g. PHP + MySQL backend versus pre-exported JSON, and why.]',
    contribution:
      '[PLACEHOLDER: search and filter interface, backend queries, deployment.]',
    result:
      '[PLACEHOLDER: X searchable items; page load X s; tested on X devices.]',
    lesson:
      '[PLACEHOLDER: one lesson from building or deploying it.]',
    diagram: {
      type: 'architecture',
      caption: 'Placeholder: request flow from browser to database. Replace with the final architecture.'
    },
    evidence: {
      stack: ['HTML5', 'CSS3', 'JavaScript', 'PHP', 'MySQL'],
      notes: '[PLACEHOLDER: link to live app or repository]'
    },
    placeholder: true
  }
];

/* --------------------------------------------------------------------------
   2. DIAGRAM BUILDERS (inline SVG; classes are defined in styles.css)
   -------------------------------------------------------------------------- */
const DIAGRAMS = {
  bars: (label) => `
    <svg viewBox="0 0 320 160" role="img" aria-label="${label}">
      <line class="d-line" x1="30" y1="130" x2="300" y2="130"/>
      <rect class="d-bar" x="50"  y="40"  width="40" height="90"/>
      <rect class="d-bar" x="115" y="70"  width="40" height="60"/>
      <rect class="d-bar" x="180" y="95"  width="40" height="35"/>
      <rect class="d-bar" x="245" y="112" width="40" height="18"/>
      <text class="d-text" x="50"  y="148">A</text>
      <text class="d-text" x="115" y="148">B</text>
      <text class="d-text" x="180" y="148">C</text>
      <text class="d-text" x="245" y="148">D</text>
    </svg>`,

  er: (label) => `
    <svg viewBox="0 0 320 160" role="img" aria-label="${label}">
      <rect class="d-box" x="10"  y="55" width="85" height="50"/>
      <rect class="d-box" x="120" y="55" width="85" height="50"/>
      <rect class="d-box" x="230" y="55" width="80" height="50"/>
      <line class="d-line" x1="95"  y1="80" x2="120" y2="80"/>
      <line class="d-line" x1="205" y1="80" x2="230" y2="80"/>
      <text class="d-text" x="22"  y="84">franchise</text>
      <text class="d-text" x="128" y="84">menu_item</text>
      <text class="d-text" x="236" y="78">nutrition</text>
      <text class="d-text" x="236" y="94">_facts</text>
    </svg>`,

  architecture: (label) => `
    <svg viewBox="0 0 320 160" role="img" aria-label="${label}">
      <rect class="d-box" x="10"  y="55" width="80" height="50"/>
      <rect class="d-box" x="120" y="55" width="80" height="50"/>
      <rect class="d-box" x="230" y="55" width="80" height="50"/>
      <line class="d-line" x1="90"  y1="80" x2="120" y2="80"/>
      <line class="d-line" x1="200" y1="80" x2="230" y2="80"/>
      <text class="d-text" x="28"  y="84">Browser</text>
      <text class="d-text" x="134" y="78">Server</text>
      <text class="d-text" x="134" y="94">(PHP)</text>
      <text class="d-text" x="246" y="84">MySQL</text>
    </svg>`
};

/* --------------------------------------------------------------------------
   3. RENDERING, FILTER AND VIEW TOGGLE
   -------------------------------------------------------------------------- */
const state = { filter: 'All', view: 'summary' };

function esc(value) {
  const el = document.createElement('div');
  el.textContent = value;
  return el.innerHTML;
}

function cardHTML(p) {
  const buildDiagram = DIAGRAMS[p.diagram.type];
  const svg = buildDiagram ? buildDiagram(esc(p.diagram.caption)) : '';
  const stack = p.evidence.stack.map((t) => `<li class="tag">${esc(t)}</li>`).join('');

  return `
    <article class="project-card" data-category="${esc(p.category)}" aria-labelledby="${p.id}-title">
      <div class="project-card__top">
        <span class="tag">${esc(p.category)}</span>
        ${p.placeholder ? '<span class="tag tag--placeholder">PLACEHOLDER</span>' : ''}
      </div>
      <h3 class="project-card__title" id="${p.id}-title">${esc(p.title)}</h3>

      <dl class="fields card__summary">
        <div><dt>Problem</dt><dd>${esc(p.problem)}</dd></div>
        <div><dt>Key technical decision</dt><dd>${esc(p.decision)}</dd></div>
        <div><dt>Result</dt><dd>${esc(p.result)}</dd></div>
        <div><dt>Lesson learned</dt><dd>${esc(p.lesson)}</dd></div>
      </dl>

      <figure class="diagram">
        ${svg}
        <figcaption>${esc(p.diagram.caption)}</figcaption>
      </figure>

      <div class="card__evidence">
        <dl class="fields">
          <div><dt>Constraints</dt><dd>${esc(p.constraints)}</dd></div>
          <div><dt>Personal contribution</dt><dd>${esc(p.contribution)}</dd></div>
        </dl>
        <ul class="tag-list" aria-label="Technology stack">${stack}</ul>
        <p class="evidence-notes">${esc(p.evidence.notes)}</p>
      </div>
    </article>`;
}

function renderProjects() {
  const grid = document.getElementById('project-grid');
  if (!grid) return;

  const visible = PROJECTS.filter(
    (p) => state.filter === 'All' || p.category === state.filter
  );

  grid.dataset.view = state.view;
  grid.innerHTML = visible.map(cardHTML).join('');

  const status = document.getElementById('filter-status');
  if (status) {
    const viewName = state.view === 'summary' ? 'summary view' : 'technical evidence view';
    status.textContent =
      `Showing ${visible.length} of ${PROJECTS.length} projects: ${state.filter}, ${viewName}.`;
  }
}

function setPressed(buttons, activeButton) {
  buttons.forEach((b) => b.setAttribute('aria-pressed', String(b === activeButton)));
}

function initControls() {
  const filterButtons = document.querySelectorAll('[data-filter]');
  const viewButtons = document.querySelectorAll('[data-view]');

  filterButtons.forEach((btn) => {
    btn.addEventListener('click', () => {
      state.filter = btn.dataset.filter;
      setPressed(filterButtons, btn);
      renderProjects();
    });
  });

  viewButtons.forEach((btn) => {
    btn.addEventListener('click', () => {
      state.view = btn.dataset.view;
      setPressed(viewButtons, btn);
      renderProjects();
    });
  });
}

/* --------------------------------------------------------------------------
   4. MOBILE MENU
   -------------------------------------------------------------------------- */
function initMenu() {
  const toggle = document.querySelector('.nav-toggle');
  const nav = document.getElementById('primary-nav');
  if (!toggle || !nav) return;

  const setOpen = (open) => toggle.setAttribute('aria-expanded', String(open));

  toggle.addEventListener('click', () => {
    setOpen(toggle.getAttribute('aria-expanded') !== 'true');
  });

  nav.addEventListener('click', (e) => {
    if (e.target.closest('a')) setOpen(false);
  });

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && toggle.getAttribute('aria-expanded') === 'true') {
      setOpen(false);
      toggle.focus();
    }
  });
}

/* --------------------------------------------------------------------------
   5. COPY EMAIL
   -------------------------------------------------------------------------- */
function initCopyEmail() {
  const button = document.getElementById('copy-email');
  const status = document.getElementById('copy-status');
  if (!button || !status) return;

  let timer;
  const say = (message) => {
    status.textContent = message;
    clearTimeout(timer);
    timer = setTimeout(() => { status.textContent = ''; }, 4000);
  };

  const fallbackCopy = (text) => {
    const area = document.createElement('textarea');
    area.value = text;
    area.setAttribute('readonly', '');
    area.style.position = 'fixed';
    area.style.opacity = '0';
    document.body.appendChild(area);
    area.select();
    let ok = false;
    try { ok = document.execCommand('copy'); } catch (err) { ok = false; }
    document.body.removeChild(area);
    return ok;
  };

  button.addEventListener('click', async () => {
    const email = button.dataset.email;
    try {
      if (navigator.clipboard && window.isSecureContext) {
        await navigator.clipboard.writeText(email);
        say('Email address copied.');
      } else if (fallbackCopy(email)) {
        say('Email address copied.');
      } else {
        say('Copy failed. Select the address above and copy it manually.');
      }
    } catch (err) {
      say(fallbackCopy(email)
        ? 'Email address copied.'
        : 'Copy failed. Select the address above and copy it manually.');
    }
  });
}

/* --------------------------------------------------------------------------
   6. INIT
   -------------------------------------------------------------------------- */
function init() {
  const year = document.getElementById('year');
  if (year) year.textContent = new Date().getFullYear();

  initControls();
  initMenu();
  initCopyEmail();
  renderProjects();
}

if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', init);
} else {
  init();
}
