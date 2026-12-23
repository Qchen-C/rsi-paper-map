---
title: "Self-Evolving Rubrics: Interpretable Instance-Level Criteria for Scalable RL"
titleZh: "自进化评分细则：面向可扩展强化学习的可解释实例级标准"
authors: ["Shuyue Stella Li", "Rui Xin", "Teng Xiao", "Yike Wang", "Rulin Shao", "Zoey Hao", "Melanie Sclar", "Sewoong Oh", "Faeze Brahman", "Pang Wei Koh", "Yulia Tsvetkov"]
presentation: "spotlight"
year: 2026
sourceIndex: 21
sourcePage: "https://recursive-workshop.github.io/papers.html"
sources: [{"kind":"openreview","url":"https://openreview.net/forum?id=aA2PXFH2Cp"},{"kind":"arxiv","url":"https://arxiv.org/abs/2605.03871"}]
themes: ["verification-evaluation-safety", "self-play-synthetic-data-curriculum", "agents-tools-code-evolution"]
keywords: ["rubric generation", "reward modeling", "co-evolution", "policy gradient", "instance-level evaluation"]
difficulty: "advanced"
prerequisites: ["reinforcement learning", "preference modeling", "LLM-as-a-judge", "instruction following"]
readingPaths: []
relatedPapers: ["evopresent", "test-time-self-distillation", "agent0"]
readNext: ["evopresent", "test-time-self-distillation"]
featured: true
evidenceStatus: "abstract-checked"
checkedSections: ["method"]
verifiedAt: "2026-12-22"
evidenceSources: ["https://openreview.net/pdf?id=aA2PXFH2Cp", "https://arxiv.org/abs/2605.03871"]
summaryEn: "The work trains a language model to generate instance-specific rubrics that are useful because they discriminate preferred from dispreferred responses, not merely because they sound plausible. The rubric generator and answer policy can then improve through alternating updates."
summaryZh: "该工作训练语言模型生成实例级评分细则，其价值不在于“听起来合理”，而在于确实能区分更好与更差的回答；评分细则生成器与回答策略随后通过交替更新共同改进。"
problemEn: "Prompted rubrics often state generic virtues without producing reliable preference rankings. External judges, human labels, and fixed scalar reward models also impose cost, dependency, or capability ceilings on open-ended RL."
problemZh: "提示生成的评分细则常只罗列泛化美德，却不能可靠地区分偏好；外部裁判、人类标签与固定标量奖励模型也会给开放式 RL 带来成本、依赖或能力上限。"
methodEn: "For each question, a generator writes several candidate rubrics. A frozen judge applies each rubric to both answers in a preference pair. A useful rubric makes the preferred answer score higher under the same judge.\n\nThe workshop version rewards a correct ordering with a binary signal. The expanded EvoLM version instead combines the score margin with a format check, then uses GRPO to reinforce rubrics that outperform others for that question.\n\nThe answer policy learns from the judge’s rubric-based scores. In alternating training, the policy then supplies fresh comparisons to improve the rubrics: for instance, a newer answer is provisionally preferred over an older one to the same question."
methodZh: "生成器为每道题写出多套评分细则。参数冻结的裁判按同一套细则分别给两份答案打分。若偏好对中更受认可的答案得分更高，说明细则能帮助裁判辨别质量。\n\n研讨会版本用排序是否正确给出二元奖励。扩展版 EvoLM 改用两份答案的分差与格式检查结果，再用 GRPO 强化同一题下相对更有效的细则。\n\n作答策略以裁判按细则给出的分数为奖励。交替训练时，更新后的策略又为细则生成器提供新的对比样本。例如，把同一题的新旧答案配成一对，暂将新版视为较优答案。"
methodSource: "https://arxiv.org/pdf/2605.03871v1#page=3"
resultsEn: "The workshop abstract reports substantial gains over prompted rubrics across nine instruction-following benchmarks. In the expanded EvoLM version, the authors report rubrics that beat GPT-4.1 on RewardBench-2 by 25.7% and a co-trained policy reaching 69.3% average on OLMo3-Adapt."
resultsZh: "工作坊摘要报告该方法在九个指令遵循基准上显著优于提示式评分细则。扩展后的 EvoLM 版本报告：生成细则在 RewardBench-2 上超过 GPT-4.1 25.7%，协同训练策略在 OLMo3-Adapt 上平均达到 69.3%。"
limitationsEn: "The method still relies on a judge to turn rubrics into scores, so judge bias and rubric-level reward hacking remain possible. Temporal preferences assume newer policy outputs are informative contrasts rather than uniformly better answers."
limitationsZh: "该方法仍需裁判把评分细则转成分数，因此裁判偏差与细则层面的奖励投机依然可能存在；时间偏好也假设新策略输出是有信息的对比，而不一定总是更好。"
whyReadEn: "It makes the evaluator itself part of the recursive improvement loop and keeps the reward legible as natural-language criteria."
whyReadZh: "它把评估器本身纳入递归改进闭环，同时让奖励以自然语言标准保持可解释。"
feedbackSource: "Whether generated rubrics let a frozen judge rank response preference pairs correctly"
updatedObject: "The instance-level rubric generator and the response policy"
updateMechanism: "Alternating policy-gradient updates using discriminative rubric rewards and temporal contrast"
successSignal: "More accurate preference discrimination and stronger instruction-following policy performance"
loopSummaryEn: "Generate responses → contrast quality → propose a rubric → test its discriminative power → update the rubric generator → train the policy with rubric rewards → repeat."
loopSummaryZh: "生成回答 → 构造质量对比 → 提出评分细则 → 检验区分能力 → 更新细则生成器 → 用细则奖励训练策略 → 重复。"
---

Evidence note: the workshop paper and its expanded arXiv successor were checked. The workshop title is preserved; the later version is titled “EvoLM: Self-Evolving Language Models through Co-Evolved Discriminative Rubrics.”

证据说明：已核对工作坊论文与其扩展 arXiv 后续版本。本站保留工作坊标题；后续版本题为“EvoLM: Self-Evolving Language Models through Co-Evolved Discriminative Rubrics”。
