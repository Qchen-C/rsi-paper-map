---
title: "GASP: Guided Asymmetric Self-Play For Coding LLMs"
titleZh: "GASP：面向编程大模型的引导式非对称自博弈"
authors: ["Swadesh Jana", "Cansu Sancaktar", "Tomáš Daniš", "Georg Martius", "Antonio Orvieto", "Pavel Kolev"]
presentation: "spotlight"
year: 2026
sourceIndex: 24
sourcePage: "https://recursive-workshop.github.io/papers.html"
sources: [{"kind":"openreview","url":"https://openreview.net/forum?id=NYrOkAfDkP"},{"kind":"arxiv","url":"https://arxiv.org/abs/2603.15957"},{"kind":"project","url":"https://github.com/Swadesh13/GASP-project"}]
themes: ["self-play-synthetic-data-curriculum", "agents-tools-code-evolution", "test-time-learning-inference-scaling"]
keywords: ["asymmetric self-play", "coding LLMs", "goalpost questions", "curriculum learning", "LiveCodeBench"]
difficulty: "advanced"
prerequisites: ["asymmetric self-play", "code generation", "curriculum learning", "pass@k evaluation"]
readingPaths: []
relatedPapers: ["anchored-self-play-code-repair", "ace-code-evolution", "interestingness-compression-progress"]
readNext: ["anchored-self-play-code-repair", "ace-code-evolution"]
featured: true
evidenceStatus: "abstract-checked"
checkedSections: ["method"]
verifiedAt: "2026-12-22"
evidenceSources: ["https://arxiv.org/abs/2603.15957", "https://openreview.net/pdf?id=ChWC0E93lF"]
summaryEn: "GASP grounds asymmetric self-play in difficult real coding questions. A teacher first generates an easier variant of a hard goalpost, then progressively generates harder variants so the student's curriculum moves toward a meaningful target."
summaryZh: "GASP 用困难的真实编程题为非对称自博弈提供锚点。教师先为一个难目标题生成更容易的变体，再逐渐生成更难的变体，使学生的课程朝有意义的目标推进。"
problemEn: "A self-play teacher can generate questions at the edge of a student's ability, but hardness alone does not guarantee that the questions are informative or connected to real capabilities. Goal-agnostic curricula may wander."
problemZh: "自博弈教师可以在学生能力边界生成问题，但“困难”本身并不保证问题有信息量或对应真实能力；没有目标的课程可能随意漂移。"
methodEn: "GASP selects real programming problems that remain unsolved in 100 attempts at each of several training checkpoints. The teacher uses these problems as targets so the student can practice intermediate skills rather than repeatedly fail on the original tasks.\n\nThe teacher simplifies a target by changing the input–output format or the underlying rule. It keeps a stepping stone if the student solves 30–70% of attempts. Shown only that simpler problem, the teacher then makes a harder variant targeting a 10–50% pass rate.\n\nThe system filters invalid and near-duplicate tasks. Student pass rates reward the teacher for proposing appropriate difficulty; executable pass/fail checks train the student on both levels. As the student improves, different tasks qualify."
methodZh: "GASP 从真实编程题中筛出一批目标：模型在多个训练检查点上各尝试 100 次仍未解出。这些题为教师指明方向，避免让学生直接在反复失败中摸索。\n\n教师先简化输入输出形式或算法规则，只保留学生多次尝试后通过率为 30%～70% 的过渡题。接着隐藏原题，让教师只看过渡题来提高难度，筛出通过率为 10%～50% 的进阶题。\n\n系统过滤无效和近重复题目。学生通过率决定教师出题难度是否合适，执行测试的成败则用于训练学生解两级题。学生进步后，能进入这些区间的题也随之变化。"
methodSource: "https://arxiv.org/pdf/2603.15957v1#page=3"
resultsEn: "The abstract reports a 2.5% pass@20 improvement on LiveCodeBench over unguided asymmetric self-play. The constructed curriculum also solves hard goalpost questions that all evaluated baselines fail to reach."
resultsZh: "摘要报告其在 LiveCodeBench 上相对无引导非对称自博弈的 pass@20 提升 2.5%；构造的课程还解决了所有评测基线都无法触及的困难目标题。"
limitationsEn: "GASP still needs a pool of real goalpost questions and a way to identify which ones represent useful exploration challenges. Poor anchors can narrow the curriculum toward benchmark-specific skills."
limitationsZh: "GASP 仍需要真实目标题池，并需判断哪些题能代表有价值的探索挑战；不佳的锚点可能把课程收窄到特定基准技能。"
whyReadEn: "It operationalizes the difference between merely difficult synthetic data and difficult data that points toward a desired capability."
whyReadZh: "它把“只是困难的合成数据”与“指向目标能力的困难数据”之间的差异变成了可操作机制。"
feedbackSource: "Student success on generated stepping stones and distance to real hard goalpost questions"
updatedObject: "The teacher's generated coding curriculum and the student coding policy"
updateMechanism: "Alternating easier and harder variants conditioned on a real-data goalpost"
successSignal: "Higher LiveCodeBench pass@20 and eventual success on previously unreachable goalposts"
loopSummaryEn: "Choose a hard real goalpost → generate an easier bridge → train the student → increase difficulty toward the goalpost → reassess the frontier → repeat."
loopSummaryZh: "选择真实困难目标题 → 生成较易桥接题 → 训练学生 → 朝目标提高难度 → 重新评估能力边界 → 重复。"
---

Evidence note: the arXiv abstract, public workshop paper, and official project repository were checked.

证据说明：已核对 arXiv 摘要、公开工作坊论文与官方项目仓库。
