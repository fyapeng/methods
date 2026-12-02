---
title: "三篇涉及 Bunching 的核心文献串讲"
date: "2024-07-22"
target: "methods"
themes: []
source_url: "https://mp.weixin.qq.com/s/l8EPtcxVU1wS4SSFGCjd8w"
summary: "串讲三篇代表性 Bunching 实证论文，演示税制、补贴与门槛设计下集聚识别的适用条件。"
---

# 最近的几篇关于Bunching的文章，翻译：Zotero插件

1.  _**Diffuse Bunching with Frictions: Theory and Estimation**_  
    Santosh Anagol, Allan Davids, Benjamin B. Lockwood, and Tarun Ramadorai, NBER Working Paper No. 32597, June 2024
    

ABSTRACT: We incorporate a general model of frictions into the bunching-based elasticity estimator. This model relies on fewer parameters than the conventional approach, replacing bunching window bounds with a single “lumpiness parameter,” while matching rich observed bunching patterns such as sharp-peaked diffusion around tax kinks and depressed density in the dominated region above a notch. Simulations suggest that in the presence of frictions, conventional methods may underestimate elasticities with overstated confidence. Our method draws information from the spread of bunching mass around kinks and asymmetry around notches, revealing the size of frictions, unobserved costs, and kink vs. notch misperceptions. Estimating this model on South African administrative tax data, we find that individuals and firms appear to treat the bottom zero-to-positive tax kink like a notch, and we uncover differences in lumpiness between wage earners vs. the self-employed and between firms with vs. without paid tax practitioners.  
我们将摩擦的一般模型纳入到基于聚束的弹性估计量中。该模型比传统方法依赖更少的参数，用单一的"集聚参数" $\mu$ 代替聚束窗口边界，同时也能更好拟合常见的聚束现象如税收扭结周围的尖峰扩散和凹口上方主导区域的密度降低。模拟表明，在存在摩擦的情况下，传统方法可能低估了弹性，高估了置信度。我们的方法从扭结周围的聚束质量和缺口周围的不对称性的传播中提取信息，揭示了摩擦力的大小，未观察到的成本，以及kink和notch的错误感知。在南非行政税收数据上估计这个模型，我们发现个人和企业似乎把最底层的零到正的税收扭结(kink)视为一个缺口(notch)，并且我们揭示了工薪收入者和个体经营者之间以及是否雇佣有偿税收从业者的企业之间在聚束行为方面的差异。

-   传统Bunching方法假设群体的反事实分布在扭结点(kink)或者缺口(notch)附近是连续平滑的，因此通过多项式拟合政策段断点附近的真实分布与反事实分布，来计算群聚量，从而来估计应税收入弹性，Seaz(2010)使用无摩擦模型推导了这一理论。不过随后一部分经验数据表明由于摩擦的存在，税收激励导致的群聚分布可能难以被观测到，因为个体由于各种各样原因很难将自己收入控制在临界点，所以kink型Bunching的群体分布就可能在临界点附近呈现一种对称的尖峰分布，而notch型Bunching受此影响会使得空缺域（塌陷区）内仍存在一定样本（张航和范子英，2019）。因此常规的测算这部分摩擦的方法是，在kink型聚束中将观测窗口之外的真实分布与拟合反事实分布之差作为因摩擦扩散的量(Chetty et.al , 2011)，而在notch型聚束中利用空缺域中的样本量并结合拟合反事实分布可估计受摩擦影响的个体比例(Kleven and Waseem, 2013)。
    
-   Anagol et.al(2024)这篇文章主要是假设个体在目标收入附近均匀的有M个收入选择机会（M→ $\infty$ 对应无摩擦情形），那么最终个体在临界点附近的分布近似为一个Laplace分布 $g(z|n)=\lambda e^{-\lambda\cdot2|z-z^{∗}(n)|}$ ， $z^{∗}$ 为偏好收入（起征点），那么理论上仅需要一个参数 $\mu=1/\lambda$ 而不需要传统估计中两个窗口边界参数。
    

![](/article-assets/wx-195310532a1d.png)

-   在使用南非税收数据进行拟合时，发现在最低一档税收扭结点（低于75,000部分不交税，高于75,000部分边际税率为7%）的分布更像是一种notch型分布，因为具有明显的非对称性。不过作者似乎并没有解释这一分布形成的原因。
    

![](/article-assets/wx-ce13cfdead52.png)

* * *

  
  

2.  _**A data‑driven procedure to determine the bunching window: an application to the Netherlands**_  
    Nicole Bosch, Vincent Dekker, Kristina Strohmaier, _International Tax and Public Finance_ (2020) 27:951–979
    

Abstract: We extend the bunching approach introduced by Saez (2010) by proposing an intuitive, data-driven procedure to determine the bunching window. By choosing the bunching window ad hoc, researchers throw away informative data points for estimating the counterfactual income distribution in the absence of the kink. Assuming a descending bunching mass to both sides of the threshold, the proposed algorithm produces a distribution of lower and upper bounds for the bunching window. In each iteration, the bunching window is defined as all contiguous bin midpoints around the threshold that lie outside of the confidence band resulting from running a local regression through all data points outside of the excluded region. Monte Carlo simulations provide evidence that our data-driven procedure outperforms larger bunching windows in terms of bias and efficiency. In our application for the Netherlands, we find clear evidence of bunching behaviour at all three thresholds of the Dutch tax schedule with a precisely estimated elasticity of 0.023 at the upper threshold, which is driven by self-employed, women and joint tax filers.  
我们扩展了Saez (2010)提出的聚束方法，提出了一个直观的、数据驱动的过程来确定聚束窗口。通过临时选择聚束窗口，研究人员抛弃了有信息的数据点，用于估计在没有扭结的情况下的反事实收入分布。假设聚束质量向阈值两侧递减，提出的算法产生聚束窗口的下界和上界分布。在每次迭代中，聚束窗口被定义为通过排除区域以外的所有数据点进行局部回归所产生的位于置信带之外的阈值周围的所有连续的bin中点。蒙特卡罗模拟提供了证据，表明我们的数据驱动过程在偏差和效率方面优于更大的聚束窗口。在我们对荷兰的申请中，我们发现在荷兰税收计划的所有三个门槛上都有明显的聚束行为的证据，在上限门槛上精确估计的弹性为0.023，这是由个体经营者、妇女和联合税收管理员驱动的。

-   在经典Bunching估计中，利用多项式拟合概率密度分布函数，需要事先确定三个参数：多项式回归最高阶数以及窗口的上界与下界，多项式回归阶数通常基于MSE最小或者BIC最小等来确定，而观测窗口的上下界相对麻烦一些，通常可以由作者根据分布情况指定上下界，在Kink型聚束中拐点比较明显，在Notch型聚束中则是一侧较明显，另一侧可以根据等式关系M=B（即塌陷量=群聚量）来确定(Kleven & Waseem, 2013)。另外也可以通过迭代方法确定观测窗口上下界，只不过通过迭代方法同时确定三个参数，随机性比较大，估计结果稳健性受到挑战。
    

![](/article-assets/wx-9a9eae6005b4.png)

-   Bosch et.al(2020)提出一种新的确定观测窗口上下界的方法，不过并不是基于参数自由排列寻找最优组合的思路，而是利用离群值所在区间确定政策影响范围。具体来说，还是假设迭代边界属于区间 $[-10,10]$ ( $R_{l}\in[-10,0),R_{u}\in(0,10]$ )，通过排列组合得到100个临时区间，每次迭代都利用临时区间以外的样本进行线性回归并得到置信区间（一般为95%置信区间），那么大于置信区间上界的值所在的区间就认为是属于政策影响区间，每次迭代都能得到这样的两个区间边界 $R_{l,j},R_{u,j}$ ，最后根据这100个区间边界的分布来确定最终的两个边界值（建议取中位数或者众数）。另外每次迭代回归时，也可以考虑采用非线性的多项式回归，多项式阶数可以基于MSE或BIC等统计量最小来确定。
    

![](/article-assets/wx-de9deffa7a94.png)

* * *

  
  

3.  _**Evaluating Tax Reforms without Elasticities: What Bunching Can Identify**_  
    Dylan T. Moore, Job Market Paper, 2022
    

Abstract: I present a new method for evaluating proposed reforms of progressive piecewise linear tax schedules. Typically, estimates of the elasticity of taxable income (ETI) are used to predict taxpayer responses to changes in tax rates and/or tax bracket thresholds. I show that elasticities are not always needed for this task; the “bunching mass” at a bracket threshold (the share of taxpayers locating there) is a sufficient statistic for the revenue effect of behavioral responses to small changes of the threshold. Building on this finding, revenue forecasting and welfare analysis of threshold changes can be conducted using the pre-reform distribution of taxable income alone. I apply these results in an analysis of the Earned Income Tax Credit, an exercise which motivates extensions addressing taxpayer optimization errors, tax rate heterogeneity, large reforms, and income and participation effects. My approach complements existing bunching methods: it avoids key limitations of bunching-based ETI estimation, but addresses a relatively narrower set of policy questions.  
我提出了一种新的方法来评估渐进分段线性税率表的拟议改革。通常，应纳税所得额弹性( ETI )的估计值被用来预测纳税人对税率和/或税级门槛变化的反应。我表明，这项任务并不总是需要弹性；收入断点(纳税人的份额定位于此)处的"群聚质量"是行为反应对阈值微小变化的收入效应的充分统计量。基于这一发现，可以单独使用改革前的应税收入分配进行收入预测和门槛变化的福利分析。我将这些结果应用于对所得所得税抵免的分析，这是一项激励扩展解决纳税人优化误差、税率异质性、大改革以及收入和参与效应的实践。我的方法补充了现有的聚束方法：它避免了基于聚束的ETI估计的关键限制，但解决了一组相对较窄的策略问题。

-   尽管Bunching方法近来已得到广泛应用，但由于其未考虑个体偏好异质性分布，可能导致弹性估计失效，在偏好分布和结构弹性同时未知且两者间存在函数关系时，Bunching估计得到的简约式参数是无法同时得到两个结构参数的(Blomquist & Newey, 2017; Bertanha et.al , 2023)。因此在不同约束及不同估计策略下的ETI存在很大不同，这可能并不利于税收政策评估。
    
-   Moore(2022)这篇文章提出在一些特定情况下，评估税收改革的收入效应与福利效应，并不需要估计ETI而仅依靠群聚量(Bunching Mass)即可。
    

-   收入效应（仅税收扭结点移动时可用此式，当边际税率同时改变时也就需要了解ETI）![](/article-assets/wx-5b9dbc7259f8.png)
    
-   福利效应，可利用群聚量构造统计量检验罗尔斯最优(Rawlsian Optimality)与社会福利最优(Welfarist-Optimality)
    
-   **财政外部性**，衡量改革的效率成本![](/article-assets/wx-b36ad9b85006.png)
    

* * *

> 文中提到的其他参考文献：
> 
> -   Saez, Emmanuel. 2010. "Do Taxpayers Bunch at Kink Points?" American Economic Journal: Economic Policy, 2 (3): 180–212.
>     
> -   Chetty, Raj, John N. Friedman, Tore Olsen and Luigi Pistaferri. 2011. "Adjustment Costs, Firm Responses, and Micro vs. Macro Labor Supply Elasticities: Evidence from Danish Tax Records." The Quarterly Journal of Economics 126(2):749–804.
>     
> -   Kleven, Henrik J. and Mazhar Waseem. 2013. "Using Notches to Uncover Optimization Frictions and Structural Elasticities: Theory and Evidence from Pakistan." The Quarterly Journal of Economics 128(2):669–723.
>     
> -   Blomquist, Soren and Newey, Whitney K., The Bunching Estimator Cannot Identify the Taxable Income Elasticity (November 21, 2017). CESifo Working Paper Series No. 6736
>     
> -   Marinho Bertanha, Andrew H. McCallum and Nathan Seegert. 2023 "Better Bunching, Nicer Notching." Journal of Econometrics 237(2):105512.
>     
> -   张航、范子英，2019：《群聚分析法：原理、争议及应用前景》，《数量经济技术经济研究》第9期。
>     

  

![](/article-assets/wx-5da8920610dc.gif)
