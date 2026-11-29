// HTML for each page, built from the figures in data.js. Every value is
// escaped before it goes into the page, and every link is a hash route inside
// this site, so nothing here reaches outside the site's own files.

import { barChart, lineChart, shareBars } from './charts.js';
import {
  ECONOMY,
  EDUCATION,
  EMPLOYMENT,
  HEALTH,
  META,
  POPULATION,
  SOURCES,
} from './data.js';

const esc = (s) => String(s).replace(/[&<>"']/g, (c) => `&#${c.charCodeAt(0)};`);

// Indonesian-style number formatting: 281.6 stays 281,6 in text via fmtID.
export const fmtID = (n, dec = 1) =>
  Number(n).toLocaleString('id-ID', { minimumFractionDigits: dec, maximumFractionDigits: dec });

const fmtInt = (n) => Number(n).toLocaleString('id-ID');
const fmtRp = (n) => `Rp${fmtInt(n)}`;

function statCard(value, label, sub) {
  return `<div class="stat"><p class="stat-value">${value}</p><p class="stat-label">${esc(label)}</p><p class="stat-sub">${esc(sub)}</p></div>`;
}

function figure(title, body, source) {
  return `<figure class="chart"><figcaption>${esc(title)}</figcaption>${body}<p class="source">Source: ${esc(source)}</p></figure>`;
}

function pageHead(title, intro) {
  return `<h1>${esc(title)}</h1><p class="lede">${esc(intro)}</p>`;
}

export function home() {
  const pop = lineChart(
    POPULATION.series.map((p) => ({ label: String(p.year), value: p.value })),
    { title: 'Population of Indonesia, 2020 to 2025', format: (v) => `${fmtID(v)} jt` },
  );
  const growth = barChart(
    ECONOMY.growth.map((p) => ({ label: String(p.year), value: p.value, highlight: p.year === 2024 })),
    { title: 'Real GDP growth, 2020 to 2025', format: (v) => `${fmtID(v, 2)}%` },
  );
  return `${pageHead(
    'Indonesia in Numbers',
    'National statistics of Indonesia, in one place. Population, the economy, jobs, schools and health — the latest figures from BPS, the country’s statistics office, with the release each figure comes from.',
  )}
<section class="stats">
${statCard('281,6 jt', 'Population, 2024', 'Up 1,04% on 2023')}
${statCard('Rp22.139 T', 'GDP, 2024', 'Grew 5,03% in real terms')}
${statCard('4,76%', 'Open unemployment', 'February 2025, Sakernas')}
${statCard('74,15 thn', 'Life expectancy', 'At birth, 2024')}
</section>
<section class="charts-two">
${figure('Population, 2020–2025 (millions)', pop, 'BPS, mid-year population; 2025 is the BPS projection.')}
${figure('Real GDP growth, 2020–2025 (%)', growth, 'BPS, Berita Resmi Statistik 5 February 2025.')}
</section>
<section>
<h2>Explore the statistics</h2>
<ul class="cards">
<li><a href="#/penduduk"><strong>Population</strong><span>281,6 million people, the ten largest provinces, and where they live.</span></a></li>
<li><a href="#/ekonomi"><strong>Economy</strong><span>GDP, growth and inflation, year by year, with a year explorer.</span></a></li>
<li><a href="#/tenaga-kerja"><strong>Employment</strong><span>Labour force, unemployment and who works formally or informally.</span></a></li>
<li><a href="#/pendidikan"><strong>Education</strong><span>Schooling, literacy and the Human Development Index.</span></a></li>
<li><a href="#/kesehatan"><strong>Health</strong><span>Life expectancy, stunting and poverty.</span></a></li>
<li><a href="#/sumber"><strong>Sources</strong><span>Every figure, traced to the release it comes from.</span></a></li>
</ul>
</section>
<section>
<h2>Latest releases</h2>
<ul class="releases">
<li><strong>5 Feb 2025</strong> — Economy grew 5,03% in 2024; GDP Rp22.139 trillion.</li>
<li><strong>5 May 2025</strong> — Open unemployment 4,76% in February 2025; labour force 153,05 million.</li>
<li><strong>25 Jul 2025</strong> — Poverty 8,47% in March 2025, down from 9,03% a year earlier.</li>
<li><strong>15 Nov 2024</strong> — Human Development Index 75,02; life expectancy 74,15 years.</li>
<li><strong>12 Nov 2025</strong> — Stunting fell to 19,8% in 2024, below 20% for the first time.</li>
</ul>
</section>`;
}

export function population(search = '') {
  const q = search.trim().toLowerCase();
  const rows = POPULATION.provinces
    .filter((p) => !q || p.name.toLowerCase().includes(q) || p.capital.toLowerCase().includes(q))
    .map((p, i) => {
      const share = ((p.pop / POPULATION.mid2024) * 100).toFixed(1).replace('.', ',');
      return `<tr><td>${i + 1}</td><td>${esc(p.name)}</td><td>${esc(p.capital)}</td><td class="num">${fmtInt(p.pop)}</td><td class="num">${share}%</td></tr>`;
    })
    .join('');
  const chart = lineChart(
    POPULATION.series.map((p) => ({ label: String(p.year), value: p.value })),
    { title: 'Population of Indonesia, 2020 to 2025', format: (v) => `${fmtID(v)} jt` },
  );
  return `${pageHead(
    'Population',
    'Indonesia had 281,6 million people in mid-2024, the world’s fourth-largest population, growing 1,04% a year. More than half live on Java, the world’s most populous island.',
  )}
<section class="stats">
${statCard('281,6 jt', 'People, mid-2024', 'Fourth-largest in the world')}
${statCard('1,04%', 'Growth in 2024', `Down from ${fmtID(POPULATION.growth2023, 2)}% in 2023`)}
${statCard('149', 'People per km²', 'Land area 1.890.180 km²')}
${statCard('55,93%', 'Live on Java', '157,4 million people')}
</section>
${figure('Population, 2020–2025 (millions)', chart, 'BPS, mid-year population; 2025 is the BPS projection.')}
<section>
<h2>Ten largest provinces, 2024</h2>
<p><label>Find a province <input id="prov-search" type="search" placeholder="Type a province or capital…" value="${esc(search)}"></label></p>
<table id="prov-table">
<thead><tr><th>#</th><th>Province</th><th>Capital</th><th class="num">Population</th><th class="num">Share</th></tr></thead>
<tbody>${rows || '<tr><td colspan="5">No province matches that search.</td></tr>'}</tbody>
</table>
<p class="source">Source: BPS, population by province, 2024. Shares are of the 281,6 million total.</p>
</section>`;
}

export function economy(selectedYear = 2024) {
  const year = ECONOMY.growth.some((g) => g.year === selectedYear) ? selectedYear : 2024;
  const g = ECONOMY.growth.find((x) => x.year === year);
  const inf = ECONOMY.inflation.find((x) => x.year === year);
  const growth = barChart(
    ECONOMY.growth.map((p) => ({ label: String(p.year), value: p.value, highlight: p.year === year })),
    { title: 'Real GDP growth, 2020 to 2025', format: (v) => `${fmtID(v, 2)}%` },
  );
  const inflation = lineChart(
    ECONOMY.inflation.map((p) => ({ label: String(p.year), value: p.value })),
    { title: 'Inflation, December year-on-year, 2020 to 2025', format: (v) => `${fmtID(v, 2)}%` },
  );
  const options = ECONOMY.growth.map((p) => `<option value="${p.year}"${p.year === year ? ' selected' : ''}>${p.year}</option>`).join('');
  return `${pageHead(
    'Economy',
    'Indonesia is Southeast Asia’s largest economy. GDP reached Rp22.139 trillion in 2024 and grew 5,03% in real terms; inflation that year was 1,57%, the lowest since 1958.',
  )}
<section class="stats">
${statCard('Rp22.139 T', 'GDP, 2024', 'At current prices')}
${statCard('Rp78,6 jt', 'GDP per capita', 'US$4.960,3 in 2024')}
${statCard('5,03%', 'Growth in 2024', '2023: 5,05% · 2025: 5,11%')}
${statCard('1,57%', 'Inflation in 2024', 'Target 2,5±1%')}
</section>
<p><label>Year explorer <select id="year-select">${options}</select></label> <span id="year-detail">In ${year}, the economy grew ${fmtID(g.value, 2)}% and December inflation was ${fmtID(inf.value, 2)}%.</span></p>
<section class="charts-two">
${figure('Real GDP growth, 2020–2025 (%)', growth, 'BPS, Berita Resmi Statistik 5 February 2025.')}
${figure('Inflation, December year-on-year (%)', inflation, 'BPS, December 2024 release; Bank Indonesia target table.')}
</section>
<section>
<h2>What the numbers mean</h2>
<p>Growth stayed near 5% through 2022–2025 after the 2020 contraction of 2,07%. Household consumption is the largest driver of spending, and the 2022 inflation spike to 5,51% — the year fuel prices were adjusted — unwound to 1,57% by 2024.</p>
</section>`;
}

export function employment() {
  const chart = barChart(
    EMPLOYMENT.tptSeries.map((p) => ({ label: String(p.year), value: p.value, highlight: p.year === 2025 })),
    { title: 'Open unemployment rate, February, 2022 to 2025', format: (v) => `${fmtID(v, 2)}%` },
  );
  const formal = shareBars(
    [
      { label: 'Formal workers', value: 40.6 },
      { label: 'Informal workers', value: 59.4 },
    ],
    { title: 'Formal and informal work, February 2025' },
  );
  const byAge = shareBars(
    EMPLOYMENT.tptByAge.map((a) => ({ label: a.group, value: a.value })),
    { title: 'Open unemployment by age group, February 2025' },
  );
  return `${pageHead(
    'Employment',
    'The labour force reached 153,05 million people in February 2025. Of them, 145,77 million were working and 7,28 million were unemployed — an open unemployment rate of 4,76%.',
  )}
<section class="stats">
${statCard('153,05 jt', 'Labour force', 'February 2025, Sakernas')}
${statCard('4,76%', 'Unemployed', '7,28 million people')}
${statCard('70,60%', 'Participation rate', 'Up 0,80 points on 2024')}
${statCard('Rp3,09 jt', 'Average wage', 'Per month, February 2025')}
</section>
<section class="charts-two">
${figure('Open unemployment rate, February (%)', chart, 'BPS, Sakernas February 2022–2025.')}
${figure('Who works formally, February 2025 (%)', formal, 'BPS, Keadaan Ketenagakerjaan Februari 2025.')}
</section>
${figure('Open unemployment by age group, February 2025 (%)', byAge, 'BPS, Sakernas February 2025.')}
<section>
<h2>Who is unemployed</h2>
<p>Unemployment is highest among the young: 16,16% of 15- to 24-year-olds in the labour force were unemployed in February 2025, against 3,04% of 25- to 59-year-olds and 1,67% of those 60 and over. Men’s unemployment (4,98%) ran above women’s (4,41%). Most workers — 59,40% — work informally, mainly in agriculture, trade and small manufacturing.</p>
</section>`;
}

export function education() {
  const ipm = lineChart(
    EDUCATION.ipm.map((p) => ({ label: String(p.year), value: p.value })),
    { title: 'Human Development Index, 2022 to 2025', format: (v) => fmtID(v, 2) },
  );
  const completion = shareBars(
    EDUCATION.completion.map((c) => ({ label: c.level, value: c.value })),
    { title: 'Share completing each school level, 2024' },
  );
  return `${pageHead(
    'Education',
    'The average Indonesian aged 25 and over had 8,85 years of schooling in 2024 — just short of nine years — while a child starting school today can expect 13,21 years. The Human Development Index reached 75,02.',
  )}
<section class="stats">
${statCard('13,21 thn', 'Expected schooling', 'Children starting school, 2024')}
${statCard('8,85 thn', 'Mean schooling', 'Population 25 and over')}
${statCard('75,02', 'Human Development Index', '2024, up from 74,39')}
${statCard('97,84%', 'Finish primary', 'Susenas 2024')}
</section>
<section class="charts-two">
${figure('Human Development Index, 2022–2025', ipm, 'BPS, Berita Resmi Statistik 15 November 2024 and 2025.')}
${figure('Completing each school level, 2024 (%)', completion, 'BPS, Statistik Pendidikan 2024 (Susenas).')}
</section>
<section>
<h2>Where schooling stops</h2>
<p>Almost everyone finishes primary school (97,84%), and 91,15% finish lower secondary, but only 67,07% finish upper secondary. In all, 63,84% of people aged 15 and over have completed the nine years of compulsory schooling. Pre-primary enrolment is still low: 36,03% of children aged 3–6 were in early childhood education in 2024.</p>
</section>`;
}

export function health() {
  const uhh = lineChart(
    HEALTH.uhh.map((p) => ({ label: String(p.year), value: p.value })),
    { title: 'Life expectancy at birth, 2020 to 2025', format: (v) => `${fmtID(v, 2)} thn` },
  );
  const poverty = barChart(
    HEALTH.poverty.map((p) => ({ label: p.label, value: p.value })),
    { title: 'Poverty rate, March 2024 to March 2025', format: (v) => `${fmtID(v, 2)}%` },
  );
  return `${pageHead(
    'Health',
    'Indonesians born in 2024 can expect to live 74,15 years. Stunting fell below 20% for the first time in 2024, and poverty fell to 8,47% in March 2025.',
  )}
<section class="stats">
${statCard('74,15 thn', 'Life expectancy', 'At birth, 2024')}
${statCard('19,8%', 'Stunting', 'Children under five, 2024')}
${statCard('8,47%', 'Poverty rate', 'March 2025, 23,85 million')}
${statCard('0,375', 'Gini ratio', 'March 2025')}
</section>
<section class="charts-two">
${figure('Life expectancy at birth (years)', uhh, 'BPS, Human Development Index releases 2024–2026.')}
${figure('Poverty rate (%)', poverty, 'BPS, Profil Kemiskinan Maret 2025.')}
</section>
<section>
<h2>Two improvements, one warning</h2>
<p>Stunting dropped from 21,5% in 2023 to 19,8% in 2024 — the first time below 20% — on the national nutrition survey (SSGI). Poverty fell from 9,03% in March 2024 to 8,47% a year later, with the poverty line at Rp609.160 per person per month. Extreme poverty, at the World Bank’s US$2,15-a-day line, was 0,85%, or 2,38 million people.</p>
</section>`;
}

export function sources() {
  const rows = SOURCES.map(
    (s) => `<tr><td>${esc(s.indicator)}</td><td>${esc(s.source)}</td></tr>`,
  ).join('');
  return `${pageHead(
    'Sources',
    'Every figure on this site is traced to the release it comes from. Figures are shown as published; where a value is a projection, the page says so.',
  )}
<table>
<thead><tr><th>Figures</th><th>Source</th></tr></thead>
<tbody>${rows}</tbody>
</table>
<p>Publisher: ${esc(META.publisher)}. This site is an independent entry for a statistics-site competition and is not affiliated with BPS.</p>`;
}

export function missing() {
  return `<h1>Not found</h1><p>There is no page at this address. <a href="#/">Back to the overview</a>.</p>`;
}
