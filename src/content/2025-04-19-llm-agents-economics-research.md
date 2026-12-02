---
title: "利用大模型智能体自主完成经济学研究"
date: "2025-04-19"
target: "methods"
themes: []
source_url: "https://mp.weixin.qq.com/s/5QL7bI-dWrnKNKqBZmrC5g"
summary: "剖析利用大语言模型智能体自动生成研究假设、编写实证代码与辅助经济学研究的潜力与可信度边界。"
---

**![](/article-assets/wx-21dc313c677f.png)

  ◉▦◆

封图︱DailyBing

  

  

> 原文信息：Dawid H, Harting P, Wang H, et al.**Agentic Workflows for Economic Research: Design and Implementation** \[J\]. arXiv preprint arXiv:2504.09736, 2025.

### 文章概览

本文介绍了一种基于经济研究AI智能体（Agent）工作流的方法，该方法利用大型语言模型 （LLM） 和多模态 AI 来提高研究效率和可重复性。 我们的方法采用自主和迭代流程，涵盖整个研究过程——从构思和文献综述到经济建模和数据处理、实证分析和结果解释——并有战略性的人工监督。 工作流程架构包括具有明确定义角色的专用智能体、结构化的代理间通信协议、系统性错误升级途径以及响应不断变化的研究需求的自适应机制。 人机回圈 （Human-in-the-loop, HITL） 检查点经过战略性整合，以确保方法的有效性和道德合规性。 我们演示了使用 Microsoft 的开源平台 AutoGen 实际实现我们的框架， 提供4个具体示例，突出智能体工作流程在改进经济研究方面的当前能力和未来潜力。

尽管论文宣称其GitHub主页(`https://github.com/HankuiWang/AgenticEcon-0.1`)提供了相应的代码、配置文件和文档，但截至目前还未更新。

![](/article-assets/wx-d833ab7d29dc.png)

# 经济研究AI智能体工作流

### AI智能体在经济研究中的七个关键应用

-   • 利用人的灵感实现自动化构思
    
-   • 促进与研究材料的动态、多模式互动
    
-   • 通过语义搜索和总结，强化文献综述
    
-   • 简化数据收集与预处理过程
    
-   • 支持高级理论建模和试验模拟
    
-   • 协助结果解释和可视化
    
-   • 实现可重复和透明的研究过程
    

目前AI智能体自主完成一项经济研究存在两个主要的缺陷：一是缺乏端到端的全过程自主迭代，二是缺乏高效的多模式集成。

### AI智能体的设计原则

-   •**明确的职责**。将智能体的工作任务细化分离，确保质量、减少重叠
    
-   •**智能体间通信**。智能体在反映工作流的结构化思维链（CoT）中交换必要数据
    
-   •**纠错机制**。智能体能够及时检测错误并上报或内部解决
    
-   •**自适应机制**。主动尝试不同策略或模型。
    

### 人机回圈（Human-in-the-loop, HITL）

初始定义的人工监督，是经济研究中研究质量和道德诚信的基础，主要功能包括：

-   •**初步审查**。人工过滤最优的研究主题与方法
    
-   •**迭代反馈**。完善问题范畴与理论基础，考虑数据可用性与方法可行性
    
-   •**质量控制**。检查实证分析、结果解释和图表输出的正确性、可理解性
    
-   •**道德审查**。评估数据获得过程与政策建议可能存在的道德问题
    
-   •**方法验证**。评估计量方法、识别策略和理论模型的适当性
    
-   •**最终审批存档**。最终审查数据、代码的可访问性和清晰度
    

人机回圈HITL，既是一个质量保证机制，也是一种道德保障。

### 工作流程协调

整个工作流程是相互联系的，当前阶段的输出作为下一阶段的输入，确保从概念化到最终可复制的过程。每个过程人类均可介入或进行核查。以下给出每个过程可能用到的专业智能体。

#### 1.确定研究问题

既可以通过专业智能体自主构思，也可以人为指定主题。

-   •**TrendSurfer**. 通过扫描新闻媒体获取前沿热门主题
    
-   •**TopicCrawler**. 从JSTOR、SSRN、arXiv、NBER等开源文献库中收集文献并构建初始知识库，以确定研究主题。需通过人类介入提供指定文献。
    
-   •**ScholarSearcher**. 在主要研究数据库（包括 Web of Science、Scopus 和 EconLit）中执行复杂的学术查询。当 TopicCrawler 的初始扫描后需要详细研究时，会触发该智能体。ScholarSearcher 与 TopicCrawler 合作，将有组织的学术文献直接提供给Ideator，从而更好地覆盖期刊文献。
    
-   •**GreyScout**. 通过扫描灰色文献（包括 IMF 和世界银行等机构的工作论文、政策简报和会议记录），将搜索范围扩展到期刊出版物之外。
    
-   •**Ideator**. 汇总了来自人类研究人员和其他智能体发现的来源的见解，以产生初步想法、假设和关键概念。它根据整个系统中收集的信息生成潜在的研究方向。每当出现新信息时（无论是来自自动扫描还是研究人员输入），该智能体都会激活，以维持潜在研究思路的持续流动。Ideator 从 TopicCrawler、ScholarSearching 和 GreyScout 接收数据，然后将其生成的想法提供给 Refiner 进行评估和缩小范围。
    
-   •**Refiner**. 评估 Ideator 生成的想法，过滤掉冗余，确保概念的连贯性，并将广泛的主题缩小为定义明确的研究问题。它能从最初广泛的概念中衍生出重点研究问题。每当 Ideator 收到新的想法或更新的想法时，该智能体都会自动参与，通常会在其优化过程中结合人工反馈或相似性检查。Refiner 处理 Ideator 的输出，并将其优化的问题转发给 Contextualizer 进行理论框架。
    
-   •**Contextualizer**. 通过将新出现的问题与既定的经济理论进行比较，并提供具体的、细化的研究问题，从而明确研究可能的贡献。然后将每个细化的问题传递给Finalizer 进行综合和优先级排序。
    
-   •**Finalizer**. 汇总细化的问题并根据文献对其验证，最终输出一份具有优先级的研究问题清单，供人类选择。
    

#### 2.检索文献

由多个智能体系统梳理并更新相关文献，生成文献综述。

-   •**InsightSummarizer**. 提取知识库中文献的理论框架、实证分析结果与政策影响。
    
-   •**PaperDecomposer**. 对文献做深度分析，包括提取经济模型、分析识别策略、处理附录内容和数学证明。
    
-   •**GapFinder**. 识别研究中未充分开发的经济现象、方法论局限性和相互矛盾的发现。它从处理过的摘要和论文分解以及引文网络和出版物元数据中获取输入。该智能体能够进行差距分析，突出有前途的研究方向、所需的方法创新以及对经济理论的潜在贡献。
    
-   •**CiteKeeper**. 文献管理系统，自动监控更新工作论文，生成格式化引文目录。
    
-   •**TrendTracker**. 确定新兴的研究方向、方法创新和理论范式的转变。监控经济期刊出版物、工作论文系列（NBER、CEPR 等）和会议论文集，同时跟踪引用模式和社交媒体对经济研究的提及。它生成趋势报告、高影响力新研究的警报以及新兴经济主题的可视化。
    
-   •**KnowledgeWeaver**. 构建知识图谱，将文献间关系可视化。
    

#### 3.数据收集与预处理

-   •**DataSout**. 识别和评估符合经济分析研究要求的相关数据集。该智能体扫描学术数据库、API 和专用存储库（FRED、Bloomberg、世界银行、OECD、Eurostat），以查找传统经济指标和替代数据源。
    
-   •**DataCollector**. 将收集到的数据转换为标准化的数据集。
    
-   •**DataCleaner**. 对数据做预处理，如缺失值处理、异常值处理等。
    
-   •**DataIntegrator**. 将多个数据集整合为一个可直接使用的数据集。
    
-   •**FeatureEngineer**. 根据研究目标自动生成潜在的派生变量。
    
-   •**ValidationSuite**. 确保数据集的有效性与完整性，验证相关统计指标的合理性。
    

#### 4.建模与实证分析

由一系列智能体将理论经济规范转化为可操作的模型，自动进行实证分析并自主进行问题诊断与优化。

##### 经济理论与建模

-   •**Theorist**. 选择合适的经济范式、经济假设、机制预测等。
    
-   •**ModelDesigner**. 将经济理论转化为正式的数学模型。
    
-   •**Calibrator**. 能够从已有研究对ModelDesigner的模型进行参数校准以检验模型合理性。
    
-   •**Coder**. 将数学模型转换为可操作的多语言实现代码。
    
-   •**Debugger**. 识别和解决代码的错误，同时尽可能保留模型的理论基础。
    
-   •**Logger**. 记录代码更改和实现结果的日志。
    
-   •**TestSuite**. 通过提供现实示例验证模型的稳健性与合理性。
    
-   •**Optimizer**. 优化代码，提高计算效率，同时尽可能保证模型合理性。
    
-   •**BatchRunner**. 实现仿真模拟。
    
-   •**VersionManager**. 生成具有清晰历史修改记录的版本化代码库，自动识别并生成完整的不同版本的模型代码库。
    

##### 实证分析

-   •**Estimator**. 利用已经生成的代码进行参数估计或计算相关统计量，输出所需的计量结果。
    
-   •**Validator**. 评估计量模型的效果和稳健性，输出相关评价指标。
    
-   •**Diagnostic**. 识别计量方法中可能存在的影响推断有效性的问题，提供可能的检验结果与优化方案。
    
-   •**Optimizer**. 优化算法，提高计量过程的效率。
    
-   •**HypothesisTester**. 对从理论预测得出的经济假设进行假设检验。
    
-   •**RobustnessAnalyzer**. 输出敏感性分析报告。
    

#### 5.解释与报告

多个智能体合作获得经济见解并撰写论文，输出标准化的学术论文。

-   •**ResultsInterpreter**. 将统计结果转化为具有政策相关性和理论意义的经济学见解。
    
-   •**VisualDesigner**. 将数据、模型、结果等可视化。
    
-   •**Reporter**. 生成格式化的学术论文草稿文件。
    
-   •**JournalAdvisor**. 提供推荐期刊并给出投稿建议。
    
-   •**Proofreader**. 校对文档可能存在的错误。
    
-   •**Formatter**. 将文档转换为目标期刊的格式文件。
    
-   •**ResponseGenerator**. 回应审稿人意见。
    

#### 6.复制与版本控制

由智能体将研究材料打包并存档，确保研究可重复，并由人类决定最终采用的版本。

-   •**DocuAgent**. 记录数据处理与代码实现的全过程。创建项目使用说明文档。
    
-   •**ReproducibilityAgent**. 生成完整的工作流信息与可使用的完整项目库。
    

* * *

## 具体示例

以下主要展示经济研究中四个流程的程序输出结果。  

![](/article-assets/wx-143d1f99ae01.png)

### 1.主题构思

#### 以下为人类介入的构思结果

`$ python IdeationTeam.py --idea "impact of remote work on urban housing markets"   [INFO] Starting ideation process with human idea: impact of remote work on urban housing markets   [INFO] Initializing agents... Done.   [INFO] IdeaEnricher analyzing human idea... Complete.   [INFO] TrendSurfer retrieving related trending topics from Firecrawl...   [INFO] Retrieved 26 trending topics (filtered to 14 most relevant)   [INFO] GreyScout retrieving policy literature... Complete.   [INFO] TopicCrawler and ScholarSearcher retrieving academic sources... Complete.   [INFO] Source statistics: 14 news articles, 8 policy papers, 17 academic papers integrated.   [INFO] Ideator synthesizing research questions... Complete.   [INFO] Refiner removing redundancies... 16 initial questions reduced to 12.   [INFO] Contextualizer adding theoretical frameworks... Complete.   [INFO] Finalizer prioritizing questions... Complete.   --- TOP RESEARCH QUESTIONS GENERATED ---   1. How do differential adoption rates of remote work across industries affect housing price gradients and neighborhood composition in metropolitan areas?   2. What is the spatial equilibrium impact of remote work on housing affordability in second-tier cities versus major urban centers?   3. How do remote work policies influence housing market dynamics through labor mobility channels and geographic sorting?   4. To what extent do remote work arrangements create new spatial mismatches between affordable housing locations and amenity access?   5. How does the capitalization of home office space into housing prices vary by urban density, income levels, and regulatory environments?   --- EXECUTION SUMMARY ---   Total execution time: 8m12s   Output: 12 refined research questions   Source integration: Avg 14.3 distinct sources per question   Interdisciplinary metrics: 3.7 distinct domains per question   Process completed successfully.`

#### 以下为智能体自主构思结果

`$ python IdeationTeam.py   [INFO] Starting ideation process without human input   [INFO] Initializing agents... Done.   [INFO] TrendSurfer scanning for emerging economic trends...   [INFO] Retrieved 42 trending topics from news sources   [INFO] GreyScout retrieving grey literature from policy websites...   [INFO] Retrieved 18 policy papers from IMF, World Bank, OECD   [INFO] TopicCrawler and ScholarSearcher retrieving academic literature...   [INFO] Retrieved 31 academic papers from repositories   [INFO] Source statistics: 42 news articles, 18 policy papers, 31 academic papers   [INFO] Ideator generating initial research ideas... Complete.   [INFO] Generated 23 initial research questions   [INFO] Refiner removing redundancies and improving clarity...   [INFO] Refined to 15 distinct research questions   [INFO] Contextualizer situating questions in economic frameworks... Complete.   [INFO] Finalizer prioritizing questions... Complete.   --- TOP RESEARCH QUESTIONS GENERATED ---   1. How do central bank digital currencies (CBDCs) affect monetary policy transmission mechanisms and financial stability in developing economies?   2. What are the distributional consequences of green transition policies across different socioeconomic groups and regions?   3. How do supply chain reconfigurations driven by geopolitical tensions impact productivity and inflation dynamics?   4. To what extent does algorithmic pricing in digital markets amplify or mitigate macroeconomic volatility?   5. What economic mechanisms explain the decoupling of productivity growth from wage growth in advanced economies during periods of technological change?   --- EXECUTION SUMMARY ---   Total execution time: 13m47s   Output: 15 research questions across 7 economic domains   Source integration: Avg 18.2 distinct sources per question   Trend coverage: 89% of major economic trends identified in past month   Emerging topics detection: 4 novel research directions identified   Process completed successfully.`

### 2.文献综述

`$ python LiteratureTeam.py --topic "fiscal multipliers in emerging economies"   [INFO] Starting literature review process for: fiscal multipliers in emerging economies   [INFO] Initializing agents... Done.   [INFO] Google Search Agent retrieving web resources...   [INFO] Retrieved 34 web resources (16 relevant after filtering)   [INFO] ArXiv Search Agent retrieving academic papers...   [INFO] Retrieved 42 papers (28 highly relevant)   [INFO] Additional database queries complete: 17 journal articles from JSTOR/NBER   [INFO] CHECKPOINT: Search results ready for human review   [INFO] Human approved results with refinement: "Focus on post-2008 studies"   [INFO] Filtering by date... 37 papers retained   [INFO] Paper processing pipeline initiated:   [INFO] Insight Summarizer extracting key findings... Complete.   [INFO] Paper Decomposer analyzing research structures... Complete.   [INFO] Gap Finder identifying research limitations...   [INFO] Found 7 major gaps across literature   [INFO] Citation Keeper standardizing 89 unique references... Complete.   [INFO] Trend Tracker analyzing publication patterns... Complete.   [INFO] CHECKPOINT: Analysis ready for human review   [INFO] Human guidance received: "Emphasize methodological differences in identification strategies"   [INFO] Report Agent generating synthesis... Complete.   [INFO] CHECKPOINT: Draft report ready for human review   [INFO] Human revision requests processed... Complete.   [INFO] Final report generated.   --- EXECUTION SUMMARY ---   Total execution time: 16m56s   Papers processed: 37 academic papers (892 total pages)   Citation network mapped: 89 primary + 443 secondary references   Research gaps identified: 7 major gaps, 12 methodological inconsistencies   Emergent themes extracted: 5 distinct approaches to multiplier estimation   Process completed successfully.`

### 3.模型与校准

`$ python ModelTeam.py --model_type "DSGE" --focus "fiscal policy impacts"   [INFO] Starting model development process for: DSGE model with fiscal policy focus   [INFO] Initializing agents... Done.   [INFO] Theorist Agent searching for relevant economic theories...   [INFO] Retrieved 12 theoretical frameworks (New Keynesian, RBC, etc.)   [INFO] Theorist analyzing fiscal policy transmission mechanisms...   [INFO] Selected theoretical framework: New Keynesian with heterogeneous agents   [INFO] Defined: 6 core assumptions, 3 fiscal transmission channels   [INFO] CHECKPOINT: Theoretical framework ready for human review   [INFO] Human provided refinement: "Add financial frictions component"   [INFO] Theorist incorporating financial frictions... Complete.   [INFO] ModelDesigner Agent translating theory to mathematical formulation...   [INFO] Households: 3 equations defined (utility, budget constraint, FOCs)   [INFO] Firms: 4 equations defined (production, price-setting, investment)   [INFO] Government: 2 equations defined (spending rules, taxation)   [INFO] Central Bank: 1 equation defined (Taylor rule with modifications)   [INFO] Financial sector: 4 equations added (credit constraints, spreads)   [INFO] System assembled: 14 equations with23 variables and parameters   [INFO] ModelDesigner generating computational algorithm...   [INFO] Created: model solution using perturbation methods (order=2)   [INFO] CHECKPOINT: Mathematical model ready for human review   [INFO] Human approved model with suggestion: "Add ZLB constraint"   [INFO] ModelDesigner incorporating zero lower bound... Complete.   [INFO] Calibrator Agent generating synthetic dataset...   [INFO] Created 240 quarterly observations (matching US 1990-2020 moments)   [INFO] Calibrator estimating model parameters...   [INFO] Method: Bayesian estimation with prior distributions   [INFO] Running MCMC algorithm with4 chains (20,000 draws each)   [INFO] Convergence achieved: R-hat < 1.05forall parameters   [INFO] Performed sensitivity analysis on 8 key parameters...   [INFO] CHECKPOINT: Calibration results ready for human review   [INFO] Human requested additional robustness checks for fiscal multipliers   [INFO] Calibrator running multiplier robustness across parameter space... Complete.   --- EXECUTION SUMMARY ---   Total execution time: 23m11s   Model complexity: 14 equations, 23 parameters, 2nd-order approximation   Calibration performance: 93.7% of parameters within literature ranges   Bayesian estimation: Effective sample size > 1000forall parameters   Sensitivity robustness: Fiscal multipliers stable across 87% of parameter space   Process completed successfully.`

### 4.数据处理

`$python DataTeam.py --dataset "emerging_markets" --indicators "gdp,inflation,debt,unemployment"   [INFO] MacroeconOrchestrator initializing data processing workflow   [INFO] Parallel processing enabled with8 worker threads   [INFO] Cache directory: ./data_cache (136 MB available)   [INFO] DataScout expanding initial indicator set...   [INFO] Initial indicators: gdp, inflation, debt, unemployment   [INFO] Discovered related indicators: fx_reserves, current_account, bond_yields,   fiscal_balance, interbank_rates, manufacturing_pmi, retail_sales,   industrial_production, stock_market_indices   [INFO] Final indicator set: 13 economic indicators selected   [INFO] CHECKPOINT: Expanded indicator list ready for human review   [INFO] Human approved with modification: "Add 'foreign_direct_investment'"   [INFO] Final indicator set: 14 indicators selected   [INFO] DataCollector retrieving data from sources...   [INFO] Accessing World Bank API...   [INFO] Accessing IMF IFS database...   [INFO] Accessing FRED database...   [INFO] Accessing national statistical offices (42 sources)...   [INFO] Retrieved 1,736 data series across 28 emerging economies   [INFO] 389 API calls with16 retries (4.1\% retry rate)   [INFO] CHECKPOINT: Retrieved data ready for human review   [INFO] Human provided guidance: "Focus on post-2008 crisis period"   [INFO] DataCleaner preprocessing raw data...   [INFO] Missing values identified: 217 (1.2\% of total observations)   [INFO] Outliers detected: 83 observations (0.47\% of total)   [INFO] Imputed 194 values using advanced methods   [INFO] 23 observations flagged as potentially problematic   [INFO] Applied seasonal adjustment to relevant time series   [INFO] DataIntegrator harmonizing frequencies and merging sources...   [INFO] Unified 3 different data frequencies (monthly, quarterly, annual)   [INFO] Resolved 42 data conflicts between sources   [INFO] Created master dataset with28 countries x 14 indicators x 56 quarters   [INFO] CHECKPOINT: Integrated dataset ready for human review   [INFO] Human requested adjustment: "Use trailing averages for volatility metrics"   [INFO] Adjustments applied.$ python ModelTeam.py --model_type "DSGE" --focus "fiscal policy impacts"   [INFO] Starting model development process for: DSGE model with fiscal policy focus   [INFO] Initializing agents... Done.   [INFO] Theorist Agent searching for relevant economic theories...   [INFO] FeatureEngineer creating derived features...   [INFO] Generated 223 derived variables using domain knowledge   [INFO] Created 18 composite indices from raw indicators   [INFO] Computed 42 moving statistics with varied windows   [INFO] Generated 74 cross-country comparison metrics   [INFO] Created 89 indicator ratios and growth rates   [INFO] ValidationSuite validating processed data...   [INFO] Statistical validation: 100% complete   [INFO] Cross-validation with 3rd party sources: 94.7% match rate   [INFO] Consistency checks: 2 warnings issued (within tolerance levels)   [INFO] CHECKPOINT: Validation results ready for human review   [INFO] Human approved dataset with request: "Add technical documentation"   [INFO] DocuAgent generating documentation...   [INFO] Generated data dictionary (342 variables described)   [INFO] Created lineage documentation (all transformations tracked)   [INFO] Generated quality report with visualizations   [INFO] Created user guide with87 pages of documentation   [INFO] ReproducibilityAgent ensuring reproducibility...   [INFO] Saved configuration file with172 parameters   [INFO] Created environment snapshot (dependencies cataloged)   [INFO] Stored random seeds and processing sequence details   [INFO] Generated Docker container specification   --- EXECUTION SUMMARY ---   Total execution time: 724.38 seconds   Data processing rate: 2,396 data points per second   Documentation generation: 87 pages in26.45 seconds   Validation coverage: 100% of data points validated   Process completed successfully.`

![](/article-assets/wx-b1bcc4194d24.png)**
