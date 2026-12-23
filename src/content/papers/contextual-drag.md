---
title: "Contextual Drag: How Errors in the Context Affect LLM Reasoning"
titleZh: "上下文拖拽：上下文中的错误如何影响大语言模型推理"
authors: ["Yun Cheng", "Xingyu Zhu", "Haoyu Zhao", "Sanjeev Arora"]
presentation: "oral"
year: 2026
sourceIndex: 2
sourcePage: "https://recursive-workshop.github.io/papers.html"
sources: [{"kind":"openreview","url":"https://openreview.net/forum?id=zpiYsPVDlV"},{"kind":"arxiv","url":"https://arxiv.org/abs/2602.04288"},{"kind":"code","url":"https://github.com/princeton-pli/Contextual-Drag"}]
themes: ["verification-evaluation-safety", "test-time-learning-inference-scaling"]
keywords: ["contextual drag", "error propagation", "self-refinement", "in-context reasoning", "structural similarity"]
difficulty: "entry"
prerequisites: ["chain-of-thought reasoning", "in-context learning", "self-refinement"]
readingPaths: [{"id":"entry","order":2},{"id":"safety-failure-modes","order":1}]
relatedPapers: ["agent0", "posttrainbench"]
readNext: ["agentic-memory-designs"]
featured: true
evidenceStatus: "abstract-checked"
checkedSections: ["method"]
verifiedAt: "2026-12-22"
evidenceSources: ["https://arxiv.org/abs/2602.04288", "https://github.com/princeton-pli/Contextual-Drag"]
summaryEn: "Contextual Drag shows that failed attempts left in an LLM's context can pull later reasoning toward structurally similar mistakes. This makes iterative self-refinement capable of becoming self-deterioration even when the model receives feedback or believes it has verified its answer."
summaryZh: "“上下文拖拽”指失败尝试一旦留在大模型上下文中，后续推理就会被拉向结构相似的错误。因此，迭代式自我反思并不天然带来改进，反而可能演变为持续自我退化。"
problemEn: "Agentic reasoning pipelines often preserve earlier attempts and assume that more reflection or verification will correct them, but the failed traces themselves may bias every later generation."
problemZh: "智能体推理流程通常保留先前尝试，并假设增加反思或验证就能纠错；但失败轨迹本身可能成为偏置源，持续污染后续生成。"
methodEn: "For the same problem, compare answering from scratch with answering after seeing one or two incorrect drafts from designated models. Correct drafts serve as a contrast. Repeated samples estimate accuracy across tasks, separating the effect of a draft from the difficulty of the question.\n\nIn the Game of 24, numbers are leaves and operations are internal nodes of an expression tree. The authors compare the tree edit distance from each failed draft to answers generated with and without it. This detects structural reuse even when the wording changes.\n\nSeparate interventions supply an error warning, ask for self-verification, or filter the draft using a fresh plan. A supervised variant learns to keep a verified solution but restart after detecting an error, testing whether noticing a mistake suffices to escape it."
methodZh: "同一道题分别从空白开始作答，或先看指定模型给出的一份、两份错误草稿再回答，另用正确草稿作对照。各条件下重复采样估计准确率，避免把题目本身的难度误当成草稿的影响。\n\n在「24 点」任务中，把数字当作表达式树的叶节点、运算符当作内部节点。作者分别计算错误草稿与看过、没看过草稿的两组新答案之间的树编辑距离。哪怕措辞不同，也能测出新答案是否沿用了错误的运算结构。\n\n研究者分别尝试从外部提醒模型草稿有误、让模型自行核验，或先独立制订计划再筛选草稿。另用监督微调教模型在核验通过时复用解法、发现错误时从头作答，以区分「能识错」和「能摆脱错误思路」。"
methodSource: "https://arxiv.org/pdf/2602.04288v2#page=2"
resultsEn: "Failed context produces roughly 10–20% performance drops, and later traces inherit structural patterns from the earlier error. External feedback and successful self-verification do not reliably remove the effect; context denoising and fallback-behavior SFT help only partially and do not restore the clean-context baseline."
resultsZh: "失败上下文会造成约 10%–20% 的性能下降，后续轨迹还会继承早期错误的结构模式。外部反馈与看似成功的自我验证都不能稳定消除该效应；上下文去噪和回退行为监督微调只能部分缓解，无法恢复到干净上下文基线。"
limitationsEn: "The reported mitigations are partial, so the work diagnoses a failure mode rather than providing a complete correction. The measured effect also depends on the selected models, reasoning tasks, and injected-context protocol."
limitationsZh: "论文给出的缓解方法都不彻底，因此它更像是对失败模式的诊断，而不是完整修复方案。效应大小也会受到所选模型、推理任务及错误上下文构造方式的影响。"
whyReadEn: "This is the clearest warning against equating recursion with progress: feeding an agent its own history can amplify error structure instead of producing learning."
whyReadZh: "这篇论文最直接地提醒我们：递归不等于进步。把智能体自己的历史重新喂给它，可能放大错误结构，而不是产生学习。"
feedbackSource: "Prior failed attempts, external feedback, and the model's own verification signals"
updatedObject: "The next context-conditioned reasoning trajectory; fallback SFT additionally changes model weights"
updateMechanism: "In-context conditioning propagates structural error patterns, while denoising or fallback training attempts to interrupt them"
successSignal: "Recovered task accuracy and reduced structural similarity to earlier erroneous traces"
loopSummaryEn: "Attempt → retain the failed trace → reason again under that context → reproduce related structure → accumulate degradation unless the context is cleaned or behavior is retrained."
loopSummaryZh: "尝试 → 保留失败轨迹 → 在该上下文中再次推理 → 复现相似错误结构 → 若不清理上下文或重训行为，退化会持续累积。"
---

Evidence note: the abstract and official repository were checked; the method was also checked against the paper. The other full-text sections are pending.

证据说明：已核对摘要与官方代码仓库，并对照论文核对了方法。其他正文章节尚待核对。
