---
title: "Bunching 识别中的摩擦过滤（Moore）"
date: "2024-08-10"
target: "methods"
themes: []
source_url: "https://mp.weixin.qq.com/s/bwuXFyrb7XnItENBOES1HA"
summary: "介绍如何在集聚（Bunching）估计中过滤优化摩擦与舍入误差，恢复更可信的结构弹性。"
---

封图丨DailyBing

部分翻译丨Kimi 

  

# 利用CDF估计带摩擦的群聚量

> 原文信息：_**Evaluating Tax Reforms without Elasticities: What Bunching Can Identify？**_ Dylan T. Moore, Job Market Paper, 2022  

## 过滤应税收入数据摩擦

目前在估计群聚量（Bunching mass）时，通常是基于Chetty et al.(2011)提出的利用多项式拟合对概率密度函数（PDF)进行估计，另外也可以对变量的累积分布函数（CDF）进行估计。但无论用哪种方式，都需要考虑现实世界中存在的摩擦，这些摩擦可能会导致群聚量的估计错误，正如Saez（2010）所指出的，一些EITC接收者群体确实在第一个拐点处显示出聚集的证据，但这种聚集是以在拐点处的应税收入密度的一个扩散团块的形式出现的。也就是说，观察到的应税收入选择的累积分布函数（CDF）在拐点 $z^{∗}$ 处并没有表现出不连续性。

![](/article-assets/wx-eb9532df6b05.png)

图：最优收入的CDF估计（Moore, 2022）

假设一个代理人的观察到的应税收入（ $z$ ）是他们最优收入选择（ $y$ ）和乘法优化误差（ $\xi$ ）的函数。或者，优化误差在对数空间中假定为可加性的。设任何变量x的自然对数为 $\tilde{x}\equiv\operatorname{log}(x)$ ，因此应税收入的自然对数是 $\tilde{z}=\tilde{y}+\tilde{\xi}$ 。设 在纳税人之间独立同分布，具有CDF $\tilde{F}_{}$ 。此外，设 $\tilde{H}_{y}$ 是 的CDF， $\tilde{H}_{z}$ 是 的CDF。

正如Cattaneo, Jansson, Ma, 和 Slemrod (2018)所指出的，观察到的应税收入分布（ $\tilde{H}_{z}$ ）不足以非参数地识别潜在的聚集质量（在对数 $z^{∗}$ 处的 $\tilde{H}_{y}$ 的不连续性）。按照Cattaneo, Jansson, Ma, 和 Slemrod (2018)的方法，采用了一种半参数识别策略，假设 是均值为零的正态分布，方差为 $\sigma^{2}$ （即， $\tilde{F}_{\xi}(\tilde{\xi})\equiv\Phi(\tilde{\xi}/\sigma)$ ）。他们展示了如果最优对数收入（ $\tilde{H}_{y}$ ）的分布特征是在拐点处有一个非零的聚集质量，那么 $\tilde{H}_{y}$ 和 $\sigma^{2}$ 都可以通过 $\tilde{H}_{z}$ 半参数地识别出来。

在Cattaneo, Jansson, Ma, 和 Slemrod (2018)提出的识别策略基础上，本文提出一个基于使用两个灵活多项式函数来近似潜在最优收入CDF（ $\tilde{H}_{y}$ ）的估计方法。这种方法的简要概述如下。

设 $\tilde{H}_{0}^{y}$ 是在税率t0下的线性税制下对数收入的分布，设 $\tilde{H}_{1}^{y}$ 是在税率t1下的线性税制下的对数收入分布。如第1.1节所示，在假设1下，两级税制下的对数收入分布是：

观察到的对数收入分布由下式给出：

本文估计方法使用8阶多项式函数来近似上述表达式中的 $\tilde{H}_{0}^{y}(\tilde{y})$ 和 $\tilde{H}_{1}^{y}(\tilde{y})$ 。通过对拐点附近的一组纳税人样本，通过约束最小化模拟最小二乘来估计这些多项式的系数。

将上述方法应用于四类EITC合格纳税人的每个子群：未婚雇员、已婚雇员、未婚自雇者和已婚自雇者。这个函数与观察到的对数收入的CDF（ $\tilde{H}_{z}(\tilde{z})$ ）和基于估计函数 $\tilde{H}_{y}(\tilde{y})$ 和估计的误差方差 $\sigma^{2}$ 的模拟CDF一起呈现。在这种情况下，估计模型为数据提供了很好的拟合，模拟CDF紧密跟踪经验CDF。

下表显示了每个子群在拐点处的聚集质量估计值和在拐点上方的纳税人份额。在四个子群中的三个中，估计的聚集质量小于纳税人的1%，但对于未婚自雇纳税人的样本，它要大得多：这些纳税人中有7.93%被估计为聚集者。

![](/article-assets/wx-68a0f01c6d2c.png)

表：群聚量估结果以及超过kink点的比例

## 具体估计方法

使用高阶多项式来近似上述表达式中的 $\tilde{H}_{y}^{0}(\tilde{y})$ 和 $\tilde{H}_{y}^{1}(\tilde{y})$ 。

对于任何给定的多项式参数化，以及误差的标准差 $\sigma$ ，我们可以模拟出在对数收入 $\operatorname{log}(z_{i})$ 处观察到的累积分布函数（CDF）：

注意，对于任何 $\operatorname{log}(z_{i})$ 的值， 的值是使用标准正态分布的 $S$ 次抽样来数值模拟的。第 $s$ 次抽样对于观察 $i$ 表示为 $\epsilon_{i,s}$ 。让 $\tilde{H}_{z}^{Emp}(\cdot)$ 是应税收入的经验累积分布函数,使用在kink点附近的样本 $N(z^{∗})$ ，通过约束最小化模拟最小二乘法来估计这些多项式的系数（ $\beta,\alpha$ ），以及误差的标准差 $\sigma$ ：

受到以下约束：

这些约束确保多项式近似的 $\tilde{H}_{y}^{0}(\tilde{y})$ 和 $\tilde{H}_{y}^{1}(\tilde{y})$ 在估计窗口 $N(z^{∗})$ 内表现为有效的CDF：限制它们保持在 $[0,1]$ 区间内，并且具有正的一阶导数。第一个约束也确保这些函数满足理论要求，即对于所有的 ， $\tilde{H}_{y}^{0}(\tilde{y})<\tilde{H}_{y}^{1}(\tilde{y})$ 。注意，这个约束也意味着从这些多项式函数推导出的潜在分布 $\tilde{H}_{y}(\tilde{y})$ 必须有一个非零的bunching质量，这强加了半参数识别 $\tilde{H}_{y}^{0},\tilde{H}_{y}^{1},$ 和 $\sigma$ 所需的假设（正如 Cattaneo, Jansson, Ma, 和 Slemrod (2018) 所展示的）。

### 其他引用文献

-   _**Bunching Designs: Estimation and Inference.**_ Cattaneo, M., Jansson, M., Ma, X., & Slemrod, J. 2018  
    
-   _**Adjustment Costs, Firm Responses, and Micro vs. Macro Labor Supply Elasticities: Evidence from Danish Tax Records.**_ Chetty, Raj, John N. Friedman, Tore Olsen and Luigi Pistaferri. 2011. _Quarterly Journal of Economics_ 126(2):749–804.
    
-   _**Do Taxpayers Bunch at Kink Points?**_ Saez, Emmanuel. 2010. _American Economic Journal: Economic Policy_, 2 (3): 180–212.
    

  

![](/article-assets/wx-5da8920610dc.gif)
