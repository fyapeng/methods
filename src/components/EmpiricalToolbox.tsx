import { useState } from 'react';
import { Code2, LineChart, Terminal } from 'lucide-react';

interface MethodSeries {
  id: string;
  label: string;
  en: string;
  color: string;
  note: string;
  points: number[]; // 1995, 2000, 2005, 2010, 2015, 2020, 2025 (% share among empirical papers)
}

const YEARS = [1995, 2000, 2005, 2010, 2015, 2020, 2025];

const METHOD_SERIES: MethodSeries[] = [
  {
    id: 'did',
    label: 'DID / 事件研究',
    en: 'Difference-in-Differences',
    color: '#C96442',
    note: '2010 年后成为应用微观最主流准自然实验工具；2020 年后转向异质性稳健估计量（CS / SA / BJS / ETWFE）。',
    points: [9, 12, 16, 22, 27, 33, 36],
  },
  {
    id: 'iv',
    label: '工具变量 (IV)',
    en: 'Instrumental Variables',
    color: '#2B5962',
    note: '长期保持约 15%–20% 使用率；近年重心转向弱工具变量稳健推断、Shift-Share (Bartik) 设计与法官严厉度设计。',
    points: [18, 20, 21, 19, 18, 16, 15],
  },
  {
    id: 'rct',
    label: '随机实验 (RCT)',
    en: 'Field & Lab Experiments',
    color: '#4E6B58',
    note: '自 2000 年代中期发展经济学与行为经济学兴起后快速攀升，成为机制验证与政策试点评估的金标准。',
    points: [3, 5, 10, 15, 19, 21, 22],
  },
  {
    id: 'rdd',
    label: '断点回归 (RDD)',
    en: 'Regression Discontinuity',
    color: '#9A6F3E',
    note: '依托行政门槛与年龄/分数断点实现局部强识别，在教育、医疗与公共财政中稳步普及。',
    points: [2, 4, 7, 10, 12, 13, 13],
  },
  {
    id: 'structural',
    label: '结构估计',
    en: 'Structural Estimation',
    color: '#5B4B8A',
    note: '在产业组织、贸易与医疗选择市场中持续核心，近年广泛结合 BLP、动态离散选择与机器学习提速。',
    points: [11, 12, 13, 14, 15, 16, 18],
  },
  {
    id: 'ml',
    label: '机器学习 / 文本分析',
    en: 'ML & Text-as-Data',
    color: '#141413',
    note: '2015 年后随着卫星图像、大模型嵌入与 Double/Debiased ML 兴起呈现指数级增长。',
    points: [0.5, 1, 1.5, 3, 6, 13, 24],
  },
];

const SOFTWARE_GUIDES = [
  {
    lang: 'Stata',
    role: '清洗、面板回归与经典计量工作流',
    packages: ['reghdfe', 'csdid / did_imputation', 'rdrobust', 'ivreghdfe', 'esttab'],
    snippet: `* 异质性稳健 DID 常用工作流示例
reghdfe y treated_post, absorb(id year) vce(cluster id)
csdid y, ivar(id) time(year) gvar(first_treat) method(dripw)
estat event, window(-4 6)`,
    summary: '适合快速探索行政面板数据、高维固定效应（HDFE）与标准稳健性检验表输出。',
  },
  {
    lang: 'R',
    role: '现代因果推断、空间计量与出版级制图',
    packages: ['fixest', 'did', 'rdrobust', 'ggplot2', 'data.table / arrow'],
    snippet: `# fixest 高速高维固定效应 + Sun & Abraham 事件研究
library(fixest)
mod <- feols(y ~ sunab(first_treat, year) | id + year,
             data = df, cluster = ~id)
iplot(mod, main = "Event Study Estimates")`,
    summary: 'fixest 与 did 生态在运行速度与新估计量跟进速度上领先，ggplot2 配合 sf 适合出版级图表。',
  },
  {
    lang: 'Python',
    role: '大数据抽取、大模型文本测度与结构求解',
    packages: ['polars / duckdb', 'pyfixest', 'doubleml', 'jax / torch', 'statsmodels'],
    snippet: `# Double/Debiased ML 与非结构化文本预测特征纠偏
import polars as pl
from doubleml import DoubleMLPLR
# 先以 Polars/DuckDB 完成千万级行政记录聚合，再接入因果/结构模型`,
    summary: '处理文本、图像、API 抓取与深度学习嵌入（Text-as-Data）以及 JAX/PyTorch 加速优化的主力语言。',
  },
  {
    lang: 'Julia',
    role: '高性能数值优化、动态规划与一般均衡',
    packages: ['Optim.jl', 'JuMP.jl', 'FixedEffectModels.jl', 'QuantEcon.jl', 'ForwardDiff.jl'],
    snippet: `# 借鉴 QuantEcon：自动微分与不动点求解
using Optim, ForwardDiff
res = optimize(theta -> gmm_objective(theta, data),
               theta0, LBFGS(); autodiff = :forward)`,
    summary: '兼具接近 C 的数值速度与数学公式般的可读性，适合写结构模型内层 Bellman 求解与反事实模拟。',
  },
];

export function EmpiricalToolbox() {
  const [activeMethod, setActiveMethod] = useState<string>('all');
  const [activeLang, setActiveLang] = useState<string>('Stata');

  const W = 720;
  const H = 290;
  const PAD = { top: 24, right: 28, bottom: 36, left: 44 };
  const innerW = W - PAD.left - PAD.right;
  const innerH = H - PAD.top - PAD.bottom;
  const maxY = 40;

  const xPos = (idx: number) => PAD.left + (idx / (YEARS.length - 1)) * innerW;
  const yPos = (val: number) => PAD.top + innerH - (val / maxY) * innerH;

  const currentMethodObj = METHOD_SERIES.find((m) => m.id === activeMethod);
  const currentLangObj = SOFTWARE_GUIDES.find((s) => s.lang === activeLang) || SOFTWARE_GUIDES[0];

  return (
    <div className="space-y-16">
      {/* 1. Empirical Methods Trend Chart */}
      <section className="rounded-3xl bg-[#F0EFEA] border border-[#141413]/10 p-6 sm:p-10 space-y-6">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4">
          <div className="space-y-2 max-w-2xl">
            <div className="inline-flex items-center gap-2 font-mono-tab text-[12px] tracking-[0.16em] uppercase text-[#C96442]">
              <LineChart className="w-4 h-4" />
              <span>NBER &amp; TOP 5 EMPIRICAL METHOD TRENDS (1995–2025)</span>
            </div>
            <h2 className="font-editorial text-[24px] sm:text-[28px] font-bold">
              常用实证研究方法使用趋势
            </h2>
            <p className="text-[14.5px] leading-[1.75] text-[#575652]">
              参照经济学顶刊与 NBER 工作论文实证方法计量文献的长期演进脉络，直观对比主流识别与估计工具在过去三十年的兴衰。
            </p>
          </div>
          <div className="flex flex-wrap gap-2">
            <button
              type="button"
              onClick={() => setActiveMethod('all')}
              className={`px-3.5 py-1.5 rounded-full text-[12px] font-medium transition-colors cursor-pointer ${
                activeMethod === 'all'
                  ? 'bg-[#141413] text-[#FAF9F5]'
                  : 'bg-white text-[#141413] border border-[#141413]/10 hover:border-[#141413]/30'
              }`}
            >
              全部方法
            </button>
            {METHOD_SERIES.map((m) => (
              <button
                key={m.id}
                type="button"
                onClick={() => setActiveMethod(m.id)}
                className={`inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full text-[12px] font-medium transition-colors cursor-pointer ${
                  activeMethod === m.id
                    ? 'bg-[#141413] text-[#FAF9F5]'
                    : 'bg-white text-[#141413] border border-[#141413]/10 hover:border-[#141413]/30'
                }`}
              >
                <span className="w-2 h-2 rounded-full" style={{ backgroundColor: m.color }} />
                {m.label}
              </button>
            ))}
          </div>
        </div>

        <div className="rounded-2xl bg-[#FAF9F5] border border-[#141413]/8 p-4 sm:p-6 overflow-x-auto">
          <svg viewBox={`0 0 ${W} ${H}`} className="w-full min-w-[540px] h-auto select-none">
            {[0, 10, 20, 30, 40].map((tick) => {
              const y = yPos(tick);
              return (
                <g key={tick}>
                  <line x1={PAD.left} y1={y} x2={W - PAD.right} y2={y} stroke="#141413" strokeOpacity="0.08" strokeDasharray="3 3" />
                  <text x={PAD.left - 10} y={y + 4} textAnchor="end" fontSize="11" fill="#7A7872" fontFamily="monospace">
                    {tick}%
                  </text>
                </g>
              );
            })}

            {YEARS.map((yr, i) => (
              <text key={yr} x={xPos(i)} y={H - 10} textAnchor="middle" fontSize="11" fill="#7A7872" fontFamily="monospace">
                {yr}
              </text>
            ))}

            {METHOD_SERIES.map((series) => {
              const dimmed = activeMethod !== 'all' && activeMethod !== series.id;
              const d = series.points
                .map((val, i) => `${i === 0 ? 'M' : 'L'} ${xPos(i).toFixed(1)} ${yPos(val).toFixed(1)}`)
                .join(' ');
              return (
                <g key={series.id} style={{ opacity: dimmed ? 0.16 : 1, transition: 'opacity 200ms ease' }}>
                  <path d={d} fill="none" stroke={series.color} strokeWidth={activeMethod === series.id ? 3 : 2.2} strokeLinecap="round" strokeLinejoin="round" />
                  {series.points.map((val, i) => (
                    <circle key={i} cx={xPos(i)} cy={yPos(val)} r={activeMethod === series.id ? 4 : 3} fill={series.color} />
                  ))}
                </g>
              );
            })}
          </svg>
        </div>

        <div className="rounded-2xl bg-white/80 border border-[#141413]/8 px-5 py-4 text-[14px] leading-relaxed text-[#3F3E3B]">
          {currentMethodObj ? (
            <div>
              <span className="font-semibold text-[#141413] mr-2">
                {currentMethodObj.label}（{currentMethodObj.en}）：
              </span>
              {currentMethodObj.note}
            </div>
          ) : (
            <div>
              <span className="font-semibold text-[#141413] mr-2">结构性转折观察：</span>
              自 2000 年可信度革命以来，DID 与 RCT 份额持续扩张；2018 年后，“设计派”（异质性稳健 DID）与“技术派”（机器学习文本测度、结构估计加速）呈现合流趋势。点击上方任一方法标签可单独高亮查看。
            </div>
          )}
        </div>
      </section>

      {/* 2. QuantEcon-style Program & Software Workbench */}
      <section className="rounded-3xl bg-[#141413] text-[#FAF9F5] p-6 sm:p-10 space-y-6">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
          <div className="space-y-2 max-w-2xl">
            <div className="inline-flex items-center gap-2 font-mono-tab text-[12px] tracking-[0.16em] uppercase text-[#E89578]">
              <Terminal className="w-4 h-4" />
              <span>COMPUTATIONAL &amp; SOFTWARE GUIDE · 借鉴 QUANTECON</span>
            </div>
            <h2 className="font-editorial text-[24px] sm:text-[28px] font-bold">
              实证计算与程序软件工具库
            </h2>
            <p className="text-[14.5px] leading-[1.75] text-[#FAF9F5]/72">
              围绕计量回归、大数据清洗、文本测度与结构优化四大环节，整理 Stata、R、Python 与 Julia 的核心包生态与最小可复现工作流。
            </p>
          </div>

          <div className="flex flex-wrap gap-2">
            {SOFTWARE_GUIDES.map((s) => (
              <button
                key={s.lang}
                type="button"
                onClick={() => setActiveLang(s.lang)}
                className={`px-4 py-1.5 rounded-full text-[13px] font-mono-tab font-medium transition-colors cursor-pointer ${
                  activeLang === s.lang
                    ? 'bg-[#FAF9F5] text-[#141413]'
                    : 'bg-white/10 text-[#FAF9F5] hover:bg-white/20'
                }`}
              >
                {s.lang}
              </button>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
          <div className="lg:col-span-5 rounded-2xl bg-white/[0.06] border border-white/10 p-6 flex flex-col justify-between gap-5">
            <div className="space-y-3">
              <div className="flex items-center gap-2 text-[#E89578] font-mono-tab text-[12px] uppercase">
                <Code2 className="w-4 h-4" />
                <span>{currentLangObj.lang}</span>
              </div>
              <h3 className="font-editorial text-[20px] font-bold">{currentLangObj.role}</h3>
              <p className="text-[14px] leading-[1.75] text-[#FAF9F5]/78">{currentLangObj.summary}</p>
            </div>

            <div className="space-y-2">
              <div className="font-mono-tab text-[11px] uppercase tracking-wider text-[#FAF9F5]/55">
                推荐核心工具包
              </div>
              <div className="flex flex-wrap gap-2">
                {currentLangObj.packages.map((pkg) => (
                  <span key={pkg} className="px-3 py-1 rounded-full bg-white/10 font-mono-tab text-[12px] text-[#FAF9F5]">
                    {pkg}
                  </span>
                ))}
              </div>
            </div>
          </div>

          <div className="lg:col-span-7 rounded-2xl bg-[#0B0F14] border border-white/10 p-6 overflow-x-auto">
            <div className="font-mono-tab text-[11px] uppercase tracking-wider text-[#FAF9F5]/45 mb-3">
              Minimal Workflow Snippet
            </div>
            <pre className="font-mono-tab text-[13px] leading-[1.7] text-[#E5E2D8] whitespace-pre-wrap">
              {currentLangObj.snippet}
            </pre>
          </div>
        </div>
      </section>
    </div>
  );
}
