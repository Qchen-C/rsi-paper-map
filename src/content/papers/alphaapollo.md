---
title: "AlphaApollo: A System for Deep Agentic Reasoning"
titleZh: "AlphaApollo：深度智能体推理系统"
authors: ["Zhanke Zhou", "Chentao Cao", "Xiao Feng", "Xuan Li", "Zongze Li", "Xiangyu Lu", "Jiangchao Yao", "Weikai Huang", "Tian Cheng", "Jianghangfan Zhang", "Tangyu Jiang", "Linrui Xu", "Yiming Zheng", "Brando Miranda", "Tongliang Liu", "Sanmi Koyejo", "Masashi Sugiyama", "Bo Han"]
presentation: "poster"
year: 2026
sourceIndex: 65
sourcePage: "https://recursive-workshop.github.io/papers.html"
sources: [{"kind":"openreview","url":"https://openreview.net/forum?id=UcIFJPXqrB"},{"kind":"arxiv","url":"https://arxiv.org/abs/2510.06261"},{"kind":"project","url":"https://alphaapollo.org/"}]
themes: ["agents-tools-code-evolution", "test-time-learning-inference-scaling", "verification-evaluation-safety"]
keywords: ["agentic reasoning", "tool use", "multi-turn RL", "agentic evolution", "long-horizon memory"]
difficulty: "advanced"
prerequisites: ["tool-using agents", "reinforcement learning", "multi-agent systems", "verifier-guided search"]
readingPaths: []
relatedPapers: ["verltool", "agent0", "reasoning-as-gradient"]
readNext: ["verltool", "agent0"]
featured: false
evidenceStatus: "abstract-checked"
checkedSections: ["method"]
verifiedAt: "2026-12-22"
evidenceSources: ["https://openreview.net/pdf?id=UcIFJPXqrB", "https://arxiv.org/abs/2510.06261", "https://alphaapollo.org/"]
summaryEn: "AlphaApollo combines structured model–tool interaction, turn-level reinforcement learning, and a multi-round propose–judge–update loop with verification and long-horizon memory. It turns one foundation model into a configurable agentic ecosystem."
summaryZh: "AlphaApollo 将结构化模型—工具交互、轮次级强化学习，以及带验证与长程记忆的多轮“提出—评审—更新”闭环结合，把单一基础模型扩展成可配置智能体生态。"
problemEn: "Single-pass models have limited capacity for long-horizon problems, while naive test-time refinement can drift without trustworthy tools, memory, and credit assignment across turns."
problemZh: "单次生成模型处理长程问题的能力有限，而朴素测试时修正如果缺少可信工具、记忆与跨轮信用分配，容易漂移。"
methodEn: "Each turn separates what the solver writes from what a tool returns. Both appear in the next prompt, but only model-generated tokens enter the training objective. In turn-level GRPO, final rewards are compared across attempts at the same problem to weight those tokens.\n\nAt test time a solver produces a trajectory and an abstractor condenses it into a candidate solution. An evaluator checks deterministic tasks by execution, or pools several critiques by majority vote for open-ended tasks. A summarizer removes redundant feedback.\n\nMemory stores each candidate together with its judgment. Retrieval prioritizes correct solutions and, among those, shorter ones. The next attempt receives selected examples and diagnoses, including contributions from parallel solvers, without needing to replay the entire history."
methodZh: "每轮都把求解器写出的内容和工具返回值分开。两者都进入下一轮上下文，但训练只计算模型生成部分的损失。以轮次级 GRPO 为例，同一问题下多次尝试的最终得分决定这些词元在更新中的权重。\n\n测试时，求解器先跑出完整轨迹，提炼器压缩成候选解。评估器对可确定判分的任务检查执行结果，对开放题则汇集多份批评并多数表决。总结器再去掉重复意见。\n\n长期记忆把候选解和评语配对存储。检索优先选正确解，正确解中又偏向较短的方案。下一轮能直接参考精选的解法和诊断，包括并行求解器的发现，不必重读全部历史。"
methodSource: "https://arxiv.org/pdf/2510.06261v2#page=2"
resultsEn: "Across seven math benchmarks, tool-call success exceeds 85%. Multi-turn RL raises Avg@32 from 1.07% to 9.64% for Qwen2.5-1.5B and from 8.77% to 20.35% for 7B; evolution further improves multiple scales."
resultsZh: "在七个数学基准上，工具调用成功率超过 85%。多轮 RL 将 Qwen2.5-1.5B 的 Avg@32 从 1.07% 提到 9.64%，7B 从 8.77% 提到 20.35%；演化阶段又提升多个规模。"
limitationsEn: "The system is complex and expensive, and the strongest results center on verifiable mathematics. Tool success and benchmark gains do not by themselves establish reliability in open-ended or high-stakes deployments."
limitationsZh: "系统复杂且昂贵，最强结果集中在可验证数学；工具调用成功与基准提升本身不能证明开放式或高风险部署中的可靠性。"
whyReadEn: "It is a broad reference architecture showing how reasoning, learning, evolution, verification, tools, and memory can fit into one RSI stack."
whyReadZh: "它是一套覆盖面广的参考架构，展示推理、学习、演化、验证、工具与记忆如何组成统一 RSI 技术栈。"
feedbackSource: "Tool responses, verifier judgments, and benchmark outcomes across turns and rounds"
updatedObject: "The tool-use policy, candidate solution, and long-horizon memory"
updateMechanism: "Turn-level RL plus multi-round propose–judge–update evolution"
successSignal: "Reliable tool use and improving verified solution accuracy"
loopSummaryEn: "Reason and call tools → learn from turn feedback → propose a solution → verify and judge → update with memory."
loopSummaryZh: "推理并调用工具 → 从轮次反馈学习 → 提出解答 → 验证评审 → 结合记忆更新。"
---

Evidence note: the published workshop paper, arXiv record, and official project page were checked.

证据说明：已核对正式工作坊论文、arXiv 记录与官方项目页。
