---
title: "SAGE: Self-play Adversarial Games Enhance Large Language Model Reasoning Capabilities"
titleZh: "SAGE：用自博弈对抗游戏增强大语言模型推理能力"
authors: ["Saraswathy Amjith", "Michael Wang", "Jayson Lynch", "Hans Gundlach", "Neil Thompson"]
presentation: "poster"
year: 2026
sourceIndex: 82
sourcePage: "https://recursive-workshop.github.io/papers.html"
sources: [{"kind":"openreview","url":"https://openreview.net/forum?id=b3dPMokQki"}]
themes: ["self-play-synthetic-data-curriculum", "verification-evaluation-safety"]
keywords: ["adversarial self-play", "reasoning", "synthetic problems", "verifiable rewards", "cross-domain transfer"]
difficulty: "intermediate"
prerequisites: ["self-play", "reinforcement learning", "verifiable rewards", "LLM reasoning"]
readingPaths: []
relatedPapers: ["language-self-play", "self-play-adversarial-imitation", "verified-synthetic-data"]
readNext: ["language-self-play", "verified-synthetic-data"]
featured: false
evidenceStatus: "abstract-checked"
checkedSections: ["method"]
verifiedAt: "2026-12-22"
evidenceSources: ["https://openreview.net/pdf?id=b3dPMokQki"]
summaryEn: "SAGE trains two instances of a model in an asymmetric game: a Setter invents and solves problems while an Opponent tries to solve them. Reward concentrates generation near the model's current capability frontier without human-curated examples."
summaryZh: "SAGE 让同一模型的两个实例进行非对称博弈：出题者生成并解答问题，对手尝试独立求解；奖励把生成过程推向模型当前能力边界，无需人工整理样本。"
problemEn: "Reasoning improvement is constrained by a shrinking supply of novel, appropriately difficult training problems, while indiscriminate self-generation produces trivial or unsound data."
problemZh: "推理能力提升受制于新颖且难度合适的训练题越来越稀缺，而无筛选的自生成数据往往过于简单或不可靠。"
methodEn: "The Setter generates both a problem and a proposed answer. The Opponent sees only the problem and solves it independently. In the main setup the Opponent stays frozen, providing a fixed measure of difficulty.\n\nIn Code-Game, both predict the single value printed by a deterministic Python program, which execution reveals. In Math-Game, an external language model judges numerical or symbolic answers. Invalid problems incur a penalty.\n\nOnly a correct Setter facing a wrong Opponent earns a positive reward. Two correct answers earn zero; a wrong Setter is penalized. GRPO compares rewards within each group to favor problems the Setter can solve but its opponent cannot."
methodZh: "出题者同时提交题目和自己的答案，对手只见题目，必须独立作答。主要实验冻结对手参数，让出题者面对一个固定的难度参照。\n\n代码游戏要求双方预测一段确定性 Python 程序打印的唯一值，再实际运行核对。数学游戏则由外部语言模型评判数值或符号答案；无效题目会受到惩罚。\n\n只有出题者答对、对手答错才得正分；双方都对记零分，出题者答错则扣分。GRPO 在同组样本内比较奖励，让出题者更倾向于提出自己能解、对手却解不出的题。"
methodSource: "https://openreview.net/attachment?id=b3dPMokQki&name=pdf#page=3"
resultsEn: "Across Qwen3 and Llama models from 1B to 4B parameters, SAGE reports gains up to 10% on MATH, 8% on MBPP, and 6% on ARC-Challenge, plus transfer between code and mathematics."
resultsZh: "在 1B 到 4B 的 Qwen3 与 Llama 模型上，SAGE 报告在 MATH、MBPP、ARC-Challenge 上最高分别提升 10%、8% 和 6%，并观察到代码与数学之间的迁移。"
limitationsEn: "Math-Game inherits errors and biases from an LLM judge, and the reward can encourage narrow adversarial puzzles rather than broad competence. Results are limited to relatively small models and selected domains."
limitationsZh: "Math-Game 会继承 LLM 裁判的错误与偏差，奖励也可能促使模型生成狭窄的对抗题而非获得广泛能力；实验仅覆盖较小模型与有限领域。"
whyReadEn: "It cleanly separates the value of adversarial pressure from verification alone and turns self-play into a data curriculum for open-ended reasoning."
whyReadZh: "它清楚区分了对抗压力与单纯验证的作用，并把自博弈转化为开放式推理的数据课程。"
feedbackSource: "Execution or judge verification combined with whether a frozen opponent fails"
updatedObject: "The Setter model's problem-generation and reasoning policy"
updateMechanism: "Reinforcement learning in an asymmetric Setter–Opponent game"
successSignal: "Setter solves a generated problem that the Opponent cannot solve"
loopSummaryEn: "Generate and answer a problem → challenge the Opponent → verify both answers → reward frontier problems → update the Setter."
loopSummaryZh: "生成并回答问题 → 挑战对手 → 验证双方答案 → 奖励边界难题 → 更新出题者。"
---

Evidence note: the accepted workshop paper was checked.

证据说明：已核对接收的工作坊论文。
