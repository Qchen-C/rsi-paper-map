---
title: "Theory-Driven Modeling and LLM-Guided Evolution for Power System Scheduling"
titleZh: "面向电力系统调度的理论驱动建模与大模型引导演化"
authors: ["Wushuaijun Zhang", "Yikun Zong", "Yishuang Yue", "Kun Yuan"]
presentation: "poster"
year: 2026
sourceIndex: 51
sourcePage: "https://recursive-workshop.github.io/papers.html"
sources: [{"kind":"openreview","url":"https://openreview.net/forum?id=djdSNvWpJ7"}]
themes: ["scientific-discovery-applications", "agents-tools-code-evolution", "verification-evaluation-safety"]
keywords: ["power systems", "unit commitment", "economic dispatch", "mixed-integer programming", "LLM-guided evolution"]
difficulty: "advanced"
prerequisites: ["mixed-integer programming", "unit commitment", "evolutionary optimization", "warm starts"]
readingPaths: []
relatedPapers: ["llm-fe", "scaling-law-discovery", "simple-code-evolution-baselines"]
readNext: ["llm-fe", "simple-code-evolution-baselines"]
featured: false
evidenceStatus: "abstract-checked"
checkedSections: ["method"]
verifiedAt: "2026-12-22"
evidenceSources: ["https://openreview.net/pdf?id=djdSNvWpJ7"]
summaryEn: "This work applies recursive LLM-guided evolution to warm-start design for unit-commitment and economic-dispatch optimization. The system critiques failures, evolves interpretable scoring functions, and tunes solver hyperparameters from fitness feedback."
summaryZh: "该工作把大模型引导的递归演化用于机组组合与经济调度的热启动设计。系统根据适应度反馈诊断失败、演化可解释评分函数，并自动调整求解器超参数。"
problemEn: "Large power-system mixed-integer programs depend heavily on variable selection and warm-start configuration, but expert heuristics transfer poorly and learned alternatives can be expensive to retrain."
problemZh: "大规模电力系统混合整数规划高度依赖变量选择与热启动配置，但专家启发式迁移性有限，学习式方案重新训练又很昂贵。"
methodEn: "The authors simplify the unit commitment and economic dispatch model, then solve its linear relaxation. A candidate heuristic ranks discrete variables using signals such as reduced cost and specifies what fraction to fix.\n\nFixing selected variables yields a smaller scheduling problem. A feasible solution supplies an initial cost bound for the full solver, which can then prune branches without treating those preliminary choices as final commitments.\n\nThe search prioritizes reaching the required optimality gap before rewarding speed. An LLM reviews feasibility, gap and runtime, revises the ranking formula and fixing parameters, and retains revisions that perform at least as well as their parents."
methodZh: "作者先化简机组组合与经济调度模型，再求解其线性松弛问题。每套候选启发式规则都要根据约化成本等信息给离散变量排序，并决定预先固定多大比例的变量。\n\n固定部分变量后，先求解规模较小的调度子问题。把可行解交给完整模型作为初始成本上界，求解器就能提前剪枝，又不必把初选的开关状态当作最终决定。\n\n评价时先看最优性间隙是否达标，再比较速度。大模型根据可行性、间隙和耗时诊断问题，修改评分公式、固定阈值与比例；只有表现不差于父代的改动才会保留。"
methodSource: "https://openreview.net/pdf/be67c5be8bf7a63bef4a8f8ca5e7740501318e0b.pdf#page=4"
resultsEn: "On realistic UC/ED benchmarks, the paper reports substantial speedups over Gurobi and baseline warm starts while maintaining solution quality. The loop discovers interpretable choices such as log-transformed reduced-cost scores."
resultsZh: "在真实感 UC/ED 基准上，论文报告其相对 Gurobi 与基线热启动获得显著加速，同时维持解质量；闭环还发现了对约化成本做对数变换等可解释评分方式。"
limitationsEn: "Performance depends on benchmark fidelity, solver settings, and operational constraints. A faster warm start does not replace feasibility, contingency, or reliability checks required in real grids."
limitationsZh: "性能依赖基准真实性、求解器设置与运行约束；更快的热启动不能替代真实电网所需的可行性、事故与可靠性检查。"
whyReadEn: "It shows how domain theory can bound an LLM evolution loop so that self-improvement yields inspectable artifacts rather than opaque prompts."
whyReadZh: "它展示了领域理论如何约束大模型演化闭环，使自我改进产出可检查的公式，而非不透明提示。"
feedbackSource: "Mixed-integer solver runtime, objective quality, and feasibility feedback"
updatedObject: "Warm-start scoring functions and solver hyperparameters"
updateMechanism: "LLM diagnosis followed by fitness-guided evolutionary revision"
successSignal: "Faster solution time without degrading schedule feasibility or objective quality"
loopSummaryEn: "Propose a warm start → solve UC/ED → diagnose failures → evolve formulas and parameters → retest."
loopSummaryZh: "提出热启动 → 求解 UC/ED → 诊断失败 → 演化公式与参数 → 重新测试。"
---

Evidence note: the workshop paper was checked.

证据说明：已核对工作坊论文。
