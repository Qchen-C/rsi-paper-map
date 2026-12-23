---
title: "Unrolled Policy Iteration for Tiny Recursive Models"
titleZh: "面向微型递归模型的展开策略迭代"
authors: ["Bahram Behzadian", "Brett Daley", "Gopeshh Subbaraj", "Houssam Nassif"]
presentation: "poster"
year: 2026
sourceIndex: 54
sourcePage: "https://recursive-workshop.github.io/papers.html"
sources: [{"kind":"openreview","url":"https://openreview.net/forum?id=rIzREKws05"}]
themes: ["recursive-models-architectures", "foundations-recursive-computation", "verification-evaluation-safety"]
keywords: ["tiny recursive models", "policy iteration", "internal evaluator", "contraction", "checker feedback"]
difficulty: "advanced"
prerequisites: ["Markov decision processes", "policy iteration", "Bellman operators", "recurrent networks"]
readingPaths: []
relatedPapers: ["tiny-autoregressive-recursive-models", "growing-to-looping", "world-action-verifier"]
readNext: ["tiny-autoregressive-recursive-models", "growing-to-looping"]
featured: false
evidenceStatus: "abstract-checked"
checkedSections: ["method"]
verifiedAt: "2026-12-22"
evidenceSources: ["https://openreview.net/pdf?id=rIzREKws05"]
summaryEn: "This work formalizes plan-editing Tiny Recursive Models as approximate policy iteration with a compute-truncated internal evaluator. It identifies contraction strength and unroll depth as practical controls for stable test-time scaling."
summaryZh: "该工作把计划编辑式微型递归模型形式化为带计算截断内部评估器的近似策略迭代，并指出收缩强度与展开深度是稳定扩展测试时计算的关键旋钮。"
problemEn: "A recursively unrolled evaluator is approximate and finite, so increasing test-time depth beyond training can amplify value errors and destabilize policy improvement."
problemZh: "递归展开的评估器既近似又有限，因此测试时深度超过训练设置后，价值误差可能被放大并破坏策略改进稳定性。"
methodEn: "The state pairs a fixed puzzle with the current candidate plan; an action edits that plan. Before each edit, a recurrent evaluator runs for n steps and produces a latent state shared by the value estimate and edit policy.\n\nA constraint checker supplies rewards rather than worked solutions. The model fits values to multi-step returns and uses estimated advantages to propose a new edit policy, mixing it into the old policy with weight α. The implementation distills the mixture into one network. The improvement bound covers the explicit mixture, not the distilled policy.\n\nUnder latent contraction, the error bound separates a Bellman residual from truncation bias that shrinks geometrically with n. With statewise-centered advantages, α scales the evaluation error in the improvement bound. Sudoku tests vary inference depth relative to training."
methodZh: "把固定题目与当前候选方案合为状态，一次动作就是一次编辑。每次编辑前，内部评估器先递归运行 n 步，得到供价值估计和编辑策略共用的隐状态。\n\n约束检查器只给奖励，不提供解题示范。模型以多步回报拟合价值，用估计的优势提出候选编辑策略，再按权重 α 将它混入旧策略。实现时再将混合策略蒸馏为单个网络。改进界适用于显式混合策略，不涵盖蒸馏误差。\n\n若隐状态更新具有收缩性，误差界可拆成贝尔曼残差和随 n 几何衰减的截断偏差。逐状态将优势中心化后，改进界中的评估误差还要乘以 α。数独实验检验推理深度不同于训练深度时的稳定性。"
methodSource: "https://openreview.net/pdf?id=rIzREKws05#page=3"
resultsEn: "Checker-only experiments on 4×4 and 9×9 Sudoku demonstrate feasibility and show that latent contraction and projection influence stability when evaluation depth differs from training depth."
resultsZh: "仅使用检查器反馈的 4×4 与 9×9 数独实验验证了可行性，并显示当评估深度偏离训练深度时，潜在收缩与投影会影响稳定性。"
limitationsEn: "The guarantees require a contraction assumption that may be hard to enforce in richer models. Sudoku has exact verifiers and a compact state space, unlike many open-ended reasoning tasks."
limitationsZh: "理论保证依赖在更复杂模型中可能难以满足的收缩假设；数独拥有精确验证器和紧凑状态空间，与开放式推理任务差异明显。"
whyReadEn: "It explains when adding more recursive compute should help rather than silently magnify an evaluator's mistakes."
whyReadZh: "它解释了增加递归计算何时会带来帮助，而不是悄悄放大内部评估器的错误。"
feedbackSource: "Sudoku constraint-checker rewards and truncated internal value estimates"
updatedObject: "The plan-editing policy and recurrent evaluator"
updateMechanism: "Conservative approximate policy iteration with finite unrolling"
successSignal: "Higher constraint satisfaction with stable behavior under depth mismatch"
loopSummaryEn: "Evaluate a plan for n recurrent steps → estimate advantage → conservatively edit the plan → check constraints → repeat."
loopSummaryZh: "递归评估计划 n 步 → 估计优势 → 保守编辑计划 → 检查约束 → 重复。"
---

Evidence note: the workshop paper and author poster were checked.

证据说明：已核对工作坊论文与作者海报。
