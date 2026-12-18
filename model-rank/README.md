# ScanSci 科研模型排行榜

直接用浏览器打开 `index.html`。数据是公开来源的快照，不同基准使用独立榜单，不跨基准混排。AstaBench 仅展示智能体名称为 ReAct 且明确标注底层模型的提交，模型为主标题，保留配置和北京时间的提交时间；原始记录的代码版本、运行参数及测试时间仍可能不同，不应把成绩视作脱离配置的纯模型测评。未标注底层模型的条目仍保留在数据快照中，不计入页面排行榜。

页面优先显示原榜公布的更新、评测或论文发布时间。ScienceAgentBench 显示所列模型运行记录文件在原始存储库最近一次提交时间；ChartMimic 显示对应数据文件的 Git 提交时间（核对部署文件与仓库数据一致），两个时间都不表示一定产生了新测评。刷新采集不会产生新评测。ScienceAgentBench 在原榜标注 2026/10/05 成本与 token 计数可能被重复计算，不同条目影响程度不同，其成本及斩杀线仅供参考。

常见模型标识统一为可读名称，版本、推理等级和来源中模型快照的日期予以保留；无法可靠识别的标识原样展示。鼠标悬停模型名称可查看原始标识，搜索同时支持原始标识和展示名称；数据快照与来源链接保持不变。

数据来源与刷新：

- [AIHOT 综合榜](https://aihot.news/leaderboard)：`python -B update_overall.py` 从原榜公开页面读取综合评分、模型上线日期和评测覆盖率，沿用原始名次，收录原榜当前展示的模型。AIHOT 提供的是标准化综合分。
- AIHOT 斩杀线使用原榜显示的人民币缓存命中、输入和输出价格，按 7∶2∶1 计算每百万 Token 的近似折算价，再与页面展示的综合评分比较；价格或评分的展示精度可能影响接近边界的模型，缺价格的模型不进入图表。DeepSeek V4.1 Flash 1017 采用原榜非高峰价，实际费用取决于用量和服务商定价。
- [Arena 文本榜](https://arena.ai/leaderboard/chat/text)：同一更新脚本读取 [Arena 官方开放数据集](https://huggingface.co/datasets/lmarena-ai/leaderboard-dataset)的 `text_style_control` / `latest` / `overall`，展示原始名次、真人偏好评分与投票数。数据按 CC BY 4.0 提供；评分与 AIHOT 分数分开呈现。使用本机已安装的 `pyarrow` 读取官方 Parquet 快照，缺少时回退 Hugging Face 数据集查询接口；各来源更新失败时保留上次有效数据。
- Princeton HAL ScienceAgentBench：`python -B update_data.py`，保留 SAB Self-Debug 配置和原榜 token 总成本。
- [INSPIRE 2026 年预印本](https://arxiv.org/html/2609.33233v1#S4.T2)：`python -B update_inspire.py`，读取论文表 2 的模型排名。该表是固定论文结果，来源抓取不代表新模型已被测评；任务限计算机科学。
- [Ai2 AstaBench 1.0.0](https://huggingface.co/datasets/allenai/asta-bench-results)：`python -B update_asta.py`，使用 test 测试集各基准的主要指标，每行链接对应原始 JSON，0–1 原始分数显示为 0–100，排序使用原始精度。
- [ChartMimic](https://chartmimic.github.io/)：`python -B update_chart.py`，读取 Direct Mimic 和 Customized Mimic 两组官方榜单，分开展示综合分和代码执行率。该基准评估参考图表的代码生成与复现，不代表所有科研绘图任务。
- [SciConBench](https://sciconbench.cs.princeton.edu/)：最新评测月份的医学系统综述证据综合 F1，展示每个模型的覆盖篇数；文献检索和学术写作页面中是相关能力参考。
- [SWE-bench Science](https://swescience.github.io/)：科学软件问题修复的完成率，反映模型与编程智能体组合，不能直接等同于数据分析能力。
- [Terminal-Bench Science / Vals AI](https://www.vals.ai/benchmarks/terminal-bench-science)：Vals AI 对 70 项多学科研究工作流的评测，筛选 Mini-SWE-agent 配置，涵盖数据处理和建模，但不限于数据分析。
- [Science Prediction Universe (SPU)](https://www.unipat.ai/blog/SciencePredictionUniverse)：`python -B update_recent.py` 读取 UniPat AI 2026 年文章中 100 项公开任务的表格，保留模型、智能体框架、原榜名次、任务调整后的 Spearman 均值、95% 区间和覆盖情况。16 项私有任务不在该表中；部分配置因拒答等原因覆盖较少任务，原文指出组内名次尚不能确定。文章的发布日期不代表新的评测已产生，读取失败或表格格式变化时保留上次有效快照。
- [PaperBench Science](https://pipelinelab.ai/blog/paperbench-expanded/)：93 项论文复现任务的部分复现分，成绩由评测方论文公布，不等同完整复现率。
- [SciFigure2Code](https://arxiv.org/abs/2609.08155)：2026/11/10 的论文第二版。表 2 和表 3 分别提供纯图与图文复现成绩。表 5 是从 285 张复合图中定位并复现 328 个子图的独立测试，综合分不含目标匹配率和子图隔离率。
- [AI Writing Benchmark](https://aiwritingbenchmark.com/leaderboard/)：一般英文写作综合成绩，AI 评审分，不直接评估学术准确性或引文。上述七个来源由 `python -B update_recent.py` 刷新；某个来源失败时保留其上一次数据并在页面提示。
- [AutoResearchBench](https://cheryou.github.io/autoresearchbench.github.io/#leaderboard)、[SciDocBench](https://github.com/InternLM/SciDocBench#leaderboard)、[LitReview Arena](https://arxiv.org/html/2608.21374v2#S4.T1) 和 [ResearchQA](https://arxiv.org/html/2509.00496v2#S3.T3)：`python -B update_literature_extra.py`。原榜或论文中的检索配置、评审方式和不同指标分别保留；LitReview 含标注为人工参考的条目。论文日期和榜单采集日期含义不同，页面分别显示。
- [FigCodeBench](https://arxiv.org/html/2610.10066v1#S4.T7)、[CharTide 对 ChartMimic v2 的重测](https://arxiv.org/html/2604.22192v2#S3.T1)、[TableBench](https://tablebench.github.io/) 和 [Chart2Code ACL 2026 正式版](https://aclanthology.org/2026.acl-long.616/)：`python -B update_visual_extra.py`。FigCodeBench 按语言分榜；CharTide 分别展示高、低层评分；TableBench 的可视化分数来自方法榜，含产品、智能体与模型配置；Chart2Code 的图像评分、代码评分及执行率分别展示。Chart2Code 正式版与项目网站、其他论文版本的任务和模型数量不同。正式版摘要与表 4 对 GPT-5.2 的一组数值归属不一致，本页采用表 4；Kimi-VL-A3B 的表格分组与附录 checkpoint 名称存在歧义，行内保留说明。
- [NatureBench](https://frontisai.github.io/NatureBench/) 和 [FrontierCS 2](https://frontier-cs.org/)：`python -B update_extended.py`。NatureBench 仅纳入完整 90 题赛道，源文件修改时间指该数据文件的变动。FrontierCS 2 从官方结果文件统计所有 48 项任务中 `PASS` 的比例，只有明确判为 `PASS` 的任务计入通过数，行内标明来源已说明的运行记录缺口。两者展示的都是模型与智能体配置。
- [Artificial Analysis Intelligence Index](https://artificialanalysis.ai/evaluations/artificial-analysis-intelligence-index)：使用官方[免费数据 API](https://artificialanalysis.ai/data-api/docs/reference)，通过环境变量 `ARTIFICIAL_ANALYSIS_API_KEY` 或同名 GitHub Actions secret 配置密钥。斩杀线对比 Intelligence Index 和 API 公布的每题加权成本（美元），缺少成本的配置仍保留在排行榜。页面保留原榜和官方成本图入口。未配置密钥时保留已有快照，其他来源照常刷新。API 指数版本以来源方法为准。密钥仅在采集时使用。

## 科学推理、科研智能体与数学

页面可用 `#分类/分榜` 定位，例如 [科学推理](https://www.scansci.com/model-rank/#reasoning/aihot-science) 和 [研究级数学](https://www.scansci.com/model-rank/#math/fm4)。持续更新和跟随原榜的条目都由定时任务采集。没有可靠发布时间时仅显示采集时间。固定结果对应指定版本的论文或发布图表，暂停更新表示评测方已经停止该版本的新增评测。

运行 `python -B update_all.py research` 可单独更新 `research-data.js`。同一来源的分项通过完整性校验后一起替换。新数据缺列、条目数异常减少或来源不可用时，保留该来源的上次有效成绩并记录失败。用 `python -B check_research.py` 检查数据和失败回退。

- [AIHOT 科研](https://aihot.news/leaderboard/category/reasoning) 使用科研分类评分。优先从原站总榜页面包含的科研分榜数据读取，失败时回退到科研分类页的排名表。仅展示原站当前排名条目，价格换算与综合榜一致。[Vals Science Index](https://www.vals.ai/benchmarks/science_index) 为三个科研任务基准的等权均值。
- [Epoch AI, Capabilities & benchmarking](https://epoch.ai/benchmarks) 提供[公开数据包](https://epoch.ai/data/benchmark_data.zip)，按 [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/) 使用。GPQA Diamond、FrontierMath v2 第 1 至 3 级与第 4 级采用元数据指定的跨评分器最高分，乘 100 并按分值排序。保留原始模型标识，日期取已记录的最近评测启动时间。
- Artificial Analysis 的 [HLE-Diamond](https://artificialanalysis.ai/evaluations/hle-diamond) 展示全卷、推理及知识成绩。[CritPt v2](https://artificialanalysis.ai/evaluations/critpt-v2) 分完整集与困难子集。两者读取公开评测页展示的配置。原综合榜继续使用 API。
- [DeepResearch Bench II](https://huggingface.co/spaces/muset-ai/DeepResearch-Bench-Leaderboard) 读取官方 Space 公布的报告总分、信息召回、分析和表达成绩。GPT-5.5 当前榜与 Gemini 2.5 历史榜独立展示。
- [Science’s Last Exam](https://sciences-last-exam.org/leaderboard) 按当前页面的社区增补和六项等权规则计算。[SGI-Bench](https://internscience.github.io/SGI-Page/) 采用官网总表指定的五项均值，另外列出实验推理选择题成绩。来源公式或字段改变后需对照官方页面复核。
- 固定结果采用 [FrontierScience 发布图表](https://openai.com/index/frontierscience/) 的科研和竞赛两组准确率、[PaperBananaBench 第二版表 1](https://arxiv.org/html/2601.23265v2#S4.T1) 的系统得分，以及 [SPU 私有任务表 2](https://arxiv.org/html/2611.15049v1#S3.T2) 的实际评分任务均值。SPU 私有任务样本量不等，不能和原博客的公开任务调整分直接比较。

## 自动刷新

运行 `python -B update_all.py` 可逐个更新全部数据；也可只更新某个来源，例如 `python -B update_all.py overall` 或 `python -B update_all.py literature visual extended`。各来源独立更新，失败时保留该来源上一次有效快照，并将状态写入 `update-status.js`；页面每五分钟检查本地快照。AstaBench 必须成功读取全部来源文件且各组数据通过检查后才替换快照。

GitHub Actions 的 `model-rank-update.yml` 每天北京时间 03:17 尝试更新并请求 GitHub Pages 重新构建；来源不可用时保留该来源的上次有效快照并显示失败状态。GitHub 的定时任务可能延迟；源站没有新评测时，刷新也不会产生新排名。

ScanSci 图标来自官网 AI 比价页面。厂商标识来自 ScanSci 现有 `src/scansci_html/web/provider-icons/`，其 README 记录为 Cherry Studio 素材副本；官方来源和商标使用授权需发布前核实。
Meta、xAI、StepFun 图标来自 AIHOT 模型榜的厂商标识素材；发布前同样需要核实其来源及商标使用授权。
