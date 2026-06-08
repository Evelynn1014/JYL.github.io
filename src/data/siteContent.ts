export type Priority = "P0" | "P1" | "P2";

export interface LearningLeaf {
  module: string;
  name: string;
  priority: Priority;
  completion: string;
}

export interface ProjectMapping {
  name: string;
  repoUrl: string;
  chapter: string;
  coverage: string[];
  recommendation: string;
}

export interface EvidenceItem {
  title: string;
  type: "知识库" | "项目" | "页面" | "规划";
  description: string;
  href: string;
}

export const siteMeta = {
  name: "大模型方向求职主页",
  role: "大模型 / AI Agent / 系统工程方向学习者",
  summary:
    "把大模型学习体系、项目实践和方法论整理成可公开验证的在线作品，用于求职展示与持续迭代。",
  target: "目标岗位：大模型应用工程、Agent 工程、AI 基础设施/平台、推理与评测方向",
  githubUrl: "https://github.com/Evelynn1014/JYL.github.io",
};

export const heroTags = [
  "Transformer",
  "训练与对齐",
  "推理与服务",
  "RAG",
  "Tool Use",
  "Agent",
  "Harness",
  "评测与工程",
];

export const focusItems = [
  {
    title: "主线目标",
    value: "秋招导向的大模型能力补强",
    detail: "不是泛泛看资料，而是建立可解释、可工程落地、可展示的知识体系。",
  },
  {
    title: "当前策略",
    value: "P0 先打穿，P1 逐步补齐",
    detail: "优先完成基础原理、训练、推理、RAG、Agent、评测与工程六大主线。",
  },
  {
    title: "展示方式",
    value: "结构 + 项目 + 证据",
    detail: "每个学习模块都尽量落实到项目、页面、知识库或阶段输出上。",
  },
];

export const learningModules = [
  {
    title: "基础原理",
    description: "从矩阵、反向传播、Attention 到 RoPE，形成可讲清的模型观。",
  },
  {
    title: "训练与对齐",
    description: "从 Next Token Prediction 到 SFT、RLHF、DPO、LoRA 的训练主线。",
  },
  {
    title: "推理与服务",
    description: "围绕 Prefill/Decode、KV Cache、Batching、量化和服务指标建立系统观。",
  },
  {
    title: "RAG / Tool Use / Agent",
    description: "从检索增强到工具调用，再到 Harness 和长周期任务编排。",
  },
  {
    title: "评测与工程",
    description: "把 trace、ablation、fallback、安全和成本意识纳入完整系统。",
  },
];

export const learningLeaves: LearningLeaf[] = [
  { module: "基础原理", name: "Attention", priority: "P0", completion: "能写出 Q/K/V 计算流程，并说明为什么要除以 sqrt(d)。" },
  { module: "基础原理", name: "Multi-Head Attention", priority: "P0", completion: "能解释多头并不是重复计算，而是对子空间并行建模。" },
  { module: "基础原理", name: "位置编码与 RoPE", priority: "P0", completion: "能讲清 RoPE 为什么更适合长上下文。" },
  { module: "训练与对齐", name: "Next Token Prediction", priority: "P0", completion: "能解释预训练目标到底在优化什么。" },
  { module: "训练与对齐", name: "SFT", priority: "P0", completion: "能讲清它更偏“会答”还是“答得像人”。" },
  { module: "训练与对齐", name: "DPO", priority: "P0", completion: "能讲清它和 RLHF 的差异，以及工程上为何常见。" },
  { module: "训练与对齐", name: "LoRA / QLoRA", priority: "P0", completion: "能解释低秩更新与量化训练的基本逻辑。" },
  { module: "推理与服务", name: "Prefill vs Decode", priority: "P0", completion: "能解释为什么两者瓶颈不同。" },
  { module: "推理与服务", name: "KV Cache", priority: "P0", completion: "能讲清它为什么能加速，以及为什么会吃显存。" },
  { module: "推理与服务", name: "Paged Attention", priority: "P1", completion: "能解释它主要解决 KV Cache 的内存管理问题。" },
  { module: "RAG", name: "Chunking", priority: "P0", completion: "能说明为什么切太大或太小都会影响效果。" },
  { module: "RAG", name: "BM25 vs Dense", priority: "P0", completion: "能比较关键词检索与语义检索的优缺点。" },
  { module: "Agent", name: "Tool Schema 设计", priority: "P0", completion: "能写出一个清晰、可验证的工具输入输出定义。" },
  { module: "Agent", name: "Planner / Executor 分离", priority: "P0", completion: "能说明复杂任务为什么常要分规划与执行。" },
  { module: "Agent", name: "Done 准则", priority: "P0", completion: "能为 Agent 任务定义可验收结束条件。" },
  { module: "评测与工程", name: "Ablation", priority: "P0", completion: "能设计只改一个变量的对照实验。" },
  { module: "评测与工程", name: "Trace / Logging", priority: "P0", completion: "能解释为什么没有 trace 就无法稳定排障。" },
  { module: "前沿方向", name: "Reasoning Model", priority: "P0", completion: "能解释 test-time compute 为什么重要。" },
];

export const projectMappings: ProjectMapping[] = [
  {
    name: "happy-llm",
    repoUrl: "https://github.com/datawhalechina/happy-llm",
    chapter: "4.1 + 4.2 + 4.5 + 4.6",
    coverage: ["Transformer", "预训练", "SFT", "LoRA/QLoRA", "RAG", "Agent"],
    recommendation: "系统化教材型项目，用来串起从原理到应用的主线。",
  },
  {
    name: "llm-from-scratch",
    repoUrl: "https://github.com/fangpin/llm-from-scratch",
    chapter: "4.1 基础原理",
    coverage: ["Attention", "Tokenizer", "训练循环", "从零实现"],
    recommendation: "适合手撸模型内部结构，把抽象概念落到代码实现。",
  },
  {
    name: "minimind",
    repoUrl: "https://github.com/jingyaogong/minimind",
    chapter: "4.1 + 4.2 + 4.4 + 4.6 + 4.7",
    coverage: ["从零实现 LLM", "Tokenizer", "Pretrain/SFT/LoRA/DPO", "RLAIF", "Tool Use / Agentic RL", "评测与服务"],
    recommendation: "它不是单一的入门小模型项目，而是一套覆盖模型结构、训练、对齐、工具调用、评测和服务的全流程学习仓库，适合拿来串起大模型工程主线。",
  },
  {
    name: "self-llm",
    repoUrl: "https://github.com/datawhalechina/self-llm",
    chapter: "4.4 推理与服务",
    coverage: ["部署", "Web Demo", "LangChain 集成", "LoRA 微调"],
    recommendation: "偏部署和调用，让开源模型真正跑起来。",
  },
  {
    name: "helixent",
    repoUrl: "https://github.com/MagicCube/helixent",
    chapter: "4.6 Tool Use / Agent / Harness",
    coverage: ["Agent Loop", "Skills", "Coding Agent", "Plan Mode"],
    recommendation: "用于理解 Coding Agent 的内核设计和技能系统。",
  },
  {
    name: "deer-flow",
    repoUrl: "https://github.com/bytedance/deer-flow",
    chapter: "4.6 + 4.7",
    coverage: ["Sub-Agents", "Memory", "Sandbox", "Tracing", "Context Engineering"],
    recommendation: "用于理解复杂 Agent 系统和长周期任务编排。",
  },
  {
    name: "agentara",
    repoUrl: "https://github.com/MagicCube/agentara",
    chapter: "4.6 Tool Use / Agent / Harness",
    coverage: ["Session", "Task Scheduling", "Long-term Memory", "Multi-channel Messaging"],
    recommendation: "偏 Agent 产品化和会话/任务调度层。",
  },
];

export const gapGroups = [
  {
    title: "训练系统工程",
    items: ["DP / TP / PP / ZeRO / FSDP", "通信原语", "显存分析", "训练吞吐与 MFU"],
  },
  {
    title: "Eval 体系",
    items: ["MMLU / GSM8K / HumanEval / SWE-bench", "Ablation", "Error Analysis", "Agent 成功率与成本指标"],
  },
  {
    title: "推理优化",
    items: ["Paged Attention", "Speculative Decoding", "AWQ / GPTQ / SmoothQuant", "多 LoRA 热切换"],
  },
  {
    title: "前沿专题",
    items: ["MoE", "Reasoning Model", "Synthetic Data", "多模态 Agent", "World Model / Embodied AI"],
  },
];

export const evidenceItems: EvidenceItem[] = [
  {
    title: "秋招与长期规划思维导图",
    type: "规划",
    description: "完整的求职主线与大模型专家路线，已经细化到叶子级学习树。",
    href: "#/learning-system",
  },
  {
    title: "秋招知识库站点",
    type: "页面",
    description: "把大规模知识库整理成可浏览站点，是后续对外展示的重要素材来源。",
    href: "#/projects",
  },
  {
    title: "深度学习与大模型知识库",
    type: "知识库",
    description: "覆盖基础原理、前沿专题、传统机器学习与工程排障的持续学习资料。",
    href: "#/learning-system",
  },
  {
    title: "LeetCode 刷题规划",
    type: "规划",
    description: "与大模型主线并行的笔试准备路线，体现求职执行的完整性。",
    href: "#/projects",
  },
];

export const timeline = [
  {
    phase: "阶段一",
    title: "建立大模型学习地图",
    detail: "先把基础原理、训练、推理、RAG、Agent、评测与工程放进统一框架。",
  },
  {
    phase: "阶段二",
    title: "把学习树细化到叶子级",
    detail: "按 P0/P1/P2 和完成标准拆分学习子项，确保每一项都能验收。",
  },
  {
    phase: "阶段三",
    title: "把项目挂到章节上",
    detail: "把 happy-llm、llm-from-scratch、deer-flow 等项目映射到具体能力块。",
  },
  {
    phase: "阶段四",
    title: "补齐系统性缺口",
    detail: "识别训练系统、Eval、推理优化和前沿专题等当前薄弱点。",
  },
];

export const quickFacts = [
  { label: "主线方向", value: "大模型 / Agent / 系统工程" },
  { label: "当前方法", value: "学习树 + 项目映射 + 缺口补全" },
  { label: "输出形式", value: "知识库、站点、项目、路线图" },
  { label: "求职目标", value: "把学习过程转成可公开验证的资产" },
];
