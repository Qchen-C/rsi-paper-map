---
title: "Soft Mellowmax Monte Carlo Planning"
titleZh: "软 Mellowmax 蒙特卡洛规划"
authors: ["Danilo Vucetic", "Gauthier Gidel"]
presentation: "poster"
year: 2026
sourceIndex: 83
sourcePage: "https://recursive-workshop.github.io/papers.html"
sources: [{"kind":"openreview","url":"https://openreview.net/forum?id=SeZCSEGZTq"}]
themes: ["foundations-recursive-computation", "test-time-learning-inference-scaling"]
keywords: ["Monte Carlo tree search", "soft mellowmax", "regularized reinforcement learning", "robust planning", "convergence"]
difficulty: "advanced"
prerequisites: ["Monte Carlo tree search", "Q-learning", "regularized reinforcement learning", "convergence analysis"]
readingPaths: []
relatedPapers: ["unrolled-policy-iteration", "adaptive-decoding-policy", "scaling-law-discovery"]
readNext: ["unrolled-policy-iteration", "adaptive-decoding-policy"]
featured: false
evidenceStatus: "abstract-checked"
checkedSections: ["method"]
verifiedAt: "2026-12-22"
evidenceSources: ["https://openreview.net/pdf?id=SeZCSEGZTq"]
summaryEn: "SMM-TS brings the soft mellowmax operator from Q-learning into Monte Carlo tree search. The resulting planner aims to combine fast convergence with diverse, robust decisions for recursive improvement loops."
summaryZh: "SMM-TS 把 Q 学习中的 soft mellowmax 算子引入蒙特卡洛树搜索，目标是在递归改进闭环中同时获得快速收敛、多样决策与鲁棒性。"
problemEn: "Standard tree search can converge slowly and its optimal policies may be brittle under reward or dynamics changes; existing convex-regularized variants impose restrictive assumptions."
problemZh: "标准树搜索可能收敛缓慢，其最优策略面对奖励或动力学变化时也较脆弱；已有凸正则化变体又依赖较强假设。"
methodEn: "Starting at the current state, SMM-TS samples branches using the latest action values mixed with uniform exploration. It expands a leaf and estimates its value from simulated continuations or a predictor.\n\nOn the way back to the root, each visited action gets its immediate reward plus a discounted estimate of the next state’s value. Soft mellowmax uses softmax weights over the next actions in a log-sum-exp calculation instead of averaging past returns.\n\nBecause this operator need not be convex, the authors establish smoothness directly using a difference of two log-sum-exp terms. Together with contraction, this bounds root value error and the probability of choosing a suboptimal action."
methodZh: "SMM-TS 从当前状态出发，依据最新动作价值选择分支，同时保留均匀随机探索的机会。扩展叶节点后，通过模拟后续过程或调用预测器估计其价值。\n\n回传时，每个沿途动作的价值更新为即时奖励加上折扣后的下一状态价值。后者由 soft mellowmax 算出：用各动作价值的 softmax 权重加权求指数和，再取对数并缩放，而非平均历次回报。\n\n该算子未必是凸函数。作者将它写成两个对数指数和之差，直接证明光滑性，再结合收缩性，给出根节点价值误差与选错动作概率的界。"
methodSource: "https://openreview.net/attachment?id=SeZCSEGZTq&name=pdf#page=4"
resultsEn: "SMM-TS converges significantly faster than comparison tree-search methods in synthetic environments while remaining competitive on games, according to the workshop paper."
resultsZh: "据工作坊论文，SMM-TS 在合成环境中比对比树搜索方法显著更快收敛，同时在游戏任务上保持竞争力。"
limitationsEn: "The strongest convergence evidence comes from controlled synthetic settings, while game results are competitive rather than uniformly superior. Non-convex operator choices and temperature settings add tuning complexity."
limitationsZh: "最强收敛证据来自受控合成环境，游戏结果则是具有竞争力而非全面领先；非凸算子选择与温度设定也增加了调参复杂度。"
whyReadEn: "It connects a precise planning operator to the compute efficiency and robustness of recursive self-improvement, complementing model-centric papers in the collection."
whyReadZh: "它把一个明确的规划算子与递归自我改进的计算效率、鲁棒性联系起来，可补充站内偏模型中心的论文。"
feedbackSource: "Simulated action returns propagated through soft mellowmax tree backups"
updatedObject: "Policy and value estimates stored in the search tree"
updateMechanism: "Repeated SMM-regularized Monte Carlo tree expansion and backup"
successSignal: "Faster convergence to high-return, robust planning decisions"
loopSummaryEn: "Expand the tree → sample outcomes → apply soft mellowmax backups → improve policy estimates → plan again."
loopSummaryZh: "扩展搜索树 → 采样结果 → 执行 soft mellowmax 回传 → 改进策略估计 → 再次规划。"
---

Evidence note: the accepted workshop paper was checked.

证据说明：已核对接收的工作坊论文。
