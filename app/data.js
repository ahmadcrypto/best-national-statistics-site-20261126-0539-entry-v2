// Figures for Indonesia in Numbers. Every number below comes from a
// published release of BPS — Statistics Indonesia, or, where noted, from Bank
// Indonesia and the Ministry of Health's SSGI survey. No figure is invented:
// a value that is a projection is labelled as one, and every page names the
// release its figures come from. Sources are named as plain text (no web
// addresses) so the site loads nothing from outside its own files.

export const META = {
  country: 'Indonesia',
  tagline: 'National statistics of Indonesia, in one place',
  updated: 'November 2026',
  publisher: 'BPS — Statistics Indonesia',
};

export const POPULATION = {
  total2024: 281.6,
  totalUnit: 'million people',
  mid2024: 281603800,
  growth2024: 1.04,
  // Year-on-year growth from the BPS mid-year totals: 2023 grew 1,06%.
  growth2023: 1.06,
  density: 149,
  densityUnit: 'people per km²',
  landKm2: 1890180,
  javaShare: 55.93,
  islands: 17380,
  // Mid-year population, millions. 2025 is the BPS projection.
  series: [
    { year: 2020, value: 270.2, note: 'Census 2020' },
    { year: 2021, value: 272.7, note: '' },
    { year: 2022, value: 275.8, note: '' },
    { year: 2023, value: 278.7, note: '' },
    { year: 2024, value: 281.6, note: '' },
    { year: 2025, value: 284.4, note: 'Projection' },
  ],
  // Ten most populous provinces, mid-2024, BPS.
  provinces: [
    { name: 'Jawa Barat', pop: 50345200, capital: 'Bandung' },
    { name: 'Jawa Timur', pop: 41814500, capital: 'Surabaya' },
    { name: 'Jawa Tengah', pop: 37892300, capital: 'Semarang' },
    { name: 'Sumatera Utara', pop: 15588500, capital: 'Medan' },
    { name: 'Banten', pop: 12431400, capital: 'Serang' },
    { name: 'DKI Jakarta', pop: 10684900, capital: 'Jakarta' },
    { name: 'Sulawesi Selatan', pop: 9463000, capital: 'Makassar' },
    { name: 'Lampung', pop: 9422000, capital: 'Bandar Lampung' },
    { name: 'Sumatera Selatan', pop: 8840000, capital: 'Palembang' },
    { name: 'Riau', pop: 6730000, capital: 'Pekanbaru' },
  ],
};

export const ECONOMY = {
  gdpNominal2024: 22139,
  gdpUnit: 'Rp trillion',
  gdpPerCapita2024: 78.6,
  gdpPerCapitaUnit: 'Rp million',
  gdpPerCapitaUsd2024: 4960.3,
  growth2024: 5.03,
  inflation2024: 1.57,
  // Real GDP growth, percent per year, BPS.
  growth: [
    { year: 2020, value: -2.07 },
    { year: 2021, value: 3.7 },
    { year: 2022, value: 5.31 },
    { year: 2023, value: 5.05 },
    { year: 2024, value: 5.03 },
    { year: 2025, value: 5.11 },
  ],
  // Consumer price inflation, December year-on-year, percent. Bank Indonesia
  // target was 3±1% in 2020–2023 and 2.5±1% in 2024.
  inflation: [
    { year: 2020, value: 1.68 },
    { year: 2021, value: 1.87 },
    { year: 2022, value: 5.51 },
    { year: 2023, value: 2.61 },
    { year: 2024, value: 1.57 },
    { year: 2025, value: 2.92 },
  ],
};

export const EMPLOYMENT = {
  tptFeb2025: 4.76,
  tptUnit: 'percent of the labour force',
  labourForce: 153.05,
  employed: 145.77,
  unemployed: 7.28,
  tpak: 70.6,
  formal: 59.19,
  formalShare: 40.6,
  informalShare: 59.4,
  youthTpt: 16.16,
  maleTpt: 4.98,
  femaleTpt: 4.41,
  avgWage: 3.09,
  avgWageUnit: 'Rp million per month',
  // Open unemployment rate (TPT), February Sakernas, percent, BPS.
  tptSeries: [
    { year: 2022, value: 5.83 },
    { year: 2023, value: 5.45 },
    { year: 2024, value: 4.82 },
    { year: 2025, value: 4.76 },
  ],
  // Open unemployment by age group, February 2025, percent, BPS Sakernas.
  tptByAge: [
    { group: '15–24 years', value: 16.16 },
    { group: '25–59 years', value: 3.04 },
    { group: '60 years and over', value: 1.67 },
  ],
};

export const EDUCATION = {
  ipm2024: 75.02,
  ipm2023: 74.39,
  ipm2025: 75.9,
  hls2024: 13.21,
  rls25: 8.85,
  rls15: 9.22,
  compulsory9: 63.84,
  paudApk: 36.03,
  // Human Development Index, BPS.
  ipm: [
    { year: 2022, value: 73.77 },
    { year: 2023, value: 74.39 },
    { year: 2024, value: 75.02 },
    { year: 2025, value: 75.9 },
  ],
  // Share of the population completing each level, percent, Susenas 2024.
  completion: [
    { level: 'Primary school (SD)', value: 97.84 },
    { level: 'Lower secondary (SMP)', value: 91.15 },
    { level: 'Upper secondary (SMA / SMK)', value: 67.07 },
  ],
};

export const HEALTH = {
  uhh2024: 74.15,
  uhh2020: 73.37,
  stunting2024: 19.8,
  stunting2023: 21.5,
  povertyMar2025: 8.47,
  povertyCount: 23.85,
  povertyLine: 609160,
  gini: 0.375,
  extremePoverty: 0.85,
  // Life expectancy at birth, years, BPS. Only years the releases state.
  uhh: [
    { year: 2020, value: 73.37 },
    { year: 2023, value: 73.93 },
    { year: 2024, value: 74.15 },
    { year: 2025, value: 74.47 },
  ],
  // Stunting prevalence in children under five, percent, SSGI survey.
  stunting: [
    { year: 2023, value: 21.5 },
    { year: 2024, value: 19.8 },
  ],
  // Poverty rate, percent, Susenas. March 2024, September 2024, March 2025.
  poverty: [
    { label: 'Mar 2024', value: 9.03 },
    { label: 'Sep 2024', value: 8.57 },
    { label: 'Mar 2025', value: 8.47 },
  ],
};

export const SOURCES = [
  {
    indicator: 'Population, growth, provinces',
    source: 'BPS — Jumlah Penduduk, Laju Pertumbuhan dan Distribusi Penduduk menurut Provinsi, 2024; BPS infographic, June 2024',
  },
  {
    indicator: 'GDP, growth, GDP per capita',
    source: 'BPS — Berita Resmi Statistik, Pertumbuhan Ekonomi Indonesia 2024, 5 February 2025',
  },
  {
    indicator: 'Inflation',
    source: 'BPS — Berita Resmi Statistik, Inflasi Desember 2024, 2 January 2025; Bank Indonesia inflation target table',
  },
  {
    indicator: 'Unemployment, labour force, wages',
    source: 'BPS — Berita Resmi Statistik No. 44/05/Th. XXVIII, Keadaan Ketenagakerjaan Indonesia Februari 2025, 5 May 2025',
  },
  {
    indicator: 'Human Development Index, life expectancy, schooling',
    source: 'BPS — Berita Resmi Statistik, Indeks Pembangunan Manusia 2024, 15 November 2024',
  },
  {
    indicator: 'School completion, mean years of schooling',
    source: 'BPS — Statistik Pendidikan 2024 (Susenas March 2024)',
  },
  {
    indicator: 'Stunting',
    source: 'Ministry of Health — Survei Status Gizi Indonesia (SSGI) 2024, announced 12 November 2025',
  },
  {
    indicator: 'Poverty, poverty line, Gini ratio',
    source: 'BPS — Berita Resmi Statistik No. 63/07/Th. XXVIII, Profil Kemiskinan di Indonesia Maret 2025, 25 July 2025',
  },
];
