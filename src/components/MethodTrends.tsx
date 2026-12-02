import { useState } from 'react';
import { LineChart } from 'lucide-react';
import data from '../methodTrends.json';

type Method = keyof typeof data.methods;
const methods = Object.keys(data.methods) as Method[];
const samples = [
  { id: 'nber', color: '#A4472D', dash: '' },
  { id: 'econ', color: '#245B67', dash: '8 3' },
  { id: 'econometrics', color: '#62528A', dash: '3 3' },
  { id: 'finance', color: '#536743', dash: '10 3 2 3' },
] as const;
const width = 700;
const height = 265;
const left = 46;
const right = width - 20;
const bottom = height - 32;
const years = Array.from({ length: data.lastYear - data.firstYear + 1 }, (_, i) => data.firstYear + i);
const x = (year: number) => left + (right - left) * (year - data.firstYear) / (data.lastYear - data.firstYear);
const tickYears = years.filter(year => year % 5 === 0 || year === data.lastYear);
const number = new Intl.NumberFormat('zh-CN');

export function MethodTrends() {
  const [method, setMethod] = useState<Method>('did');
  const [year, setYear] = useState(data.lastYear);
  const label = data.methods[method].label;
  const maximum = Math.max(10, ...samples.flatMap(({ id }) =>
    data.series[id].map(point => Math.ceil(10 * point.hits[method] / point.total) * 10)
  ));
  const y = (percent: number) => bottom - percent / maximum * (bottom - 18);

  return (
    <section aria-labelledby="method-trends-heading" className="rounded-3xl bg-[#F0EFEA] border border-black/10 p-5 sm:p-10 space-y-6">
      <header className="space-y-2 max-w-3xl">
        <div className="inline-flex items-center gap-2 font-mono-tab text-xs tracking-widest text-[#A4472D]">
          <LineChart className="w-4 h-4" /> {data.firstYear}–{data.lastYear}
        </div>
        <h2 id="method-trends-heading" className="font-editorial text-2xl sm:text-3xl font-bold">有多少论文提到了这些实证方法？</h2>
        <p className="text-[15px] leading-relaxed text-[#514F49]">
          选择一种方法，可以比较它在 NBER 工作论文和三组期刊中的全文提及率。讨论已有文献也可能命中检索式，一篇论文可以提到多种方法。
        </p>
      </header>
      <div role="group" aria-label="选择研究方法" className="flex flex-wrap gap-2">
        {methods.map(id => (
          <button key={id} type="button" aria-pressed={method === id} onClick={() => setMethod(id)}
            className={`rounded-full border px-3.5 py-1.5 text-sm cursor-pointer ${method === id
              ? 'bg-[#232520] text-white border-[#232520]' : 'bg-white text-[#34352F] border-black/15 hover:border-black/40'}`}>
            {data.methods[id].label}
          </button>
        ))}
      </div>
      <figure className="rounded-2xl bg-[#FAF9F5] border border-black/10 px-3 py-4 sm:p-6 space-y-3">
        <figcaption className="font-editorial font-semibold">{label} · 占当年各组收录论文的比例</figcaption>
        <div className="flex flex-wrap gap-x-4 gap-y-2 text-xs text-[#45443F]">
          {samples.map(({ id, color, dash }) => (
            <span key={id} className="inline-flex items-center gap-1.5">
              <svg width="25" height="8" aria-hidden="true"><path d="M 0 4 H 25" stroke={color} strokeWidth="3" strokeDasharray={dash} /></svg>
              {data.samples[id].label}
            </span>
          ))}
        </div>
        <svg viewBox={`0 0 ${width} ${height}`} className="w-full" role="img" aria-label={`${label}的全文提及率，横轴为年份，纵轴为百分比。可在下方按年查看数值。`}>
          {Array.from({ length: maximum / 10 + 1 }, (_, i) => i * 10).map(value => (
            <g key={value}>
              <line x1={left} x2={right} y1={y(value)} y2={y(value)} stroke="#D9D7D0" strokeDasharray="3 4" />
              <text x={left - 6} y={y(value) + 4} textAnchor="end" fontSize="13" fill="#585850">{value}%</text>
            </g>
          ))}
          {tickYears.map(value => <text key={value} x={x(value)} y={bottom + 22} textAnchor="middle" fontSize="13" fill="#585850">{value}</text>)}
          <line x1={x(year)} x2={x(year)} y1={18} y2={bottom} stroke="#928F84" strokeDasharray="2 3" />
          {samples.map(({ id, color, dash }) => {
            const points = data.series[id];
            const path = points.map((p, i) => {
              const command = i > 0 && points[i - 1].year === p.year - 1 ? 'L' : 'M';
              return `${command} ${x(p.year)} ${y(100 * p.hits[method] / p.total)}`;
            }).join(' ');
            const current = points.find(p => p.year === year);
            return <g key={id}>
              <path d={path} fill="none" stroke={color} strokeWidth="2.7" strokeDasharray={dash} strokeLinejoin="round" />
              {current && <circle cx={x(year)} cy={y(100 * current.hits[method] / current.total)} r="4" fill={color} stroke="white" />}
            </g>;
          })}
        </svg>
        <div className="flex items-center gap-4 border-t border-black/10 pt-3">
          <label htmlFor="trend-year" className="text-sm font-semibold shrink-0">查看 {year} 年</label>
          <input type="range" id="trend-year" min={data.firstYear} max={data.lastYear} value={year}
            onChange={event => setYear(Number(event.target.value))} className="w-full accent-[#A4472D]" />
        </div>
        <dl aria-live="polite" className="grid grid-cols-2 lg:grid-cols-4 gap-3">
          {samples.map(({ id, color }) => {
            const point = data.series[id].find(p => p.year === year);
            return <div key={id}>
              <dt className="text-xs text-[#585850]">{data.samples[id].label}</dt>
              <dd className="mt-1">
                {point ? <>
                  <strong className="text-xl tabular-nums" style={{ color }}>{(100 * point.hits[method] / point.total).toFixed(1)}%</strong>
                  <span className="block text-xs text-[#54544D]">{number.format(point.hits[method])} / {number.format(point.total)} 篇{id !== 'nber' && ` · ${point.sources} 刊`}</span>
                </> : <span className="text-sm text-[#54544D]">当年无收录数据</span>}
              </dd>
            </div>;
          })}
        </dl>
      </figure>
      <div className="space-y-2 text-sm leading-relaxed text-[#51514A]">
        <p>数据来自 Paul Goldsmith-Pinkham 的 <a className="underline underline-offset-2" href="https://paulgp.com/econlit-pipeline/dashboard.html">Empirical Methods Trends</a>。
          各组按年合计命中篇数，再除以同组当年收录篇数。期刊从 2010 年起陆续进入样本，各年的期刊数见图下。各组统一展示至 2024 年。</p>
        <details>
          <summary className="cursor-pointer font-semibold">检索式、期刊范围与数据来源</summary>
          <div className="mt-3 space-y-2">
            <p>{label}的全文检索式 <code className="break-words">{data.methods[method].query}</code></p>
            <p>经济学期刊含 AER、QJE、JPE、Econometrica 和四本 AEJ。计量组为 Journal of Econometrics。金融组含 Journal of Finance、JFE、RFS。采用作者未按 JEL 分类筛选的记录。</p>
            <p>数据取自 {data.retrieved} 的公开快照。<a className="underline" href={data.source}>逐刊原始 JSON</a> · <a className="underline" href="https://paulgp.com/econlit-pipeline/paper.html">作者的方法说明</a></p>
          </div>
        </details>
      </div>
    </section>
  );
}
