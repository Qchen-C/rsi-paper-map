---
title: "Emergent temporal abstractions in autoregressive models enable hierarchical reinforcement learning"
titleZh: "自回归模型中涌现的时间抽象实现分层强化学习"
authors: ["Seijin Kobayashi", "Yanick Schimpf", "Maximilian Schlegel", "Angelika Steger", "Maciej Wolczyk", "Johannes von Oswald", "Nino Scherrer", "Kaitlin Maile", "Guillaume Lajoie", "Blake A. Richards", "Rif A. Saurous", "James Manyika", "Blaise Agüera y Arcas", "Alexander Meulemans", "João Sacramento"]
presentation: "poster"
year: 2026
sourceIndex: 91
sourcePage: "https://recursive-workshop.github.io/papers.html"
sources: [{"kind":"openreview","url":"https://openreview.net/forum?id=5UbKomO77O"},{"kind":"arxiv","url":"https://arxiv.org/abs/2512.20605"}]
themes: ["recursive-models-architectures", "embodied-multimodal-intelligence", "foundations-recursive-computation"]
keywords: ["temporal abstraction", "hierarchical reinforcement learning", "internal RL", "latent actions", "autoregressive models"]
difficulty: "advanced"
prerequisites: ["autoregressive models", "hierarchical reinforcement learning", "residual streams", "sparse-reward exploration"]
readingPaths: []
relatedPapers: ["generative-recursive-reasoning", "unrolled-policy-iteration", "self-directed-robot-learning"]
readNext: ["unrolled-policy-iteration", "generative-recursive-reasoning"]
featured: false
evidenceStatus: "abstract-checked"
checkedSections: ["method"]
verifiedAt: "2026-12-22"
evidenceSources: ["https://openreview.net/pdf?id=5UbKomO77O", "https://arxiv.org/abs/2512.20605"]
summaryEn: "A higher-order sequence model learns latent controllers that steer a base autoregressive model's residual activations over many steps. Reinforcing these internal actions yields temporal abstractions with learned stopping rules."
summaryZh: "一个高阶序列模型学习潜在控制器，在多步范围内操纵基础自回归模型的残差激活；强化这些内部动作会形成带学习终止条件的时间抽象。"
problemEn: "Token-by-token or primitive-action exploration is inefficient under sparse rewards because useful behavior may require coordinated decisions over long horizons."
problemZh: "在稀疏奖励下，逐 token 或逐原始动作探索效率很低，因为有用行为往往需要跨长时程协调多个决策。"
methodEn: "After pretraining an autoregressive action model, the authors freeze it. A noncausal encoder reads the full sequence of internal activations during training and learns compact controller codes without labels marking the start and end of subgoals.\n\nA decoder maps each code to a controller that modifies the base model’s intermediate activations. The same code steers successive actions until a learned switch signals that a new controller is needed.\n\nFor reinforcement learning, a policy using only past and current activations replaces the encoder. Rewards accumulate while a code is active. Only the policy choosing codes is trained, so it assigns credit to a sequence of actions rather than each move separately."
methodZh: "自回归动作模型预训练完成后，作者冻结其参数。训练时，非因果编码器可以查看整段内部激活序列，在没有子目标起止标注的情况下学出紧凑的控制器编码。\n\n解码器将编码映射成控制器，改变底座模型的中间层激活。同一个编码持续引导多个动作，直到学得的切换模块发出更换控制器的信号。\n\n进入强化学习阶段，只能看到过去与当前激活的策略取代原编码器。系统累加一个编码生效期间的奖励，仅更新负责选编码的策略，从而把一段连续行为当成一个决策来分配功劳。"
methodSource: "https://arxiv.org/pdf/2512.20605v2#page=5"
resultsEn: "On hierarchical grid-world and MuJoCo tasks, learned controllers compose into long-timescale behaviors and enable sparse-reward learning where standard RL fine-tuning fails."
resultsZh: "在分层网格世界与 MuJoCo 任务上，学习到的控制器可组合成长时间尺度行为，并能在标准强化微调失败的稀疏奖励场景中完成学习。"
limitationsEn: "Evidence comes from controlled embodied tasks rather than language-scale agents. The approach introduces an extra model and assumes access to internal activations, which limits black-box applicability."
limitationsZh: "证据来自受控具身任务而非语言规模智能体；方法增加一个额外模型并要求访问内部激活，因此不适用于纯黑盒模型。"
whyReadEn: "It offers a mechanistic path from autoregressive pretraining to options-like behavior, moving self-improvement from output tokens into the model's internal action space."
whyReadZh: "它给出了从自回归预训练通向类似 options 行为的机制路径，把自我改进从输出 token 推进到模型内部动作空间。"
feedbackSource: "Sparse environmental rewards assigned to sequences produced by latent controllers"
updatedObject: "A higher-order policy over residual-stream controllers and termination conditions"
updateMechanism: "Reinforcement learning directly over temporally extended internal actions"
successSignal: "Efficient exploration and task completion through reusable long-timescale behaviors"
loopSummaryEn: "Select an internal controller → execute a behavior chunk → stop at a learned boundary → observe reward → reinforce useful abstractions."
loopSummaryZh: "选择内部控制器 → 执行行为片段 → 在学习边界终止 → 观察奖励 → 强化有用抽象。"
---

Evidence note: the accepted workshop paper and current arXiv record were checked.

证据说明：已核对接收的工作坊论文与当前 arXiv 记录。
