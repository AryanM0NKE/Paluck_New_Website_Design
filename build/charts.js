// Build-time SVG charts for the investor page: single-series column charts, a two-part
// segmented bar, and a table view. Marks follow the dataviz spec (≤24px columns, 4px
// rounded data-end, hairline grid, value label on the latest column only, hover/focus tooltips).
const { h, raw } = require('./lib');
const C = require('./content');

const SERIES = '#0E7C5F'; // validated with --mode light (pairs with #FF873D)
const SERIES_2 = '#FF873D';

const cr = (lakhs) => lakhs / 100;
const fmtCr = (v) => `₹${v.toLocaleString('en-IN', { minimumFractionDigits: 1, maximumFractionDigits: 1 })} Cr`;

function niceMax(v) {
  const p = 10 ** Math.floor(Math.log10(v));
  return [1, 1.2, 1.5, 2, 2.5, 3, 4, 5, 6, 8, 10].map((m) => m * p).find((m) => m >= v);
}

// Column with square baseline and 4px rounded top.
function column(x, y, w, hgt, base) {
  const r = Math.min(4, hgt);
  return `M${x},${base}V${y + r}Q${x},${y} ${x + r},${y}H${x + w - r}Q${x + w},${y} ${x + w},${y + r}V${base}Z`;
}

function columnChart({ title, values, years, format = fmtCr }) {
  const W = 320,
    H = 190,
    left = 44,
    right = 8,
    top = 26,
    bottom = 26;
  const max = niceMax(Math.max(...values));
  const ph = H - top - bottom,
    pw = W - left - right;
  const band = pw / values.length,
    bw = Math.min(24, band * 0.5);
  const y = (v) => top + ph - (v / max) * ph;
  const ticks = [0, max / 2, max];
  const tickLabel = (t) => (t >= 10 ? Math.round(t) : t).toLocaleString('en-IN');
  const last = values.length - 1;
  const svg = `<svg class="chart" viewBox="0 0 ${W} ${H}" role="img" aria-label="${title}: ${years.map((yr, i) => `${yr} ${format(values[i])}`).join(', ')}">
    ${ticks.map((t) => `<line class="chart__grid" x1="${left}" x2="${W - right}" y1="${y(t)}" y2="${y(t)}"/><text class="chart__tick" x="${left - 8}" y="${y(t) + 4}" text-anchor="end">${tickLabel(t)}</text>`).join('')}
    ${values
      .map((v, i) => {
        const cx = left + band * i + band / 2;
        return `<path class="chart__bar" fill="${SERIES}" d="${column(cx - bw / 2, y(v), bw, y(0) - y(v), y(0))}"/>
        <text class="chart__x" x="${cx}" y="${H - 6}" text-anchor="middle">${years[i]}</text>
        ${i === last ? `<text class="chart__val" x="${cx}" y="${y(v) - 8}" text-anchor="middle">${format(v)}</text>` : ''}
        <rect class="chart__hit" x="${left + band * i}" y="${top - 10}" width="${band}" height="${ph + 10}" tabindex="0" data-tip="${years[i]} · ${format(v)}" aria-label="${years[i]}: ${format(v)}"/>`;
      })
      .join('')}
  </svg>`;
  return raw(svg);
}

function chartCard({ title, sub, values, delta, format }) {
  return h`<figure class="chart-card rv">
    <figcaption><span class="chart-card__title">${title}</span><span class="chart-card__sub">${sub}</span></figcaption>
    <div class="chart-card__value">${(format || fmtCr)(values[values.length - 1])}<span class="delta">${delta}</span></div>
    ${columnChart({ title, values, years: C.fin.years, format })}
  </figure>`;
}

function financialCharts() {
  const f = C.fin;
  const growth = (a) => `${Math.round((a[a.length - 1] / a[0] - 1) * 100)}% vs FY23`;
  const mult = (a) => `${(a[a.length - 1] / a[0]).toFixed(1)}× vs FY23`;
  return h`<div class="charts">
    ${chartCard({ title: 'Revenue from operations', sub: '₹ Cr · FY23–FY26', values: f.revenue.map(cr), delta: `+${growth(f.revenue)}` })}
    ${chartCard({ title: 'EBITDA', sub: '₹ Cr · FY23–FY26', values: f.ebitda.map(cr), delta: `+${growth(f.ebitda)}` })}
    ${chartCard({ title: 'Profit after tax', sub: '₹ Cr · FY23–FY26', values: f.pat.map(cr), delta: mult(f.pat) })}
    ${chartCard({ title: 'Net worth', sub: '₹ Cr · FY23–FY26', values: f.netWorth.map(cr), delta: mult(f.netWorth) })}
  </div>`;
}

function revenueMix() {
  const [a, b] = C.verticals;
  return h`<div class="mix rv">
    <div class="mix__head"><span class="chart-card__title">Revenue mix by vertical</span><span class="chart-card__sub">FY26 · ₹111.1 Cr total</span></div>
    <div class="mix__bar" role="img" aria-label="${a.name} ${a.share}% (${a.revenue}); ${b.name} ${b.share}% (${b.revenue})">
      <span class="mix__seg" style="flex:${a.share};background:${SERIES};color:#fff" tabindex="0" data-tip="${a.name} · ${a.share}% · ${a.revenue}">${a.share}% · ${a.revenue}</span>
      <span class="mix__seg" style="flex:${b.share};background:${SERIES_2};color:#26332D" tabindex="0" data-tip="${b.name} · ${b.share}% · ${b.revenue}">${b.share}% · ${b.revenue}</span>
    </div>
    <ul class="legend"><li><i style="background:${SERIES}"></i>${a.name}</li><li><i style="background:${SERIES_2}"></i>${b.name}</li></ul>
  </div>`;
}

function dataTable() {
  const f = C.fin;
  const rows = [
    ['Revenue from operations (₹ L)', f.revenue],
    ['EBITDA (₹ L)', f.ebitda],
    ['EBITDA margin (%)', f.ebitdaMargin],
    ['Profit after tax (₹ L)', f.pat],
    ['PAT margin (%)', f.patMargin],
    ['Net worth (₹ L)', f.netWorth],
    ['Return on equity (%)', f.roe],
    ['ROCE (%)', f.roce],
    ['Debt / equity (×)', f.de],
    ['EPS (₹)', f.eps],
  ];
  const n = (v) => v.toLocaleString('en-IN', { minimumFractionDigits: 2, maximumFractionDigits: 2 });
  return h`<details class="acc table-acc rv"><summary><span class="acc__title">View financial data table</span><span class="acc__meta">FY23–FY26</span>${raw('<svg class="i acc__chev" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m6 9 6 6 6-6"/></svg>')}</summary>
    <div class="acc__body"><div class="table-wrap"><table class="fin-table">
      <thead><tr><th scope="col">Particulars</th>${f.years.map((y) => h`<th scope="col">${y}</th>`)}</tr></thead>
      <tbody>${rows.map(([l, vals]) => h`<tr><th scope="row">${l}</th>${vals.map((v) => h`<td>${n(v)}</td>`)}</tr>`)}</tbody>
    </table></div><p class="fine">Source: Paluck investor presentations. Amounts in ₹ Lakhs unless stated.</p></div>
  </details>`;
}

module.exports = { financialCharts, revenueMix, dataTable, SERIES, SERIES_2 };
