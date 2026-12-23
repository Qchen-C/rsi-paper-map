---
title: "Reasoning Cache: Learning to Extrapolate to Long Lengths via Short-Length RL"
titleZh: "推理缓存：通过短长度强化学习外推到长推理"
authors: ["Ian Wu", "Yuxiao Qu", "Amrith Setlur", "Aviral Kumar"]
presentation: "poster"
year: 2026
sourceIndex: 55
sourcePage: "https://recursive-workshop.github.io/papers.html"
sources: [{"kind":"openreview","url":"https://openreview.net/forum?id=DROMQyqM52"},{"kind":"arxiv","url":"https://arxiv.org/abs/2602.03773"},{"kind":"code","url":"https://github.com/IanYHWu/rc"}]
themes: ["test-time-learning-inference-scaling", "memory-continual-adaptation", "recursive-models-architectures"]
keywords: ["reasoning cache", "iterative decoding", "test-time scaling", "summarization", "length extrapolation"]
difficulty: "advanced"
prerequisites: ["reinforcement learning", "autoregressive decoding", "test-time compute", "context compression"]
readingPaths: []
relatedPapers: ["test-time-self-distillation", "compute-as-teacher", "growing-to-looping"]
readNext: ["test-time-self-distillation", "compute-as-teacher"]
featured: false
evidenceStatus: "abstract-checked"
checkedSections: ["method"]
verifiedAt: "2026-12-22"
evidenceSources: ["https://arxiv.org/abs/2602.03773", "https://proceedings.mlr.press/v306/wu26as.html", "https://github.com/IanYHWu/rc"]
summaryEn: "Reasoning Cache alternates bounded reasoning generation with summarization, discarding raw history while carrying forward a compact state. Short-horizon RL teaches the model to use this loop at inference horizons far longer than those seen in training."
summaryZh: "Reasoning Cache 在有界推理生成与摘要之间交替，丢弃原始历史并携带紧凑状态。短时域强化学习让模型学会在远超训练长度的推理时域中使用这一闭环。"
problemEn: "Standard on-policy RL trains at fixed response lengths, so simply granting much more inference compute causes distribution shift, context bloat, and weak length extrapolation."
problemZh: "标准在线 RL 在固定回答长度上训练，因此仅在推理时增加大量算力会造成分布偏移、上下文膨胀与较差的长度外推。"
methodEn: "Reasoning Cache caps the length of each attempt. The model summarizes its progress, discards the raw trace, and reads the original problem and cached summary on the next turn. It can verify an earlier result or try a different approach.\n\nDuring training, several new attempts start from the same summary. Their final answers determine relative rewards for that turn. The model learns to reason from summaries without tracing reward back through the entire sequence of attempts.\n\nA replay buffer saves problem–summary pairs so later training rounds can start partway through a solution. At test time, additional compute buys more short turns while the amount of context read per turn remains bounded."
methodZh: "推理缓存限制单次尝试的长度。模型先总结进展，再丢弃原始轨迹。下一轮只需读取原题和缓存摘要，就可以验证上轮结论，或换一条思路继续尝试。\n\n训练时，从同一份摘要出发生成多次尝试，按最终答案是否正确计算这一轮各次尝试的相对奖励。模型由此学习如何利用摘要解题，不必把奖励沿所有轮次一路回传。\n\n回放缓冲区保存“问题—摘要”对，让后续训练直接从解题中途开始。测试时，增加计算预算就能多做几轮短推理，而每轮需要读取的上下文长度仍有上限。"
methodSource: "https://arxiv.org/pdf/2602.03773v2#page=5"
resultsEn: "A 4B model trained with a 16k-token budget improves on HMMT 2025 from 40% to nearly 70% when given about 512k test-time tokens, extrapolating more than an order of magnitude beyond training."
resultsZh: "一个使用 16k token 预算训练的 4B 模型，在约 512k 测试时 token 下将 HMMT 2025 成绩从 40% 提升到接近 70%，外推超过一个数量级。"
limitationsEn: "Half-million-token inference remains expensive, summaries can irreversibly omit useful details, and the strongest evidence is on mathematical and scientific reasoning with outcome checks."
limitationsZh: "五十万 token 级推理仍然昂贵，摘要可能不可逆地遗漏关键信息，且最强证据集中于有结果检查的数学与科学推理。"
whyReadEn: "It offers a concrete memory mechanism for converting more test-time tokens into continued progress rather than a longer, increasingly redundant transcript."
whyReadZh: "它提供了具体记忆机制，把更多测试时 token 转化为持续进展，而非越来越冗长的原始记录。"
feedbackSource: "Outcome rewards after iterative summary-conditioned reasoning"
updatedObject: "The compact reasoning cache and the policy that consumes it"
updateMechanism: "Alternating generation and summarization, trained with short-horizon RL"
successSignal: "Accuracy keeps rising at inference budgets far beyond the training horizon"
loopSummaryEn: "Reason for a bounded span → summarize progress → discard raw history → continue from the cache → verify the outcome."
loopSummaryZh: "有界推理一段 → 总结进展 → 丢弃原始历史 → 从缓存继续 → 验证结果。"
---

Evidence note: the later arXiv/PMLR version, renamed “Continual Improvement Over Long Horizons via Short-Horizon RL,” and the official code were checked; the workshop title is retained.

证据说明：已核对后续改名为“Continual Improvement Over Long Horizons via Short-Horizon RL”的 arXiv/PMLR 版本与官方代码；本站保留工作坊标题。
