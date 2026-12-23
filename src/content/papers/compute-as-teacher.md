---
title: "Compute as Teacher: Turning Inference Compute Into Reference-Free Supervision"
titleZh: "以计算为师：把推理算力转化为无参考监督"
authors: ["Dulhan Jayalath", "Shashwat Goel", "Thomas Foster", "Parag Jain", "Suchin Gururangan", "Cheng Zhang", "Anirudh Goyal", "Alan Schelten"]
presentation: "poster"
year: 2026
sourceIndex: 50
sourcePage: "https://recursive-workshop.github.io/papers.html"
sources: [{"kind":"openreview","url":"https://openreview.net/forum?id=WA6q2pNQhj"},{"kind":"arxiv","url":"https://arxiv.org/abs/2509.14234"},{"kind":"project","url":"https://proceedings.mlr.press/v306/jayalath26a.html"}]
themes: ["test-time-learning-inference-scaling", "self-play-synthetic-data-curriculum", "verification-evaluation-safety"]
keywords: ["inference compute", "reference-free supervision", "parallel rollouts", "self-proposed rubrics", "reinforcement learning"]
difficulty: "advanced"
prerequisites: ["reinforcement learning", "test-time scaling", "LLM judges", "reward modeling"]
readingPaths: []
relatedPapers: ["test-time-self-distillation", "self-evolving-rubrics", "gasp"]
readNext: ["test-time-self-distillation", "self-evolving-rubrics"]
featured: false
evidenceStatus: "abstract-checked"
checkedSections: ["method"]
verifiedAt: "2026-12-22"
evidenceSources: ["https://openreview.net/pdf?id=WA6q2pNQhj", "https://arxiv.org/abs/2509.14234", "https://proceedings.mlr.press/v306/jayalath26a.html"]
summaryEn: "Compute as Teacher (CaT) turns a group of inference-time rollouts into a synthesized pseudo-reference, then derives rewards from that reference for post-training without human labels. It supports both verifiable answers and open-ended domains."
summaryZh: "Compute as Teacher（CaT）把一组推理时 rollout 合成为伪参考答案，再据此构造奖励，在没有人工标签的情况下进行后训练，并同时覆盖可验证与开放式任务。"
problemEn: "Post-training needs learning signals even when no gold answer or programmatic verifier exists. Best-of-N selection spends inference compute but does not automatically convert exploration into a reusable policy."
problemZh: "即使没有标准答案或程序化验证器，后训练仍需要学习信号；Best-of-N 选择会消耗推理算力，却不会自动把探索结果沉淀成可复用策略。"
methodEn: "For each prompt, the current policy generates a group of answers. A frozen copy of the initial policy reads the group and writes a single pseudo-reference. Unlike picking the most frequent answer, synthesis can combine complementary pieces from different attempts.\n\nFor math, each attempt is rewarded if its extracted final expression matches the pseudo-reference. For open-ended questions, the frozen model converts the reference into specific yes/no criteria. A separate judge scores each attempt by the fraction of criteria met.\n\nGRPO normalizes rewards within the original group and updates the answering policy. The same samples thus supply both the evidence for the reference and the examples for training. Only the responding policy changes; the reference writer stays fixed."
methodZh: "同一道题先由当前策略并行生成一组回答。初始策略的冻结副本阅读整组内容，综合写出一份伪参考答案。与直接选得票最多的答案不同，综合时可以把不同尝试中互补的片段拼到一起。\n\n数学题抽取最终表达式，与伪参考答案一致就得分。开放题则由冻结模型把参考答案拆成可以逐项回答「是或否」的标准，独立裁判按每份回答满足的标准比例打分。\n\nGRPO 在原来这组回答内部把奖励标准化，再更新答题策略。同一批样本既是合成参考答案的依据，也是接受评分的训练样本。下一轮答题策略会变化，负责写参考答案的模型保持不变。"
methodSource: "https://arxiv.org/pdf/2509.14234v3#page=3"
resultsEn: "At test time, CaT improves small Gemma, Qwen, and Llama models by up to 27% on MATH-500 and 12% on HealthBench. CaT-RL reaches gains up to 33% and 30%, and HealthBench quality is retained with nine times less test-time compute."
resultsZh: "测试时，CaT 在 MATH-500 与 HealthBench 上分别最高提升小型 Gemma、Qwen 和 Llama 模型 27% 与 12%；CaT-RL 的提升最高达 33% 与 30%，并以少 9 倍的测试计算保持 HealthBench 质量。"
limitationsEn: "Pseudo-references can consolidate shared rollout errors, and rubric judging inherits anchor and judge bias. Training saves future inference cost only after paying substantial rollout and RL compute up front."
limitationsZh: "伪参考答案可能固化多条轨迹共有的错误，量规评分也会继承锚点模型与裁判偏差；节省未来推理成本之前，需要先支付大量 rollout 与强化学习计算。"
whyReadEn: "It cleanly connects inference-time scaling to policy improvement: temporary parallel computation is compressed into a cheaper reusable model."
whyReadZh: "它清晰连接了推理时扩展与策略改进：临时的并行计算被压缩进更便宜、可复用的模型。"
feedbackSource: "Synthesized pseudo-references, answer equivalence, and self-proposed rubric scores"
updatedObject: "The language-model policy"
updateMechanism: "Reinforcement learning on rewards derived from aggregated parallel rollouts"
successSignal: "The trained policy matches or exceeds aggregation quality using much less test-time compute"
loopSummaryEn: "Sample parallel answers → synthesize a reference → derive auditable rewards → train the policy → generate stronger future rollouts."
loopSummaryZh: "采样并行回答 → 合成参考答案 → 构造可审计奖励 → 训练策略 → 生成更强的新轨迹。"
---

Evidence note: the workshop paper, arXiv abstract, and PMLR publication record were checked.

证据说明：已核对工作坊论文、arXiv 摘要与 PMLR 发表记录。
