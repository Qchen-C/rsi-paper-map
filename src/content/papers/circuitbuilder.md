---
title: "CircuitBuilder: From Polynomials to Circuits via Reinforcement Learning"
titleZh: "CircuitBuilder：通过强化学习从多项式构造算术电路"
authors: ["Weikun K. Zhang", "Rohan Pandey", "Bhaumik Mehta", "Kaijie Jin", "Naomi Morato", "Archit Ganapule", "Michael Ruofan Zeng", "Jarod Alper"]
presentation: "poster"
year: 2026
sourceIndex: 89
sourcePage: "https://recursive-workshop.github.io/papers.html"
sources: [{"kind":"openreview","url":"https://openreview.net/forum?id=JNsTWIukjQ"},{"kind":"arxiv","url":"https://arxiv.org/abs/2603.17075"}]
themes: ["scientific-discovery-applications", "verification-evaluation-safety", "self-play-synthetic-data-curriculum"]
keywords: ["arithmetic circuits", "reinforcement learning", "Monte Carlo tree search", "algebraic complexity", "verifiable search"]
difficulty: "advanced"
prerequisites: ["arithmetic circuits", "Markov decision processes", "Monte Carlo tree search", "actor-critic methods"]
readingPaths: []
relatedPapers: ["alphaapollo", "soft-mellowmax-planning", "discovery-to-application-loop"]
readNext: ["alphaapollo", "soft-mellowmax-planning"]
featured: false
evidenceStatus: "abstract-checked"
checkedSections: ["method"]
verifiedAt: "2026-12-22"
evidenceSources: ["https://openreview.net/pdf?id=JNsTWIukjQ", "https://arxiv.org/abs/2603.17075"]
summaryEn: "CircuitBuilder frames efficient arithmetic-circuit synthesis as a single-player game. Reinforcement-learning agents choose additions and multiplications until they construct a target polynomial within a fixed operation budget."
summaryZh: "CircuitBuilder 把高效算术电路合成建模为单人游戏；强化学习智能体依次选择加法和乘法，在固定操作预算内构造目标多项式。"
problemEn: "Finding minimal circuits for polynomials is combinatorial and quickly defeats exhaustive search, yet exact symbolic equality provides unusually clean verification for learned discovery."
problemZh: "为多项式寻找最小电路是组合问题，穷举很快失效；但精确的符号等价性又为学习式发现提供了难得清晰的验证信号。"
methodEn: "Start with variables and the constant 1. A move chooses two existing nodes and adds their sum or product as a new node. Previously computed expressions remain available for reuse. The goal is to produce the target polynomial in as few moves as possible.\n\nThe authors enumerate reachable polynomials under a gate budget, paying particular attention to targets with several shortest constructions. Known shortest paths supply examples for pretraining a network that reads both the partial circuit graph and the encoded target.\n\nMonte Carlo tree search uses the network’s policy and value predictions to explore moves. PPO learns from those trajectories using the original policy probabilities, not search visit counts, in its update ratio. A comparison agent instead learns action values from replay using discrete SAC."
methodZh: "起点只有变量和常数 1。每步从已有节点选两个，把它们的和或积作为新节点加入电路。算过的中间式可反复利用，目标是用尽量少的操作构造出指定多项式。\n\n作者在给定门数内枚举可达多项式，特别关注存在多条最短构造路径的目标。已知最短路径提供预训练样例，网络同时读取当前电路图和目标编码，预测下一步动作与当前局面的价值。\n\n蒙特卡洛树搜索用网络预测探索下一步。PPO 从搜索轨迹学习，但计算更新所需的概率比时，分母用采样时的网络策略概率，而非树搜索访问频率。对照方法则用离散 SAC 从回放数据学习动作价值。"
methodSource: "https://arxiv.org/pdf/2603.17075v1#page=4"
resultsEn: "SAC achieves the strongest success rates on two-variable targets, while PPO+MCTS scales better to three variables and improves steadily on harder instances, recovering optimal or near-optimal circuits on held-out polynomials."
resultsZh: "SAC 在双变量目标上成功率最高，PPO+MCTS 则更好地扩展到三变量并在更难实例上持续提升，还能在未见多项式上恢复最优或近最优电路。"
limitationsEn: "Experiments use small finite-field polynomials and modest circuit complexities, far from general algebraic-circuit discovery. Sparse rewards and rapidly growing action spaces remain major scaling barriers."
limitationsZh: "实验局限于小有限域多项式与较低电路复杂度，距离通用代数电路发现仍远；稀疏奖励和快速增长的动作空间依然是主要扩展障碍。"
whyReadEn: "It is a compact scientific-discovery testbed where proposals are creative but correctness and efficiency are exactly measurable."
whyReadZh: "它提供了一个紧凑的科学发现试验场：提案需要创造性，但正确性与效率又能被精确测量。"
feedbackSource: "Exact symbolic equality to the target polynomial and circuit gate count"
updatedObject: "A policy for constructing arithmetic-circuit DAGs"
updateMechanism: "PPO with MCTS or off-policy Soft Actor-Critic under a complexity curriculum"
successSignal: "Construction of a correct target polynomial with few gates"
loopSummaryEn: "Sample a polynomial → build gates → verify symbolic equality and size → update the search policy → attempt harder targets."
loopSummaryZh: "采样多项式 → 构造运算门 → 验证符号等价与规模 → 更新搜索策略 → 尝试更难目标。"
---

Evidence note: the accepted workshop paper and current arXiv abstract were checked.

证据说明：已核对接收的工作坊论文与当前 arXiv 摘要。
