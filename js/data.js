/* 四人 × 五次实验 的统一数据源。结构对每位成员完全一致，保证比重相同。
   page 字段指向该成员独立成果子页面。 */
window.SHOWCASE = {
  experiments: [
    { n: 1, name: "WPS AI 文字·表格·演示", short: "实验一" },
    { n: 2, name: "AI 辅助选题与知识发现", short: "实验二" },
    { n: 3, name: "AI 辅助科学数据分析与建模", short: "实验三" },
    { n: 4, name: "AI 多模态可视化（文生图 / 生视频）", short: "实验四" },
    { n: 5, name: "扣子 Coze 智能体搭建", short: "实验五" }
  ],

  members: [
    {
      key: "qian", page: "qian.html", name: "钱思涵", sid: "2508460011",
      role: "研究方向：智能建造 · 设备与工艺可视化",
      exps: [
        { topic: "人口出生率/死亡率、苏州 11 月天气、班级学业汇报三任务", out: "WPS 文字 800+ 字分析报告、天气统计图表、8 页学业 PPT" },
        { topic: "吴峰等《生成式人工智能如何重塑大学生的学习行为》", out: "文献摘要、研读笔记与生成式 AI 选题论证" },
        { topic: "DRWT-Trans 轴承故障诊断方法（CWRU + 减速机工况数据）", out: "图表转录、3 组 CSV 数据集与数据字典、复现分析" },
        { topic: "减速器剖视图、网络拓扑图、3D 打印工艺路线图", out: "文生图 V0→V2 三版迭代 + 3 段文生视频（结构/拓扑/工艺）" },
        { topic: "理工科研速析助手 · 五节点线性工作流", out: "开始→搜索→知识库→LLM→结束，四段式速析卡片智能体" }
      ],
      gallery: [
        { src: "assets/img/qian-e4-reducer-v0.jpg", cap: "减速器剖视图 V0 初版" },
        { src: "assets/img/qian-e4-reducer-v2.jpg", cap: "减速器剖视图 V2 终版" },
        { src: "assets/img/qian-e4-topo-v1.jpg", cap: "网络拓扑图 终版" }
      ],
      video: { src: "assets/video/qian-e4-video1.mp4", poster: "assets/img/qian-e4-reducer-v2.jpg", cap: "视频：减速器结构讲解" },
      work: { type: "iframe", src: "assets/works/qian/index.html", name: "空中造楼机 · 科普 H5", note: "网页内实时预览，点击可开新窗口。" },
      docs: [
        { href: "assets/docs/qian-e1.docx", label: "实验一报告" },
        { href: "assets/docs/qian-e2.docx", label: "实验二报告" },
        { href: "assets/docs/qian-e3.docx", label: "实验三报告" },
        { href: "assets/docs/qian-e4.docx", label: "实验四报告" },
        { href: "assets/docs/qian-e5.docx", label: "实验五报告" }
      ]
    },
    {
      key: "yanglf", page: "yanglf.html", name: "杨力菲", sid: "2508460017",
      role: "研究方向：建筑机器人 · 路径规划与协同控制",
      exps: [
        { topic: "人口结构、苏州天气、学业数据三任务的 WPS AI 分析", out: "分析报告、统计图表与学业汇报演示文稿" },
        { topic: "赵志刚等《平面钢筋绑扎机器人作业顺序与末端轨迹协同规划》", out: "文献摘要、关键证据表与机器人路径规划选题" },
        { topic: "钢筋绑扎机器人作业顺序与末端轨迹数据复现", out: "3 张分析图 + 3 组 CSV + 数据字典，含算法顺序代价与协同规划指标" },
        { topic: "钢筋绑扎机器人移动式门架作业系统", out: "文生图 V0→V2 迭代 + 机器人绑扎/工艺流程/网络拓扑视频" },
        { topic: "理工科科研资料速析助手 · 线性五节点工作流", out: "联网检索 + 知识库双路召回，四段式结构化速析卡片" }
      ],
      gallery: [
        { src: "assets/img/yanglf-e3-analysis1.png", cap: "算法顺序代价分析图" },
        { src: "assets/img/yanglf-e3-analysis3.png", cap: "协同规划指标降幅分析图" },
        { src: "assets/img/yanglf-e4-gen1.jpg", cap: "钢筋绑扎机器人文生图" }
      ],
      video: { src: "assets/video/yanglf-e4-video1.mp4", poster: "assets/img/yanglf-h5-cover.jpg", cap: "视频：机器人绑扎演示" },
      work: { type: "iframe", src: "assets/works/yanglf/index.html", name: "钢筋绑扎机器人 · 科普 H5", note: "网页内实时预览，点击可开新窗口。" },
      docs: [
        { href: "assets/docs/yanglf-e1.docx", label: "实验一报告" },
        { href: "assets/docs/yanglf-e2.docx", label: "实验二报告" },
        { href: "assets/docs/yanglf-e3.docx", label: "实验三报告" },
        { href: "assets/docs/yanglf-e4.docx", label: "实验四报告" },
        { href: "assets/docs/yanglf-e5.docx", label: "实验五报告" }
      ]
    },
    {
      key: "li", page: "li.html", name: "李飘飘", sid: "2508460037",
      role: "研究方向：环境数据分析 · 机器学习预测",
      exps: [
        { topic: "人口出生率/死亡率、苏州天气、学业数据三任务", out: "WPS 文字分析、表格统计图表与演示汇报" },
        { topic: "李人杰等《阅读对大学生心理焦虑的影响机制研究》", out: "文献摘要、研读要点与心理焦虑主题选题论证" },
        { topic: "保定市空气质量等级预测（SVM 等三模型对比）", out: "论文图表转录、数据集构建与模型复现分析" },
        { topic: "城市地下综合管廊巡检机器人概念方案图", out: "文生图 V0→V2 迭代 + 科普 H5 与演示视频" },
        { topic: "技术速析助手 · 五节点线性工作流", out: "搜索插件 + 知识库 + LLM 四段式速析卡片智能体" }
      ],
      gallery: [
        { src: "assets/img/li-h5-cover.jpg", cap: "奋斗者号科普 H5 封面" },
        { src: "assets/img/li-h5-sphere.jpg", cap: "沉浸式深潜场景" },
        { src: "assets/img/li-h5-seafloor.jpg", cap: "海底科普展示页" }
      ],
      video: { src: "assets/video/li-e4-video1.mp4", poster: "assets/img/li-h5-cover.jpg", cap: "视频：奋斗者号深潜演示" },
      work: { type: "iframe", src: "assets/works/li/index.html", name: "奋斗者号 · 科普 H5", note: "网页内实时预览，点击可开新窗口。" },
      docs: [
        { href: "assets/docs/li-e1.docx", label: "实验一报告" },
        { href: "assets/docs/li-e2.docx", label: "实验二报告" },
        { href: "assets/docs/li-e3.docx", label: "实验三报告" },
        { href: "assets/docs/li-e4.docx", label: "实验四报告" },
        { href: "assets/docs/li-e5.docx", label: "实验五报告" }
      ]
    },
    {
      key: "yangjy", page: "yangjy.html", name: "杨计燕", sid: "2508460040",
      role: "研究方向：交通工程 · 装备科普与数据建模",
      exps: [
        { topic: "人口出生率/死亡率十一年分析与 WPS AI 三任务", out: "结构化分析报告、AI 对话留痕与演示成果" },
        { topic: "丘建栋等《智慧高速交通管理与控制技术发展概述》", out: "文献摘要、研读要点与智慧交通选题" },
        { topic: "心脏病例分类预测模型（KNN 等，Kaggle 1025 例）", out: "论文图表转录、数据集与模型对比复现" },
        { topic: "齿轮减速器剖视图 + 国产盾构机科普", out: "文生图 V0→V2 迭代、演示视频与盾构机科普 H5" },
        { topic: "理工速析 · 科研资料速析助手", out: "五节点工作流 + 知识库，四段式速析卡片智能体" }
      ],
      gallery: [
        { src: "assets/img/yangjy-e4-reducer-v0.png", cap: "齿轮减速器剖视图 V0" },
        { src: "assets/img/yangjy-e4-reducer-v2.png", cap: "齿轮减速器剖视图 V2" },
        { src: "assets/img/yangjy-h5-cover.jpg", cap: "国产盾构机科普 H5 封面" }
      ],
      video: { src: "assets/video/yangjy-e4-video1.mp4", poster: "assets/img/yangjy-h5-cover.jpg", cap: "视频：盾构机科普演示" },
      work: { type: "iframe", src: "assets/works/yangjy/index.html", name: "国产盾构机 · 科普网页", note: "网页内实时预览，点击可开新窗口。" },
      docs: [
        { href: "assets/docs/yangjy-e1.docx", label: "实验一报告" },
        { href: "assets/docs/yangjy-e2.docx", label: "实验二报告" },
        { href: "assets/docs/yangjy-e3.docx", label: "实验三报告" },
        { href: "assets/docs/yangjy-e4.docx", label: "实验四报告" },
        { href: "assets/docs/yangjy-e5.docx", label: "实验五报告" }
      ]
    }
  ]
};
