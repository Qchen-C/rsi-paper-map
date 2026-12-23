---
title: "Depth vs Recursion: Outperforming Transformers in Jigsaw Reconstruction"
titleZh: "深度对递归：在拼图重建中超越 Transformer"
authors: ["Timofey Brayko", "Artemii Miasoedov", "Rustam Lukmanov"]
presentation: "short"
year: 2026
sourceIndex: 105
sourcePage: "https://recursive-workshop.github.io/papers.html"
sources: [{"kind":"openreview","url":"https://openreview.net/forum?id=1zDG1o16xB"},{"kind":"code","url":"https://github.com/Tima-Toma/depth-vs-recursion"}]
themes: ["recursive-models-architectures", "foundations-recursive-computation", "embodied-multimodal-intelligence"]
keywords: ["Tiny Recursive Models", "jigsaw reconstruction", "latent reasoning", "model depth", "spatial reasoning"]
difficulty: "intermediate"
prerequisites: ["transformer encoders", "recursive neural networks", "visual spatial reasoning"]
readingPaths: []
relatedPapers: ["tiny-autoregressive-recursive-models", "depth-grown-models", "generative-recursive-reasoning"]
readNext: ["tiny-autoregressive-recursive-models", "depth-grown-models"]
featured: false
evidenceStatus: "abstract-checked"
checkedSections: ["method"]
verifiedAt: "2026-12-22"
evidenceSources: ["https://openreview.net/pdf?id=1zDG1o16xB", "https://github.com/Tima-Toma/depth-vs-recursion"]
summaryEn: "This controlled comparison asks whether reusing a small network recursively is more effective than stacking more transformer layers. On larger jigsaw puzzles, Tiny Recursive Models keep refining a latent thought while encoder-only transformers collapse."
summaryZh: "这项受控比较考察：递归复用小网络是否比堆叠更多 Transformer 层更有效；在更大拼图上，微型递归模型持续修正潜在思考，而纯编码器 Transformer 表现崩塌。"
problemEn: "More parameters and layers do not necessarily create enough iterative computation for global spatial constraints, while token-level chain-of-thought is an unnatural fit for image reconstruction."
problemZh: "增加参数和层数未必能提供满足全局空间约束所需的迭代计算，而 token 级思维链也不自然适合图像重建。"
methodEn: "The authors shuffle 16 × 16 pixel patches from COCO images on grids from 2 × 2 to 6 × 6. Both models predict a sequence of Fisher–Yates swaps rather than independent patch labels, so a reconstruction cannot duplicate or omit a piece.\n\nA convolutional encoder supplies patch features. The encoder-only Transformer predicts swaps in one pass. The recursive model instead reuses a block to update a latent thought several times from the patches and current solution before revising that solution.\n\nThe experiment varies Transformer depth and the number of recursive refinement rounds, comparing patch placement accuracy as grids grow. It reports parameters and operations separately: reusing weights keeps the model small but still costs computation on every pass."
methodZh: "研究者把 COCO 图像切成 16×16 像素的小块，在 2×2 到 6×6 的网格上打乱。两种模型都预测一串 Fisher–Yates 交换操作，不给每个位置单独猜块号，从而避免重复使用或漏掉拼图块。\n\n卷积编码器提取图块特征后，纯编码器 Transformer 一次前向计算就预测交换序列。递归模型则复用同一网络，结合图块和当前解多次更新内部思考向量，再据此修改候选解。\n\n实验分别改变 Transformer 的层数和递归模型的修正轮数，比较网格变大时有多少图块放对了位置。参数量与运算量分开报告，因为共享权重能省参数，每次重算却仍要花算力。"
methodSource: "https://openreview.net/pdf?id=1zDG1o16xB#page=2"
resultsEn: "Both approaches handle grids up to 3×3, but TRM scales far better: the released implementation reports 94.15% patch accuracy for TRM-12 on 5×5 versus 11.94% for a 12-layer encoder transformer."
resultsZh: "两种方法都能处理至 3×3 网格，但 TRM 扩展性明显更好：公开实现报告，5×5 上 TRM-12 的块准确率为 94.15%，12 层编码器 Transformer 仅为 11.94%。"
limitationsEn: "Jigsaw reconstruction is one synthetic spatial task, and parameter matching does not automatically equal compute matching because recursion adds repeated passes. Abrupt learning also raises training stability questions."
limitationsZh: "拼图重建只是一个合成空间任务；参数匹配不等于计算匹配，因为递归会增加重复前向；突变式学习也带来训练稳定性问题。"
whyReadEn: "It provides a simple, visual test of the architectural claim that thinking longer with shared weights can beat making a feed-forward model deeper."
whyReadZh: "它用直观视觉任务检验一个架构主张：以共享权重“想得更久”，可能胜过把前馈模型堆得更深。"
feedbackSource: "Supervised correctness of the reconstructed tile arrangement at successive refinement steps"
updatedObject: "A latent thought vector and candidate jigsaw arrangement"
updateMechanism: "Weight-tied recursive refinement with deep supervision"
successSignal: "Accurate reconstruction as puzzle size grows under a fixed parameter budget"
loopSummaryEn: "Encode puzzle tiles → refine latent thought → update the arrangement → repeat → decode the final reconstruction."
loopSummaryZh: "编码拼图块 → 修正潜在思考 → 更新排列 → 重复 → 解码最终重建。"
---

Evidence note: the accepted workshop paper and official implementation were checked.

证据说明：已核对接收的工作坊论文与官方实现。
