---
title: "AUTOHARNESS: IMPROVING LLM AGENTS BY AUTOMATICALLY SYNTHESIZING A CODE HARNESS"
titleZh: "AUTOHARNESS：通过自动合成代码执行框架改进大模型智能体"
authors: ["Xinghua Lou", "Miguel Lázaro-Gredilla", "Antoine Dedieu", "Carter Wendelken", "Wolfgang Lehrach", "Kevin P. Murphy"]
presentation: "poster"
year: 2026
sourceIndex: 68
sourcePage: "https://recursive-workshop.github.io/papers.html"
sources: [{"kind":"openreview","url":"https://openreview.net/forum?id=g9rEYVNn5T"},{"kind":"arxiv","url":"https://arxiv.org/abs/2603.03329"}]
themes: ["agents-tools-code-evolution", "verification-evaluation-safety", "test-time-learning-inference-scaling"]
keywords: ["code harness", "illegal actions", "agent scaffolding", "environment feedback", "policy synthesis"]
difficulty: "intermediate"
prerequisites: ["LLM agents", "code generation", "environment interfaces", "program testing"]
readingPaths: []
relatedPapers: ["ace-code-evolution", "simple-code-evolution-baselines", "code-agent-reward-hacking"]
readNext: ["code-agent-reward-hacking", "simple-code-evolution-baselines"]
featured: false
evidenceStatus: "abstract-checked"
checkedSections: ["method"]
verifiedAt: "2026-12-22"
evidenceSources: ["https://openreview.net/pdf?id=g9rEYVNn5T", "https://arxiv.org/abs/2603.03329"]
summaryEn: "AutoHarness has an LLM write and iteratively refine deterministic code around itself to translate state into legal actions. In the extreme, the synthesized code becomes the whole policy and removes the LLM from decision-time execution."
summaryZh: "AutoHarness 让大模型为自己编写并迭代修正确定性代码框架，把环境状态转换为合法动作。极端情况下，合成代码会成为完整策略，决策时不再调用大模型。"
problemEn: "Agents frequently propose actions prohibited by their environment; manually written wrappers are effective but require domain engineering and may not scale across many games."
problemZh: "智能体经常提出环境明确禁止的动作；人工编写封装虽有效，却需要领域工程，难以扩展到大量游戏。"
methodEn: "The language model writes two game-specific functions: one proposes an action from the current observation and the other predicts whether a move is legal. Running the code in the environment yields actual legality decisions and any game reward.\n\nCandidate programs form a tree. Thompson sampling uses their legal-move rates to select a branch for revision. If the checker approved an illegal move, the model revises both functions; if it caught the error, only the proposer needs work.\n\nThe authors test three divisions of labor at play time. Code can shortlist moves for the model to rank, reject a model-proposed move and request another, or choose moves itself. In the last case, playing requires no further language-model calls."
methodZh: "语言模型先为每个游戏编写两个函数：一个根据当前观察提出动作，另一个判断动作是否合法。实际运行后，环境返回真正的合法性判定以及可能获得的游戏奖励。\n\n不同版本的程序组成一棵树。系统根据各版本的合法动作比例，用汤普森采样选择要修改的分支。如果检查函数误放了非法动作，两个函数一起改；如果检查函数已发现问题，就只改动作生成函数。\n\n对局时比较三种分工：代码先筛出动作供模型排序；模型先提议，代码驳回非法动作并要求重试；或由代码直接决定下一步。最后一种把完整策略写进程序，对局时无需再调用语言模型。"
methodSource: "https://arxiv.org/pdf/2603.03329v1#page=2"
resultsEn: "The harness eliminates illegal moves across 145 one- and two-player TextArena games. Gemini-2.5-Flash with a harness beats larger models, while full code policies exceed Gemini-2.5-Pro and GPT-5.2-High average reward on 16 single-player games."
resultsZh: "该 harness 在 145 个单人和双人 TextArena 游戏中消除非法动作。配备 harness 的 Gemini-2.5-Flash 超过更大模型，完整代码策略还在 16 个单人游戏中超过 Gemini-2.5-Pro 与 GPT-5.2-High 的平均奖励。"
limitationsEn: "Game rules provide clear feedback unlike open-world tools. Generated wrappers can contain security bugs or overconstrain valid behavior, and eliminating illegal actions does not guarantee strategic quality."
limitationsZh: "游戏规则提供清晰反馈，而开放世界工具未必如此；生成封装可能含安全漏洞或过度约束合法行为，消除非法动作也不保证策略质量。"
whyReadEn: "It shows a practical route from probabilistic reasoning to durable deterministic capability: make the model compile recurring lessons into code."
whyReadZh: "它展示了从概率推理到持久确定性能力的实际路径：让模型把反复出现的经验编译成代码。"
feedbackSource: "Environment legality errors and game rewards from executing candidate harnesses"
updatedObject: "The deterministic code harness or complete code policy"
updateMechanism: "Iterative code synthesis, execution, and refinement from environment feedback"
successSignal: "Zero illegal actions and higher game reward at lower decision-time cost"
loopSummaryEn: "Generate harness code → execute in the game → observe invalid actions and reward → patch the harness → repeat."
loopSummaryZh: "生成 harness 代码 → 在游戏中执行 → 观察非法动作与奖励 → 修补 harness → 重复。"
---

Evidence note: the workshop paper and current arXiv abstract were checked; the original workshop-title capitalization is retained.

证据说明：已核对工作坊论文与当前 arXiv 摘要；本站保留工作坊标题原始大小写。
