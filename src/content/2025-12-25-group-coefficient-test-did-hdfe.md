---
title: "组间系数差异检验需谨慎——兼论渐进 DID 偏误与高效 HDFE 估计"
date: "2025-12-25"
target: "methods"
themes: []
source_url: "https://mp.weixin.qq.com/s/wDOPY9aUeF164OLec3aRCA"
---
![](/article-assets/wx-7fa3daa448ba.png "null")

#### 封图‖索尼世界摄影大赛获奖作品

#### 内容提要

在做异质性检验时，只考虑核心解释变量与组别 Group 交互往往是不够的，可能得到有偏的结果，因为这假设了其他变量以及固定效应的效应在不同组别间是相同的。特别地，这种同质性假设引致的估计偏误，还存在于渐进双重差分设计中。

解决思路是相似的，只要恢复模型异质性假设即可。一种稳妥的组间系数差异检验方式是分组分别估计，但系数差异的统计显著性难以确定，而使用 Bootstrap 方法获取标准误需要完整重复运行至少200次以上，时间成本极高。尽管有改良后的`boottest`命令，但目前还不支持高维固定效应（High-Dimensional Fixed Effects，HDFE）。

另一种等价的方式是对所有变量以及固定效应都添加 Group 交互项，通过估计一个大型方程得到每个变量的组间系数差异及统计显著性。

考虑到 HDFE 估计的时间成本极高，而当前研究越来越多地使用超大型数据和超多维固定效应，Stata 中广泛使用的命令`reghdfe`以及针对非线性的泊松回归的命令`ppmlhdfe`在速度方面已经有些落后。

不过 Stata 在18.5版本之后，对命令`areg`进行了升级，允许吸收多维固定效应和多维聚类，并且实测速度远远优于`reghdfe`，唯一缺点是不支持非线性估计。总的来说是推荐大家优先使用新版`areg`。

David Roodman 编写的`reghdfejl`命令，能够利用 Julia 语言进行高效计算，并且能直接使用`family(possion)`选项来实现非线性回归，速度远远优于`reghdfe`，略快于新版`areg`。但最近我在使用过程中出现了一些报错，且仍然无法解决。当然使用原生 Julia 也可以实现快速估计过程。

另外是 R 语言中的`fixest`命令，应该是目前 HDFE 估计最快的实现方式了。E. F. Haghish 编写的`rcall`能够在 Stata 中直接写 R 命令实现交互，但稍微复杂些的命令还是容易出错，所以还是推荐原生 R 窗口。

Stata 也内置了`python`命令，并且在 R 中写 Python 命令相对来说比较方便，Python 中有基于 R 的`fixest`编写的`pyfixest`命令，速度略慢于 R 的`fixest`，但显著优于`reghdfe`。

这篇文章中，我首先使用一组模拟数据，来说明组间系数差异检验时可能存在的模型误设问题，并比较 Stata 中`reghdfe`和`areg`两个命令以及和 R 中`fixest`、Python 中 `pyfixest`、Julia 中`FixedEffectModels`的估计速度。最后补充了前几天还能正常使用的`reghdfejl`命令的速度表现。

![](/article-assets/wx-e30db1862952.png "null")

  

![](/article-assets/wx-64d2d1c7b3e5.png "null")

  

### 生成模拟数据

我首先模拟生成1,000,000个观测值，包含20年的50,000个体的平衡面板数据，个体随机分配至3,000个行业( $industry$ )、400个地区( $region$ )、5个所有制类型( $ownersℎip$ )中，这三个特征并非固定不变，允许个体以一定概率在后续年份中发生变化。还考虑一个分组变量 $group$ 是二值变量，可以认为是处理组取1。

数据核心特征是，行业、地区、所有制的固定效应值与处理状态有关，设定真实的结果变量 $y$ 为：

$$y_{it}=\beta _{1}x_{1}+\beta _{2}x_{2}+\alpha _{i}+\gamma _{t}$$  
$$+(1+\delta \cdotgroup_{it})\Phi_{(ind,reg,own)it}+\varepsilon _{it}$$

$x_{1}$  的真实效应为  $\beta _{1}$  且不随  $group$  变化，但处理组中的特定行业、地区、所有制等回报更高，我们将这些差异放入  $x_{1}$  中，即预期回报更高的样本更容易进入  $x_{1}$  ：

$$P(x_{1}=1)=logit^{-1}(\theta +\lambda \cdotgroup_{it}\cdot\Phi_{it})$$

因此如果只控制不随组别变化的固定效应，会将环境特征中的额外回报错误归因于  $x_{1}$  ，可能发现其系数在处理组和对照组之间有显著差异。

数据生成部分的代码附在文章最后。

## 模型误设的组间系数差异检验

假设基准的估计方程为：

$$y_{it}=\beta _{1}x_{1}+\beta _{2}x_{2}+\Phi_{FEs}+\epsilon _{it} (1)$$

不过基于真实的数据生成过程，方程(1)实际上是有偏的，因为没有考虑固定效应的组别变化特征。但我们先暂时忽略这个问题。

通常我们考虑  $x_{1}$  的异质性，是在方程(1)中加入  $group$  和  $group\timesx_{1}$ ，即：

$$y_{it}=\eta \cdotgroup_{it}+\beta _{G}\cdotgroup_{it}\timesx_{1}+\beta _{1}x_{1}$$  
$$+\beta _{2}x_{2}+\Phi_{FEs}+\epsilon _{it} (2)$$

方程(2)中的  $\beta _{G}$  是我们关心的系数。但正如前文所述，这个系数实际上错误包含了随组别变化的固定效应那部分。

为了避免模型误设，我们应该采用以下方式，或者称之为“饱和”形式：

$$y_{it}=\beta _{1}x_{1}+\beta _{2}x_{2}+\Phi_{FEs}+\eta \cdotgroup_{it}$$  
$$+group_{it}\times(\beta _{1,G}x_{1}+\beta _{2,G}x_{2})$$  
$$+\delta \cdotgroup_{it}\cdot\Phi_{FEs}+\epsilon _{it} (3)$$

这种方式等价于将全样本按照  $group$  取值分成两组，分别进行估计后取  $x_{1}$ 的系数的差值，即组间系数差异应与方程(3)中的  $\beta _{1,G}$  相同，但后者不需要使用 Bootstrap 获取标准误，时间成本较低。

正如下一部分所展示的，方程(2)估计的 $\hat{\beta _{G}}$  = 2.5437，而方程(3)估计的 $\hat{\beta _{1,G}}$  = -0.008，说明单交互模型是严重有偏的。

这种同质性假设引致的估计偏误，同样存在于渐进双重差分设计中，TWFE之所以有偏，也是因为假设所有个体共享同一个时间趋势，那么对于早期已经接受处理的个体，时间趋势已经包含  $\delta$  了，就会污染对照组结果。因此解决方案就是 Sun & Abraham (2021) 和Cengiz 等 (2019)的思路，放弃全局的统一TWFE，允许不同队列（cohort）拥有独立的时间趋势。

## HDFE命令速度对比

首先，分别使用 Stata 19.5 版本中的 `areg` 和 `reghefe` 、R 4.5.2版本和 Python 3.13 版本的 `feols` 、Julia 1.11版本的 `reg` 估计方程(2)和方程(3)，标准误是聚类到个体层面的。估计结果如表1所示。

五个命令的估计结果是一致的，不会因为平台或者命令不同而得到错误估计值。并且结果表明，方程(2)中的 $\hat{\beta _{G}}$  = 2.5437，且在1%显著性水平上显著不为0，这显然是偏离真实值的。而方程(3)中的 $\hat{\beta _{1,G}}$  = -0.008，不具有统计显著性。

### 表1：线性回归模型对比 (OLS)

| 
任务

 | 

命令

 | 

系数

 | 

标准误

 | 

时间 (秒)

 |
| --- | --- | --- | --- | --- |
| **单交互** | 

Stata: `areg`

 | 

2.5437

 | 

0.0156

 | 

2.71

 |
| **单交互** | 

Stata: `reghdfe`

 | 

2.5437

 | 

0.0152

 | 

8.62

 |
| **单交互** | 

R: `feols`

 | 

2.5437

 | 

0.0091

 | **0.97** |
| **单交互** | 

Python: `feols`

 | 

2.5437

 | 

0.0091

 | 

6.44

 |
| **单交互** | 

Julia: `FixedEffectModels`

 | 

2.5437

 | 

0.0152

 | 

11.56

 |
| 

  

 | 

  

 | 

  

 | 

  

 | 

  

 |
| **全交互** | 

Stata: `areg`

 | 

\-0.0080

 | 

0.0061

 | 

3.25

 |
| **全交互** | 

Stata: `reghdfe`

 | 

\-0.0080

 | 

0.0058

 | 

12.96

 |
| **全交互** | 

R: `feols`

 | 

\-0.0080

 | 

0.0058

 | **1.21** |
| **全交互** | 

Python: `feols`

 | 

\-0.0080

 | 

0.0058

 | 

3.06

 |
| **全交互** | 

Julia: `FixedEffectModels`

 | 

\-0.0080

 | 

0.0058

 | 

4.00

 |

另外，注意到，R 和 Python 的估计标准误小于 Stata ，这好像是由于两个命令对于自由度的校正方法存在差异，Stata 将所有被吸收的固定效应都视为消耗了自由度，因此标准误较大，是一个更加保守的结果。R 则认为聚类层级与固定效应重叠时，这部分不消耗自由度，因此标准误会更小。

此外，比较不同命令的估计速度，其中最快的是 R ，其次是 Python 和 Stata 的 `areg`，单交互模型中 Python 和 Julia 速度较慢是因为首次使用时需要预编译和调用 R 接口所以消耗了时间。`reghdfe`已经远远落后了。

接下来模拟使用 Bootstrap 获得标准误的过程，即将样本按照  $group$  取值分成两组，分别估计得到  $x_{1}$  的系数，计算差异。重复抽样100次得到差值的标准误。每个平台的随机数生成规则不同，难以统一，加上100次可能还没有达到均衡，所以各个标准误差异还挺大的。但这里主要是为了展示速度差异。

表2结果表明，方程(3)与分组回归在理论上是等价的，计算的差值均为 -0.008 ，也均不具有统计上的显著性。在这种循环的工作中，R 表现出更大的优势，仅 51 秒就完成了100次循环，当然这个和实现方式有关，实际上 R 在进行抽样估计时，并没有按照抽样权重来复制数据，而是通过加入随机频数权重的方法来等价地实现随机抽样过程。

### 表2：Bootstrap 速度对比 (100次循环)

| 
任务

 | 

命令

 | 

系数 (差值)

 | 

标准误

 | 

时间 (秒)

 |
| --- | --- | --- | --- | --- |
| **Boot** | 

Stata: `areg`

 | 

\-0.0080

 | 

0.0065

 | 

220.91

 |
| **Boot** | 

Stata: `reghdfe`

 | 

\-0.0080

 | 

0.0065

 | 

1022.71

 |
| **Boot** | 

R: `feols`

 | 

\-0.0080

 | 

0.0049

 | **51.52** |
| **Boot** | 

Python: `feols`

 | 

\-0.0081

 | 

0.0062

 | 

154.08

 |
| **Boot** | 

Julia: `FixedEffectModels`

 | 

\-0.0087

 | 

0.0058

 | 

111.75

 |

另外，还考虑了一种非线性估计的场景。在针对计数类型的数据时，常用的是泊松回归，`reghdfe` 的作者还编写了 `ppmlhdfe` 来支持泊松回归中加入HDFE，但非线性估计速度就更慢了，需要40多秒，而 R 仅需要 6 秒，Python 速度较慢可能是由于首次调用`fepois`需要花费时间，通常来说，Python 的估计速度是略微慢于 R 但不会差太多，因为二者用的都是同一估计框架和实现方法。另外 R 这个对于标准误的估计是没有Stata保守的，这个应该也可以设置R中 `ssc()`选项来统一自由度校正方式。

### 表3：泊松回归 (PPML) 速度对比

| 
任务

 | 

命令

 | 

系数

 | 

标准误

 | 

时间 (秒)

 |
| --- | --- | --- | --- | --- |
| **PPML** | 

Stata: `ppmlhdfe`

 | 

1.2862

 | 

0.0122

 | 

46.72

 |
| **PPML** | 

R: `fepois`

 | 

1.2862

 | 

0.0010

 | **5.98** |
| **PPML** | 

Python: `fepois`

 | 

1.2862

 | 

0.0010

 | 

24.36

 |
| **PPML** | 

Julia: `GLFixedEffectModels`

 | 

NaN

 | 

NaN

 | 

NaN

 |

## 关于 reghdfejl

前几天我为了解决`reghdfejl`报错的问题，重新下载了Julia，重新配置`julia` 和 `reghdfejl` 后，短暂地可以正常使用一次。目前我这里是能够用 `jl` 启动Julia，但是用 `reghdfejl` 的话，会显示包 `FixedEffectModels` 预编译失败。怀疑是命令本身的问题，因为我在原生Julia中是可以正常调用固定效应模型的。可能是命令维护更新不及时导致的。所以只能转向寻求其他平台的高效估计命令了。

我使用40万样本（2万个体×20期），包含  $id$ 、 $year$  在内的五个固定效应以及两个控制变量。

在线性HDFE估计中，用 R 作为基准，`reghdfejl` 稍微慢于 `areg` ，但差距不大。不过在泊松HDFE估计中，我使用了`reghdfejl`中添加选项`family(poisson)`的方法是可以直接运行的，并且速度还要快于 R ，这个是比较惊喜的，但我常识在原生Julia中使用GLM或者`GLFixedEffectModels`都没能成功，这可能和 Stata 还有关系。在需要循环的场景中，R的优势会更大，并且感觉 Stata 在循环中的速度有点边际递增了，可能循环本事也会消耗大把时间。

### 1\. 线性回归 (OLS) 速度对比

| 
方法

 | 

时间 (秒)

 | 

相对时间 (vs R)

 | 

x1 系数

 |
| --- | --- | --- | --- |
| **R (fixest)** | 

4.480

 | 

1.000

 | 

0.597411

 |
| **reghdfe** | 

29.345

 | 

6.550

 | 

0.597411

 |
| **areg** | 

9.364

 | 

2.090

 | 

0.597411

 |
| **reghdfejl** | 

11.460

 | 

2.558

 | 

0.597411

 |

### 2\. 泊松回归 (PPML) 速度对比

| 
方法

 | 

时间 (秒)

 | 

相对时间 (vs R)

 | 

x1 系数

 |
| --- | --- | --- | --- |
| **R (fixest)** | 

54.503

 | 

1.000

 | 

0.303477

 |
| **ppmlhdfe** | 

145.792

 | 

2.675

 | 

0.303477

 |
| **reghdfejl** | 

46.667

 | **0.856** | 

0.303477

 |

### 3\. Bootstrap (5次循环) 速度对比

| 
方法

 | 

时间 (秒)

 | 

相对时间 (vs R)

 | 

SE (标准误)

 |
| --- | --- | --- | --- |
| **R (fixest)** | 

15.410

 | 

1.000

 | 

0.000992

 |
| **reghdfe** | 

175.075

 | 

11.361

 | 

0.001790

 |
| **areg** | 

78.510

 | 

5.095

 | 

0.001790

 |
| **reghdfejl** | 

57.877

 | 

3.756

 | 

0.001790

 |

**注**：相对速度越低越好（<1 表示比 R 更快）。可以看到 `reghdfejl` 在 PPML 任务中甚至超越了 `fixest`，而 Stata 原生的新版 `areg` 在线性回归中也表现出了极具竞争力的速度（仅约为 R 的 2 倍耗时，远快于 `reghdfe`）。

## 其他注意事项

这里就不再赘述配置 R、Python、Julia的具体过程了，相关的库包或命令也都能够找到。

这里主要是讲一个比较现实的问题，R 的 `fixest` 虽然速度很快，但在进行 Bootstrap 过程中，它会极大地占用内存和使用电脑CPU核心，是一种“用空间换时间”的策略，所以在数据样本量比较大加上迭代次数比较多的时候，很容易空间不足导致失败。要么限制其工作线程，要么优化估计代码。所以如果只是单次的大样本高维固定效应估计，可以优先考虑使用 R 。

当然对于不太熟悉或者不想花精力配置 R 、Julia、Python的同学，可以使用 Stata 18.5之后版本的 `areg`命令，整体性价比还是非常高的。如果是需要非线性的泊松HDFE，那还是优先考虑 R 吧。

![](/article-assets/wx-64d2d1c7b3e5.png "null")

  

``clear all   set more off   set seed 20251224      * ===================================================================   * 1. PARAMETERS   * ===================================================================      * Panel Dimensions   local N_total   1000000   // 总样本量   local T_years   20        // 时间跨度   local year0     2000      // 起始年份      * Fixed Effect Dimensions   local N_ind     3000      // 行业数量   local N_region  400       // 地区数量   local N_owner   5         // 所有制类型数量      * Switching Probabilities (Time-Varying Characteristics)   local p_switch_ind   0.10 // 行业切换概率   local p_switch_reg   0.05 // 地区切换概率   local p_switch_own   0.02 // 所有制切换概率   local p_switch_group 0.10 // Group 切换概率      * --- True Coefficients for Y ---   scalar b_x1 = 0.20        // [真实] X1 主效应 (不随 group 变化)   scalar b_x2 = 0.50        // [真实] X2 主效应      * FE Structural Parameters   scalar beta_fe_base   = 1.0 // [真实] 特征的基准回报系数   scalar beta_fe_bonus  = 3.0 // [真实] Group=1 时，特征的额外回报系数 (制造陷阱)      * --- Selection Bias Parameter for X1 ---   scalar gamma_x1_selection = 2.0 // X1 与 (Group*FE) 的相关强度 (制造内生性)         * ===================================================================   * 2. DATA GENERATION   * ===================================================================   quietly {       noisily display "Generating Panel Data..."              * --- Basic Structure ---       local N_id = `N_total'/`T_years'       set obs `N_id'       gen long id = _n       gen double fe_id = rnormal(0, 0.5)       expand `T_years'       bys id: gen int year = `year0' + _n - 1       sort id year       gen double fe_year = sin((year - `year0')/5) * 0.5          * --- Time-Varying Characteristics ---       gen int industry = runiformint(1, `N_ind')       gen byte sw = (runiform() < `p_switch_ind')        bys id (year): replace industry = industry[_n-1] if sw == 0 & _n > 1          gen int region = runiformint(1, `N_region')       replace sw = (runiform() < `p_switch_reg')       bys id (year): replace region = region[_n-1] if sw == 0 & _n > 1          gen byte ownership = runiformint(1, `N_owner')       replace sw = (runiform() < `p_switch_own')       bys id (year): replace ownership = ownership[_n-1] if sw == 0 & _n > 1          * --- Group Generation ---       bysort id (year): gen byte g0 = (runiform() < 0.5) if _n==1       replace sw = (runiform() < `p_switch_group') if _n > 1       bysort id (year): replace sw = 0 if _n==1       bysort id (year): gen int cumsw = sum(sw)       bysort id (year): gen byte group = mod(g0[1] + cumsw, 2)              * --- Core Calculations ---       gen double val_ind = sin(industry)       gen double val_reg = cos(region/10)       gen double val_own = (ownership - 3) / 2       gen double fe_total_base = val_ind + val_reg + val_own          gen double x1_score = -1.5 + gamma_x1_selection * group * fe_total_base       gen byte x1 = (runiform() < (1 / (1 + exp(-x1_score))))              gen double x2 = rnormal() + 0.2 * fe_total_base          gen double y = b_x1*x1 + b_x2*x2 + fe_id + fe_year ///                    + (beta_fe_base + beta_fe_bonus * group) * fe_total_base ///                    + rnormal(0, 1)       gen int y_count = rpoisson(exp(y/2))          * --- Interaction Codes for Method 2 ---       noisily display "Generating Group-Specific FE codes..."       egen long id_g = group(group id)       egen long year_g = group(group year)       egen long ind_g  = group(group industry)       egen long reg_g  = group(group region)       egen int  own_g  = group(group ownership)              drop g0 sw cumsw val_* fe_total_base x1_score       compress   }``

![](/article-assets/wx-64d2d1c7b3e5.png "null")

  

最后，附上当下 HDFE 估计原理和各个命令实现原理。

  

## 固定效应估计的理论基础与数学表述

设我们有线性模型：

$$y_{i}=X_{i}\beta +\alpha _{g(i)}+\epsilon _{i}$$

其中  $\alpha _{g(i)}$  表示观测  $i$  所属的某分类组（例如个体、年份等）的固定效应。如果只有一个维度的固定效应（如仅个体效应），经典方法是对  $y$  和  $X$  进行组内去均值（within transformation），即对每个固定效应组  $g$ ，用  $y_{i}-\bar{y}_{g}$  替代  $y_{i}$ ， $X_{i}-\bar{X}_{g}$  替代  $X_{i}$ 。这种变换利用了FWL定理：回归  $y$  对  $X$  且包含组固定效应的系数  $\beta$ ，等价于回归组内去均值后的  $y$  对组内去均值后的  $X$ 。上述过程避免直接估计  $\alpha _{g}$ ，极大降低计算成本。

对于多维固定效应（如同时存在个体和年份效应），不存在简单的一次变换即可剔除所有维度效应。此时，需求解包含多组虚拟变量的正交投影问题。令  $D_{k}$  表示第  $k$  个固定效应维度的虚拟变量设计矩阵（大小  $N\timesm_{k}$ ， $m_{k}$  为第  $k$  维类别数）。含  $ℎ$  个固定效应维度的模型可以表示为：

$$y=X\beta +\sum_{ℎ}^{k=1}D_{k}\gamma _{k}+\epsilon$$

其中  $\gamma _{k}$  为第  $k$  维固定效应的虚拟变量系数（大量冗余参数，我们无需显式估计）。应用FWL原理，这相当于从  $y$  和每列  $X$  中投影出去各  $D_{k}$  列空间的分量，即对  $y$  和  $X$  进行一系列投影变换，使之在每个固定效应维度的方向上均为零。

形式上，设  $P_{k}=D_{k}(D_{'}^{k}D_{k})^{-1}D_{'}^{k}$  为沿第  $k$  维固定效应子空间的正交投影算子，则我们希望得到“净化”后的  $\tilde{y}$  以及对应的  $\tilde{X}$ ，然后求解  $\tilde{X}^{'}\tilde{X}\beta =\tilde{X}^{'}\tilde{y}$  以获得  $\beta$  估计。

由于多维固定效应下无法一次性计算联合投影，实践中采用**迭代算法**逼近上述投影。这类算法统称为**交替投影法（Method of Alternating Projections, MAP）**。其思想是依次对每个固定效应维度进行“消除”，循环迭代直到收敛。主要算法类型及改进如下：

-   • **Von Neumann-Halperin 交替投影（Kaczmarz算法）：** 按照顺序依次剔除各维固定效应。迭代步骤为：初始化  $\tilde{y}_{(j)}^{0}=y^{(j)}$ （第  $j$  轮迭代起始残差向量），然后对每个维度  $k=1,\dots,ℎ$  执行：
    
    $$\tilde{y}_{(j)}^{k}=(I-P_{k})\tilde{y}_{(j)}^{k-1}$$
    
    最后一维完成后得到  $\tilde{y}_{(j)}^{ℎ}$ ，将其作为下一轮初值  $\tilde{y}_{(j+1)}^{0}$  重复循环，直到迭代收敛。Halperin算法实际上等价于逐个应用Gauss-Seidel方式解正规方程，也称Kaczmarz行迭代。它简单易行，但在某些数据结构下可能收敛缓慢，甚至出现来回振荡。
    
-   • **Cimmino 平行投影算法：** 这是一种同时使用所有维度信息的迭代法。每步将当前残差同时投影到各固定效应子空间，并取平均方向更新：
    
    $$\tilde{y}^{(j+1)}=\tilde{y}^{(j)}-\frac{1}{ℎ}\sum_{ℎ}^{k=1}P_{k}\tilde{y}^{(j)}$$
    
    这种方法相当于每轮平均校正所有固定效应影响，属于Jacobi并行迭代的风格。Cimmino算法在理论上收敛，每步计算成本与维数无关，但单步收敛速度可能慢于交替法，实践中往往需要更多迭代才能达到同样精度。
    
-   • **对称交替投影（Symmetric Kaczmarz）：** 为改进Halperin方法的收敛性质，一种策略是采用对称化的投影序列：即每轮迭代先顺序投影  $1\toℎ$ ，再反向投影  $ℎ\to1$ 。对称的来回投影使整体算子成为自伴（对称）矩阵，从而确保迭代单调收敛。Hernández-Ramos等证明了对称交替投影具有全局单调收敛性，速度明显快于普通交替投影。
    
-   • **共轭梯度加速（Conjugate Gradient, CG）：** 交替投影本质上在解一个线性方程组，可尝试用共轭梯度法在迭代中寻找最优超松弛方向以加速收敛。Correia提出将以上对称投影得到的残差视为预条件共轭梯度的迭代方向，从而保证每一步残差单调减小并加快收敛。这是目前已知渐近时间复杂度最快的HDFE求解方法，尤其适用于大规模数据和高维固定效应情形。
    
-   • **图论方法与二维拉普拉斯求解：** 对于双维度（如双高维固定效应），Correia证明解交替投影等价于解一个加权图拉普拉斯线性系统。他借鉴Kelner等在谱图理论上的快速解法，构造数据对应的二部图，将固定效应视为图的节点、观测视为边权，从而利用图算法求解，使双维固定效应估计可在近线性时间内完成。
    

* * *

## 软件工具的实现原理与算法细节比较

本节分别讨论 Stata 新版 `areg` / `xtreg, fe` (absorb选项)、Stata 用户命令 `reghdfe` 及其 Julia 加速版 `reghdfejl`，通过 `rcall` 调用的 R 方案，以及 R 包 `fixest`。

### 1\. Stata 18.5+ 新版 areg (及 xtreg, fe absorb() )

Stata从19版（对应18.5更新）开始，在原有 `areg` 命令基础上引入 `absorb()` 选项，可以一次性吸收多个分类变量。

-   • **语法示例：**
    
    `* 吸收三个维度的固定效应：个体、年份、行业   areg y x1 x2, absorb(id year industry)      * 或者显式指定优化算法（默认是 halperin）   areg y x1 x2, absorb(id year industry, cimmino)`
    
-   • **算法原理：** 采用交替投影法（APM）结合共轭梯度加速。Stata手册明确指出，对于多维固定效应，`areg` 使用 “APM with a conjugate gradient acceleration technique”。具体提供了两种投影算法选择：**Halperin**（默认，即顺序交替投影）和 **Cimmino**（并行平均投影）。
    
-   • **固定效应消除策略：** 利用矩阵运算优化。例如计算投影  $P_{k}y$  时，并不显式形成庞大的虚拟矩阵  $D_{k}$ ，而是调用 Mata 函数（如 `panelsum()`）在给定分组索引下快速计算组内均值。这样可以在  $O(N)$  时间内完成一次投影。
    
-   • **收敛准则：** 判断迭代收敛的标准是两次循环后残差向量变化的无穷范数是否低于设定阈值。默认公差（tolerance）可设，当  $$||\\tilde{y}\_{(j)}^{ℎ}-\\tilde{y}\_{(j)}^{0}|| 时停止。
    
-   • **支持的模型与功能：** 支持线性回归（`regress` / `areg`）、固定效应面板（`xtreg, fe`）以及两阶段最小二乘 IV（`ivregress 2sls`）模型。**注意：** 官方尚未将 `absorb()` 扩展到广义线性模型（如 Poisson 回归）。
    
-   • **性能与内存：** 性能大幅提升。例如对100万观测、包含3个高维固定效应的模型，仅需约1秒即可完成。内存占用显著降低，避免了生成庞大哑变量矩阵。
    
-   • **自由度调整：** 提供 `dfabsorb` 选项。通过构建每对固定效应维度的二部图，应用 Kruskal 算法寻找连通分量来估计可辨别的组合数量，从而正确调整自由度。
    
-   • **迭代次数：** Stata中命令`areg`默认迭代次数上限是50，如果估计不收敛时可以手动指定较大的迭代次数上限，通过`iterate(#)`选项来实现。
    

### 2\. reghdfe（Stata用户命令）

由 Sergio Correia 编写，是 Stata 环境下 HDFE 模型的“事实标准”，早于官方实现而广泛应用。

-   • **语法示例：**
    
    `* 基础用法：吸收两个维度并聚类标准误   reghdfe y x1 x2, absorb(id year) vce(cluster id)      * 高级用法：包含异质斜率（例如每个国家的特定时间趋势）   reghdfe y x1 x2, absorb(id i.country#c.year)      * IV 估计 (配合 ivreg2)   reghdfe y x1 (x2 = z1 z2), absorb(id year)`
    
-   • **算法与优化：** 使用 **对称交替投影 + 共轭梯度加速**。
    

1.  1. **对称投影：** 保证算子对称及单调收敛。
    
2.  2. **去除单例组（Singletons）：** 默认剔除只有单个观测的固定效应组，因为它们对  $\beta$  估计无贡献，但会干扰方差估计并降低数值稳定性。
    
3.  3. **2-core图化简：** 将固定效应关系表示为图，剥离无连通的“叶子”单元，提取核心连通子图，减少冗余计算。
    

-   • **收敛控制：** 提供 `tol()`（默认1e-8）和 `maxiter` 等选项。支持在共轭梯度 (cg)、稳步下降 (sd)、Aitken外推 (a) 之间选择加速方式。
    
-   • **模型支持与功能：** 不仅支持 OLS，还集成 IV/2SLS 和线性 GMM 估计（与 `ivreg2` 结合）。支持多重聚类稳健标准误。支持 **异质斜率（heterogeneous slopes）**。
    
-   • **性能：** 使用 Mata 编写，针对大数据优化。在典型数据规模下通常几秒完成。
    

### 3\. reghdfejl（Stata + Julia 混合实现）

由 David Roodman 开发，旨在利用 Julia 语言的高性能运算库加速 Stata 下的 HDFE 估计。

-   • **语法示例：**
    
    `* 语法与 reghdfe 基本一致，只需替换命令名   reghdfejl y x1 x2, absorb(id year) vce(cluster id)      * 启用 GPU 加速（需硬件支持）   reghdfejl y x1 x2, absorb(id year) gpu`
    
-   • **混合架构：** 通过 Stata 的 `julia` 插件将数据传输到 Julia，调用 `FixedEffectModels.jl` 包进行计算，再将结果传回 Stata。
    
-   • **性能表现：** 在“困难”问题（极大规模数据）上对比原生 `reghdfe` 有数量级提升。从基准测试表可见，**在 PPML 任务中，reghdfejl 甚至比 R 的 fixest 还要快（0.856倍耗时）**。
    
-   • **内存开销：** 需要将数据拷贝到 Julia，且全为双精度存储，对 RAM 要求较高。
    
-   • **功能限制：** 暂不支持自动调整固定效应自由度；不支持“移动组”功能；不显示截距。目前主要用于线性模型，对非线性模型的支持仍在开发中。可以使用选项`family(poisson)`实现泊松回归。
    

### 4\. rcall（Stata 调用 R 接口）

`rcall` 是由 E.F. Haghish 开发的 Stata 包，允许用户在 Stata 环境中无缝执行 R 代码。对于习惯 Stata 数据管理但希望利用 R 中 `fixest` 极致速度或特定功能（如广义线性模型的 HDFE）的用户，这是一种折中方案。

-   • **语法示例：**
    
    `* 1. 确保已安装 rcall 并配置好 R 路径   * 2. 在 Stata 中加载数据   sysuse auto, clear      * 3. 使用 rcall 调用 R 的 fixest 包进行估计   * 注意：st.data() 将当前 Stata 数据传递给 R   rcall: library(fixest); ///          model <- feols(price ~ mpg | foreign + rep78, data = st.data()); ///          summary(model)             * 4. 将系数矩阵传回 Stata (可选)   rcall: st.matrix(coeftable(model), "r_results")   mat list r_results`
    
-   • **工作原理：**`rcall` 会自动将 Stata 当前内存中的数据集保存并传输给 R（通常通过临时文件或内存交换），R 执行计算后，可以通过 `st.matrix` 等函数将结果对象传回 Stata。
    
-   • **优势：** 使得 Stata 用户可以直接享用 `fixest` 在非线性模型（如 PPML）上的速度优势，以及 R 丰富的绘图库，而无需彻底切换工作流。
    
-   • **劣势：** 数据传输存在开销（Overhead）。对于几千万行的大型数据，将数据从 Stata 传给 R 的时间可能抵消掉计算速度带来的收益。此外，环境配置（R 路径、依赖包安装）增加了一定复杂性。
    

### 5\. R fixest 包

由 Laurent Berge 开发，整合了线性、广义线性模型及工具变量功能，以 C++ 多线程实现高性能。

-   • **语法示例：**
    
    `# R 语言环境   library(fixest)      # 线性回归 (OLS) - 竖线 | 后面为固定效应   est_ols <- feols(y ~ x1 + x2 | id + year, data = df)      # 泊松回归 (PPML)   est_ppml <- fepois(trade ~ gdp_o + gdp_d | exp_id + imp_id + year, data = trade_data)      # 广义线性模型 (Logit)   est_logit <- feglm(outcome ~ treat | village + year, family = binomial("logit"), data = df)      # 快速输出结果表格   etable(est_ols, est_ppml)`
    
-   • **模型支持范围：**
    

-   • `feols`: 线性回归 (OLS)
    
-   • `feglm`: 广义线性模型 (GLM, 如 Logit)
    
-   • `fepois`: 泊松回归 (PPML)
    
-   • `fenegbin`: 负二项回归
    
-   • 支持 IV/2SLS。
    

-   • **固定效应消除算法：**
    

-   • 对于 OLS：使用类似交替投影的固定点迭代（Fixed-point algorithm），结合动态精度调整。
    
-   • 对于 PPML/GLM：采用迭代重加权最小二乘 (IRLS) 或 Newton 法，并将固定效应消除嵌入其中。为了保证收敛稳健性，实现了**分离现象检测（separation detection）**，自动移除导致完美预测的观测。
    

-   • **性能：** 在多项基准测试中表现最优，通常比 Stata 的同类工具快。利用 OpenMP 多线程并行，速度随核心数线性提升。
    
-   • **内存管理：** C++ 层面处理，不生成稀疏矩阵，内存消耗随观测数线性增长。
    
-   • **输出与便利性：** 提供 `etable` 快速输出结果，支持多重聚类，与 R 的 `tidyverse` 生态配合良好。
    

![](/article-assets/wx-bec3c4a6bfe7.gif)
