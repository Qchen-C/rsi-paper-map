---
title: "Knowledge is Not Enough: Injecting RL Skills for Continual Adaptation"
titleZh: "知识还不够：为持续适应注入强化学习技能"
authors: ["Pingzhi Tang", "Yiding Wang", "Muhan Zhang"]
presentation: "spotlight"
year: 2026
sourceIndex: 8
sourcePage: "https://recursive-workshop.github.io/papers.html"
sources: [{"kind":"openreview","url":"https://openreview.net/forum?id=D93migx9av"},{"kind":"arxiv","url":"https://arxiv.org/abs/2601.11258"}]
themes: ["memory-continual-adaptation"]
keywords: ["Parametric Skill Transfer", "skill vector", "continual adaptation", "knowledge incorporation", "reinforcement learning"]
difficulty: "advanced"
prerequisites: ["supervised fine-tuning", "reinforcement learning", "parameter-space model editing", "tool use"]
readingPaths: [{"id":"entry","order":6},{"id":"memory-continual-learning","order":3}]
relatedPapers: ["agentic-memory-designs", "simplemem"]
readNext: ["agentic-memory-designs", "simplemem"]
featured: false
evidenceStatus: "abstract-checked"
checkedSections: ["method"]
verifiedAt: "2026-12-22"
evidenceSources: ["https://arxiv.org/abs/2601.11258"]
summaryEn: "Parametric Skill Transfer (PaST) separates learning new facts from learning how to use facts. After lightweight SFT adds target-domain knowledge, a reusable domain-agnostic Skill Vector extracted from RL training is linearly injected to restore reasoning and tool-use ability."
summaryZh: "参数化技能迁移（PaST）把“学到新事实”和“会使用事实”分开处理：轻量 SFT 先加入目标领域知识，再线性注入从强化学习中提取的、领域无关的技能向量，使模型具备推理和工具使用能力。"
problemEn: "SFT can update factual content without teaching a model to manipulate the new knowledge for QA or decisions, while repeating RL for every update is too expensive for continual adaptation."
problemZh: "SFT 可以写入新事实，却不一定教会模型如何用这些知识回答问题或做决策；如果每次更新都重新做强化学习，持续适应的成本又过高。"
methodEn: "PaST first fine-tunes a base model on source documents, then uses reinforcement learning to practice answering questions about them. Subtracting the supervised checkpoint from the reinforcement-trained one isolates the parameter change attributed to practicing the skill.\n\nTo refine this skill vector across disjoint source subsets, each round starts from a fresh supervised checkpoint. It adds the previous vector before reinforcement learning, then measures the new difference against that round’s supervised checkpoint.\n\nFor a new domain, the base model learns facts from target documents with supervised fine-tuning alone. The authors add the final source vector at unit scale and test whether the model can use those facts without repeating reinforcement learning."
methodZh: "PaST 先在源领域文档上做监督微调，再通过强化学习练习回答相关问题。用强化学习后的权重减去监督微调后的权重，把练习如何运用知识带来的参数变化定义为技能向量。\n\n将源数据分成互不重叠的子集。每轮在新子集上从基础模型重新做监督微调，先叠加上一轮的技能向量再做强化学习，最后仍以本轮监督微调的权重为基准重新求差。\n\n切换到目标领域时，基础模型只需通过监督微调学习新文档中的事实。作者按系数 1 加入最终技能向量，再检验模型能否直接运用新知识，无需重做强化学习。"
methodSource: "https://arxiv.org/pdf/2601.11258v2#page=5"
resultsEn: "PaST improves SQuAD by up to 9.9 points over a self-editing SFT baseline, gains 8.0 absolute accuracy points on long-context LooGLE, and raises zero-shot ToolBench success by 10.3 points on average across tool categories."
resultsZh: "PaST 在 SQuAD 上比自编辑 SFT 基线最高提升 9.9 分，在长上下文 LooGLE 上绝对准确率提升 8.0 分，并使 ToolBench 零样本工具调用成功率跨类别平均提升 10.3 分。"
limitationsEn: "The approach relies on approximate linear composability and near-orthogonality in parameter space. Abstract-level evidence does not establish whether repeated vector injections interfere, remain stable across architectures, or preserve safety behavior over many adaptation cycles."
limitationsZh: "该方法依赖参数空间中近似的线性可组合性与正交性。摘要证据尚未说明多次向量注入是否相互干扰、能否跨架构稳定迁移，或多轮适应后是否保持安全行为。"
whyReadEn: "PaST is a useful counterpoint to retrieval memory: it treats continual improvement as composing reusable parameter directions for knowledge and skill."
whyReadZh: "PaST 与检索式记忆形成鲜明对照：它把持续改进理解为可复用的知识与技能参数方向的组合。"
feedbackSource: "RL task rewards in a source domain plus new factual data in the target domain"
updatedObject: "Target model parameters after knowledge SFT"
updateMechanism: "Linear injection of a reusable RL-derived Skill Vector"
successSignal: "Improved knowledge QA and tool-use success without running target-domain RL"
loopSummaryEn: "Acquire a reusable skill with RL → extract its parameter direction → add new knowledge with lightweight SFT → inject the skill vector → evaluate adaptation."
loopSummaryZh: "通过 RL 学得可复用技能 → 提取参数方向 → 用轻量 SFT 写入新知识 → 注入技能向量 → 评估适应效果。"
---

Evidence note: the arXiv abstract was checked; the method was also checked against the paper. The other full-text sections are pending.

证据说明：已核对 arXiv 摘要，并对照论文核对了方法。其他正文章节尚待核对。
