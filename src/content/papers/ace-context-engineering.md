---
title: "Agentic Context Engineering: Evolving Contexts for Self-Improving Language Models"
titleZh: "智能体上下文工程：为自我改进语言模型演化上下文"
authors: ["Qizheng Zhang", "Changran Hu", "Shubhangi Upasani", "Boyuan Ma", "Fenglu Hong", "Vamsidhar Kamanuru", "Jay Rainton", "Chen Wu", "Mengmeng Ji", "Hanchen Li", "Urmish Thakker", "James Zou", "Kunle Olukotun"]
presentation: "poster"
year: 2026
sourceIndex: 71
sourcePage: "https://recursive-workshop.github.io/papers.html"
sources: [{"kind":"openreview","url":"https://openreview.net/forum?id=f1eKYFvMNu"},{"kind":"arxiv","url":"https://arxiv.org/abs/2510.04618"},{"kind":"project","url":"https://ace-agent.github.io/"}]
themes: ["memory-continual-adaptation", "agents-tools-code-evolution", "test-time-learning-inference-scaling"]
keywords: ["context engineering", "agent memory", "evolving playbooks", "reflection", "curation"]
difficulty: "intermediate"
prerequisites: ["LLM agents", "in-context learning", "reflection", "long-context models"]
readingPaths: []
relatedPapers: ["agentic-memory-designs", "simplemem", "test-time-curriculum-curation"]
readNext: ["agentic-memory-designs", "test-time-curriculum-curation"]
featured: false
evidenceStatus: "abstract-checked"
checkedSections: ["method"]
verifiedAt: "2026-12-22"
evidenceSources: ["https://openreview.net/pdf?id=f1eKYFvMNu", "https://arxiv.org/abs/2510.04618", "https://ace-agent.github.io/"]
summaryEn: "ACE treats prompts and agent memory as evolving playbooks. Separate generation, reflection, and curation modules add useful strategies incrementally instead of repeatedly rewriting context into a shorter summary."
summaryZh: "ACE 把提示与智能体记忆视为不断演化的行动手册。生成器、反思器和整理器分工协作，以增量方式加入有用策略，而不是反复把上下文重写成更短摘要。"
problemEn: "Iterative context adaptation often has brevity bias and context collapse: concise rewrites discard domain insights, and repeated summarization gradually erases detail."
problemZh: "迭代上下文适应常出现简短偏置与上下文坍缩：精炼重写丢弃领域洞见，反复摘要逐渐抹掉细节。"
methodEn: "The Generator reads the query and a playbook of individually numbered strategies. As it works, it records the steps it took and flags entries that helped or misled it. Each entry has separate counters for those two outcomes.\n\nThe Reflector checks the trace against feedback such as tool results. It identifies which decision worked or failed and proposes a reusable correction. The Curator turns these lessons into a short list of changes rather than a replacement prompt.\n\nCode merges changes by ID, updating existing counters and appending new entries. Embedding similarity identifies duplicates either after each merge or when space runs out. The revised playbook guides the next query as an offline prompt or online memory; model weights stay fixed."
methodZh: "生成器（Generator）根据问题和行动手册执行任务，记录每一步操作，并标出哪些策略帮了忙、哪些造成误导。手册中的每条策略都有独立编号，分别累计这两类反馈的次数。\n\n反思器（Reflector）对照工具返回值等反馈，找出哪一步决策奏效或出错，提炼出可复用的做法。整理器（Curator）把这些经验写成一组局部修改，不重写整本手册。\n\n程序按编号合并修改：已有条目更新计数，新策略另起一条。系统按语义向量的相似度去重，可以每轮执行，也可以等上下文超出容量再处理。更新后的手册既可用作离线优化的提示，也可充当在线记忆，模型权重不变。"
methodSource: "https://arxiv.org/pdf/2510.04618v3#page=4"
resultsEn: "ACE reports gains of 10.6% on agent benchmarks and 8.6% in finance while reducing latency and rollout cost. On AppWorld it matches the top production agent overall and exceeds it on the harder split with a smaller open model."
resultsZh: "ACE 报告在智能体基准提升 10.6%、金融任务提升 8.6%，同时降低延迟和 rollout 成本；在 AppWorld 上以较小开放模型匹配总体第一的生产智能体，并在困难划分上超过它。"
limitationsEn: "An ever-growing playbook still consumes context and may preserve obsolete or misleading lessons. Natural execution feedback is not always trustworthy, and curation errors can compound over time."
limitationsZh: "不断增长的手册仍占用上下文，也可能保留过时或误导经验；自然执行反馈并非总是可信，筛选错误还可能随时间累积。"
whyReadEn: "It is a practical architecture for learning without weight updates and a strong design reference for the personal-study features of this site."
whyReadZh: "它是不改权重也能持续学习的实用架构，也是本站个人学习功能很有价值的设计参考。"
feedbackSource: "Natural execution outcomes and reflective analysis of agent trajectories"
updatedObject: "A structured context playbook used as prompt or agent memory"
updateMechanism: "Generate, reflect, and incrementally curate reusable strategy entries"
successSignal: "Better task performance without context collapse or expensive weight updates"
loopSummaryEn: "Run the agent → extract lessons → reflect on reusable strategies → curate the playbook → run again."
loopSummaryZh: "运行智能体 → 提取经验 → 反思可复用策略 → 筛选写入手册 → 再运行。"
---

Evidence note: the conference paper, arXiv abstract, and official project page were checked.

证据说明：已核对会议论文、arXiv 摘要与官方项目页。
