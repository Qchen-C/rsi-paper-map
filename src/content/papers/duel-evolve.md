---
title: "Duel-Evolve: Pairwise Preference Black-Box Optimization of LLM Responses"
titleZh: "Duel-Evolve：基于成对偏好的大语言模型响应黑盒优化"
authors: ["Sweta Karlekar", "Carolina Zheng", "Magnus Saebo", "Nicolas Beltran-Velez", "Shuyang Yu", "John Bowlan", "Michal Kucer", "David Blei"]
presentation: "poster"
year: 2026
sourceIndex: 86
sourcePage: "https://recursive-workshop.github.io/papers.html"
sources: [{"kind":"openreview","url":"https://openreview.net/forum?id=38t39AFZPE"},{"kind":"arxiv","url":"https://arxiv.org/abs/2602.21585"}]
themes: ["test-time-learning-inference-scaling", "agents-tools-code-evolution", "verification-evaluation-safety"]
keywords: ["pairwise preference", "black-box optimization", "evolutionary search", "Bradley-Terry model", "test-time scaling"]
difficulty: "advanced"
prerequisites: ["preference learning", "Bayesian optimization", "evolutionary algorithms", "test-time search"]
readingPaths: []
relatedPapers: ["feedback-descent", "textbo", "evopresent"]
readNext: ["feedback-descent", "textbo"]
featured: false
evidenceStatus: "abstract-checked"
checkedSections: ["method"]
verifiedAt: "2026-12-22"
evidenceSources: ["https://openreview.net/pdf?id=38t39AFZPE", "https://arxiv.org/abs/2602.21585"]
summaryEn: "Duel-Evolve searches over LLM outputs using only the model's noisy pairwise preferences. A Bayesian Bradley–Terry model turns comparisons into uncertainty-aware quality estimates that steer both evaluation and candidate evolution."
summaryZh: "Duel-Evolve 只利用模型自身带噪声的成对偏好搜索 LLM 输出；贝叶斯 Bradley–Terry 模型把比较结果转成带不确定性的质量估计，用于指导评估与候选演化。"
problemEn: "Many open-ended outputs lack calibrated scalar rewards or executable verifiers, yet evolutionary optimization needs a reliable way to rank candidates under a limited evaluation budget."
problemZh: "许多开放式输出没有校准好的标量奖励或可执行验证器，但进化优化仍需在有限评估预算下可靠排序候选。"
methodEn: "For a single query, the LLM generates a pool of responses. A judge only has to choose between two at a time. A Bayesian Bradley–Terry model pools these noisy wins and losses to estimate each response’s quality and the uncertainty around it.\n\nThe search sets aside a candidate if even its upper confidence bound falls below another’s lower bound. An approximation to Double Thompson Sampling draws plausible quality scores and pairs high scorers for new comparisons.\n\nThe generator sees selected parent responses and their estimated scores, then proposes variants. These enter the next round; when the budget runs out, the response with the highest posterior mean wins."
methodZh: "针对同一问题，模型先生成一批回答，裁判每次只需二选一。贝叶斯 Bradley–Terry 模型汇总可能相互矛盾的胜负记录，估计各回答的质量及其不确定性。\n\n若某个回答的质量上界还低于另一回答的下界，就暂不再比较它。算法近似采用双重汤普森采样，从质量分布中抽取分数，让本次得分靠前的回答两两交锋。\n\n生成器参考选中的父代回答及其估计分数，写出新版本加入下一轮。比较预算用完后，返回质量后验均值最高的回答。"
methodSource: "https://arxiv.org/pdf/2602.21585v1#page=2"
resultsEn: "The workshop paper reports a 20-point accuracy advantage on MathBench and more than 11 points on LiveCodeBench over comparable methods, without reward models, search-time labels, or hand-crafted scores."
resultsZh: "工作坊论文报告其在 MathBench 上比对比方法高 20 个百分点，在 LiveCodeBench 上高出 11 个百分点以上，且无需奖励模型、搜索时标签或手工评分函数。"
limitationsEn: "Self-preferences can be systematically biased or non-transitive, and repeated pairwise judging is expensive. A coherent posterior ranking does not guarantee alignment with external correctness."
limitationsZh: "模型自偏好可能存在系统偏差或非传递性，反复成对评判也成本较高；一致的后验排序并不保证符合外部正确性。"
whyReadEn: "It is a strong reference for optimization when only comparative feedback is available, and it exposes uncertainty as a resource-allocation signal in self-improvement."
whyReadZh: "它是只有比较反馈时开展优化的重要参考，并展示了如何把不确定性用于自我改进中的资源分配。"
feedbackSource: "Pairwise preferences produced by the same LLM that generates candidates"
updatedObject: "A population of candidate responses and posterior utility estimates"
updateMechanism: "Bayesian preference aggregation, active comparisons, and LLM-guided mutation"
successSignal: "A candidate with higher externally measured math or coding correctness"
loopSummaryEn: "Compare candidates → infer uncertain utilities → select promising parents → generate variants → compare again."
loopSummaryZh: "比较候选 → 推断带不确定性的效用 → 选择潜力父代 → 生成变体 → 再次比较。"
---

Evidence note: the workshop title is preserved. The current public version is titled “Duel-Evolve: Reward-Free Test-Time Scaling via LLM Self-Preferences”; its abstract and author list were also checked.

证据说明：本站保留工作坊标题；当前公开版本标题为《Duel-Evolve: Reward-Free Test-Time Scaling via LLM Self-Preferences》，其摘要与作者名单也已核对。
