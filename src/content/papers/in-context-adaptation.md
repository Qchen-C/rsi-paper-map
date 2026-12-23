---
title: "In-Context Adaptation"
titleZh: "上下文内适应"
authors: ["Yongqiang Chen", "Chenxi Liu", "Qingyi Guo", "Bo Han", "Kun Zhang"]
presentation: "poster"
year: 2026
sourceIndex: 94
sourcePage: "https://recursive-workshop.github.io/papers.html"
sources: [{"kind":"openreview","url":"https://openreview.net/forum?id=f58uDOwLaq"}]
themes: ["test-time-learning-inference-scaling", "memory-continual-adaptation", "foundations-recursive-computation"]
keywords: ["in-context adaptation", "out-of-distribution generalization", "context reconstruction", "spurious correlations", "invariant learning"]
difficulty: "advanced"
prerequisites: ["in-context learning", "out-of-distribution generalization", "invariant learning", "transformers"]
readingPaths: []
relatedPapers: ["contextual-drag", "ace-context-engineering", "test-time-self-distillation"]
readNext: ["contextual-drag", "ace-context-engineering"]
featured: false
evidenceStatus: "abstract-checked"
checkedSections: ["method"]
verifiedAt: "2026-12-22"
evidenceSources: ["https://openreview.net/pdf?id=f58uDOwLaq"]
summaryEn: "In-Context Adaptation formalizes reasoning as reusing learned knowledge under a new environment inferred from a few demonstrations. Adaptive Context Engineering reconstructs the context to reduce reliance on spurious training correlations."
summaryZh: "上下文内适应把推理形式化为：通过少量示例识别新环境，再适应性复用已有知识；自适应上下文工程通过重构上下文，减少模型对训练期伪相关的依赖。"
problemEn: "Transformers can appear capable in familiar contexts yet fail under distribution shifts because next-token training rewards shortcuts that demonstrations alone may not dislodge."
problemZh: "Transformer 在熟悉上下文中看似能力很强，但分布变化时会失败，因为下一 token 训练鼓励捷径，而示例本身未必足以打破它们。"
methodEn: "The authors adapt ColoredMNIST so digit shape has a stable relationship with the label, while the stronger training cue, color, reverses at test time. A predictor gets examples from a context and must label a query without test-time gradient updates.\n\nAdaptive Context Engineering changes how training sequences are assembled. It collects examples the next-token predictor finds difficult in a buffer and builds contexts using these hard cases and examples from across training environments.\n\nAt evaluation, the authors vary how many demonstrations are available, whether their environment matches the query’s and whether labels are supplied or predicted. Comparing context construction strategies tests whether predictions follow new evidence or the old shortcut."
methodZh: "研究者改造 ColoredMNIST，让数字形状与标签的关系保持稳定，而训练中更可靠的颜色线索到测试时却反向。模型要根据上下文示例给新样本分类，测试时不更新权重。\n\n自适应上下文工程（ACE）改变的是训练序列的构造方式。它把下一词元预测器难以预测的样本放进缓冲区，结合各训练环境中的示例重组上下文。\n\n评测时分别改变示例数量、示例与查询是否来自同一环境、标签由数据给出还是由模型预测，再比较不同上下文构造方式下的准确率，检验模型会利用新证据还是沿用旧捷径。"
methodSource: "https://openreview.net/pdf/2e51ed46c4138e074cc81c91fb66cae753ffe01d.pdf#page=4"
resultsEn: "Standard next-token transformers show strong spurious-correlation failures on the benchmark, while context reconstruction produces significant improvements in OOD in-context reasoning."
resultsZh: "标准下一 token Transformer 在该基准上表现出明显伪相关失败，而上下文重构显著改善了分布外上下文推理。"
limitationsEn: "The formal benchmark abstracts away much of natural language and real deployment shift. Context reconstruction may rely on knowing which structure is invariant and adds inference overhead."
limitationsZh: "形式化基准抽象掉了自然语言和真实部署变化的许多复杂性；上下文重构可能需要知道哪些结构保持不变，并增加推理开销。"
whyReadEn: "It distinguishes in-context pattern matching from adaptation under a genuinely new environment, sharpening what test-time reasoning should mean."
whyReadZh: "它区分了上下文模式匹配与真正面向新环境的适应，从而更严格地界定测试时推理。"
feedbackSource: "Examples the next-token predictor finds difficult during training"
updatedObject: "Training contexts and the predictor trained on them"
updateMechanism: "Mix buffered hard examples with contexts from multiple training environments"
successSignal: "Accurate reasoning under distribution shift rather than reliance on spurious correlations"
loopSummaryEn: "Collect hard examples → rebuild training contexts → train the predictor → evaluate under distribution shift with weights fixed."
loopSummaryZh: "收集难例 → 重组训练上下文 → 训练预测器 → 固定权重，在分布变化下评测。"
---

Evidence note: the public conference paper corresponding to the workshop listing was checked.

证据说明：已核对与工作坊条目对应的公开会议论文。
