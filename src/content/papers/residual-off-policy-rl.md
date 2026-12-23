---
title: "Residual Off-Policy RL for Finetuning Behavior Cloning Policies"
titleZh: "用于微调行为克隆策略的残差离策略强化学习"
authors: ["Lars Ankile", "Zhenyu Jiang", "Rocky Duan", "Guanya Shi", "Pieter Abbeel", "Anusha Nagabandi"]
presentation: "poster"
year: 2026
sourceIndex: 81
sourcePage: "https://recursive-workshop.github.io/papers.html"
sources: [{"kind":"openreview","url":"https://openreview.net/forum?id=9m4kM3bK2b"},{"kind":"arxiv","url":"https://arxiv.org/abs/2509.19301"},{"kind":"project","url":"https://residual-offpolicy-rl.github.io/"}]
themes: ["embodied-multimodal-intelligence", "memory-continual-adaptation"]
keywords: ["residual reinforcement learning", "behavior cloning", "off-policy RL", "robot manipulation", "humanoid robots"]
difficulty: "advanced"
prerequisites: ["behavior cloning", "off-policy reinforcement learning", "robot manipulation", "sparse rewards"]
readingPaths: []
relatedPapers: ["pld-residual-rl", "self-directed-robot-learning", "mimicagent"]
readNext: ["self-directed-robot-learning", "mimicagent"]
featured: false
evidenceStatus: "abstract-checked"
checkedSections: ["method"]
verifiedAt: "2026-12-22"
evidenceSources: ["https://openreview.net/pdf?id=9m4kM3bK2b", "https://arxiv.org/abs/2509.19301", "https://residual-offpolicy-rl.github.io/"]
summaryEn: "ResFiT keeps a behavior-cloned controller as a black-box base and learns small action corrections with sample-efficient off-policy reinforcement learning. It targets practical real-world improvement using only sparse binary rewards."
summaryZh: "ResFiT 把行为克隆控制器保留为黑盒基础策略，再用样本高效的离策略强化学习学习小幅动作修正；它旨在只依赖稀疏二元奖励实现真实机器人上的实用改进。"
problemEn: "Behavior cloning inherits demonstrator errors and saturates with more offline data, but replacing it with online RL is unsafe and sample-inefficient for long-horizon, high-DoF robots."
problemZh: "行为克隆会继承示范者误差，增加离线数据后也会饱和；但对长时程、高自由度机器人直接改用在线强化学习既不安全又低效。"
methodEn: "ResFiT trains a controller by behavior cloning from successful demonstrations, then freezes it. While the controller proposes a sequence of actions, a smaller policy reads the latest observation and the current proposed action to predict a per-step correction.\n\nThe robot executes the proposed action plus the correction. A critic ensemble estimates the value of that combined action, using three-step returns to carry a sparse success signal back to earlier decisions.\n\nEach batch mixes equal numbers of demonstration and online transitions. Several updates reuse each new interaction, and the residual policy updates less often than the critics. The original controller stays in the loop rather than having to learn the corrections itself."
methodZh: "ResFiT 用成功示范训练行为克隆控制器，随后冻结它。基础控制器一次提出一串动作，小型残差策略则在每一步读取最新观测和当步建议动作，预测该修正多少。\n\n机器人执行原动作与修正量之和。多个价值网络共同评估这个实际动作，并利用三步回报把稀疏的成功信号传给更早的决策。\n\n每批数据一半来自原始示范，一半来自在线交互。一次新交互可供多次训练，残差策略的更新频率低于价值网络。基础控制器始终参与决策，本身无需重新学习这些修正。"
methodSource: "https://arxiv.org/pdf/2509.19301v2#page=3"
resultsEn: "The paper reports improvements across vision-based manipulation tasks in simulation and the real world, including successful on-robot RL for a 29-DoF wheeled humanoid with dexterous hands."
resultsZh: "论文报告该方法在仿真和真实环境的多项视觉操控任务上取得提升，并在配有灵巧手的 29 自由度轮式人形机器人上成功开展真实强化学习。"
limitationsEn: "Residual corrections depend on a reasonably capable base policy and safe exploration boundaries. Sparse success signals can still be inefficient, and the reported hardware setup is specialized and costly to reproduce."
limitationsZh: "残差修正依赖已有基础策略具备一定能力和安全探索边界；稀疏成功信号仍可能低效，论文中的硬件配置也较专用且复现成本高。"
whyReadEn: "It offers a concrete bridge from imitation to continual deployment-time improvement without discarding a functioning robot policy."
whyReadZh: "它给出了从模仿学习走向部署期持续改进的具体桥梁，同时无需抛弃已经可用的机器人策略。"
feedbackSource: "Sparse binary task rewards collected through autonomous robot interaction"
updatedObject: "A residual action policy layered over a fixed behavior-cloning controller"
updateMechanism: "Sample-efficient off-policy reinforcement learning on residual corrections"
successSignal: "Higher manipulation success while retaining the base policy's competent behavior"
loopSummaryEn: "Run the BC policy → add a residual action → observe sparse success → update the residual policy → deploy again."
loopSummaryZh: "运行行为克隆策略 → 加入残差动作 → 观察稀疏成功信号 → 更新残差策略 → 再次部署。"
---

Evidence note: the workshop paper, current arXiv record, and official project page were checked.

证据说明：已核对工作坊论文、当前 arXiv 记录与官方项目页。
