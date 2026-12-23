---
title: "Self-Improvement via Fast Tree-search"
titleZh: "通过快速树搜索实现自我改进"
authors: ["Xinghong Fu", "Aravinth Kulanthaivelu", "Yutaro Yamada"]
presentation: "poster"
year: 2026
sourceIndex: 97
sourcePage: "https://recursive-workshop.github.io/papers.html"
sources: [{"kind":"openreview","url":"https://openreview.net/forum?id=wZMNXHPYcO"},{"kind":"arxiv","url":"https://arxiv.org/abs/2609.19526"}]
themes: ["agents-tools-code-evolution", "test-time-learning-inference-scaling", "verification-evaluation-safety"]
keywords: ["agent self-modification", "tree search", "LLM judge", "patch ranking", "evaluation efficiency"]
difficulty: "advanced"
prerequisites: ["coding agents", "tree search", "LLM-as-a-judge", "software benchmarks"]
readingPaths: []
relatedPapers: ["simple-code-evolution-baselines", "autoharness", "duel-evolve"]
readNext: ["simple-code-evolution-baselines", "autoharness"]
featured: false
evidenceStatus: "abstract-checked"
checkedSections: ["method"]
verifiedAt: "2026-12-22"
evidenceSources: ["https://openreview.net/pdf?id=wZMNXHPYcO", "https://arxiv.org/abs/2609.19526"]
summaryEn: "SIFT reduces the main cost of coding-agent self-improvement by using a cheap LLM judge to prioritize candidate implementation patches. Only promising tree nodes receive expensive downstream benchmark evaluation."
summaryZh: "SIFT 用低成本 LLM 裁判优先排序候选实现补丁，降低编程智能体自我改进的主要成本；只有有希望的树节点才接受昂贵下游基准评测。"
problemEn: "Evaluating every self-modification on a benchmark suite can cost thousands of dollars and hundreds of CPU hours, making open-ended agent evolution inaccessible."
problemZh: "让每个自我修改都跑完整基准可能花费数千美元和数百 CPU 小时，使开放式智能体演化难以普及。"
methodEn: "A search node represents a version of the coding agent’s harness, not a solution to one benchmark task. An improvement model reads the parent code and past failure logs, proposes a patch and checks it on a few easy tasks.\n\nIn the expanded SIFT algorithm, a judge sees implementations but no benchmark outcomes. It compares each child with strong archived versions. A regularized Bradley–Terry model pools these wins and losses into a global ranking.\n\nThe judge rank and benchmark accuracy rank prioritize expensive evaluation. Search continues in parallel: untested children temporarily inherit parental accuracy, and a visit penalty discourages repeatedly expanding the same parent."
methodZh: "搜索树的节点代表编程智能体的执行框架版本，而非某道评测题的解。改进模型读取父版本代码和历史失败日志，提出补丁，先用少量简单任务排除不能运行的版本。\n\n在扩展版 SIFT 中，裁判只看实现，不看基准测试结果。它把新版本与存档中的强版本逐一比较，再由带正则项的 Bradley–Terry 模型汇总胜负，得到全局排名。\n\n裁判排名和实测准确率排名共同决定昂贵评测的优先级。节点扩展与评测异步并行：未测完的子节点暂时沿用父节点准确率，访问次数惩罚则避免反复扩展同一分支。"
methodSource: "https://arxiv.org/pdf/2609.19526v1#page=3"
resultsEn: "The workshop paper reports more than 11% improvement for gpt-5-mini on a SWE-bench subset in fewer than three self-improvement steps, under $25 and within 15 CPU hours."
resultsZh: "工作坊论文报告：gpt-5-mini 在 SWE-bench 子集上不到三轮自我改进便提升超过 11%，总成本低于 25 美元、耗时不超过 15 CPU 小时。"
limitationsEn: "Judge rankings can reject unconventional but effective patches or favor plausible-looking code. The strongest judge may exceed the coding backbone, so the loop is not purely self-evaluated."
limitationsZh: "裁判排序可能淘汰非常规但有效的补丁，或偏爱看似合理的代码；最强裁判可能强于编程骨干，因此闭环并非完全自我评估。"
whyReadEn: "It treats evaluation budget as the scarce resource in recursive improvement and offers a practical rank-first, verify-later architecture."
whyReadZh: "它把评测预算视为递归改进中的稀缺资源，并给出“先排序、后验证”的实用架构。"
feedbackSource: "LLM judgments for cheap ranking plus downstream benchmark outcomes for selected patches"
updatedObject: "The coding agent's prompts, tools, error handling, and implementation"
updateMechanism: "Diagnosis-driven patch generation inside judge-guided tree search"
successSignal: "Higher benchmark performance per dollar and CPU hour of candidate evaluation"
loopSummaryEn: "Inspect failures → propose patches → cheaply rank candidates → fully test the best → expand the winning agent."
loopSummaryZh: "检查失败 → 提出补丁 → 低成本排序候选 → 完整测试最佳项 → 扩展胜出智能体。"
---

Evidence note: the workshop paper was checked. A later arXiv version expands the judge signal into pairwise comparisons and a disaggregated Bradley–Terry-guided search; the English title remains unchanged.

证据说明：已核对工作坊论文；后续 arXiv 版本把裁判信号扩展为成对比较和基于 Bradley–Terry 的解耦搜索，英文标题未变。
