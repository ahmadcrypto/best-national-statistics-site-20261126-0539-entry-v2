// Indonesia in Numbers: hash routes, one page per section. The figures live
// in data.js, so the site needs no network. window.__shotReady is false
// while a page renders and true once it is on screen, so a screenshot script
// knows when to capture.
//
//   #/                overview
//   #/penduduk        population
//   #/ekonomi         economy
//   #/tenaga-kerja    employment
//   #/pendidikan      education
//   #/kesehatan       health
//   #/sumber          sources

import { economy, education, employment, health, home, missing, population, sources } from './views.js';

const app = document.getElementById('app');
// Hash slugs are Indonesian; each maps to the page function that renders it.
const routes = {
  '': home,
  penduduk: population,
  ekonomi: economy,
  'tenaga-kerja': employment,
  pendidikan: education,
  kesehatan: health,
  sumber: sources,
};
const titles = {
  '': 'Indonesia in Numbers',
  penduduk: 'Population | Indonesia in Numbers',
  ekonomi: 'Economy | Indonesia in Numbers',
  'tenaga-kerja': 'Employment | Indonesia in Numbers',
  pendidikan: 'Education | Indonesia in Numbers',
  kesehatan: 'Health | Indonesia in Numbers',
  sumber: 'Sources | Indonesia in Numbers',
};

function wirePopulation() {
  const input = document.getElementById('prov-search');
  if (!input) return;
  input.addEventListener('input', () => {
    const q = input.value.trim().toLowerCase();
    const rows = document.querySelectorAll('#prov-table tbody tr');
    let shown = 0;
    rows.forEach((tr) => {
      const text = tr.textContent.toLowerCase();
      const keep = !q || text.includes(q);
      tr.style.display = keep ? '' : 'none';
      if (keep) shown += 1;
    });
    const body = document.querySelector('#prov-table tbody');
    let note = document.getElementById('prov-none');
    if (shown === 0) {
      if (!note) {
        note = document.createElement('p');
        note.id = 'prov-none';
        note.textContent = 'No province matches that search.';
        body.parentElement.after(note);
      }
    } else if (note) {
      note.remove();
    }
  });
}

function wireEconomy() {
  const select = document.getElementById('year-select');
  if (!select) return;
  select.addEventListener('change', () => {
    const year = Number(select.value);
    app.innerHTML = economy(year);
    wireEconomy();
  });
}

function render() {
  window.__shotReady = false;
  const hash = location.hash || '#/';
  const slug = hash.replace(/^#\/?/, '').split('/')[0];
  const fn = routes[slug];
  document.title = titles[slug] || 'Not found | Indonesia in Numbers';
  if (slug === 'penduduk') {
    app.innerHTML = population();
    wirePopulation();
  } else if (slug === 'ekonomi') {
    app.innerHTML = economy();
    wireEconomy();
  } else if (fn) {
    app.innerHTML = fn();
  } else {
    app.innerHTML = missing();
  }
  document.querySelectorAll('nav a').forEach((a) => {
    a.classList.toggle('active', a.getAttribute('href') === `#/${slug}`);
  });
  window.scrollTo(0, 0);
  window.__shotReady = true;
}

window.addEventListener('hashchange', render);
render();
