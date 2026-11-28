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
      'Designed and implemented an end-to-end MySQL data warehouse using Medallion Architecture to integrate CRM and ERP data, perform data cleaning, and prepare structured datasets for analytical reporting.',
    highlights: [
      'Bronze, Silver, and Gold architecture',
      'CRM and ERP data integration',
      'Data cleaning and transformation',
      'SQL-based Exploratory Data Analysis',
      'Advanced SQL queries',
      'Business-oriented analytical datasets'
    ],
    image: 'assets/images/mysql-project.png',
    imageAlt: 'Screenshot placeholder for the SQL Data Warehouse project',
    repositoryUrl: 'https://github.com/PrithiviRaja2003/sql-data-warehouse',
    details: [
      {
        title: 'Project overview',
        text: [
          'An end-to-end MySQL data warehouse built with Medallion Architecture. It integrates CRM and ERP data, cleans and transforms it, and prepares structured datasets for analytical reporting.',
          'Main objective: turn raw source data into reliable, business-oriented datasets that can be queried and reported on.'
        ]
      },
      {
        title: 'Business problem',
        text: [
          'CRM and ERP data come from separate source systems. They have to be integrated and cleaned before they can support trustworthy analysis and reporting.'
        ]
      },
      {
        title: 'Dataset information',
        list: [
          'Sources: CRM data and ERP data.',
          'Gold layer used downstream: a customers dimension, a products dimension and a sales fact table.',
          'In the Power BI project built on this layer, the sales fact table holds 60,398 rows and the customer dimension 18,484 customers.'
        ]
      },
      {
        title: 'Tools and technologies',
        list: [
          'MySQL and SQL for the warehouse, transformations and analysis.',
          'Medallion Architecture to keep raw, cleaned and business-ready data in separate layers.'
        ]
      },
      {
        title: 'Technical architecture',
        flow: ['CRM + ERP sources', 'Bronze', 'Silver', 'Gold', 'Power BI'],
        list: [
          'Bronze: raw CRM and ERP data.',
          'Silver: cleaned and standardised data.',
          'Gold: business-ready analytical datasets that feed reporting.'
        ]
      },
      {
        title: 'Implementation',
        list: [
          'Bronze, Silver and Gold layers in MySQL.',
          'CRM and ERP data integration.',
          'Data cleaning and transformation.',
          'SQL-based Exploratory Data Analysis.',
          'Advanced SQL queries on the analytical datasets.'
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
      'Developed an interactive Power BI dashboard using Gold-layer datasets from my MySQL data warehouse to analyze sales performance, customer behaviour, and business trends.',
    highlights: [
      'Power BI data modeling',
      'DAX measures and KPI calculations',
      'Interactive bookmark navigation',
      'Dynamic view toggles',
      'Custom tooltips',
      'Business-focused sales and customer analysis'
    ],
    image: 'assets/images/powerbi-dashboard.png',
    imageAlt: 'Screenshot placeholder for the Sales and Customer Analytics Dashboard',
    repositoryUrl: 'https://github.com/PrithiviRaja2003/Sales-and-Customer-Dashboard-Power-BI',
    details: [
      {
        title: 'Project overview',
        text: [
          'An interactive Power BI report built on the Gold-layer datasets of the MySQL data warehouse. It has Customer Analytics, Product Analytics and Sales Analytics pages, with bookmark navigation, dynamic view toggles and custom tooltips.',
          'Main objective: analyze sales performance, customer behaviour and business trends in one interactive report.'
        ]
      },
      {
        title: 'Business problem',
        text: [
          'Sales, customer and product questions normally need separate queries. The dashboard brings them into one report so trends and breakdowns can be explored with slicers and hover tooltips.'
        ]
      },
      {
        title: 'Dataset information',
        list: [
          'Source: the Gold layer of the MySQL data warehouse.',
          'Tables: a customers dimension, a products dimension and a sales fact table (60,398 rows).',
          'A date table built in DAX supports the time-based visuals and calculations.'
        ]
      },
      {
        title: 'Tools and technologies',
        list: [
          'Power BI for the data model, report pages, bookmarks and tooltips.',
          'DAX for measures, calculated columns and helper tables.',
          'MySQL as the source of the Gold-layer data.'
        ]
      },
      {
        title: 'Technical architecture',
        flow: ['MySQL Gold layer', 'Power BI data model', 'Report pages and tooltips'],
        list: [
          'The model combines a sales fact table with customer, product and date tables.',
          'Report pages: Customer Analytics, Product Analytics and Sales Analytics.'
        ]
      },
      {
        title: 'Implementation',
        list: [
          'DAX layer: 65 measures, 12 calculated columns and 6 calculated tables, documented in a DAX reference.',
          'Percentage-of-total measures use REMOVEFILTERS so that other slicers keep working.',
          'Month-over-month growth uses DATEADD, with an arrow indicator built from text.',
          'Dynamic titles and labels use SELECTEDVALUE.',
          'Custom tooltip pages for gender, marital status, country (with flag images), customer acquisition (with a mini trend), product line, product category and maintenance.',
          'Country flags are SVG images returned by a DAX measure, so they work without internet access.',
          'Bookmark navigation and dynamic view toggles.'
        ]
      },
      {
        title: 'Challenges and solutions',
        list: [
          { strong: 'Tooltip tables must show every row while one value is hovered.', text: 'A disconnected helper table with no relationships, plus REMOVEFILTERS and SELECTEDVALUE in the measures, keeps all rows visible.' },
          { strong: 'Customer acquisition has to follow the customer creation date, not the order date.', text: 'An inactive relationship to the date table is switched on inside the measure with USERELATIONSHIP.' },
          { strong: 'Month labels such as "Mar 2013" sort alphabetically.', text: 'A numeric sort column (year x 100 + month) is used as the sort-by column.' }
        ]
      },
      {
        title: 'Results and insights',
        list: [
          'Total sales of 29.36M from 27,659 orders, for order dates from 29 Dec 2010 to 28 Jan 2014.',
          'The sales trend peaks in 2013 at 16.34M.',
          'Customer base of 18,484 customers: 50.54% male, 49.38% female and 0.08% unknown gender.'
        ]
      }
    ]
  },
  {
    id: 'predictive-maintenance',
    title: 'Predictive Maintenance Dashboard',
    filters: ['excel'],
    tech: ['Microsoft Excel', 'Pivot Tables', 'Data Analytics'],
    status: 'completed',
    description:
      'Developed an Excel-based analytical and reporting dashboard to organize maintenance data, monitor operational metrics, and present maintenance-related insights.',
    highlights: [
      'Excel-based data analysis',
      'Pivot Tables',
      'Excel formulas',
      'Dashboard development',
      'Operational metric tracking'
    ],
    image: 'assets/images/excel-dashboard.png',
    imageAlt: 'Screenshot placeholder for the Predictive Maintenance Dashboard',
    repositoryUrl: 'https://github.com/PrithiviRaja2003/Advanced-Excel-based-Data-Analytics-Project-Predictive-Maintenance-Dashboard',
    details: [
      {
        title: 'Project overview',
        text: [
          'An Excel-based analytical and reporting dashboard for maintenance data.',
          'Main objective: organize maintenance data, monitor operational metrics and present maintenance-related insights.'
        ]
      },
      {
        title: 'Business problem',
        text: [
          'Maintenance data needs to be organized so that operational metrics can be monitored and maintenance-related insights can be presented clearly.'
        ]
      },
      {
        title: 'Tools and technologies',
        list: [
          'Microsoft Excel for analysis, formulas and the dashboard.',
          'Pivot Tables to summarize the maintenance data.'
        ]
      },
      {
        title: 'Implementation',
        list: [
          'Excel-based data analysis.',
          'Pivot Tables.',
          'Excel formulas.',
          'Dashboard development.',
          'Operational metric tracking.'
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
