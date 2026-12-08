# ai-infra-learning

个人 AI Infra 学习笔记与资料沉淀，聚焦大模型推理系统（vLLM / Ascend 等）与底层 GPU 算子基础。

## 目录结构

```text
ai-infra-learning/
├── kv-cache/
│   └── layout/          # vLLM / Ascend KV Cache 物理布局笔记与示意图
│       └── slides/      # KV Cache 布局相关 PPT
└── operators/           # CUDA 执行模型、访存与算子优化学习笔记
```

## 内容导航

### 1. KV Cache（`kv-cache/`）

- **KV Cache 物理布局（`kv-cache/layout/`）**
  - [vllm_kv_cache_layout_notes.md](kv-cache/layout/vllm_kv_cache_layout_notes.md) — `KVCacheLayout` 枚举、逻辑维度与物理 stride/view 映射解析
  - [layer-oriented-layout-use-cases.md](kv-cache/layout/layer-oriented-layout-use-cases.md) — 原生 vLLM `LBHND`（layer-oriented）布局适用场景与优劣分析
  - `slides/` — 相关图示 PPT：
    - [vllm-kv-layout.pptx](kv-cache/layout/slides/vllm-kv-layout.pptx)
    - [native-vllm-all-kv-cache-layouts-editable.pptx](kv-cache/layout/slides/native-vllm-all-kv-cache-layouts-editable.pptx)
    - [ascend-full-attention-kv-block-editable-v2.pptx](kv-cache/layout/slides/ascend-full-attention-kv-block-editable-v2.pptx)
    - [native-and-ascend-hybrid-attention-editable.pptx](kv-cache/layout/slides/native-and-ascend-hybrid-attention-editable.pptx)

### 2. 算子与底层基础（`operators/`）

- [03_Memory_Hierarchy_HBM_Shared_Register.md](operators/03_Memory_Hierarchy_HBM_Shared_Register.md) — Day 2 · Part 3：HBM、Shared Memory 与 Register 存储层次
- [04_CUDA_Vector_Add_Execution_Flow.md](operators/04_CUDA_Vector_Add_Execution_Flow.md) — Day 2 · Part 4：CUDA Vector Add 完整执行流程
- [05_Day02_Summary.md](operators/05_Day02_Summary.md) — Day 2 总结：CUDA Execution Model 与第一个 Kernel
- [Day03_Summary.md](operators/Day03_Summary.md) — Day 3 总结：Memory Coalescing、二维索引与 Tiled Transpose
- [Day04_Shared_Memory_and_Tiled_MatMul.md](operators/Day04_Shared_Memory_and_Tiled_MatMul.md) — Day 4：Shared Memory Bank Conflict 与 Tiled MatMul
