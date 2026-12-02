import { createHash } from 'node:crypto';
import { readFile, writeFile } from 'node:fs/promises';

const source = 'https://paulgp.com/econlit-pipeline/dashboard_data.json';
const methods = {
  did: { label: '双重差分', query: '"difference-in-difference"' },
  event: { label: '事件研究', query: '"event study" OR "event studies"' },
  rd: { label: '断点回归', query: '"regression discontinuity"' },
  iv: { label: '工具变量', query: '"instrumental variable" OR "instrumental variables" OR "2SLS" OR "TSLS" OR "two stage least squares"' },
  rct: { label: '随机对照试验', query: '"randomized controlled trial"' },
  ml: { label: '机器学习', query: '"machine learning" OR "lasso" OR "random forest"' },
};
const samples = {
  nber: { label: 'NBER 工作论文', journals: ['NBER Working Papers'] },
  econ: { label: '经济学期刊', journals: [
    'American Economic Review', 'American Economic Journal: Applied Economics',
    'American Economic Journal: Economic Policy', 'American Economic Journal: Macroeconomics',
    'American Economic Journal: Microeconomics', 'Econometrica',
    'The Quarterly Journal of Economics', 'Journal of Political Economy',
  ] },
  econometrics: { label: '计量经济学期刊', journals: ['Journal of Econometrics'] },
  finance: { label: '金融学期刊', journals: [
    'The Journal of Finance', 'Journal of Financial Economics', 'The Review of Financial Studies',
  ] },
};

// Use the last NBER year shown on the author's dashboard as the common cutoff.
const firstYear = 2000;
const lastYear = 2024;
let bytes;
if (process.argv[2]) {
  bytes = await readFile(process.argv[2]);
} else {
  const response = await fetch(source);
  if (!response.ok) throw new Error(`Download failed: HTTP ${response.status}`);
  bytes = Buffer.from(await response.arrayBuffer());
}
const raw = JSON.parse(bytes.toString('utf8'));
const methodCount = Object.keys(methods).length;
const series = {};
for (const [sample, { journals }] of Object.entries(samples)) {
  const cells = new Map();
  for (const [id, { query }] of Object.entries(methods)) {
    if (!Array.isArray(raw[query])) throw new Error(`Missing query: ${query}`);
    for (const row of raw[query]) {
      const { year, journal, count, total_papers: total } = row;
      if (row.jel_code !== null || !journals.includes(journal) || year < firstYear || year > lastYear) continue;
      if (!Number.isInteger(year) || !Number.isInteger(count) || !Number.isInteger(total) ||
          count < 0 || total < 1 || count > total) throw new Error(`Invalid count: ${journal} ${year}`);
      const key = `${journal}/${year}`;
      const cell = cells.get(key) ?? { year, total, hits: {} };
      if (cell.total !== total || id in cell.hits) throw new Error(`Inconsistent denominator or duplicate: ${key}`);
      cell.hits[id] = count;
      cells.set(key, cell);
    }
  }
  if (!cells.size) throw new Error(`Empty sample: ${sample}`);
  const years = new Map();
  for (const cell of cells.values()) {
    if (Object.keys(cell.hits).length !== methodCount) throw new Error(`Incomplete method coverage: ${sample} ${cell.year}`);
    const point = years.get(cell.year) ?? { year: cell.year, total: 0, sources: 0, hits: {} };
    point.total += cell.total;
    point.sources += 1;
    for (const [id, count] of Object.entries(cell.hits)) point.hits[id] = (point.hits[id] ?? 0) + count;
    years.set(cell.year, point);
  }
  series[sample] = [...years.values()].sort((a, b) => a.year - b.year);
}
const snapshot = {
  source, sha256: createHash('sha256').update(bytes).digest('hex'),
  retrieved: new Date().toISOString().slice(0, 10), firstYear, lastYear, methods, samples, series,
};
const output = new URL('../src/methodTrends.json', import.meta.url);
await writeFile(output, JSON.stringify(snapshot, null, 2) + '\n', 'utf8');
