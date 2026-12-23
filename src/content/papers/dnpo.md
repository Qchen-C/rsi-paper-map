---
title: "Dynamic Noise Preference Optimization: Self-Improvement of Large Language Models with Self-Synthetic Data"
titleZh: "动态噪声偏好优化：利用自合成数据实现大模型自我改进"
authors: ["Haoyan Yang", "Le Huy Khiem", "Ting Hua", "Shangqian Gao", "Binfeng Xu", "Zheng Tang", "Jie Xu", "Nitesh V. Chawla", "Hongxia Jin", "Vijay Srinivasan"]
presentation: "poster"
year: 2026
sourceIndex: 78
sourcePage: "https://recursive-workshop.github.io/papers.html"
sources: [{"kind":"openreview","url":"https://openreview.net/forum?id=nT1gTSAf07"},{"kind":"arxiv","url":"https://arxiv.org/abs/2502.05400"}]
themes: ["self-play-synthetic-data-curriculum", "memory-continual-adaptation", "foundations-recursive-computation"]
keywords: ["preference optimization", "synthetic data", "dynamic labeling", "trainable noise", "self-training"]
difficulty: "advanced"
prerequisites: ["preference optimization", "synthetic-data self-training", "min-max optimization", "data selection"]
readingPaths: []
relatedPapers: ["inspo", "verified-synthetic-data", "shape-of-thought"]
readNext: ["inspo", "verified-synthetic-data"]
featured: false
evidenceStatus: "abstract-checked"
checkedSections: ["method"]
verifiedAt: "2026-12-22"
evidenceSources: ["https://openreview.net/pdf?id=nT1gTSAf07", "https://arxiv.org/abs/2502.05400"]
summaryEn: "DNPO keeps iterative self-training from stagnating by relabeling synthetic samples as model quality changes and injecting controlled trainable noise into preference optimization to maintain useful pressure between positive and negative pairs."
summaryZh: "DNPO 随模型质量变化动态重标自合成样本，并在偏好优化中加入可控可训练噪声，维持正负样本之间的有效压力，从而避免迭代自训练停滞。"
problemEn: "Self-generated preference data quickly becomes stale as the model catches up to its own examples, causing pair quality and learning margins to collapse after a few iterations."
problemZh: "当模型迅速追上自己生成的样例时，自生成偏好数据会变得过时，样本对质量与学习间隔在几轮后坍缩。"
methodEn: "At every round the current model answers the prompts again. A stronger evaluator scores the generated answer and the human example for each prompt. The higher-scoring response becomes the preferred one, so the human answer need not stay positive across rounds.\n\nA frozen copy of the current policy supplies reference probabilities. A small network reads its last hidden state to predict the size of Gaussian noise applied only to the reference logits for the rejected response. The answering model’s own logits are left unperturbed.\n\nThe noise network learns to narrow the preference margin under a variance penalty, while the policy learns to widen it. The implementation updates both in one pass with separate gradient paths. Fresh generations are then evaluated and paired for the next round."
methodZh: "每轮都让当前模型重新回答同一批提示。更强的评估模型分别给生成回答和人工示例打分，高分者作为优选，低分者作为拒绝项。人工答案不再固定是正例，下一轮可以重新判定。\n\n冻结当前策略的一个副本作为参考模型。小网络读取它的最后一层隐藏状态，预测高斯噪声的大小。只在参考模型为拒绝回答计算的原始分数上加噪，不扰动答题模型自身的输出分数。\n\n噪声网络在方差惩罚约束下尝试缩小偏好间隔，答题策略则学习把间隔拉大。实现时分别控制两条梯度路径，在同一次迭代里更新双方。新策略再生成回答，重新评分配对。"
methodSource: "https://arxiv.org/pdf/2502.05400v4#page=3"
resultsEn: "With Zephyr-7B, DNPO reports an average 2.6% gain across benchmarks and a 29.4% win–loss gap over the baseline in GPT-4 evaluations, with improvements persisting across iterations."
resultsZh: "在 Zephyr-7B 上，DNPO 报告多基准平均提升 2.6%，GPT-4 评估中相对基线的胜负差为 29.4%，且提升能跨迭代维持。"
limitationsEn: "Human data remains part of labeling, GPT-4 judgments are not ground truth, and adversarial noise adds optimization complexity. Better synthetic preference margins do not ensure factual or safety gains."
limitationsZh: "标注仍使用人工数据，GPT-4 判断不是真值，对抗噪声也增加优化复杂度；更好的合成偏好间隔不保证事实性或安全性提升。"
whyReadEn: "It focuses on the temporal failure mode of self-training: data and objectives must evolve because yesterday's hard examples become today's easy ones."
whyReadZh: "它聚焦自训练的时间性失败：数据与目标必须演化，因为昨天的难例会变成今天的易例。"
feedbackSource: "Dynamic quality labels and preference margins on self-generated responses"
updatedObject: "The language model and the trainable noise used by its preference objective"
updateMechanism: "Repeated dynamic relabeling plus min-max noise preference optimization"
successSignal: "Benchmark and preference quality continue improving across self-training rounds"
loopSummaryEn: "Generate data → relabel preference pairs → optimize with trainable noise → regenerate with the stronger model → repeat."
loopSummaryZh: "生成数据 → 重标偏好对 → 用可训练噪声优化 → 用更强模型再生成 → 重复。"
---

Evidence note: the workshop paper and arXiv version were checked; the workshop author list is retained.

证据说明：已核对工作坊论文与 arXiv 版本；本站保留工作坊作者名单。
