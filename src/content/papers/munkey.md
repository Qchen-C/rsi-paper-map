---
title: "Rethinking Machine Unlearning: Models Designed to Forget via Key Deletion"
titleZh: "重新思考机器遗忘：通过删除密钥让模型天生会忘记"
authors: ["Sonia Laguna", "Jorge da Silva Goncalves", "Moritz Vandenhirtz", "Alain Ryser", "Irene Cannistraci", "Julia E. Vogt"]
presentation: "poster"
year: 2026
sourceIndex: 41
sourcePage: "https://recursive-workshop.github.io/papers.html"
sources: [{"kind":"openreview","url":"https://openreview.net/forum?id=gGH3Xp1lHR"},{"kind":"arxiv","url":"https://arxiv.org/abs/2603.15033"}]
themes: ["memory-continual-adaptation", "verification-evaluation-safety", "foundations-recursive-computation"]
keywords: ["machine unlearning", "key deletion", "external memory", "privacy", "memory-augmented transformer"]
difficulty: "intermediate"
prerequisites: ["transformers", "machine unlearning", "key-value memory", "retention and forgetting metrics"]
readingPaths: []
relatedPapers: ["simplemem", "agentic-memory-designs", "verified-synthetic-data"]
readNext: ["simplemem", "agentic-memory-designs"]
featured: false
evidenceStatus: "abstract-checked"
checkedSections: ["method"]
verifiedAt: "2026-12-22"
evidenceSources: ["https://arxiv.org/abs/2603.15033"]
summaryEn: "MUNKEY treats forgetting as a capability to design into the model rather than a post-hoc repair. Its memory-augmented transformer separates instance-specific memorization from shared weights so a sample can be forgotten by deleting its identifying key."
summaryZh: "MUNKEY 不把遗忘视为训练后的补救，而把它设计成模型的原生能力。其记忆增强 Transformer 将样本级记忆与共享权重分离，因此删除样本对应的识别密钥即可完成遗忘。"
problemEn: "Most unlearning methods modify weights after a deletion request and may require the original retain set, which is expensive and poorly matched to deployments where deletion requests are foreseeable."
problemZh: "多数遗忘方法在收到删除请求后再修改权重，还可能需要原始保留数据集；这既昂贵，也不适合本可预见删除请求的真实部署。"
methodEn: "MUNKEY stores one entry per training image. A frozen encoder supplies a fixed retrieval key, and a trainable exemplar token holds sample-specific information. The vision transformer classifies the image using both its patch embeddings and an exemplar token.\n\nTraining sometimes masks either input stream or substitutes neighboring examples for the image’s own token. At inference, the model retrieves nearby keys by cosine similarity and combines the resulting class scores, giving closer neighbors greater weight.\n\nA deletion request removes the corresponding key and token from memory. Future predictions can no longer retrieve that exemplar. This changes the retrieval pool immediately, without a gradient step or a need to reread the image and label."
methodZh: "MUNKEY 给每张训练图像建立一条记忆。冻结的编码器提供固定检索键，可学习的样本向量保存个体信息。视觉 Transformer 同时读取图像分块表示和样本向量来分类。\n\n训练时随机屏蔽其中一路输入，或用邻居的向量替代图像自己的向量。推理时按余弦相似度检索近邻，分别计算分类分数再加权合并，越相似的邻居权重越高。\n\n收到删除请求后，从记忆库移除对应的检索键和样本向量，新预测就无法再取回这条记忆。改变的是可检索的样本集合，无需用梯度更新参数，也不必重读原图和标签。"
methodSource: "https://arxiv.org/pdf/2603.15033v5#page=3"
resultsEn: "The abstract reports stronger unlearning than post-hoc baselines across natural-image, fine-grained recognition, and medical datasets, while retaining predictive performance and providing immediate zero-shot deletion."
resultsZh: "摘要报告该方法在自然图像、细粒度识别和医疗数据集上优于事后遗忘基线，同时保持预测性能，并能即时完成零样本删除。"
limitationsEn: "The architecture must be trained for deletability from the start and carries an external-memory cost. Removing a key is operationally clear, but the abstract does not establish a formal privacy guarantee that every influence of the sample is gone."
limitationsZh: "该架构必须从训练之初就为可删除性设计，并承担外部记忆开销。删除密钥在操作上很清楚，但摘要并未给出形式化隐私保证，证明样本的所有影响都已消失。"
whyReadEn: "It offers a clean architectural answer to a governance problem: make future rollback cheap by deciding where mutable knowledge lives before training."
whyReadZh: "它用架构设计回答了治理问题：在训练前就决定可变知识存放在哪里，从而让未来回滚变得廉价。"
feedbackSource: "A deletion request plus retention and forgetting evaluations"
updatedObject: "The model's addressable instance-memory keys"
updateMechanism: "Delete the key that exposes the requested instance-specific memory"
successSignal: "The target sample is forgotten while retained-task accuracy remains high"
loopSummaryEn: "Store sample-specific memory behind a key → receive a deletion request → remove that key → audit forgetting and retention."
loopSummaryZh: "用密钥存放样本记忆 → 收到删除请求 → 删除对应密钥 → 审计遗忘效果与保留性能。"
---

Evidence note: the workshop entry and current arXiv abstract were checked.

证据说明：已核对工作坊条目与当前 arXiv 摘要。
