export interface TocItem {
  id: string;
  level: 2 | 3;
  text: string;
}

export interface ArticleMeta {
  slug: string;
  title: string;
  date: string;
  summary: string;
  body: string;
  toc: TocItem[];
  wordCount: number;
  readingMinutes: number;
}

const rawModules = import.meta.glob('./content/*.md', { query: '?raw', import: 'default', eager: true }) as Record<string, string>;

function stripFrontmatter(raw: string) {
  const m = raw.match(/^---\r?\n([\s\S]*?)\r?\n---\r?\n?([\s\S]*)$/);
  return m ? m[2].trim() : raw;
}

export function slugifyHeading(text: string): string {
  return text.toLowerCase().replace(/[^\p{L}\p{N}\s-]/gu, '').trim().replace(/\s+/g, '-');
}

function extractToc(md: string): TocItem[] {
  const items: TocItem[] = [];
  for (const line of md.split(/\r?\n/)) {
    const m = line.match(/^(#{2,3})\s+(.+)$/);
    if (!m) continue;
    const level = m[1].length as 2 | 3;
    const text = m[2].replace(/[*_`]/g, '').trim();
    items.push({ id: slugifyHeading(text), level, text });
  }
  return items;
}

function countWords(md: string): number {
  const clean = md.replace(/[#>*`$\[\]()!|_-]/g, ' ').replace(/\s+/g, '');
  return clean.length;
}

const META: Array<{ slug: string; title: string; date: string; summary: string }> = [
  {
    "slug": "2026-08-24-measurement-identification-inference",
    "title": "计量经济学：测度、识别、估计、推断——从 Science 观鸟文章想到的",
    "date": "2026-08-24",
    "summary": "计量经济学：测度、识别、估计、推断——从 Science 观鸟文章想到的"
  },
  {
    "slug": "2026-07-31-nber-ai-measurement-inference",
    "title": "AI 时代的经济学研究：测量、估计与推断",
    "date": "2026-07-31",
    "summary": "AI 时代的经济学研究：测量、估计与推断"
  },
  {
    "slug": "2026-07-25-nber-si-industrial-organization",
    "title": "2026 NBER Summer Institute 产业组织专题综述",
    "date": "2026-07-25",
    "summary": "2026 NBER Summer Institute 产业组织专题综述"
  },
  {
    "slug": "2026-07-24-nber-si-digital-ai",
    "title": "2026 NBER Summer Institute 数字经济与 AI 专题综述",
    "date": "2026-07-24",
    "summary": "2026 NBER Summer Institute 数字经济与 AI 专题综述"
  },
  {
    "slug": "2026-07-10-heterogeneous-did-modern-view",
    "title": "理解异质性 DID：现代观点",
    "date": "2026-07-10",
    "summary": "理解异质性 DID：现代观点"
  },
  {
    "slug": "2026-05-24-discrete-choice-robust-search",
    "title": "不完全信息下的消费者搜索与偏好识别",
    "date": "2026-05-24",
    "summary": "不完全信息下的消费者搜索与偏好识别"
  },
  {
    "slug": "2026-05-13-huitfeldt-dynamic-reassignment",
    "title": "动态再分配机制设计：全科医生分配的经验证据（Huitfeldt 等）",
    "date": "2026-05-13",
    "summary": "精读 AER 最新市场设计研究：如何在单方付费医疗排队与全科医生动态重分配中兼顾效率与公平。"
  },
  {
    "slug": "2025-12-25-group-coefficient-test-did-hdfe",
    "title": "组间系数差异检验需谨慎——兼论渐进 DID 偏误与高效 HDFE 估计",
    "date": "2025-12-25",
    "summary": "组间系数差异检验需谨慎——兼论渐进 DID 偏误与高效 HDFE 估计"
  },
  {
    "slug": "2025-04-19-llm-agents-economics-research",
    "title": "利用大模型智能体自主完成经济学研究",
    "date": "2025-04-19",
    "summary": "利用大模型智能体自主完成经济学研究"
  },
  {
    "slug": "2025-01-02-statanow-hdfe-vs-reghdfejl",
    "title": "高维固定效应实测：StataNow、reghdfe 与 reghdfejl 对比",
    "date": "2025-01-02",
    "summary": "高维固定效应实测：StataNow、reghdfe 与 reghdfejl 对比"
  },
  {
    "slug": "2024-08-10-moore-bunching-frictions",
    "title": "Bunching 识别中的摩擦过滤（Moore）",
    "date": "2024-08-10",
    "summary": "Bunching 识别中的摩擦过滤（Moore）"
  },
  {
    "slug": "2024-07-22-three-bunching-papers",
    "title": "三篇涉及 Bunching 的核心文献串讲",
    "date": "2024-07-22",
    "summary": "三篇涉及 Bunching 的核心文献串讲"
  },
  {
    "slug": "2024-02-07-julia-reghdfejl",
    "title": "Julia 高维面板回归工具：reghdfejl 实测",
    "date": "2024-02-07",
    "summary": "Julia 高维面板回归工具：reghdfejl 实测"
  },
  {
    "slug": "2024-01-29-qje-ml-hypothesis-generation",
    "title": "利用机器学习提出经济学研究假设（QJE）",
    "date": "2024-01-29",
    "summary": "利用机器学习提出经济学研究假设（QJE）"
  },
  {
    "slug": "2024-01-04-nonlinear-triple-diff",
    "title": "广义非线性三重差分方法",
    "date": "2024-01-04",
    "summary": "广义非线性三重差分方法"
  },
  {
    "slug": "2023-10-11-vscode-latex-setup",
    "title": "在 VS Code 中配置 LaTeX 学术写作环境",
    "date": "2023-10-11",
    "summary": "在 VS Code 中配置 LaTeX 学术写作环境"
  }
];

export const ARTICLES: ArticleMeta[] = META.map((item) => {
  const key = `./content/${item.slug}.md`;
  const body = stripFrontmatter(rawModules[key] || '');
  const wordCount = countWords(body);
  const readingMinutes = Math.max(2, Math.round(wordCount / 420));
  return { ...item, body, toc: extractToc(body), wordCount, readingMinutes };
});
