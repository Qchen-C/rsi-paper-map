---
title: "VerlTool: Towards Holistic Agentic Reinforcement Learning with Tool Use"
titleZh: "VerlTool：迈向统一的工具使用智能体强化学习"
authors: ["Dongfu Jiang", "Yi Lu", "Zhuofeng Li", "Zhiheng Lyu", "Ping Nie", "Haozhe Wang", "Alex Su", "Hui Chen", "Kai Zou", "Chao Du", "Tianyu Pang", "Wenhu Chen"]
presentation: "poster"
year: 2026
sourceIndex: 33
sourcePage: "https://recursive-workshop.github.io/papers.html"
sources: [{"kind":"openreview","url":"https://openreview.net/forum?id=l5QPYxMEaH"},{"kind":"arxiv","url":"https://arxiv.org/abs/2509.01055"},{"kind":"code","url":"https://github.com/TIGER-AI-Lab/verl-tool"}]
themes: ["agents-tools-code-evolution", "test-time-learning-inference-scaling", "verification-evaluation-safety"]
keywords: ["agentic reinforcement learning", "tool use", "asynchronous rollout", "VeRL", "multimodal agents"]
difficulty: "advanced"
prerequisites: ["reinforcement learning with verifiable rewards", "multi-turn agents", "tool APIs", "distributed rollouts"]
readingPaths: []
relatedPapers: ["agent0", "agent0-vl", "posttrainbench"]
readNext: ["agent0", "agent0-vl"]
featured: false
evidenceStatus: "abstract-checked"
checkedSections: ["method"]
verifiedAt: "2026-12-22"
evidenceSources: ["https://arxiv.org/abs/2509.01055", "https://github.com/TIGER-AI-Lab/verl-tool"]
summaryEn: "VerlTool is a unified training framework for reinforcement-learning agents that interact with tools over multiple turns. It standardizes tool APIs, multimodal observations, stateful trajectories, and asynchronous rollout execution on top of VeRL."
summaryZh: "VerlTool 是面向多轮工具交互强化学习智能体的统一训练框架，在 VeRL 之上标准化工具 API、多模态观察、状态轨迹与异步 rollout 执行。"
problemEn: "Agentic RL projects often build separate task-specific stacks, leading to duplicated engineering, synchronous tool bottlenecks, and algorithms that are difficult to compare across domains."
problemZh: "智能体 RL 项目常为每个任务单独搭建系统，造成重复工程、同步工具执行瓶颈，以及难以跨领域比较算法。"
methodEn: "VerlTool separates the policy running in VeRL from a tool server. When generation reaches a tool-call boundary, a plugin parses the request, loads the state of that trajectory and returns an observation plus flags for validity and termination.\n\nEach trajectory can call its tool immediately and resume after the result arrives. Other trajectories keep generating while a slow search or query runs, instead of waiting for a whole batch to finish the same turn.\n\nActions and observations are tokenized separately so joining them does not change the model’s sampled tokens. During GRPO training, observations remain in context but are masked out of the loss: only the model’s own actions receive policy updates."
methodZh: "VerlTool 将 VeRL 中的策略与工具服务器分开。模型生成到工具调用边界时，插件解析请求、载入该轨迹独有的环境状态，并返回观测结果、调用是否有效及是否终止的标记。\n\n每条轨迹一旦发出请求就能调用工具，拿到结果便继续生成。某次搜索或查询耗时较长时，其他轨迹仍可推进，不必等整批样本都完成同一轮交互。\n\n模型动作与工具观测分开分词再拼接，避免改动已采样的词元。用 GRPO 训练时，观测仍留在上下文中供后续决策参考，但不计入损失，只有模型自己生成的动作参与策略更新。"
methodSource: "https://arxiv.org/pdf/2509.01055v3#page=4"
resultsEn: "The abstract reports nearly twofold rollout speedup and competitive results across six domains: mathematics, knowledge QA, SQL, visual reasoning, web search, and software engineering."
resultsZh: "摘要报告 rollout 速度接近提升 2 倍，并在数学、知识问答、SQL、视觉推理、网页搜索与软件工程六个领域取得有竞争力结果。"
limitationsEn: "A framework's benchmark parity does not prove that one RL algorithm transfers equally well across tools. Distributed asynchronous execution adds reproducibility, resource-isolation, and stale-policy concerns."
limitationsZh: "框架达到基准相当水平，并不证明同一 RL 算法能同样迁移到所有工具；分布式异步执行还带来复现、资源隔离与策略陈旧问题。"
whyReadEn: "It is infrastructure for studying recursive tool agents at scale, not merely another task-specific agent recipe."
whyReadZh: "它是规模化研究递归工具智能体的基础设施，而不只是又一个任务专用配方。"
feedbackSource: "Verifiable environment rewards and observations returned by external tools"
updatedObject: "The multi-turn tool-using agent policy"
updateMechanism: "Agentic RL over asynchronously executed, standardized tool trajectories"
successSignal: "Competitive task performance with higher rollout throughput and easier tool integration"
loopSummaryEn: "Sample a task → call tools across multiple turns → collect verifiable outcomes → update the policy → asynchronously launch new trajectories."
loopSummaryZh: "采样任务 → 多轮调用工具 → 收集可验证结果 → 更新策略 → 异步启动新轨迹。"
---

Evidence note: the arXiv abstract, public paper, and official repository were checked.

证据说明：已核对 arXiv 摘要、公开论文与官方仓库。
