/* ==========================================================================
   Prithivi Raja - Data Analyst Portfolio
   To add a project: add one object to PROJECTS below. Nothing else changes.
   Fields: id, title, filters, tech, status, description, highlights,
           image, imageAlt, repositoryUrl, details
   - status "completed" shows a normal card; "in-progress" shows a compact card.
   - details is a list of case-study sections; leave out any section that
     the repository documentation does not support.
   ========================================================================== */

const PROJECTS = [

{
  id: 'sql-data-warehouse',
  title: 'SQL Data Warehouse & Analytics Project',
  filters: ['mysql'],
  tech: ['MySQL', 'SQL', 'Data Warehousing'],
  status: 'completed',

  description:
    'Built an end-to-end MySQL data warehouse using Medallion Architecture to integrate CRM and ERP data, clean and transform records, and prepare business-ready datasets for analysis and reporting.',

  highlights: [
    'Designed a Bronze, Silver, and Gold data warehouse',
    'Integrated CRM and ERP source data',
    'Performed data cleaning and transformation using SQL',
    'Conducted Exploratory Data Analysis and advanced SQL analysis',
    'Created business-ready fact and dimension tables'
  ],

  image: 'assets/images/mysql-project.png',
  imageAlt: 'MySQL data warehouse architecture diagram showing CRM and ERP sources flowing through Bronze, Silver, and Gold layers',

  repositoryUrl:
    'https://github.com/PrithiviRaja2003/sql-data-warehouse',

  details: [
    {
      title: 'Project Overview',
      text: [
        'Developed an end-to-end MySQL data warehouse to integrate CRM and ERP data and transform raw records into structured datasets for business analysis.',
        'The project follows Medallion Architecture to organise data processing into Bronze, Silver, and Gold layers.'
      ]
    },
    {
      title: 'Architecture & Implementation',
      flow: ['CRM + ERP Sources', 'Bronze', 'Silver', 'Gold'],
      list: [
        'Bronze: Loaded raw CRM and ERP source data.',
        'Silver: Cleaned, standardised, and transformed the data.',
        'Gold: Created business-ready fact and dimension tables for analytical reporting.'
      ]
    },
    {
      title: 'Data Analysis',
      list: [
        'Performed Exploratory Data Analysis using SQL.',
        'Used joins, CTEs, window functions, and aggregations to analyse business data.',
        'Analysed customer, product, and sales information.',
        'Prepared structured datasets for downstream Power BI reporting.'
      ]
    },
    {
      title: 'Dataset',
      list: [
        'Integrated CRM and ERP datasets.',
        'Created a customer dimension with 18,484 records.',
        'Created a sales fact table containing 60,398 records.',
        'Developed a product dimension for product-level analysis.'
      ]
    },
    {
      title: 'Tools & Technologies',
      list: [
        'MySQL for database development and data processing.',
        'SQL for data loading, cleaning, transformation, and analysis.',
        'Medallion Architecture for structured data management.'
      ]
    }
  ]
},

  
{
  id: 'sales-customer-dashboard',
  title: 'Sales & Customer Analytics Dashboard',
  filters: ['powerbi', 'mysql'],
  tech: ['Power BI', 'DAX', 'MySQL'],
  status: 'completed',

  description:
    'Developed an interactive Power BI dashboard using the Gold layer of my MySQL Data Warehouse to analyze sales performance, customer behaviour, and product trends through dynamic KPIs and visual reports.',

  highlights: [
    'Connected Power BI to MySQL Gold-layer datasets',
    'Implemented Star Schema data modeling',
    'Created 45+ DAX measures for business KPIs',
    'Developed Sales, Customer, and Product analytics pages',
    'Built interactive bookmarks, dynamic views, and custom tooltips'
  ],

  image: 'assets/images/powerbi-dashboard.png',
  imageAlt: 'Power BI Sales and Customer Analytics dashboard showing KPI cards, sales trends, and category breakdowns',

  repositoryUrl:
    'https://github.com/PrithiviRaja2003/Sales-and-Customer-Dashboard-Power-BI',

  details: [
    {
      title: 'Project Overview',
      text: [
        'Developed an interactive Power BI dashboard using the Gold layer of my MySQL Data Warehouse.',
        'The dashboard brings Sales, Customer, and Product analytics together in one report to support business analysis and decision-making.'
      ]
    },
    {
      title: 'Data Source & Modeling',
      flow: ['MySQL Gold Layer', 'Power BI Star Schema', 'Interactive Dashboard'],
      list: [
        'Connected MySQL fact and dimension tables to Power BI.',
        'Implemented a Star Schema using sales, customer, product, and date tables.',
        'Created a DAX date table to support time-based analysis.'
      ]
    },
    {
      title: 'Dashboard Analysis',
      list: [
        'Sales: Analyzed revenue, order counts, average order value, monthly trends, and product performance.',
        'Customer: Explored customer demographics, customer acquisition, and monthly acquisition trends.',
        'Product: Analyzed product counts, average costs, product categories, product lines, and maintenance distribution.'
      ]
    },
    {
      title: 'DAX & Interactive Features',
      list: [
        'Created 45+ DAX measures for KPIs, percentage calculations, growth analysis, and dynamic filtering.',
        'Used SELECTEDVALUE() for dynamic titles and labels.',
        'Implemented bookmarks and the Selection Pane to switch between dashboard pages and Chart/Table views.',
        'Designed custom report-page tooltips with dynamic metrics and SVG-based country flags.',
        'Added slicers, visual interactions, and one-click filter reset controls.'
      ]
    },
    {
      title: 'Key Outcomes',
      list: [
        'Built a unified dashboard covering sales, customer, and product performance.',
        'Enabled interactive exploration through dynamic KPIs, slicers, bookmarks, and tooltips.',
        'Connected the Power BI report directly to the Gold-layer datasets created in the MySQL Data Warehouse project.'
      ]
    }
  ]
}, 
{
  id: 'predictive-maintenance',
  title: 'Manufacturing Predictive Maintenance Dashboard',
  filters: ['excel'],
  tech: ['Microsoft Excel', 'PivotTables', 'PivotCharts', 'Macros'],
  status: 'completed',

  description:
    'Developed an interactive Excel dashboard using manufacturing data from 2,000 machines to analyze machine performance, failures, maintenance activities, downtime, and operational trends.',

  highlights: [
    'Analyzed manufacturing data covering 2,000 machines',
    'Cleaned and transformed data for analysis',
    'Created PivotTables, PivotCharts, and dynamic KPI cards',
    'Built interactive dashboards using slicers',
    'Automated dashboard operations using recorded macros'
  ],

  image: 'assets/images/excel-dashboard.png',
  imageAlt: 'Manufacturing Predictive Maintenance Dashboard developed in Excel showing equipment KPIs, charts, and slicers',

  repositoryUrl:
    'https://github.com/PrithiviRaja2003/Advanced-Excel-based-Data-Analytics-Project-Predictive-Maintenance-Dashboard',

  details: [
    {
      title: 'Project Overview',
      text: [
        'Designed and developed an interactive Excel dashboard to analyze machine performance, failures, maintenance activities, downtime, repair costs, and power consumption.',
        'The project uses a dataset covering 2,000 manufacturing machines to monitor operational performance and identify maintenance-related patterns.'
      ]
    },
    {
      title: 'Data Preparation & Analysis',
      list: [
        'Cleaned unwanted and NULL values and standardized the dataset.',
        'Created analytical columns for failure risk, maintenance status, recent failures, failure counts, and cost categorization.',
        'Analyzed shift-wise failures, planned vs. unplanned maintenance, machine age, downtime, and environmental impact.'
      ]
    },
    {
      title: 'Dashboard Development',
      list: [
        'Created dynamic KPI cards to monitor machine and maintenance performance.',
        'Used PivotTables and PivotCharts to summarize and visualize operational data.',
        'Added interactive slicers for dynamic filtering and reporting.',
        'Applied conditional formatting, data bars, and icon sets to highlight important indicators.',
        'Used hyperlinks for navigation between dashboard sheets.'
      ]
    },
    {
      title: 'Automation & Tools',
      list: [
        'Recorded macros to automate dashboard refresh and slicer reset.',
        'Implemented dashboard mode and PDF export functionality.',
        'Developed the workbook using Microsoft Excel and Macro-Enabled Workbook (.xlsm) format.'
      ]
    },
    {
      title: 'Key Outcomes',
      list: [
        'Analyzed operational data covering 2,000 manufacturing machines.',
        'Built an interactive dashboard for monitoring machine performance and maintenance indicators.',
        'Presented failure, downtime, and maintenance patterns through dynamic reports.',
        'Reduced repetitive dashboard operations using recorded macros.'
      ]
    }
  ]
},

  {
    id: 'python-data-analysis',
    title: 'Python Data Analysis',
    filters: ['python'],
    tech: ['Python', 'Pandas', 'NumPy'],
    status: 'in-progress',
    description:
      'Currently developing practical Python data analysis skills, focusing on data cleaning, manipulation, transformation, and exploratory data analysis using Pandas and NumPy.',
    highlights: [],
    image: 'assets/images/python-analysis.png',
    imageAlt: 'Screenshot placeholder for the Python data analysis project',
    repositoryUrl: '',
    details: []
  }
];

const FILTER_LABELS = { all: 'All', mysql: 'MySQL', powerbi: 'Power BI', excel: 'Excel', python: 'Python' };
const EMAIL = 'prithiviraja890@gmail.com';

/* ---------- small DOM helper ---------- */
function el(tag, attrs, children) {
  const node = document.createElement(tag);
  if (attrs) {
    Object.keys(attrs).forEach(function (k) {
      if (k === 'class') node.className = attrs[k];
      else if (k === 'text') node.textContent = attrs[k];
      else if (attrs[k] !== null && attrs[k] !== undefined) node.setAttribute(k, attrs[k]);
    });
  }
  (children || []).forEach(function (c) { if (c) node.appendChild(c); });
  return node;
}

function iconLink(id) {
  const ns = 'http://www.w3.org/2000/svg';
  const svg = document.createElementNS(ns, 'svg');
  svg.setAttribute('class', 'icon');
  svg.setAttribute('aria-hidden', 'true');
  const use = document.createElementNS(ns, 'use');
  use.setAttribute('href', '#' + id);
  svg.appendChild(use);
  return svg;
}

/* ---------- toast ---------- */
let toastTimer;
function showToast(message) {
  const t = document.getElementById('toast');
  t.textContent = message;
  t.classList.add('is-visible');
  clearTimeout(toastTimer);
  toastTimer = setTimeout(function () { t.classList.remove('is-visible'); }, 2600);
}

/* ---------- project cards ---------- */
function buildCard(p) {
  const done = p.status === 'completed';
  const card = el('article', {
    class: 'project-card' + (done ? '' : ' project-card--progress'),
    'data-filters': p.filters.join(' '),
    'data-id': p.id
  });

  const media = el('div', { class: 'project-media' }, [
    el('img', { src: p.image, alt: p.imageAlt, width: '1280', height: '720', loading: 'lazy', decoding: 'async' })
  ]);

  const tags = el('ul', { class: 'tech-tags', 'aria-label': 'Technologies' }, p.tech.map(function (t) { return el('li', { text: t }); }));

  if (!done) {
    const left = el('div', null, [
      el('div', { class: 'progress-head' }, [
        el('h3', { text: p.title }),
        el('span', { class: 'badge badge-status', text: 'In progress' })
      ]),
      tags,
      el('p', { class: 'project-desc', text: p.description }),
      el('p', { class: 'progress-note', text: 'Not a completed project. The repository will be added after completion.' })
    ]);
    card.appendChild(el('div', { class: 'project-body' }, [left]));
    return card;
  }

  const body = el('div', { class: 'project-body' }, [
    el('h3', { text: p.title }),
    tags,
    el('p', { class: 'project-desc', text: p.description }),
    el('ul', { class: 'project-points', 'aria-label': 'Key implementation details' }, p.highlights.slice(0, 4).map(function (h) { return el('li', { text: h }); })),
    el('div', { class: 'project-actions' }, [
      el('button', { type: 'button', class: 'btn btn-primary btn-sm', 'data-open-project': p.id }, [
        document.createTextNode('View Project Details '), iconLink('i-arrow')
      ]),
      el('a', { class: 'btn btn-secondary btn-sm', href: p.repositoryUrl, target: '_blank', rel: 'noopener', 'aria-label': 'GitHub repository for ' + p.title }, [
        iconLink('i-github'), document.createTextNode(' GitHub Repository')
      ])
    ])
  ]);
  card.appendChild(media);
  card.appendChild(body);
  return card;
}

function renderProjects() {
  const grid = document.getElementById('project-grid');
  grid.textContent = '';
  PROJECTS.forEach(function (p) { grid.appendChild(buildCard(p)); });
}

/* ---------- filtering (no page reload) ---------- */
function setupFilters() {
  const bar = document.getElementById('project-filters');
  const status = document.getElementById('filter-status');
  bar.addEventListener('click', function (e) {
    const btn = e.target.closest('[data-filter]');
    if (!btn) return;
    const key = btn.getAttribute('data-filter');
    bar.querySelectorAll('[data-filter]').forEach(function (b) {
      const on = b === btn;
      b.classList.toggle('is-active', on);
      b.setAttribute('aria-pressed', on ? 'true' : 'false');
    });
    let shown = 0;
    document.querySelectorAll('.project-card').forEach(function (card) {
      const match = key === 'all' || card.getAttribute('data-filters').split(' ').indexOf(key) !== -1;
      card.hidden = !match;
      if (match) shown += 1;
    });
    status.textContent = 'Showing ' + shown + ' ' + (shown === 1 ? 'project' : 'projects') + ' for ' + FILTER_LABELS[key] + '.';
  });
}

/* ---------- case study dialog ---------- */
let lastTrigger = null;

function renderListItem(item) {
  if (typeof item === 'string') return el('li', { text: item });
  return el('li', null, [el('strong', { text: item.strong + ' ' }), el('span', { text: item.text })]);
}

function buildSection(s) {
  const sec = el('section', { class: 'case-section' }, [el('h3', { text: s.title })]);
  if (s.flow) {
    const flow = el('ul', { class: 'flow', 'aria-label': 'Data flow' });
    s.flow.forEach(function (step, i) {
      flow.appendChild(el('li', { text: step }));
      if (i < s.flow.length - 1) flow.appendChild(el('li', { class: 'flow-arrow', 'aria-hidden': 'true', text: '→' }));
    });
    sec.appendChild(flow);
  }
  (s.text || []).forEach(function (t) { sec.appendChild(el('p', { text: t })); });
  if (s.list) sec.appendChild(el('ul', null, s.list.map(renderListItem)));
  return sec;
}

function openProject(id, trigger) {
  const p = PROJECTS.filter(function (x) { return x.id === id; })[0];
  if (!p) return;
  const dialog = document.getElementById('case-dialog');
  const body = document.getElementById('case-body');
  lastTrigger = trigger || null;

  document.getElementById('case-kicker').textContent = p.tech.join(' | ');
  document.getElementById('case-title').textContent = p.title;
  body.textContent = '';
  body.appendChild(el('div', { class: 'case-media' }, [el('img', { src: p.image, alt: p.imageAlt, width: '1280', height: '720', decoding: 'async' })]));
  p.details.forEach(function (s) { body.appendChild(buildSection(s)); });

  const repo = el('section', { class: 'case-section' }, [
    el('h3', { text: 'Repository' }),
    el('div', { class: 'case-foot' }, [
      el('a', { class: 'btn btn-primary', href: p.repositoryUrl, target: '_blank', rel: 'noopener' }, [iconLink('i-github'), document.createTextNode(' View on GitHub')])
    ])
  ]);
  body.appendChild(repo);
  body.scrollTop = 0;

  if (typeof dialog.showModal === 'function') dialog.showModal();
  else dialog.setAttribute('open', '');
  document.body.classList.add('dialog-open');
}

function setupDialog() {
  const dialog = document.getElementById('case-dialog');
  document.getElementById('case-close').addEventListener('click', function () { dialog.close(); });
  dialog.addEventListener('click', function (e) { if (e.target === dialog) dialog.close(); });
  dialog.addEventListener('close', function () {
    document.body.classList.remove('dialog-open');
    if (lastTrigger && typeof lastTrigger.focus === 'function') lastTrigger.focus();
  });
  document.addEventListener('click', function (e) {
    const trigger = e.target.closest('[data-open-project]');
    if (trigger) openProject(trigger.getAttribute('data-open-project'), trigger);
  });
}

/* ---------- mobile navigation ---------- */
function setupNav() {
  const toggle = document.querySelector('.nav-toggle');
  const nav = document.getElementById('primary-nav');
  function setOpen(open) {
    nav.classList.toggle('is-open', open);
    toggle.setAttribute('aria-expanded', open ? 'true' : 'false');
    toggle.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
  }
  toggle.addEventListener('click', function () { setOpen(toggle.getAttribute('aria-expanded') !== 'true'); });
  nav.addEventListener('click', function (e) { if (e.target.closest('a')) setOpen(false); });
  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape' && toggle.getAttribute('aria-expanded') === 'true') { setOpen(false); toggle.focus(); }
  });
  window.addEventListener('resize', function () { if (window.innerWidth >= 960) setOpen(false); });
}

/* ---------- active section indicator ---------- */
function setupActiveSection() {
  const links = Array.prototype.slice.call(document.querySelectorAll('.primary-nav a'));
  const map = {};
  links.forEach(function (a) { map[a.getAttribute('href').slice(1)] = a; });
  const sections = Object.keys(map).map(function (id) { return document.getElementById(id); }).filter(Boolean);
  if (!('IntersectionObserver' in window)) return;
  const visible = {};
  const io = new IntersectionObserver(function (entries) {
    entries.forEach(function (en) { visible[en.target.id] = en.isIntersecting ? en.intersectionRatio : 0; });
    let best = null;
    sections.forEach(function (s) { if (visible[s.id] && (!best || visible[s.id] > visible[best.id])) best = s; });
    if (!best) return;
    links.forEach(function (a) {
      const on = a === map[best.id];
      a.classList.toggle('is-active', on);
      if (on) a.setAttribute('aria-current', 'true'); else a.removeAttribute('aria-current');
    });
  }, { rootMargin: '-35% 0px -55% 0px', threshold: [0, 0.1, 0.25, 0.5, 0.75, 1] });
  sections.forEach(function (s) { io.observe(s); });
}

/* ---------- copy email ---------- */
function setupCopyEmail() {
  const btn = document.getElementById('copy-email');
  const status = document.getElementById('copy-status');
  const label = btn.querySelector('span');
  function done(ok) {
    status.textContent = ok ? 'Email address copied to the clipboard.' : 'Copy was blocked. Select the address and copy it manually.';
    label.textContent = ok ? 'Copied' : 'Copy email';
    if (ok) showToast('Email copied: ' + EMAIL);
    setTimeout(function () { label.textContent = 'Copy email'; status.textContent = ''; }, 3000);
  }
  function fallback() {
    const ta = document.createElement('textarea');
    ta.value = EMAIL; ta.setAttribute('readonly', ''); ta.style.position = 'fixed'; ta.style.opacity = '0';
    document.body.appendChild(ta); ta.select();
    let ok = false;
    try { ok = document.execCommand('copy'); } catch (err) { ok = false; }
    document.body.removeChild(ta);
    done(ok);
  }
  btn.addEventListener('click', function () {
    if (navigator.clipboard && window.isSecureContext) {
      navigator.clipboard.writeText(EMAIL).then(function () { done(true); }, fallback);
    } else {
      fallback();
    }
  });
}

/* ---------- resume: friendly message until assets/resume.pdf is added ---------- */
function setupResume() {
  const links = document.querySelectorAll('[data-resume]');
  let missing = false;
  if (window.location.protocol.indexOf('http') === 0) {
    fetch('assets/resume.pdf', { method: 'HEAD' }).then(function (r) { missing = !r.ok; }).catch(function () {});
  }
  links.forEach(function (a) {
    a.addEventListener('click', function (e) {
      if (missing) {
        e.preventDefault();
        showToast('The resume PDF has not been added yet. Please check back soon or use the email link.');
      }
    });
  });
}

/* ---------- init ---------- */
document.getElementById('year').textContent = new Date().getFullYear();
renderProjects();
setupFilters();
setupDialog();
setupNav();
setupActiveSection();
setupCopyEmail();
setupResume();
