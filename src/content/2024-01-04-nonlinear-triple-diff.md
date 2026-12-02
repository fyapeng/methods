---
title: "广义非线性三重差分方法"
date: "2024-01-04"
target: "methods"
themes: []
source_url: "https://mp.weixin.qq.com/s/-RCbUAR9JtBuDer82R6WPQ"
summary: "梳理广义非线性三重差分模型（DDD）的识别假设、函数形式选择与标准误计算要点。"
---

# 分享一篇SSRN工作论文

> 原文信息：Glynn, Adam and Ichino, Nahomi, Generalized Nonlinear Difference-in-Difference-in-Differences (June 1, 2019). V-Dem Working Paper 2019:90, Available at SSRN:https://ssrn.com/abstract=3410888

## Abstract

Difference-in-difference-in-differences (DiDiD) allow for the correction of unmeasured confounding and function as a robustness check for difference-in-differences (DiD) techniques. However, this technique is not scale invariant and requires that the outcome variable be measured on units for which the treatment could have had no effect in either the pretreatment or post-treatment periods. Athey and Imbens (2006) provides a scale invariant, nonlinear DiD approach known as Changes-in-Changes (CiC). Sofer et al. (2016) extends CiC by showing that pre-treatment outcome measures are a special case of placebo (negative) outcomes and proposes a generalization of CiC called Negative Outcome Control (NOC). We develop a generalized nonlinear DiDiD approach we call NOCNOC that can be used either in the traditional DiDiD setting or when a placebo outcome is available in the pre and post-treatment data. We show that NOCNOC can correct for bias in DiDiD, CiC, and NOC. We apply this method to a study of whether exposure to candidate debates affected Nepalese citizens’ sense of political efficacy.

三重差分方法（Difference-in-difference-in-differences，DiDiD）允许校正不可观测的误差，并可作为双重差分方法（difference-in-differences，DiD）的稳健性检验方法，然而常规的三重查分并不是标度不变性的，并且需要被观测结果变量的单位在治疗前或者治疗后都没有变化才行。Athey和Imbens（2006）提供了一种标度不变性的非线性DiD方法——即双重变换法（Changes-in-Changes，CiC），Sofer等（2016）对 CiC 进行了扩展，指出治疗前的结果测量是安慰剂（阴性）结果的一种特殊情况，并提出了CiC的一种广义方法，称为阴性结果控制法（Negative Outcome Control，NOC）。本文开发了一种称为NOCNOC的广义非线性三重差分方法，既可用于传统三重差分方法，也可用于处理前后数据中存在安慰剂结果的情况。我们的研究表明，NOCNOC 可以纠正DDD、CiC 和NOC中的偏差。我们将这一方法应用于一项研究，探讨参加候选人辩论是否会影响尼泊尔公民的政治效能感。

## 回顾CiC与NOC

我们知道，DiD中的估计系数为：

$$\begin{aligned}\end{aligned}$$

其中， $Y_{at}$ 表示组别 $a(a={0,1})$ 中个体在时期 $t(t={0,1})$ 的结果变量，这是处理后的处理组平均处理效应（ATT），也可以根据缺失的潜在结果 $Y_{11}(0)$ 来定义，那么ATT估计式为：

$$\begin{aligned}\end{aligned}$$

注意 $(1)$ 中的 $\hat{E}[Y_{11}]$ 只是处理组在处理之后的平均结果，并且是 $(2)$ 中 $E[Y_{11}]$ 的插值估计量。测算ATT的难点在于估计公式 $(2)$ 中的第二项，即缺失的潜在结果 $Y_{11}(0)$ 的平均值，线性DiD方法通过公式 $(1)$ 中等号右侧后三项来近似估计，其中 $(\hat{E}[Y_{10}]-\hat{E}[Y_{00}]))$ 是混杂因素的校正。

### 双重变换法CiC

Athey和Imbens（2006）提出的双重变换法，是一种非线性DiD方法，用于校正不可观测的扰动项误差，它将线性DiD拓展为：

$$\begin{aligned}\end{aligned}$$

其中， $k_{10}$ 表示政策处理之前的处理组单元数， $\hat{F}_{Y00}$ 表示政策处理之前的控制组单元结果变量的累积分布函数（CDF）的一致估计量。 $\hat{F}_{-1}^{Y_{01}}$ 表示政策处理之后控制组单元的CDF的反函数。考虑公式 $(3)$ 中特定分位数的政策效应，例如我们想要估算 $q=0.4$ 处的潜在结果，如图1所示，首先在政策处理前的处理组单元中取 $q=0.4$ 区间内的值（图中的 $y_{10}$ ）,再计算这些值在政策处理之前的对照组中所处位置（假设 $y_{10}$ 的值在 $Y_{00}$ 中对应的分位数为 $v=0.5$ ），如果假设政策处理后的对照组与政策处理前的对照组处于相同分位数时，据此分位数 $v$ 计算的政策处理之后的处理组中对应的值 $Y_{01}$ ，就是我们想要的潜在结果，即图中的 $y^{CiC}$ 。

![](/article-assets/wx-e40ea181c34d.png)

图1

因此直观上，CiC是利用结果变量的分布特征来估计潜在结果和政策效应，它的一个基本假设是在分位数尺度上，政策处理前的随机扰动项与政策处理后的随机扰动项应该相等（即随机扰动项应该不随时间变化），如果计算ATT的话，这个假设只需要在各个分位数区间的平均值满足即可。

### 阴性结果对照法（NOC）

不考虑协变量的话，Sofer等（2016）的NOC方法与CiC方法非常相似，将方程 $(3)$ 中处理前结果 $Y_{10}$ 和 $Y_{00}$ 分别用处理后的安慰剂变量结果 $N_{11}$ 和 $N_{01}$ 代替，即：

$$\begin{aligned}\end{aligned}$$

其中 $k_{11}$ 表示政策处理后的处理组单元数量， $\hat{F}_{N_{01}}$ 表示政策处理之后对照组中安慰剂结果的累积分布函数CDF的一致估计量， $\hat{F}_{-1}^{Y_{01}}$ 表示政策处理后控制组中主要结果的CDF的反函数。同样地，假设我们想估算 $q=0.4$ 处的结果变量的潜在结果，可以采用利用政策处理后处理组中的安慰剂结果对应的0.4分位数的 $y$ 值（即图2中的 $n_{11}$ ，据此得到政策处理之后对照组中安慰剂结果的分位数 $v$ ，假设政策处理后的对照组结果变量的估算值与政策处理后的对照组安慰剂结果的估算值应该处于相同的分位数，就可以据此计算政策处理后对照组中与分位数 $v$ 对应的 $y$ 值（图中的 $y^{NOC}$ ），这就是要求的处理组的潜在结果。

![](/article-assets/wx-6c3cce927ce8.png)

图2

> 
> Sofer, Tamar, David B. Richardson, Elena Colicino, Joel Schwartz & Eric J. Tchetgen Tchetgen. 2016. “On Negative Outcome Control of Unobserved Confounding as a Generalization of Difference-in-Differences.” Statistical Science 31(3):348 – 361.

这里NOC方法，在我看来也是求潜在结果 $y_{11}(0)$ 的一种方法，与DID不同的在于：DID假设对照组和处理组之间的差异是不随时间变化的(假如没有政策冲击的话)，即：

$$\delta=y_{10}-y_{00}=y_{11}(0)-y_{01}$$

其中 $y_{11}(0)$ 表示潜在结果，是不可观测的，因此移项可得：

$$y_{11}(0)=y_{10}-y_{00}+y_{01}$$

而平行趋势假设是否成立，可以利用事件研究法来检验，其实也就是看处理组与对照组之间的差异是否会随时间显著变化。

而NOC则提供了另一种思路，要想求潜在结果 $y_{11}(0)$ ，可以提供一个“假政策”或一群“假个体”，安慰剂检验通常是通过虚构政策、随机分组做到这样，Sofer等（2016）则是希望找一个与关注政策不相关的结果变量来作为安慰剂结果，用来控制那些可能随时间变化的不可观测的误差项：

$$\begin{aligned}ATT & =E[Y_{11}-Y_{11}(0)] \\\\ & =\hat{E}[Y_{11}]-\hat{E}[F_{-1}^{Y_{01}}\cdot F_{N_{01}}(N^{∗})] \\\\ & =(\hat{E}[Y_{11}]-\hat{E}[Y_{01}])-(\hat{E}[Y_{10}]-\hat{E}[Y_{00}]) \\\\ & -{(\hat{E}[N_{11}]-\hat{E}[N_{01}])-(\hat{E}[N_{10}]-\hat{E}[N_{00}])}\end{aligned}$$

上式中最后一项即是用安慰剂结果来估测时变误差，不过这个方法就要求安慰剂结果与主要结果变量之间的差异应该是不随时间变化的。但当安慰剂变量和结果变量的单位之间存在较大偏差时会导致估计结果的偏误，这也是为什么要假设在分位数尺度上政策处理前后的差异相同，这样就可以利用分位数转换（比如q-q转换），将安慰剂结果 $N_{a}$ 与 $Y$ 联系起来，大致的操作思路是这样：我们关注的处理组结果变量的潜在结果 $Y_{11}(0)$ 应该与安慰剂结果 $N_{a}$ 在政策前后的变化相同，不过由于两个变量无法直接比较，就需要分位数转换一下，当然这个过程就要求两个变量在组内的分布情况相似才可以。至于分位数尺度还是绝对值尺度那个假设更宽松，似乎还不太好说。

## 将DiDiD方法推广

传统DiDiD的估计量 $\beta$ 可以写为

$$\begin{aligned}\end{aligned}$$

其中公式 $(5)$ 揭示了NOC方法的思路，前半部分是政策处理之后的线性NOC，而后半部分则是政策处理之前的线性NOC，公式 $(6)$ 则是传统DiDiD的思路，那么当N的测量尺度与Y不同时，则会出现较大偏差，因此可以将上式拓展为非线性的DiDiD估计量，称之为NOCNOC估计：

$$\begin{aligned}\end{aligned}$$

这个NOCNOC有几个基本假设：

### 假设1a：

$$F_{N_{11}}(F_{-1}^{N_{01}}(F_{Y_{11}}(F_{-1}^{Y_{11}(0)}(q))))=F_{N_{10}}(F_{-1}^{N_{00}}(F_{Y_{00}}(F_{-1}^{Y_{10}}(q)))) ,q\in[0,1]$$

假设1a 意味着NOC处理前后安慰剂变量在分位数尺度上是相等的（即安慰剂变量在组内的分位数水平，在政策处理前后是保持不变的），在图3中意味着 $N_{10}$ 和 $N_{11}$ 对应的分位数水平相等（ $q^{''''}=q^{'}$ ）

![](/article-assets/wx-0dfd73230508.png)

图3

### 假设1b：

$$\begin{aligned}if 0<f_{Y_{10}}(y_{10}), \\\\ then & 0<F_{Y_{00}}(y_{10})<1, \\\\ & 0<F_{N_{10}}(F_{-1}^{N_{00}}(F_{Y_{00}}(y_{10})))<1,and \\\\ & 0<F_{N_{01}}(F_{-1}^{N_{11}}(F_{N_{10}}(F_{-1}^{N_{00}}(F_{Y_{00}}(y_{10})))))<1\end{aligned}$$

假设1b确保累积分布函数CDF不会出现正负无穷的情况，也保证了安慰剂变量与结果变量之间可以通过分位数进行相互转化。

其余假设则是Sofer等（2016）中提出的几个基本假设，并且据此可推出假设1a的成立。

## 一个实例

为了研究 参与选举辩论是否会提高公民政治敏感度，利用尼泊尔的政策数据进行研究设计。尼泊尔2008年之前一直实行君主制，2017年12月首次举行地方和全国选举，同时在Kanchanpur、Jhapa、Sunsari地区随机邀请公民参与该选区的选举辩论，这一制度可以作为一次比较好的准自然实验。已经有相关文献发现选举辩论能够增加选民对候选人及其政策的了解程度，从而影响选民的投票偏好。表1是主要变量的描述性统计结果，其中Political efficacy index是主要关注的结果变量，Knowledge index是后面涉及到的安慰剂结果，因为公民知识水平受选举辩论的影响比较小，且很难短时间改变，因此可以作为安慰剂结果变量。

![](/article-assets/wx-9c4a06a39067.png)

表1中发现，政策处理后处理组和对照组的平均差异有0.0733，政策处理前二者差异为0.0324，意味着DID估计的ATT为0.0408（标准误0.0231）在90%置信水平上还是显著的，表2给出了几个统计量的结果，使用CIC模型估计的ATT为0.0448（标准误0.0245，标准误由1000次bootstrap抽样得到），知识水平这个变量也通过了安慰剂检验，利用NOC方法估计的ATT为0.004（0.0287）并不显著，这说明DID估计的政策效应中有一部分是自选择误差（样本分组误差）和时变误差引起的，那么选举辩论对于选民的政治敏感性并没有提升。NOCNOC方法估计的ATT为0.0258（0.0387）也不显著，再次表明参加选举辩论对于选民政治敏感度没有影响。

![](/article-assets/wx-c53495bf717d.png)
