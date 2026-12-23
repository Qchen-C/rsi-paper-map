---
title: "Learning to Evolve: Scaling Open-Ended Discovery with Relative-Progress RL"
titleZh: "学会演化：用相对进步强化学习扩展开放式发现"
authors: ["Xuan Li", "Zhanke Zhou", "Zongze Li", "Jiangchao Yao", "Bo Han"]
presentation: "poster"
year: 2026
sourceIndex: 73
sourcePage: "https://recursive-workshop.github.io/papers.html"
sources: [{"kind":"openreview","url":"https://openreview.net/forum?id=WnZHbe1Gu0"}]
themes: ["scientific-discovery-applications", "self-play-synthetic-data-curriculum", "test-time-learning-inference-scaling"]
keywords: ["open-ended discovery", "relative progress", "molecular optimization", "credit assignment", "iterative refinement"]
difficulty: "advanced"
prerequisites: ["reinforcement learning", "policy gradients", "molecular optimization", "credit assignment"]
readingPaths: []
relatedPapers: ["gasp", "discovery-to-application-loop", "adaptive-meta-curriculum"]
readNext: ["discovery-to-application-loop", "protein-expertise-evolution"]
featured: false
evidenceStatus: "abstract-checked"
checkedSections: ["method"]
verifiedAt: "2026-12-22"
evidenceSources: ["https://openreview.net/pdf?id=WnZHbe1Gu0"]
summaryEn: "Learning to Evolve trains the refinement process itself. It rewards each turn for improving over the initial candidate and rewards whole trajectories for accumulating progress, rather than judging only the final molecule."
summaryZh: "Learning to Evolve 训练的是“如何改进”的过程本身。它按每轮相对初始候选的提升给奖励，也按整条轨迹累计进步给奖励，而不是只评价最终分子。"
problemEn: "Prompt-only evolution is unreliable, while outcome-only RL assigns weak credit across a multi-turn search and may learn lucky endpoints rather than a stable improvement policy."
problemZh: "仅靠提示的演化不稳定，而只看最终结果的 RL 难以在多轮搜索中分配信用，可能学到幸运终点而非稳定改进策略。"
methodEn: "LtE branches several refinement runs from the same initial solution and score. At each turn the policy sees the task and a bounded history of recent solutions paired with evaluator feedback, then proposes a revision.\n\nInvalid outputs score zero. Each turn earns its score minus the initial score, not the preceding score. Summing these differences rewards a run that improves early and stays ahead more than one that reaches the same score only at the end.\n\nThe algorithm compares turns within a run and cumulative progress across runs. Combining both advantages gives each turn’s generated tokens a training signal that reflects local quality and overall strategy."
methodZh: "LtE 从同一初始解和分数出发，采样多条修订路径。每轮策略读取任务和最近几组「候选解—评估反馈」，据此提出新版本。\n\n无效解的评分置零。每轮奖励等于本轮评分减去初始评分，而非减去上一轮评分。将差值累加后，即使终点相同，较早改进并保持优势的路径也能获得更高回报。\n\n在一条路径内比较各轮表现，再在多条路径间比较累计进步。算法合并这两种优势，给每轮生成的词元分配训练信号，同时反映局部修订质量与整条路径的表现。"
methodSource: "https://openreview.net/pdf/e3cadb67fff64a8600c5bd6d71ff2970b3d1d87e.pdf#page=3"
resultsEn: "On molecular-optimization tasks, LtE produces higher-quality candidates than training-free evolution and standard RLVR under the same budgets, and continues benefiting from more test-time evolution."
resultsZh: "在分子优化任务上，LtE 在相同预算下生成比无训练演化与标准 RLVR 更高质量的候选，并能继续从更多测试时演化中获益。"
limitationsEn: "Relative progress can reward local gains that lead away from global optima, and reliable per-turn molecular evaluators remain expensive proxies. Evidence is limited to selected optimization tasks."
limitationsZh: "相对进步可能奖励把搜索带离全局最优的局部收益，可靠的逐轮分子评估器仍是昂贵代理；证据也局限于特定优化任务。"
whyReadEn: "It offers a useful reward-design principle for any long improvement loop: supervise the direction and persistence of progress, not only the endpoint."
whyReadZh: "它为所有长程改进闭环提供了有用奖励原则：监督进步的方向与持续性，而不只看终点。"
feedbackSource: "Per-turn evaluator scores over evolving molecular candidates"
updatedObject: "The policy that proposes iterative candidate refinements"
updateMechanism: "Relative-progress RL with turn-wise and trajectory-wise advantages"
successSignal: "Consistent score improvement across turns and stronger final candidates"
loopSummaryEn: "Propose a candidate → score relative progress → refine → accumulate trajectory credit → update the evolution policy."
loopSummaryZh: "提出候选 → 评估相对进步 → 修正 → 累积轨迹信用 → 更新演化策略。"
---

Evidence note: the published workshop paper was checked.

证据说明：已核对正式工作坊论文。
