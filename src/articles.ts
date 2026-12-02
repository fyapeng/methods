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

const META: Array<{ slug: string; title: string; date: string; summary: string }> = [
  {
    "slug": "2026-08-24-measurement-identification-inference",
    "title": "计量经济学：测度、识别、估计、推断——从 Science 观鸟文章想到的",
    "date": "2026-08-24",
    "summary": "从一项《Science》观鸟研究争议出发，系统剖析实证研究中测度、识别、估计与推断四个层次的常见误区。"
  },
  {
    "slug": "2026-07-31-nber-ai-measurement-inference",
    "title": "AI 时代的经济学研究：测量、估计与推断",
    "date": "2026-07-31",
    "summary": "综合 2026 NBER 方法论讲座，阐明如何把大模型预测值稳健地纳入计量回归并完成无偏统计推断。"
  },
  {
    "slug": "2026-07-25-nber-si-industrial-organization",
    "title": "2026 NBER Summer Institute 产业组织专题综述",
    "date": "2026-07-25",
    "summary": "总结 2026 年 NBER Summer Institute 产业组织专题前沿，聚焦平台定价、垂直整合、研发竞争与反垄断评估。"
  },
  {
    "slug": "2026-07-24-nber-si-digital-ai",
    "title": "2026 NBER Summer Institute 数字经济与 AI 专题综述",
    "date": "2026-07-24",
    "summary": "梳理 2026 年 NBER 数字经济与人工智能专场讨论：生成式 AI 对劳动力、内容生态与市场竞争的实证影响。"
  },
  {
    "slug": "2026-07-10-heterogeneous-did-modern-view",
    "title": "理解异质性 DID：现代观点",
    "date": "2026-07-10",
    "summary": "以八章篇幅系统梳理交错政策与异质性处理效应下的现代双重差分法：从目标参数、洁净对比到现代估计量与灵敏度检验。"
  },
  {
    "slug": "2026-05-24-discrete-choice-robust-search",
    "title": "不完全信息下的消费者搜索与偏好识别",
    "date": "2026-05-24",
    "summary": "解读 Abaluck 等 (JPE 2026) 提出的离散选择估计新方法：在消费者存在序贯搜索与不完全信息时稳健识别真实偏好。"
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
    "summary": "辨析经验研究中组间系数差异检验的常见误用，并对比渐进 DID 偏误与高维固定效应估计表现。"
  },
  {
    "slug": "2025-04-19-llm-agents-economics-research",
    "title": "利用大模型智能体自主完成经济学研究",
    "date": "2025-04-19",
    "summary": "剖析利用大语言模型智能体自动生成研究假设、编写实证代码与辅助经济学研究的潜力与可信度边界。"
  },
  {
    "slug": "2025-01-02-statanow-hdfe-vs-reghdfejl",
    "title": "高维固定效应实测：StataNow、reghdfe 与 reghdfejl 对比",
    "date": "2025-01-02",
    "summary": "实测对比 StataNow 原生高维固定效应命令与 reghdfe、Julia reghdfejl 在大规模面板回归中的速度与数值精度。"
  },
  {
    "slug": "2024-08-10-moore-bunching-frictions",
    "title": "Bunching 识别中的摩擦过滤（Moore）",
    "date": "2024-08-10",
    "summary": "介绍如何在集聚（Bunching）估计中过滤优化摩擦与舍入误差，恢复更可信的结构弹性。"
  },
  {
    "slug": "2024-07-22-three-bunching-papers",
    "title": "三篇涉及 Bunching 的核心文献串讲",
    "date": "2024-07-22",
    "summary": "串讲三篇代表性 Bunching 实证论文，演示税制、补贴与门槛设计下集聚识别的适用条件。"
  },
  {
    "slug": "2024-02-07-julia-reghdfejl",
    "title": "Julia 高维面板回归工具：reghdfejl 实测",
    "date": "2024-02-07",
    "summary": "介绍基于 Julia 的超快高维面板固定效应回归工具 reghdfejl 的安装、语法与大样本实测体验。"
  },
  {
    "slug": "2024-01-29-qje-ml-hypothesis-generation",
    "title": "利用机器学习提出经济学研究假设（QJE）",
    "date": "2024-01-29",
    "summary": "解读 Ludwig & Mullainathan (QJE)：如何借助深度学习从图像和文本等非结构化数据中发现人类忽略的研究假设。"
  },
  {
    "slug": "2024-01-04-nonlinear-triple-diff",
    "title": "广义非线性三重差分方法",
    "date": "2024-01-04",
    "summary": "梳理广义非线性三重差分模型（DDD）的识别假设、函数形式选择与标准误计算要点。"
  },
  {
    "slug": "2023-10-11-vscode-latex-setup",
    "title": "在 VS Code 中配置 LaTeX 学术写作环境",
    "date": "2023-10-11",
    "summary": "记录在 VS Code 中配置高效 LaTeX 学术写作、双向定位与参考文献补全环境的实用方案。"
  }
];

export const ARTICLES: ArticleMeta[] = META.map((item) => {
  const key = `./content/${item.slug}.md`;
  const body = stripFrontmatter(rawModules[key] || '');
  return { ...item, body, toc: extractToc(body) };
});
