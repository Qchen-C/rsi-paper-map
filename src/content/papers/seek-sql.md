---
title: "Contrastive Self-Refinement for Low-Cost Adaptation in Real-World Text-to-SQL"
titleZh: "面向真实 Text-to-SQL 低成本适配的对比式自我修正"
authors: ["Yuyang Wu", "Xin Shi", "Wei Long", "Cam-Tu Nguyen", "Xiaoliang Wang"]
presentation: "poster"
year: 2026
sourceIndex: 39
sourcePage: "https://recursive-workshop.github.io/papers.html"
sources: [{"kind":"openreview","url":"https://openreview.net/forum?id=tgnbgt3Ctr"}]
themes: ["agents-tools-code-evolution", "memory-continual-adaptation", "verification-evaluation-safety"]
keywords: ["SEEK-SQL", "text-to-SQL", "contrastive self-refinement", "schema adaptation", "guideline memory"]
difficulty: "intermediate"
prerequisites: ["SQL", "text-to-SQL", "multi-agent systems", "execution feedback"]
readingPaths: []
relatedPapers: ["verltool", "simplemem", "contextual-drag"]
readNext: ["verltool", "simplemem"]
featured: false
evidenceStatus: "abstract-checked"
checkedSections: ["method"]
verifiedAt: "2026-12-22"
evidenceSources: ["https://openreview.net/pdf?id=tgnbgt3Ctr"]
summaryEn: "SEEK-SQL is a training-free multi-agent Text-to-SQL system that contrasts failed and successful execution trajectories, distills their difference into reusable natural-language schema guidelines, and retrieves those guidelines for later queries."
summaryZh: "SEEK-SQL 是无需训练的多智能体 Text-to-SQL 系统，通过对比失败与成功执行轨迹，把差异蒸馏成可复用的自然语言模式规则，并在后续查询中检索使用。"
problemEn: "Industrial schemas and business logic change frequently, making repeated fine-tuning expensive. Raw databases also omit domain semantics, while ordinary in-context examples do not reliably resolve ambiguous names and rules."
problemZh: "工业数据库模式与业务逻辑频繁变化，反复微调成本很高；原始数据库还缺少领域语义，普通上下文示例也无法可靠解决歧义名称与规则。"
methodEn: "A Manager decomposes the question. A Selector narrows the tables and columns, a Sniffer retrieves missing business definitions when needed, and a Generator writes SQL and fixes syntax errors locally.\n\nIf the statement runs but produces a suspect result, the Manager traces each clause back to its subquestion. It sends a wrong column choice back to the Selector or an ambiguous term back to the Sniffer.\n\nThe Manager compares the failed and repaired traces to write a reusable rule, such as which key joins two tables. New questions retrieve rules by similarity to past questions; a separate buffer of recent successes demonstrates output format."
methodZh: "管理器把问题拆成子任务，筛选器缩小表和列的范围，Sniffer 按需查找缺失的业务定义，生成器编写 SQL 并自行修正语法错误。\n\n若语句可以执行但结果可疑，管理器就逐句回溯对应的子问题。选错列时交回筛选器重新核对，业务术语含义不明确时则请 Sniffer 补查资料。\n\n管理器对照失败和修复后的轨迹，提炼出“两张表该用哪个键连接”等规则。新问题按与历史问题的相似度检索规则；另一个短期缓存保存近期成功示例，专门示范输出格式。"
methodSource: "https://openreview.net/pdf?id=tgnbgt3Ctr#page=2"
resultsEn: "On Spider and BIRD, the paper reports state-of-the-art performance among in-context-learning methods and lower token consumption than other multi-agent frameworks."
resultsZh: "在 Spider 与 BIRD 上，论文报告其在上下文学习方法中达到领先性能，同时比其他多智能体框架消耗更少 token。"
limitationsEn: "Execution success can hide semantically wrong queries, and automatically written guidelines may accumulate stale schema assumptions. External knowledge retrieval adds trust and maintenance dependencies."
limitationsZh: "执行成功可能掩盖语义错误查询，自动生成规则也可能积累过时模式假设；外部知识检索还引入信任与维护依赖。"
whyReadEn: "It turns one-off database failures into durable, inspectable adaptation without changing model weights."
whyReadZh: "它把一次性数据库失败转成持久、可检查的适配知识，而无需修改模型权重。"
feedbackSource: "SQL syntax checks, execution outcomes, repaired trajectories, and retrieved domain knowledge"
updatedObject: "A persistent store of schema and business-logic guidelines"
updateMechanism: "Backward diagnosis followed by contrastive distillation and dynamic retrieval"
successSignal: "Higher execution accuracy with fewer tokens under changing schemas"
loopSummaryEn: "Generate SQL → execute and diagnose → repair the query → contrast failure with success → store a reusable rule → retrieve it next time."
loopSummaryZh: "生成 SQL → 执行并诊断 → 修复查询 → 对比失败与成功 → 存储可复用规则 → 下次检索使用。"
---

Evidence note: the public paper was checked; no separate arXiv source was used for this card.

证据说明：已核对公开论文；本卡片未使用独立 arXiv 来源。
