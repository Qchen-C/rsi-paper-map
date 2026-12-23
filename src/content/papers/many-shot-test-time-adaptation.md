---
title: "Test-Time Adaptation via Many-Shot Prompting: Benefits, Limits, and Pitfalls"
titleZh: "通过多示例提示进行测试时适应：收益、边界与陷阱"
authors: ["Shubhangi Upasani", "Chen Wu", "Jay Rainton", "Bo Li", "Urmish Thakker", "Changran Hu", "Qizheng Zhang"]
presentation: "short"
year: 2026
sourceIndex: 103
sourcePage: "https://recursive-workshop.github.io/papers.html"
sources: [{"kind":"openreview","url":"https://openreview.net/forum?id=Ne0s3UOzdB"}]
themes: ["test-time-learning-inference-scaling", "memory-continual-adaptation"]
keywords: ["many-shot prompting", "in-context learning", "test-time adaptation", "example selection", "prompt ordering"]
difficulty: "entry"
prerequisites: ["few-shot prompting", "in-context learning", "long-context models"]
readingPaths: []
relatedPapers: ["in-context-adaptation", "contextual-drag", "test-time-self-distillation"]
readNext: ["in-context-adaptation", "contextual-drag"]
featured: false
evidenceStatus: "abstract-checked"
checkedSections: ["method"]
verifiedAt: "2026-12-22"
evidenceSources: ["https://openreview.net/pdf?id=Ne0s3UOzdB"]
summaryEn: "This empirical study treats many-shot prompting as an input-space model update and measures how demonstration count, ordering, and selection alter behavior. More context helps selectively, not monotonically or universally."
summaryZh: "这项实证研究把多示例提示视为输入空间中的模型更新，并测量示例数量、顺序与选择如何改变行为；更多上下文只在特定条件下有益，并非单调或普遍有效。"
problemEn: "Long contexts make it easy to inject hundreds of examples, but practitioners lack reliable guidance on when this improves a model versus adding noise, bias, or fragile ordering effects."
problemZh: "长上下文使注入数百个示例变得容易，但实践者缺乏可靠依据来判断它何时改进模型、何时只增加噪声、偏差或脆弱的顺序效应。"
methodEn: "The study freezes LLaMA weights and treats the number of demonstrations in the prompt as the size of a test-time update. It varies that count and the ordering of examples, tracking performance across model sizes.\n\nAt fixed demonstration count on Banking77, the authors compare equal quotas per label against sampling across labels. They also compare random examples with nearest neighbors of the query in embedding space, excluding duplicate query text.\n\nOn GPQA Diamond, Reinforced ICL replaces plain answer pairs with worked solutions whose final answers match the reference labels. Comparing how scores change with example count across classification, extraction, reasoning and translation reveals where extra context helps or saturates."
methodZh: "研究固定 LLaMA 的权重，把提示中的示例数量当作测试时更新的幅度。分别改变示例数与排列顺序，跟踪不同规模模型的表现。\n\n在 Banking77 上固定示例总数，对照每类等额选取和跨类别自由选取。再比较随机抽样与按查询嵌入检索近邻，排除和当前查询文本相同的示例。\n\n在 GPQA Diamond 上，强化式上下文学习用带推理过程且最终答案匹配标准答案的示例替代简单问答对。分别考察分类、抽取、推理和翻译任务中分数随示例数变化的曲线，判断何时增加上下文仍有帮助。"
methodSource: "https://openreview.net/pdf?id=Ne0s3UOzdB#page=2"
resultsEn: "Structured classification and extraction tasks often improve until a moderate-size saturation point. Open-ended generation such as translation gains little, and results are highly sensitive to prompt organization."
resultsZh: "结构化分类与抽取任务通常会提升到中等规模后饱和；翻译等开放式生成收益很小，结果还对提示组织方式高度敏感。"
limitationsEn: "Findings center on selected LLaMA models and tasks, so optimal context size is not universal. Longer prompts increase latency and may crowd out instructions or evidence."
limitationsZh: "结论集中于选定 LLaMA 模型和任务，因此不存在通用最优上下文规模；更长提示会增加延迟，也可能挤压指令或证据。"
whyReadEn: "It is a useful corrective to 'more demonstrations are better' and gives practical criteria for deciding whether context is functioning as an effective update."
whyReadZh: "它纠正了“示例越多越好”的直觉，并给出判断上下文是否真正成为有效更新的实用依据。"
feedbackSource: "Task accuracy and generation quality under controlled demonstration sets"
updatedObject: "The model's inference context rather than its parameters"
updateMechanism: "Select, order, and inject many task demonstrations at test time"
successSignal: "Improved target-task performance without harmful saturation or prompt sensitivity"
loopSummaryEn: "Select demonstrations → arrange the context → run inference → measure task gains → revise the selection policy."
loopSummaryZh: "选择示例 → 组织上下文 → 执行推理 → 测量任务收益 → 调整选择策略。"
---

Evidence note: the public conference paper corresponding to the workshop listing was checked.

证据说明：已核对与工作坊条目对应的公开会议论文。
