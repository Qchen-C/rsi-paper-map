---
title: "Agent0-VL: Exploring Self-Evolving Agent for Tool-Integrated Vision-Language Reasoning"
titleZh: "Agent0-VL：探索面向工具集成视觉语言推理的自进化智能体"
authors: ["Jiaqi Liu", "Kaiwen Xiong", "Peng Xia", "Yiyang Zhou", "Haonian Ji", "Lu Feng", "Siwei Han", "Mingyu Ding", "Huaxiu Yao"]
presentation: "poster"
year: 2026
sourceIndex: 28
sourcePage: "https://recursive-workshop.github.io/papers.html"
sources: [{"kind":"openreview","url":"https://openreview.net/forum?id=JKx0zkUBsQ"},{"kind":"arxiv","url":"https://arxiv.org/abs/2511.19900"},{"kind":"code","url":"https://github.com/aiming-lab/Agent0"},{"kind":"project","url":"https://aiming-lab.github.io/Agent0/"}]
themes: ["embodied-multimodal-intelligence", "agents-tools-code-evolution", "verification-evaluation-safety"]
keywords: ["vision-language reasoning", "tool use", "self-verification", "self-repair", "zero external reward"]
difficulty: "advanced"
prerequisites: ["large vision-language models", "tool-integrated reasoning", "reinforcement learning", "solver-verifier systems"]
readingPaths: []
relatedPapers: ["agent0", "world-action-verifier", "contextual-drag"]
readNext: ["agent0", "world-action-verifier"]
featured: true
evidenceStatus: "abstract-checked"
checkedSections: ["method"]
verifiedAt: "2026-12-22"
evidenceSources: ["https://arxiv.org/abs/2511.19900", "https://aiming-lab.github.io/Agent0/", "https://github.com/aiming-lab/Agent0"]
summaryEn: "Agent0-VL places tool use inside both multimodal problem solving and self-evaluation. A Solver performs multi-turn visual reasoning, while a Verifier uses tools to produce evidence-grounded critiques and fine-grained self-rewards for repair and reinforcement learning."
summaryZh: "Agent0-VL 把工具使用同时嵌入多模态求解与自我评估。Solver 执行多轮视觉推理，Verifier 则借助工具生成基于证据的批评和细粒度自奖励，用于修复与强化学习。"
problemEn: "Purely textual self-critique cannot reliably verify geometry, charts, and other complex visual steps, causing evaluation hallucinations and unstable self-rewarding training."
problemZh: "纯文本自我批评难以可靠验证几何、图表等复杂视觉步骤，容易产生评估幻觉并导致自奖励训练不稳定。"
methodEn: "Supervised examples first teach one vision-language model how to call tools and report a check. Given an image and a question, the model acts as Solver, recording each proposed action and the observation returned by the tool.\n\nAs Verifier, the same model can call tools again to check each step. It returns a correctness score, a confidence estimate and a written critique. Low confidence triggers a local repair instruction, and the Solver regenerates the affected segment.\n\nThe process reward combines tool evidence with confidence-weighted scores and charges for repairs. The system adds discounted step rewards to the final outcome and uses GRPO to compare trajectories for the same task, updating the shared policy for both roles."
methodZh: "先用监督样例教同一个视觉语言模型调用工具、按格式给出核验结果。接到图片与问题后，模型作为求解器逐步作答，记录每一步采取的动作和工具返回的观察结果。\n\n模型切换为验证器，必要时再次调用工具核实证据，逐步给出正确性评分、置信度和文字批评。如果某一步的置信度低于阈值，验证器给出局部修复指令，求解器只重写对应片段。\n\n过程奖励综合工具证据和按置信度加权的评分，并扣除修复成本。系统把各步奖励折扣累加，再加上最终结果奖励，用 GRPO 比较同一任务下的多条轨迹，更新两个角色共享的策略。"
methodSource: "https://arxiv.org/pdf/2511.19900v2#page=2"
resultsEn: "On geometric problem solving and visual scientific analysis, the abstract reports a 12.5% improvement over the base model. The official project page additionally reports a 7.3% improvement in test-time scaling performance."
resultsZh: "在几何求解与视觉科学分析上，摘要报告相对基础模型提升 12.5%；官方项目页还报告测试时扩展性能提升 7.3%。"
limitationsEn: "The loop depends on tools that can expose relevant visual evidence and on the verifier learning when those tools are trustworthy. Errors shared by solver and verifier can still reinforce each other."
limitationsZh: "闭环依赖能够揭示相关视觉证据的工具，也依赖验证器判断工具何时可信；求解器与验证器共享的错误仍可能彼此强化。"
whyReadEn: "It extends the Agent0 co-evolution pattern into multimodal reasoning and makes verification executable rather than purely verbal."
whyReadZh: "它把 Agent0 的协同进化模式扩展到多模态推理，并把验证从纯语言判断变成可执行证据。"
feedbackSource: "Tool-grounded verifier critiques and fine-grained self-rewards"
updatedObject: "The shared LVLM's solver, verifier, and self-repair behavior"
updateMechanism: "Reinforcement learning over tool-integrated reasoning and verification trajectories"
successSignal: "Higher accuracy on geometry and visual scientific reasoning with improved test-time scaling"
loopSummaryEn: "Solve with tools → verify each visual step with tools → produce structured feedback and rewards → repair the reasoning → update the shared model → repeat."
loopSummaryZh: "借助工具求解 → 用工具验证视觉步骤 → 生成结构化反馈与奖励 → 修复推理 → 更新共享模型 → 重复。"
---

Evidence note: the arXiv abstract, official project page, and official repository were checked.

证据说明：已核对 arXiv 摘要、官方项目页与官方代码仓库。
