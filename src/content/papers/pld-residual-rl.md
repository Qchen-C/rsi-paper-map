---
title: "Self-Improving Vision-Language-Action Models with Data Generation via Residual RL"
titleZh: "通过残差强化学习生成数据的自我改进视觉-语言-动作模型"
authors: ["Wenli Xiao", "Haotian Lin", "Andy Peng", "Haoru Xue", "Tairan He", "Yuqi Xie", "Fengyuan Hu", "Jimmy Wu", "Zhengyi Luo", "Linxi Jim Fan", "Guanya Shi", "Yuke Zhu"]
presentation: "spotlight"
year: 2026
sourceIndex: 18
sourcePage: "https://recursive-workshop.github.io/papers.html"
sources: [{"kind":"openreview","url":"https://openreview.net/forum?id=shqo2VPfc7"},{"kind":"arxiv","url":"https://arxiv.org/abs/2511.00091"}]
themes: ["embodied-multimodal-intelligence", "self-play-synthetic-data-curriculum", "agents-tools-code-evolution"]
keywords: ["vision-language-action", "residual reinforcement learning", "data generation", "policy distillation", "robot learning"]
difficulty: "advanced"
prerequisites: ["vision-language-action models", "off-policy reinforcement learning", "behavior cloning", "robot manipulation"]
readingPaths: []
relatedPapers: ["vlaw", "world-action-verifier"]
readNext: ["vlaw", "world-action-verifier"]
featured: true
evidenceStatus: "abstract-checked"
checkedSections: ["method"]
verifiedAt: "2026-12-22"
evidenceSources: ["https://arxiv.org/abs/2511.00091", "https://openreview.net/pdf?id=eUGoqrZ6Ea"]
summaryEn: "Probe, Learn, Distill (PLD) improves a generalist Vision-Language-Action model by training small residual RL specialists to find and recover from its failure states, collecting deployment-aligned trajectories, and distilling those trajectories back into the base model with supervised fine-tuning."
summaryZh: "Probe, Learn, Distill（PLD）通过训练轻量残差 RL 专家去发现并恢复 VLA 通用模型的失败状态，收集贴近部署分布的轨迹，再用监督微调把这些轨迹蒸馏回基础模型。"
problemEn: "Supervised VLA post-training depends on expensive human demonstrations and often misses the failure states encountered by the deployed policy. Generic RL can be costly and unstable for a large generalist model."
problemZh: "VLA 的监督后训练依赖昂贵的人类演示，而且常漏掉部署策略真正遇到的失败状态；直接对大型通用模型做 RL 又昂贵且不稳定。"
methodEn: "PLD freezes the generalist vision-language-action policy and saves its successful episodes. A small task-specific policy sees the current state and the generalist’s proposed action and learns a bounded correction to add to it.\n\nAn off-policy critic evaluates the combined action. Each training batch draws equally from the generalist’s recorded successes and online interactions, so learning from new attempts does not crowd out successful behavior.\n\nTo generate demonstrations, the generalist acts alone for a random number of steps before corrections begin. Successful hybrid episodes capture recoveries from states the generalist actually visits. PLD uses supervised fine-tuning to transfer those recoveries back into the generalist."
methodZh: "PLD 冻结通用视觉语言动作策略，保存它成功完成任务的轨迹。小型专用策略同时看到当前状态和通用策略建议的动作，学习在原动作上叠加幅度受限的修正量。\n\n离策略价值网络评估叠加后的动作。每批训练样本一半来自通用策略已有的成功轨迹，一半来自在线交互，避免新尝试淹没已有的成功经验。\n\n生成示范时，先让通用策略独立执行随机步数，再启用动作修正。成功的混合轨迹记录了如何从通用策略实际会进入的状态中纠偏。最后通过监督微调把这些恢复行为教回通用策略。"
methodSource: "https://arxiv.org/pdf/2511.00091v1#page=4"
resultsEn: "The abstract reports 99% task success on LIBERO, gains above 50% in SimplerEnv, and 100% success on real Franka and YAM manipulation tasks. Ablations identify residual probing and distribution-aware replay as key components."
resultsZh: "摘要报告在 LIBERO 上达到 99% 任务成功率，在 SimplerEnv 上提升超过 50%，并在真实 Franka 与 YAM 操作任务上达到 100% 成功；消融表明残差探测和分布感知回放是关键。"
limitationsEn: "The approach requires environment interaction, trainable residual policies, and task-level success signals. Near-saturated benchmark results may not transfer to long-horizon tasks, novel embodiments, or safety-critical deployment."
limitationsZh: "该方法需要环境交互、可训练的残差策略与任务级成功信号；接近饱和的基准结果未必能迁移到长时程任务、新形态机器人或安全关键部署。"
whyReadEn: "PLD provides a practical pattern for self-improvement: use a small adaptable module to explore failures, then consolidate its experience into a large frozen generalist."
whyReadZh: "PLD 给出了一种务实的自我改进范式：用小型可适应模块探索失败，再把经验巩固进大型通用模型。"
feedbackSource: "Task success and recovery behavior observed during residual-policy rollouts"
updatedObject: "Lightweight residual actors first, then the generalist VLA policy"
updateMechanism: "Off-policy residual RL, distribution-aware trajectory curation, and supervised distillation"
successSignal: "Higher manipulation success on seen, unseen, simulated, and real tasks"
loopSummaryEn: "Probe base-policy failures → learn residual recoveries → collect deployment-aligned trajectories → distill them into the generalist → probe again."
loopSummaryZh: "探测基础策略失败 → 学习残差恢复 → 收集贴近部署的轨迹 → 蒸馏进通用模型 → 再次探测。"
---

Evidence note: the arXiv abstract and public conference paper were checked. Results are author-reported and not independently reproduced here.

证据说明：已核对 arXiv 摘要与公开会议论文。结果为作者报告，本站未做独立复现。
