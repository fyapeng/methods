export interface ArticleMeta {
  slug: string;
  title: string;
  date: string;
  excerpt: string;
  body: string;
}

const rawModules = import.meta.glob('./content/*.md', { query: '?raw', import: 'default', eager: true }) as Record<string, string>;

function stripFrontmatter(raw: string) {
  const m = raw.match(/^---\r?\n([\s\S]*?)\r?\n---\r?\n?([\s\S]*)$/);
  return m ? m[2].trim() : raw;
}

const META: Array<{ slug: string; title: string; date: string; excerpt: string }> = [
  {
    "slug": "2026-08-24-measurement-identification-inference",
    "title": "计量经济学：测度、识别、估计、推断——从 Science 观鸟文章想到的",
    "date": "2026-08-24",
    "excerpt": "2026 年 8 月，Zhang 等人在 Science 发表 China’s Solar Expansion Policy Reduces Bird Diversity。论文使用 2014—2023 年中国县级面板数据，根据省、市、县三级政府发布的光伏政策文件构造光伏政策严格程…"
  },
  {
    "slug": "2026-07-31-nber-ai-measurement-inference",
    "title": "AI 时代的经济学研究：测量、估计与推断",
    "date": "2026-07-31",
    "excerpt": "资料说明。 本文依据 Melissa Dell 与 Ashesh Rambachan 在 2026 年 NBER Methods Lecture 中公开的课程材料整理。还参考了 Dell（2025）关于深度学习与经济学非结构化数据处理的综述，Ludwig and Mullaina…"
  },
  {
    "slug": "2026-07-25-nber-si-industrial-organization",
    "title": "2026 NBER Summer Institute 产业组织专题综述",
    "date": "2026-07-25",
    "excerpt": "2026 年 NBER Summer Institute 的产业组织（Industrial Organization）专题于 7 月 23—24 日举行，共安排 11 篇论文。7 月 23 日为六篇产业组织专场报告；7 月 24 日上午安排药品市场与页岩油两篇报告；当日下午的三篇…"
  },
  {
    "slug": "2026-07-24-nber-si-digital-ai",
    "title": "2026 NBER Summer Institute 数字经济与 AI 专题综述",
    "date": "2026-07-24",
    "excerpt": "2026 年 7 月 22—24 日，NBER Summer Institute 的“数字经济学与人工智能”（Digital Economics and Artificial Intelligence）专题会议在马萨诸塞州剑桥举行。7 月 22 日下午，专题组与 Innovati…"
  },
  {
    "slug": "2026-07-10-heterogeneous-did-modern-view",
    "title": "理解异质性 DID：现代观点",
    "date": "2026-07-10",
    "excerpt": "现代 DID 的任务，是先说明要估计什么，再说明哪些比较能够识别它，最后选择实现该参数的估计和推断方法。 为什么现代 DID 必须从估计对象开始 双重差分最熟悉的表达是 Y_{it}=alpha _{i}+lambda _{t}+beta D_{it}+varepsilon _{…"
  },
  {
    "slug": "2026-05-24-discrete-choice-robust-search",
    "title": "不完全信息下的消费者搜索与偏好识别",
    "date": "2026-05-24",
    "excerpt": "封图：2026世界新闻摄影大赛（“荷赛”）获奖作品《Extramuros》，摄影师 William Keo。法国 banlieues，也就是大城市边缘的移民，他们面对失业、歧视和被忽视的城市空间，同时也在朋友、家庭和社区中寻找归属、尊严与力量。这张照片中的屋顶像一个临时舞台，让被…"
  },
  {
    "slug": "2026-05-13-huitfeldt-dynamic-reassignment",
    "title": "动态再分配机制设计：全科医生分配的经验证据（Huitfeldt 等）",
    "date": "2026-05-13",
    "excerpt": "基本信息 论文标题：Designing Dynamic Reassignment Mechanisms: Evidence from GP Allocation 作者：Ingrid Huitfeldt；Victoria Marone；Daniel Waldinger 期刊状态：A…"
  },
  {
    "slug": "2025-12-25-group-coefficient-test-did-hdfe",
    "title": "组间系数差异检验需谨慎——兼论渐进 DID 偏误与高效 HDFE 估计",
    "date": "2025-12-25",
    "excerpt": "封图‖索尼世界摄影大赛获奖作品 内容提要 在做异质性检验时，只考虑核心解释变量与组别 Group 交互往往是不够的，可能得到有偏的结果，因为这假设了其他变量以及固定效应的效应在不同组别间是相同的。特别地，这种同质性假设引致的估计偏误，还存在于渐进双重差分设计中。 解决思路是相似的…"
  },
  {
    "slug": "2025-04-19-llm-agents-economics-research",
    "title": "利用大模型智能体自主完成经济学研究",
    "date": "2025-04-19",
    "excerpt": "◉▦◆ 封图︱DailyBing 原文信息：Dawid H, Harting P, Wang H, et al.Agentic Workflows for Economic Research: Design and Implementation [J]. arXiv prepri…"
  },
  {
    "slug": "2025-01-02-statanow-hdfe-vs-reghdfejl",
    "title": "高维固定效应实测：StataNow、reghdfe 与 reghdfejl 对比",
    "date": "2025-01-02",
    "excerpt": "可以吸收高维固定效应的areg、xtreg能与reghdfe、reghdfejl匹敌吗？ ▌本文来源：芾椿YA微信公众号（ID：feichunya） 编辑/ YAPO 技术支持/ StataNow 封面/微信AI配图 排版/ MpMd编辑器 ©芾椿YA 最近刚更新了StataNo…"
  },
  {
    "slug": "2024-08-10-moore-bunching-frictions",
    "title": "Bunching 识别中的摩擦过滤（Moore）",
    "date": "2024-08-10",
    "excerpt": "封图丨DailyBing 部分翻译丨Kimi 利用CDF估计带摩擦的群聚量 原文信息：_Evaluating Tax Reforms without Elasticities: What Bunching Can Identify？_ Dylan T. Moore, Job Ma…"
  },
  {
    "slug": "2024-07-22-three-bunching-papers",
    "title": "三篇涉及 Bunching 的核心文献串讲",
    "date": "2024-07-22",
    "excerpt": "最近的几篇关于Bunching的文章，翻译：Zotero插件 1. _Diffuse Bunching with Frictions: Theory and Estimation_ Santosh Anagol, Allan Davids, Benjamin B. Lockwoo…"
  },
  {
    "slug": "2024-02-07-julia-reghdfejl",
    "title": "Julia 高维面板回归工具：reghdfejl 实测",
    "date": "2024-02-07",
    "excerpt": "可以吸收高维固定效应的areg、xtreg能与reghdfe、reghdfejl匹敌吗？ ▌本文来源：芾椿YA微信公众号（ID：feichunya） 编辑/ YAPO 技术支持/ StataNow 封面/微信AI配图 排版/ MpMd编辑器 ©芾椿YA 最近刚更新了StataNo…"
  },
  {
    "slug": "2024-01-29-qje-ml-hypothesis-generation",
    "title": "利用机器学习提出经济学研究假设（QJE）",
    "date": "2024-01-29",
    "excerpt": "A novel hypothesis is novel exactly because one person noticed it when many others did not. 原文信息：Jens Ludwig, Sendhil Mullainathan, Machine …"
  },
  {
    "slug": "2024-01-04-nonlinear-triple-diff",
    "title": "广义非线性三重差分方法",
    "date": "2024-01-04",
    "excerpt": "分享一篇SSRN工作论文 原文信息：Glynn, Adam and Ichino, Nahomi, Generalized Nonlinear Difference-in-Difference-in-Differences (June 1, 2019). V-Dem Workin…"
  },
  {
    "slug": "2023-10-11-vscode-latex-setup",
    "title": "在 VS Code 中配置 LaTeX 学术写作环境",
    "date": "2023-10-11",
    "excerpt": "VS Code中LaTeX的环境配置 最近突然想学LaTeX，但还是纠结选哪种编译器，虽说“差生文具多”，但有一个看起来专业的工具，还是能给自己一些学习的正反馈。就像学Python，有人用jupyter notebook，有人用Pycharm，都能解决问题，但总感觉jupyter…"
  }
];

export const ARTICLES: ArticleMeta[] = META.map((item) => {
  const key = `./content/${item.slug}.md`;
  return { ...item, body: stripFrontmatter(rawModules[key] || '') };
});
