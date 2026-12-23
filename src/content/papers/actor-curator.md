---
title: "Actor-Curator: Scalable Policy-driven Curriculum Learning for RL Post-Training"
titleZh: "Actor-Curator：面向强化学习后训练的可扩展策略驱动课程学习"
authors: ["Zhengyao Gu", "Jonathan Light", "Raul Astudillo", "Ziyu Ye", "Langzhou He", "Henry Peng Zou", "Wei Cheng", "Santiago Paternain", "Philip S. Yu", "Yisong Yue"]
presentation: "poster"
year: 2026
sourceIndex: 57
sourcePage: "https://recursive-workshop.github.io/papers.html"
sources: [{"kind":"openreview","url":"https://openreview.net/forum?id=JYJXWnujvR"},{"kind":"arxiv","url":"https://arxiv.org/abs/2602.20532"},{"kind":"code","url":"https://github.com/actor-curator/actor-curator"}]
themes: ["self-play-synthetic-data-curriculum", "test-time-learning-inference-scaling", "foundations-recursive-computation"]
keywords: ["curriculum learning", "RL post-training", "non-stationary bandit", "problem selection", "policy improvement"]
difficulty: "advanced"
prerequisites: ["reinforcement learning", "multi-armed bandits", "online mirror descent", "curriculum learning"]
readingPaths: []
relatedPapers: ["adaptive-meta-curriculum", "soar", "language-self-play"]
readNext: ["adaptive-meta-curriculum", "soar"]
featured: false
evidenceStatus: "abstract-checked"
checkedSections: ["method"]
verifiedAt: "2026-12-22"
evidenceSources: ["https://openreview.net/pdf?id=JYJXWnujvR", "https://arxiv.org/abs/2602.20532", "https://github.com/actor-curator/actor-curator"]
summaryEn: "Actor-Curator learns a neural curriculum policy that selects which problems an RL actor should train on next. Selection is optimized for expected policy improvement rather than static difficulty or uniform sampling."
summaryZh: "Actor-Curator 学习一个神经课程策略，决定强化学习 actor 下一步应训练哪些问题；选择目标是预期策略提升，而非静态难度或均匀采样。"
problemEn: "Large heterogeneous problem banks contain redundant, stale, and mismatched examples, while the most useful training distribution changes as the actor improves."
problemZh: "大型异构题库包含冗余、过时和难度不匹配的样例，而且随着 actor 变强，最有用的训练分布也会不断变化。"
methodEn: "A fixed sampler draws a candidate pool so the curator need not score the entire dataset. A neural curator then assigns positive weights within that pool and samples the problems on which the actor will train.\n\nThe actor generates answers and takes an RL update. On the same answers, the system compares probabilities before and after the update, weighting the change by how far each reward was above or below its baseline. This estimates progress per problem, not just accuracy.\n\nOnly sampled problems provide feedback. The curator corrects for their selection probabilities and uses a clipped update derived from online mirror descent. The next batch favors problems associated with progress while limiting sudden shifts in the curriculum."
methodZh: "先按固定分布从题库抽出候选池，再由神经网络选题器给池内题目赋权、抽取训练批次。这样每轮不用给整个题库重新打分。\n\n执行策略作答并做一次强化学习更新。系统在同一批答案上比较更新前后的生成概率，结合每个答案的奖励高于或低于基线多少，估计各题上的进步。答对率高不等于继续练这道题收益大。\n\n只有抽中的题才有反馈。选题器按入选概率校正估计，用从在线镜像下降推导出的裁剪目标更新抽样分布。下一批更倾向于能带来进步的题，同时限制选题概率的突变。"
methodSource: "https://arxiv.org/pdf/2602.20532v1#page=4"
resultsEn: "Across reasoning benchmarks, the method is more stable and efficient than uniform and learned baselines, with relative gains of 28.6% on AIME2024 and 30.5% on ARC-1D plus speedups up to 80%."
resultsZh: "在多项推理基准上，该方法比均匀采样与学习式基线更稳定高效；相对最强基线，AIME2024 提升 28.6%，ARC-1D 提升 30.5%，最高加速 80%。"
limitationsEn: "Estimated short-term policy improvement may not align with long-term generalization, and bandit feedback is noisy and expensive. The curator can over-focus on benchmark-specific learnability."
limitationsZh: "估计的短期策略提升未必等同于长期泛化，bandit 反馈也有噪声且昂贵；curator 可能过度聚焦基准特定的可学习性。"
whyReadEn: "It makes curriculum selection an adaptive co-evolving policy instead of a preprocessing decision made once before training."
whyReadZh: "它把课程选择变成与 actor 共同演化的自适应策略，而不是训练前一次性做出的预处理决定。"
feedbackSource: "Observed actor performance differences after training on selected problems"
updatedObject: "The curator's sampling policy and the actor's task policy"
updateMechanism: "Policy-improvement bandit learning under partial feedback"
successSignal: "More actor improvement per sampled problem and training step"
loopSummaryEn: "Curator selects problems → actor trains → estimate policy improvement → reward the curator → adapt the next curriculum."
loopSummaryZh: "curator 选题 → actor 训练 → 估计策略提升 → 奖励 curator → 调整下一轮课程。"
---

Evidence note: the workshop paper, later arXiv version, and official repository were checked; the workshop title is retained.

证据说明：已核对工作坊论文、后续 arXiv 版本与官方仓库；本站保留工作坊标题。
