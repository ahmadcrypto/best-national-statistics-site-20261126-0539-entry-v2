// Small SVG charts, drawn from the figures in data.js. No library, no
// network: each function returns an SVG string the page drops into place.
// (No xmlns attribute: these SVGs are inserted into the HTML page, where the
// parser already knows they are SVG, so no namespace string is needed.)
// Every chart labels its values, so it stays readable when shrunk.

function esc(s) {
  return String(s).replace(/[&<>"']/g, (c) => `&#${c.charCodeAt(0)};`);
}

function niceMax(max) {
  const pow = Math.pow(10, Math.floor(Math.log10(max)));
  const n = max / pow;
  const step = n <= 1 ? 1 : n <= 2 ? 2 : n <= 5 ? 5 : 10;
  return step * pow;
}

// Vertical bar chart. points: [{label, value}], valueFmt formats a value.
export function barChart(points, opts = {}) {
  const w = opts.width || 640;
  const h = opts.height || 300;
  const padL = 58;
  const padB = 34;
  const padT = 26;
  const padR = 12;
  const values = points.map((p) => p.value);
  const min = Math.min(0, ...values);
  const max = niceMax(Math.max(...values, 1));
  const innerW = w - padL - padR;
  const innerH = h - padT - padB;
  const zeroY = padT + ((max - 0) / (max - min)) * innerH;
  const bw = Math.min(54, (innerW / points.length) * 0.62);
  const step = innerW / points.length;
  const fmt = opts.format || ((v) => String(v));
  const accent = opts.accent || '#0e7c7b';
  const bars = points
    .map((p, i) => {
      const x = padL + i * step + (step - bw) / 2;
      const y = padT + ((max - p.value) / (max - min)) * innerH;
      const bh = Math.max(1, Math.abs(zeroY - y));
      const top = Math.min(y, zeroY);
      const fill = p.highlight ? '#c8102e' : accent;
      return `<rect x="${x.toFixed(1)}" y="${top.toFixed(1)}" width="${bw.toFixed(1)}" height="${bh.toFixed(1)}" rx="3" fill="${fill}"><title>${esc(p.label)}: ${esc(fmt(p.value))}</title></rect>
<text x="${(x + bw / 2).toFixed(1)}" y="${(top - 6).toFixed(1)}" text-anchor="middle" font-size="13" font-weight="600" fill="#1c2b33">${esc(fmt(p.value))}</text>
<text x="${(x + bw / 2).toFixed(1)}" y="${(h - 10).toFixed(1)}" text-anchor="middle" font-size="12" fill="#5a6b74">${esc(p.label)}</text>`;
    })
    .join('\n');
  const grid = [0, 0.5, 1]
    .map((f) => {
      const v = min + (max - min) * f;
      const y = padT + ((max - v) / (max - min)) * innerH;
      return `<line x1="${padL}" y1="${y.toFixed(1)}" x2="${w - padR}" y2="${y.toFixed(1)}" stroke="#e3e8ea" stroke-width="1"/>
<text x="${padL - 8}" y="${(y + 4).toFixed(1)}" text-anchor="end" font-size="11" fill="#7a8a92">${esc(fmt(Math.round(v * 100) / 100))}</text>`;
    })
    .join('\n');
  return `<svg viewBox="0 0 ${w} ${h}" width="100%" role="img" aria-label="${esc(opts.title || 'Bar chart')}">
${grid}
<line x1="${padL}" y1="${zeroY.toFixed(1)}" x2="${w - padR}" y2="${zeroY.toFixed(1)}" stroke="#94a3ab" stroke-width="1"/>
${bars}
</svg>`;
}

// Line chart with a dot and a value label on every point.
export function lineChart(points, opts = {}) {
  const w = opts.width || 640;
  const h = opts.height || 300;
  const padL = 58;
  const padB = 34;
  const padT = 30;
  const padR = 16;
  const values = points.map((p) => p.value);
  let min = Math.min(...values);
  let max = Math.max(...values);
  if (max - min < 1) {
    min -= 1;
    max += 1;
  }
  const pad = (max - min) * 0.12;
  min -= pad;
  max += pad;
  const innerW = w - padL - padR;
  const innerH = h - padT - padB;
  const x = (i) => padL + (i / (points.length - 1)) * innerW;
  const y = (v) => padT + ((max - v) / (max - min)) * innerH;
  const fmt = opts.format || ((v) => String(v));
  const line = points.map((p, i) => `${i === 0 ? 'M' : 'L'}${x(i).toFixed(1)},${y(p.value).toFixed(1)}`).join(' ');
  const dots = points
    .map((p, i) => {
      // The first and last value labels anchor inward, so a long label at
      // either end cannot run past the edge of the chart.
      const anchor = i === 0 ? 'start' : i === points.length - 1 ? 'end' : 'middle';
      return `<circle cx="${x(i).toFixed(1)}" cy="${y(p.value).toFixed(1)}" r="4.5" fill="#c8102e" stroke="#fff" stroke-width="1.5"><title>${esc(p.label)}: ${esc(fmt(p.value))}</title></circle>
<text x="${x(i).toFixed(1)}" y="${(y(p.value) - 10).toFixed(1)}" text-anchor="${anchor}" font-size="13" font-weight="600" fill="#1c2b33">${esc(fmt(p.value))}</text>
<text x="${x(i).toFixed(1)}" y="${(h - 10).toFixed(1)}" text-anchor="middle" font-size="12" fill="#5a6b74">${esc(p.label)}</text>`;
    })
    .join('\n');
  const grid = [0, 0.5, 1]
    .map((f) => {
      const v = min + (max - min) * f;
      const gy = padT + ((max - v) / (max - min)) * innerH;
      return `<line x1="${padL}" y1="${gy.toFixed(1)}" x2="${w - padR}" y2="${gy.toFixed(1)}" stroke="#e3e8ea" stroke-width="1"/>
<text x="${padL - 8}" y="${(gy + 4).toFixed(1)}" text-anchor="end" font-size="11" fill="#7a8a92">${esc(fmt(Math.round(v * 100) / 100))}</text>`;
    })
    .join('\n');
  return `<svg viewBox="0 0 ${w} ${h}" width="100%" role="img" aria-label="${esc(opts.title || 'Line chart')}">
${grid}
<path d="${line}" fill="none" stroke="#0e7c7b" stroke-width="2.5" stroke-linejoin="round" stroke-linecap="round"/>
${dots}
</svg>`;
}

// Horizontal bars for shares (0–100), e.g. completion rates.
export function shareBars(rows, opts = {}) {
  const w = opts.width || 640;
  const rowH = 44;
  const h = opts.height || rowH * rows.length + 16;
  const labelW = 210;
  const barX = labelW + 10;
  const barW = w - barX - 64;
  const fmt = opts.format || ((v) => `${v}%`);
  const accent = opts.accent || '#0e7c7b';
  const out = rows
    .map((r, i) => {
      const y = 8 + i * rowH;
      const bw = Math.max(2, (r.value / 100) * barW);
      return `<text x="0" y="${y + 17}" font-size="13" fill="#1c2b33">${esc(r.label)}</text>
<rect x="${barX}" y="${y}" width="${bw.toFixed(1)}" height="22" rx="4" fill="${r.highlight ? '#c8102e' : accent}"><title>${esc(r.label)}: ${esc(fmt(r.value))}</title></rect>
<text x="${(barX + barW + 8).toFixed(1)}" y="${y + 17}" font-size="13" font-weight="600" fill="#1c2b33">${esc(fmt(r.value))}</text>`;
    })
    .join('\n');
  return `<svg viewBox="0 0 ${w} ${h}" width="100%" role="img" aria-label="${esc(opts.title || 'Share bars')}">
${out}
</svg>`;
}
