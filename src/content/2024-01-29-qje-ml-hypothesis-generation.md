---
title: "利用机器学习提出经济学研究假设（QJE）"
date: "2024-01-29"
target: "methods"
themes: []
source_url: "https://mp.weixin.qq.com/s/uSZw1mE2b6v_3jUVgR3kOg"
summary: "解读 Ludwig & Mullainathan (QJE)：如何借助深度学习从图像和文本等非结构化数据中发现人类忽略的研究假设。"
---

# A novel hypothesis is novel exactly because one person noticed it when many others did not.

> 原文信息：Jens Ludwig, Sendhil Mullainathan, Machine Learning as a Tool for Hypothesis Generation, The Quarterly Journal of Economics, 2024; qjad055, https://doi.org/10.1093/qje/qjad055
> 
> -   不过我看的是作者NBER的版本，https://www.nber.org/papers/w31017
>     

## Abstract

While hypothesis testing is a highly formalized activity, hypothesis generation remains largely informal. We propose a systematic procedure to generate novel hypotheses about human behavior, which uses the capacity of machine learning algorithms to notice patterns people might not. We illustrate the procedure with a concrete application: judge decisions about who to jail. We begin with a striking fact: The defendant’s face alone matters greatly for the judge’s jailing decision. In fact, an algorithm given only the pixels in the defendant’s mugshot accounts for up to half of the predictable variation. We develop a procedure that allows human subjects to interact with this black-box algorithm to produce hypotheses about what in the face influences judge decisions. The procedure generates hypotheses that are both interpretable and novel: They are not explained by demographics (e.g. race) or existing psychology research; nor are they already known (even if tacitly) to people or even experts. Though these results are specific, our procedure is general. It provides a way to produce novel, interpretable hypotheses from any highdimensional dataset (e.g. cell phones, satellites, online behavior, news headlines, corporate filings, and high-frequency time series). A central tenet of our paper is that hypothesis generation is in and of itself a valuable activity, and hope this encourages future work in this largely “prescientific” stage of science.

虽然假设检验是一项高度正式的活动，但假设的生成在很大程度上仍然是非正式的。我们提出了一种系统程序来生成有关人类行为的新颖假设，该程序利用机器学习算法的能力来注意到人们可能不会注意到的图形标识。我们用一个具体的应用来说明这个程序：法官决定谁入狱。我们从一个引人注目的事实开始：被告的外貌对于法官的监禁决定非常重要。事实上，仅给出被告照片中像素的算法就可以解释高达一半的可预测变化。我们开发了一种程序，允许人类受试者与这种黑箱算法进行交互，以产生关于面部影响判断决策的假设。该过程产生的假设既可解释又新颖：它们不能用人口统计学（例如种族）或现有的心理学研究来解释；普通人甚至专家也不知道如何解释它们（即使是默认的）。尽管这些结果是具体的，但我们的程序是通用的。它提供了一种从任何高维数据集（例如手机、卫星、在线行为、新闻标题、公司文件和高频时间序列）中产生新颖的、可解释的假设的方法。我们论文的一个中心原则是，假设生成本身就是一项有价值的活动，并希望这能鼓励未来在这个很大程度上是“前科学”的科学阶段的工作。

## 主要内容

正如文中所写，这不是一篇关于衣着考究或者表情严肃的嫌疑人被拘留概率是否会降低的论文，其影响也不仅限于外貌或者法官。文章用的数据很硬核：北卡罗来纳州梅克伦堡县的逮捕人数据、法官预审决定数据、被告人定罪和监禁时间数据等，也用到了像GAN(Generative Adversarial Network)等很多前沿的机器学习方法，甚至还花钱招募受试者来做社会实验，但最终给出的还是一个半自动化的假设生成程序，毕竟提出一个新假设，既要新颖，还要合理，那只能是提出一个符合人类直觉但人类还没想到的假设，所以我感觉本文的重点也是在讲，机器学习的“发现”与人类的“发现”相差不大时，这才算是合理的，在这个前提下，再提出一些比较新的理论，并且这些机器学习方法针对的主要还是一些高维的、非标准化的数据（毕竟标准化的数据都已经被人类做光嘞）。所以，生成式人工智能究竟能发展到多大程度上的可信，其试错的可能性以及试错成本可控吗？

> 以下内容主要是机翻的，感兴趣可以看原文。机器学习算法都被放在了附录部分，正文内容对于非计算机专业人士来说还是蛮友好的。

我们以一个具体的应用来说明这个方法：司法决策。具体来说，我们研究了关于哪些被告被监禁或释放候审的审前决定，根据法律，这一决定应该取决于对被告风险的预测（Dobbie 和 Yang，2021）。这也是一个非常有趣的应用就其本身而言，因为涉及的风险很高，而且越来越多的证据表明法官做出的这些决定并不完美（Kleinberg et al., 2018; Rambachan et al., 2021; Angelova et al., 2022）。当我们构建法官的深度学习模型（预测法官是否会拘留特定被告）时，一个因素具有很大的解释力：被告的脸部。仅使用被告照片中的像素的预测器可以解释拘留中可预测变化的四分之一到近二分之一。照片落在预测拘留的底部四分之一的被告被监禁的可能性比其他人高出 20.4 个百分点。那些位于前四分之一的人。相比之下，因暴力犯罪与非暴力犯罪被捕的人之间的拘留率差异为4.8个百分点。请注意这一发现，我们并不是说这张照片可以预测被告的行为；这可能就变成了长期声名狼藉的颅相学领域（Schlag，1997）。相反，我们发现这张照片可以预测法官的行为：被告的外貌与法官是否选择监禁他们密切相关。

该算法是否在照片的像素中发现了新的东西，或者只是重新发现了长期已知或直观理解的东西？毕竟，心理学家研究人们对外貌的反应至少有 100 年之久（Todorov et al., 2015; Todorov and Oh, 2021），而经济学家已经表明，法官会受到因素（如种族）的影响，这可以从以下方面看出：某人的脸（Arnold et al., 2018, 2020）。当我们控制年龄、性别、种族、肤色，甚至先前心理学研究建议的面部特征（支配性、可信度、吸引力和能力）时，这些因素（单独或联合）都不会有意义地削弱算法的预测能力。也许值得注意的是，该算法本身确实重新从这些特征中发现了一些信号：事实上，这些已知特征共同解释了预测拘留变化的 22.3%。关键是**该算法还发现了更多东西**。

那么，算法发现的新奇面部特征是什么？如果我们无法回答这个问题，我们只需将一个黑匣子（法官的思维）替换为另一个黑匣子（法官思维的算法模型）即可。我们提出了一种解决方案，使算法可以传达它“看到”的内容。具体来说，我们的程序从一张照片开始，然后对其进行“变形”以创建一张照片，最大限度地增加（或减少）算法的预测拘留概率。结果是这些合成的照片对，可以通过检查来理解和阐明这些照片对中的不同之处。算法发现的这些不同，也就是人类所谓的“发现”，二者结果是相似的。原则上，我们可以只向受试者展示实际的照片，预测拘留几率较高或较低。但面孔是如此丰富，以至于在任何一对真实的照片之间，许多事情都会有所不同，而且大多数与拘留无关（类似于维度的诅咒）。因此，仅仅观察成对的真实面孔就可能导致许多虚假的观察结果。变形会创建尽可能相似的反事实合成图像（除了拘留几率之外），以最大程度地减少无关差异并帮助关注对法官拘留决定真正重要的内容，受试者所看到的内容达成了实质性一致：相当大一部分受试者都命名了相同的特征。为了验证他们识别的功能是否确实被算法使用，一个单独的受试者样本为这个新功能独立编码了照片。然后我们证明新特征确实与算法的预测相关。**受试者认为他们看到的确实是算法“看到”的。**

在文本的具体实例中，发现有两个面部特征会显著影响法官判决，第一个可以被称为“精心打扮”（原文well-groomed，例如，整洁、干净、修饰，而不是不整洁、凌乱、邋遢），而第二个可以被称为“厚脸”（原文heavy-faced，例如，宽脸型、浮肿的脸、更宽的脸、圆脸、更严肃的脸）。我们发现，即使在控制人口特征和心理学已知的面部特征的情况下，衣着整洁、表情严肃的被告也更有可能被释放。整洁程度最高和最低四分位数的被告的拘留率相差 5.5 个百分点（基本率的 24%），而面部表情最高和最低四分位的被告的拘留率差异为 7 个百分点（约为基本率的 30%）。这两个差异均大于因暴力犯罪与非暴力犯罪被捕者之间 4.8 个百分点的拘留率差异。这些幅度不仅很大，而且即使对于刑事司法系统（公设辩护人办公室和法律援助协会）工作的从业人员来说，这些假设也是**新颖**的。

这种能生成假设的程序也需要克服两个挑战（或许是在变相说自己的贡献？）：

首先，为了生成可解释的假设，我们必须克服大多数机器学习算法臭名昭著的黑箱性质。与回归不同，我们不能简单地检查系数。例如，现代深度学习算法可以拥有数千万个参数。当数据丰富且高维时，不可检查性尤其成问题，因为参数与像素等基元相关联。这个解释问题是根本性的，并且仍然是一个活跃的研究领域。我们通过结合几种不同的成分来解决这个问题，有些是借用的，有些是新的。我们依靠现有的生成模型来有效地合成面部，但使用梯度技术的新变体来创建我们的变形。这些组成部分的组合方式更适合社会科学应用，并且与其他现有方法不同（至少据我们所知）。

其次，我们必须克服所谓的罗夏墨迹测试问题。假设我们，作者，要观察这些变形并产生一个假设。我们不知道该程序是否发挥了任何有意义的作用。也许这些变形，就像墨迹一样，只是我们投射创造力的画布。换句话说，单个研究团队的特殊判断缺乏我们所希望的科学程序的可复制性。为了克服这个问题，我们使用独立（非研究人员）受试者来检查变形是关键。事实上，相当多的主题都命名了相同的发现，这表明人类与算法之间的交流已经发生，并且该过程是可复制的，而不是反映了某种独特的创造力火花。

与此同时，我们的程序并不是完全自动的，这意味着它将受到人的塑造和限制。需要人类受试者来命名这些发现。因此无法产生人类尚不理解的全新概念。这种突破显然会发生（例如，引力或概率），但超出了我们这样的程序的范围。人们在整理算法看到的数据方面也发挥着至关重要的作用。例如，在这里，我们研究人员选择包含照片。因此，创造性地获取丰富的数据是人类对该假设生成过程的重要输入。

我们的程序可以应用于广泛的设置，并且对于本质上无法解释的数据特别有用。许多数据集包含一些已经具有明确、固定含义的变量，并且不太可能带来新的发现。相比之下，图像、文本和时间序列是丰富的高维数据，具有许多可能的解释。正如有大量可信的面部特征一样，此类数据包含大量算法可以搜索的潜在假设。经济学家越来越多地获得和使用此类数据，包括新闻头条、立法审议、年度公司报告、联邦公开市场委员会声明、谷歌搜索、学生论文、简历、法庭笔录、医生笔记、卫星图像、住房照片和医学图像。例如，我们的程序可以提出以下假设：哪些新闻会导致股价反应过度或反应不足；工作面试的哪些特征会增加种族差异；或者 X 光驱动误诊的哪些特征。
