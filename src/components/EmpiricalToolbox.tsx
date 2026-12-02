import { useState } from 'react';
import { Code2, Terminal } from 'lucide-react';

import { MethodTrends } from './MethodTrends';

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
  const [activeLang, setActiveLang] = useState<string>('Stata');

  const currentLangObj = SOFTWARE_GUIDES.find((s) => s.lang === activeLang) || SOFTWARE_GUIDES[0];

  return (
    <div className="space-y-16">
      <MethodTrends />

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
