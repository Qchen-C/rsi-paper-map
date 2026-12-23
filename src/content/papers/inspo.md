---
title: "Unlocking Intrinsic Self-Reflection for LLM Preference Policy Optimization"
titleZh: "释放内在自我反思：面向大模型偏好策略优化"
authors: ["Yu Li", "Tian Lan", "Zhengling Qi"]
presentation: "poster"
year: 2026
sourceIndex: 43
sourcePage: "https://recursive-workshop.github.io/papers.html"
sources: [{"kind":"openreview","url":"https://openreview.net/forum?id=0ZGL40jRKE"},{"kind":"arxiv","url":"https://arxiv.org/abs/2512.23126"}]
themes: ["foundations-recursive-computation", "self-play-synthetic-data-curriculum", "verification-evaluation-safety"]
keywords: ["preference optimization", "DPO", "self-reflection", "cross-conditioning", "alignment"]
difficulty: "advanced"
prerequisites: ["direct preference optimization", "RLHF", "pairwise preference models", "KL regularization"]
readingPaths: []
relatedPapers: ["self-evolving-rubrics", "gasp", "reasoning-decision-pivots"]
readNext: ["self-evolving-rubrics", "reasoning-decision-pivots"]
featured: false
evidenceStatus: "abstract-checked"
checkedSections: ["method"]
verifiedAt: "2026-12-22"
evidenceSources: ["https://openreview.net/pdf?id=0ZGL40jRKE", "https://arxiv.org/abs/2512.23126"]
summaryEn: "Intrinsic Self-reflective Preference Optimization (InSPO) trains a policy to contrast preferred and rejected responses by cross-conditioning each on its alternative. The comparison is distilled into an ordinary deployment policy with no extra inference step."
summaryZh: "内在自反思偏好优化（InSPO）让策略把优选与拒绝回答互作上下文进行对照学习，再把这种比较能力蒸馏到普通部署策略中，不增加推理步骤。"
problemEn: "Standard DPO-like objectives can depend on arbitrary scalarization and reference-policy choices, and they evaluate each response independently instead of using the comparative information already present in preference pairs."
problemZh: "标准 DPO 类目标会受任意标量化函数和参考策略影响，而且孤立地评价每个回答，没有充分利用偏好对中现成的比较信息。"
methodEn: "Each training example contains a prompt, a preferred answer and a rejected answer. InSPO scores the preferred answer with the rejected one as extra context, then reverses the roles to score the rejected answer with the preferred one visible.\n\nIn the DPO variant, a frozen reference policy scores each answer from the prompt alone. Subtracting these reference log probabilities from the cross-conditioned scores yields two adjustments. The loss favors a larger adjustment for the preferred answer.\n\nThe alternative answer supplies information only during training. Both comparisons update the same policy weights, so at deployment the policy answers the original prompt directly, without first generating an alternative to critique."
methodZh: "每条训练样本含一个问题、一条优选回答和一条被拒回答。InSPO 先把被拒回答作为额外上下文，计算优选回答的概率；再交换角色，让模型看着优选回答给被拒回答打分。\n\n以 DPO 版本为例，冻结的参考策略只看问题，分别为两个回答打分。用交叉条件下的对数概率减去各自的参考值，得到两个相对分数，训练目标是让优选回答的相对分数更高。\n\n备选回答只在训练时提供额外信息。两次对照共同更新同一套策略权重，部署后模型直接回答原始问题，无需先生成另一条回答再进行批评。"
methodSource: "https://arxiv.org/pdf/2512.23126v3#page=6"
resultsEn: "The paper proves optimality and invariance properties under its preference framework and reports consistent gains in win rates and length-controlled metrics across several DPO-family objectives, with zero additional inference overhead."
resultsZh: "论文在其偏好框架下证明了最优性与不变性，并报告该方法在多种 DPO 系目标上持续提高胜率与长度控制指标，且不增加推理开销。"
limitationsEn: "The theory depends on the stated preference model and the empirical signal remains bounded by the quality and coverage of pairwise data. Cross-conditioning is a training device, not evidence of autonomous introspection."
limitationsZh: "理论结论依赖文中设定的偏好模型，实证效果仍受偏好对质量与覆盖范围限制；交叉条件化是一种训练机制，并不等同于自主内省。"
whyReadEn: "It clarifies how response comparison itself can be turned into a reusable learning signal instead of merely a binary label."
whyReadZh: "它说明了如何把回答之间的比较本身转化为可复用学习信号，而不只是一个二元标签。"
feedbackSource: "Pairwise preferred and rejected responses"
updatedObject: "The aligned language-model policy"
updateMechanism: "Cross-conditioned preference training distills comparisons into shared policy weights"
successSignal: "Higher preference win rates without deployment-time comparison overhead"
loopSummaryEn: "Score each answer against its alternative → optimize the preference margin → answer from the prompt alone."
loopSummaryZh: "让两个回答互作上下文评分 → 优化偏好分差 → 部署时只看原始问题作答。"
---

Evidence note: the workshop manuscript and current arXiv abstract were checked.

证据说明：已核对工作坊稿件与当前 arXiv 摘要。
