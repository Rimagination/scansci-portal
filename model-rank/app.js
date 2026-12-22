let scienceData = window.BENCHMARK_DATA;
let astaData = window.ASTA_DATA;
let chartData = window.CHART_DATA;
let inspireData = window.INSPIRE_DATA;
let recentData = window.RECENT_DATA;
let overallData = window.OVERALL_DATA;
let literatureExtraData = window.LITERATURE_EXTRA_DATA;
let visualExtraData = window.VISUAL_EXTRA_DATA;
let extendedData = window.EXTENDED_DATA;
let researchData = window.RESEARCH_DATA;
const categories = [
  {id:'overall', label:'综合能力', title:'综合能力', description:'比较模型的通用能力与用户偏好。'},
  {id:'reasoning', label:'科学推理', title:'科学推理'},
  {id:'agents', label:'科研智能体', title:'科研智能体'},
  {id:'math', label:'数学能力', title:'数学能力'},
  {id:'literature', label:'文献检索', title:'文献检索', description:'从海量论文中，找到真正相关的研究。', icon:'search'},
  {id:'reading', label:'论文阅读', title:'论文阅读', description:'关注模型对科学论文与证据的理解能力。', icon:'book'},
  {id:'writing', label:'学术写作', title:'学术写作', description:'关注文献综合、引用和研究对比表的生成。', icon:'pen'},
  {id:'analysis', label:'数据分析', title:'科研数据分析', description:'从真实科研任务出发，看看智能体在分析与编程中的表现。', icon:'chart'},
  {id:'prediction', label:'实验预测', title:'实验预测', description:'比较智能体对真实实验结果的预测能力。'},
  {id:'reproduction', label:'论文复现', title:'论文复现', description:'从论文到代码和实验，关注研究结果的复现能力。', icon:'layers'},
  {id:'visualization', label:'科研绘图', title:'科研绘图', description:'关注科学数据分析和可视化任务。', icon:'image'}
];
const extra = (id,name,source,url,variant,metric,detail) => ({id,name,extra:source,url,variant,metric,detail,family:name});
const litUrl='https://arxiv.org/html/2608.21374v2#S4.T1', rqaUrl='https://arxiv.org/html/2509.00496v2#S3.T3';
const figUrl='https://arxiv.org/html/2610.10066v1#S4.T7', chart2Url='https://aclanthology.org/2026.acl-long.616/', tideUrl='https://arxiv.org/html/2604.22192v2#S3.T1';
const research = (id, name, url, metric, variant=null) => extra(id,name,'research',url,variant,metric);
const drbUrl = 'https://huggingface.co/spaces/muset-ai/DeepResearch-Bench-Leaderboard';
const drb = [
  research('drb','DeepResearch Bench II',drbUrl,'报告综合分','GPT-5.5 评审'),
  research('drb-legacy','DeepResearch Bench II',drbUrl,'报告综合分','Gemini 2.5 评审 · 历史')
];
const hleUrl='https://artificialanalysis.ai/evaluations/hle-diamond';
const critUrl='https://artificialanalysis.ai/evaluations/critpt-v2';
const fsUrl='https://openai.com/index/frontierscience/';
const fmUrl='https://epoch.ai/frontiermath/tiers-1-4';
const sgiUrl='https://internscience.github.io/SGI-Page/';
const benchmarks = {
 reasoning:[
  research('aihot-science','AIHOT 科研','https://aihot.news/leaderboard/category/reasoning','AIHOT 科研评分'),
  research('hle','HLE-Diamond',hleUrl,'准确率 %','全部题目'),
  research('hle-reason','HLE-Diamond',hleUrl,'准确率 %','推理'),
  research('hle-knowledge','HLE-Diamond',hleUrl,'准确率 %','知识'),
  research('gpqa','GPQA Diamond','https://epoch.ai/benchmarks/gpqa-diamond','准确率 %'),
  research('crit-hard','CritPt v2',critUrl+'?critpt-subset=hard','研究级物理得分 %','困难子集'),
  research('crit-full','CritPt v2',critUrl,'研究级物理得分 %','完整集'),
  research('fs-research','FrontierScience',fsUrl,'准确率 %','科研任务'),
  research('fs-olympiad','FrontierScience',fsUrl,'准确率 %','竞赛题')
 ],
 agents:[
  research('vals-science','Vals Science Index','https://www.vals.ai/benchmarks/science_index','综合得分 %'),
  research('sle','Science’s Last Exam','https://sciences-last-exam.org/leaderboard','六项综合分'),
  research('sgi','SGI-Bench',sgiUrl,'SGI-Score')
 ],
 math:[
  research('fm13','FrontierMath v2',fmUrl,'准确率 %','Tier 1–3 · 基础至进阶'),
  research('fm4','FrontierMath v2',fmUrl,'准确率 %','Tier 4 · 研究级')
 ],
 overall:[extra('aa-index','Artificial Analysis','extended','https://artificialanalysis.ai/evaluations/artificial-analysis-intelligence-index',null,'Intelligence Index','Artificial Analysis 的独立综合评测；来源及指数版本见原榜。'), {id:'aihot',name:'AIHOT 综合',metric:'AIHOT 评分',detail:'AIHOT 汇总多家第三方评测，按编程、科研、办公、知识问答和真人盲选加权；评分为标准化指标。',url:'https://aihot.news/leaderboard',overall:true}, {id:'arena',name:'Arena · 文本盲选',metric:'Arena 评分',detail:'Arena 官方文本风格控制榜，依据用户盲选计算评分；主要反映对话偏好，包含历史模型。',url:'https://arena.ai/leaderboard/chat/text',overall:true}],
 literature:[...drb, {id:'inspire',name:'INSPIRE · 2026',metric:'nDCG@10',detail:'针对开放科研问题检索相关论文；476 个计算机科学问题，成绩来自 2026-09-27 预印本表 2。',url:'https://arxiv.org/html/2609.33233v1#S4.T2'}, extra('autoresearch-deep','AutoResearchBench','literature','https://cheryou.github.io/autoresearchbench.github.io/#leaderboard','定位指定论文','准确率 %'), extra('autoresearch-wide','AutoResearchBench','literature','https://cheryou.github.io/autoresearchbench.github.io/#leaderboard','查找论文集合','IoU %'), {id:'sciconbench',name:'SciConBench · 文献综合',metric:'证据 F1',detail:'基于医学系统综述检索并综合科学结论。',url:'https://sciconbench.cs.princeton.edu/',recent:true}, {id:'literature',name:'PaperFindingBench',metric:'调整后的微平均 F1',detail:'根据描述查找相关论文；指标以百分制显示。',url:'https://allenai.org/asta/bench'}],
 reading:[{id:'sciconbench',name:'SciConBench · 文献综合',metric:'证据 F1',detail:'依据医学系统综述衡量科学证据检索与综合；最新评测月的部分模型覆盖篇数不同。',url:'https://sciconbench.cs.princeton.edu/',recent:true}, extra('scidocbench','SciDocBench','literature','https://github.com/InternLM/SciDocBench#leaderboard',null,'综合分 / 100'), {id:'reading',name:'LitQA2-FullText',metric:'问答正确率',detail:'查找并阅读科学论文全文，回答文献问题。',url:'https://allenai.org/asta/bench'}],
 writing:[...drb, extra('litreview-utility','LitReview Arena','literature',litUrl,'总体效用','专家偏好 Elo'), extra('litreview-coverage','LitReview Arena','literature',litUrl,'文献覆盖','专家偏好 Elo'), extra('litreview-support','LitReview Arena','literature',litUrl,'论据支持','专家偏好 Elo'), extra('litreview-structure','LitReview Arena','literature',litUrl,'论文结构','专家偏好 Elo'), extra('litreview-suggestions','LitReview Arena','literature',litUrl,'研究建议','专家偏好 Elo'), extra('researchqa-coverage','ResearchQA','literature',rqaUrl,'规则覆盖','覆盖率 %'), extra('researchqa-preference','ResearchQA','literature',rqaUrl,'裁判偏好','偏好 Elo'), {id:'sciconbench',name:'SciConBench · 文献综合',metric:'证据 F1',detail:'依据医学系统综述衡量科学结论综合。',url:'https://sciconbench.cs.princeton.edu/',recent:true}, {id:'english-writing',name:'英文写作参考',metric:'AI 评审分',detail:'一般英文写作质量参考，展示原榜全部已评分模型与量化配置，排名采用全部写作类别的原榜名次。',url:'https://aiwritingbenchmark.com/leaderboard/',recent:true}, {id:'writing',name:'ScholarQA-CS2',metric:'综合分',detail:'计算机科学文献综述，衡量内容和引用的覆盖与准确性。',url:'https://allenai.org/asta/bench'}, {id:'tables',name:'ArxivDIGESTables-Clean',metric:'表格评分',detail:'基于相关论文生成文献对比表，与论文发表的表格对照。',url:'https://allenai.org/asta/bench'}],
 analysis:[{id:'terminal-science',name:'Terminal-Bench Science',metric:'任务完成率',detail:'Vals AI 对 70 项多学科科研工作流的评测，涵盖数据处理与建模等任务；仅显示 Mini-SWE-agent 配置。',url:'https://www.vals.ai/benchmarks/terminal-bench-science',recent:true}, extra('naturebench','NatureBench','extended','https://frontisai.github.io/NatureBench/',null,'超越论文 SOTA 比例 %'), {id:'swescience',name:'SWE-bench Science',metric:'任务完成率',detail:'科学软件仓库级问题修复，可参考科研编程能力。',url:'https://swescience.github.io/',recent:true}, {id:'science',name:'ScienceAgentBench',metric:'正确率',detail:'102 个科研数据分析任务 · SAB Self-Debug 配置；原榜已暂停新增模型。',url:'https://hal.cs.princeton.edu/scienceagentbench'}, {id:'discovery',name:'DiscoveryBench',metric:'发现评分',detail:'评估数据驱动的科学发现与已发表研究结果的复现。',url:'https://allenai.org/asta/bench'}],
 prediction:[{id:'spu',name:'Science Prediction Universe · SPU 公开任务',metric:'任务调整后 Spearman 相关系数',detail:'预测化学、材料、生物和医学中的真实湿实验结果。此表为 100 项公开任务的结果，不含 16 项私有任务；各配置实际评分的任务数量不同，组内排名仍有不确定性。原文测试中，除标注 medium 的配置外均使用 max 推理。',url:'https://www.unipat.ai/blog/SciencePredictionUniverse',recent:true},research('spu-private','SPU · 私有任务','https://arxiv.org/html/2611.15049v1#S3.T2','平均 Spearman 系数'),research('sgi-reasoning','SGI-Bench · 实验推理',sgiUrl,'准确率 %')],
 reproduction:[{id:'paperbench-science',name:'PaperBench Science',metric:'部分复现分',detail:'93 项论文复现任务；完整复现率为得分严格高于 90% 的任务比例，阶段分与部分复现分分别展示。',url:'https://pipelinelab.ai/blog/paperbench-expanded/',recent:true}, extra('frontiercs2','FrontierCS 2','extended','https://frontier-cs.org/',null,'超过参考实现的任务比例 %'), {id:'reproduction',name:'CORE-Bench Hard',metric:'任务正确率',detail:'依据论文和代码环境复现计算研究的结果。',url:'https://allenai.org/asta/bench'}],
 visualization:[
  research('paperbanana','PaperBananaBench','https://arxiv.org/html/2601.23265v2#S4.T1','方法示意图综合分'),
  ...[['full','复合图定位与复现','S8.T5','在 285 张复合图中定位并复现 328 个子图。目标匹配和子图隔离另列，不计入综合分。'],['image','原图复现','S6.T2','337 个子图，仅输入图像。'],['caption','图文复现','S6.T3','337 个子图，输入图像、图注与内容摘要。']].map(([id,variant,anchor,detail])=>({id:'scifigure-'+id,name:'SciFigure2Code',family:'SciFigure2Code',variant,metric:'综合分',detail,url:'https://arxiv.org/html/2609.08155v2#'+anchor,recent:true})),
  ...['Python','MATLAB','R','LaTeX'].map(language=>extra('figcode-'+language.toLowerCase(),'FigCodeBench','visual',figUrl,language,'MMOS', '2026 年论文固定结果；根据参考图生成可执行代码，四种语言分开评测。MMOS 为三个多模态评审的平均分。')), ...[['direct','原图复现'],['custom-raw','文本表格辅助'],['custom-figure','表格图片辅助'],['edit','图表编辑'],['longtable','长表转图']].map(([id,label])=>extra('chart2code-'+id,'Chart2Code · ACL','visual',chart2Url,label,'图像评分','ACL 2026 正式版固定结果；图像评分由模型评审，代码评分和执行率一并展示。低执行率可能影响图像评分。项目网站和其他论文版本的任务数不同。')), extra('charttide-high','ChartMimic · 2026 重测','visual',tideUrl,'高层评分','高层评分','CharTide 论文对 ChartMimic v2 Direct Mimic 的统一重测，600 张图；高层为 GPT-4o 图文一致性评分，与旧版榜单分开。'), extra('charttide-low','ChartMimic · 2026 重测','visual',tideUrl,'低层评分','低层评分','CharTide 论文对 ChartMimic v2 Direct Mimic 的统一重测，600 张图；低层为四维 F1，与旧版榜单分开。'), extra('tablebench-viz','TableBench · 可视化','visual','https://tablebench.github.io/',null,'可视化 Pass@1 %','表格数据转图的可视化子集；榜单混合产品、智能体和模型配置。886 题为整个基准规模。'), {id:'chart-direct',name:'ChartMimic · 原图复现',metric:'综合分',detail:'根据科学图表生成代码并复现原图，综合评价图表细节和整体效果。',url:'https://chartmimic.github.io/'}, {id:'chart-custom',name:'ChartMimic · 按要求修改',metric:'综合分',detail:'根据参考图表和修改要求生成绘图代码，评价修改后的图表效果。',url:'https://chartmimic.github.io/'}]
};
const logos = {OpenAI:'assets/openai.png',Anthropic:'assets/anthropic.png',DeepSeek:'assets/deepseek.png',Google:'assets/google.png',Qwen:'assets/qwen.png','Moonshot AI':'assets/moonshot.webp',MiniMax:'assets/minimax.png','Z.ai':'assets/zhipu.png',NVIDIA:'assets/nvidia.png',Meta:'assets/meta.svg',xAI:'assets/xai.svg',Xiaomi:'assets/mimo.svg',StepFun:'assets/stepfun.svg'};
const escapeHTML = value => String(value).replace(/[&<>"']/g, char => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[char]));
const $ = s => document.querySelector(s);
let selected = 'overall', selectedBenchmark = benchmarks.overall[0].id, currentRows = [], searchQuery = '', selectedView = 'ranking';
function provider(row){ const text=`${row.provider||''} ${row.model}`.toLowerCase(); if(/claude|anthropic|\b(?:fable|opus)\b/.test(text))return 'Anthropic'; if(/gemini|google/.test(text))return 'Google'; if(/deepseek/.test(text))return 'DeepSeek'; if(/qwen|alibaba/.test(text))return 'Qwen'; if(/moonshot|\bkimi/.test(text))return 'Moonshot AI'; if(/minimax/.test(text))return 'MiniMax'; if(/z\.ai|\bglm/.test(text))return 'Z.ai'; if(/nvidia|nemotron/.test(text))return 'NVIDIA'; if(/openai|\bgpt-|\bastra (medium|max)|\bo[1-9]/.test(text))return 'OpenAI'; if(/\bmeta\b|\bmuse\b/.test(text))return 'Meta'; if(/\bxai\b|\bgrok\b/.test(text))return 'xAI'; if(/xiaomi|\bmimo/.test(text))return 'Xiaomi'; if(/stepfun|\bstep\s*\d/.test(text))return 'StepFun'; return row.provider||''; }
const providerLogo = row => logos[provider(row)] || 'assets/unknown-model.svg';
function modelDisplayName(raw){
 const prefix=/^(anthropic|openai|google)\//i, knownPrefix=prefix.test(raw);
 let name=raw.replace(prefix,''), date='';
 if(/^together\/meta-llama\//i.test(raw))return raw.replace(/^together\/meta-llama\//i,'');
 if(knownPrefix){
   const dated=name.match(/-(\d{4}-\d{2}-\d{2}|\d{8})$/);
   if(dated){date=dated[1].replace(/^(\d{4})(\d{2})(\d{2})$/,'$1-$2-$3');name=name.slice(0,-dated[0].length);}
 }
 const title=s=>s.charAt(0).toUpperCase()+s.slice(1).toLowerCase();
 let match=name.match(/^claude-(opus|sonnet|haiku)-(\d+)(?:-(\d+))?$/i);
 if(match)name=`Claude ${title(match[1])} ${match[2]}${match[3]?'.'+match[3]:''}`;
 else if((match=name.match(/^claude-(opus|sonnet|haiku)-(\d+(?:\.\d+)?)(\s+\([^)]*\))$/i)))name=`Claude ${title(match[1])} ${match[2]}${match[3]}`;
 else if((match=name.match(/^(fable|opus) (\d+(?:\.\d+)?)(.*)$/i)))name=`Claude ${title(match[1])} ${match[2]}${match[3]}`;
 else if((match=name.match(/^claude-(\d+)(?:[-.](\d+))?-(opus|sonnet|haiku)$/i)))name=`Claude ${match[1]}${match[2]?'.'+match[2]:''} ${title(match[3])}`;
 else if((match=name.match(/^Claude-(\d+(?:\.\d+)?) (Opus|Sonnet|Haiku)(.*)$/i)))name=`Claude ${match[1]} ${title(match[2])}${match[3]}`;
 else if(knownPrefix && (match=name.match(/^gpt-(\d+(?:\.\d+)?[a-z]?)(.*)$/i)))name=`GPT-${match[1]}${match[2].replace(/-([a-z]+)/gi,(_,word)=>' '+title(word))}`;
 else if(knownPrefix && (match=name.match(/^(o\d+)(-mini)?$/i)))name=match[1].toLowerCase()+(match[2]?'-mini':'');
 else if(knownPrefix && (match=name.match(/^gemini-(\d+(?:\.\d+)?)-(.*)$/i)))name=`Gemini ${match[1]} ${match[2].replace(/[a-z]+/gi,title).replace(/-(?=[a-z])/gi,' ')}`;
 else if(knownPrefix)return raw;
 return name+(date?` (${date})`:'');
}
function submissionDate(row){
 const date=row.submittedAt?new Date(row.submittedAt):null;
 return date&&!Number.isNaN(date.getTime())?date.toLocaleString('zh-CN',{timeZone:'Asia/Shanghai',year:'numeric',month:'2-digit',day:'2-digit',hour:'2-digit',minute:'2-digit',second:'2-digit',hour12:false}):'';
}
function modelBenchmarkRows(rows){
 return rows.filter(r=>r.agent==='ReAct' && typeof r.model==='string' && r.model.trim() && !['none/none','mockllm/model','未公开模型'].includes(r.model.trim().toLowerCase()));
}
function renderNav(){ $('#nav').innerHTML = categories.map(c=>`<button type="button" class="nav-btn ${c.id===selected?'active':''}" data-category="${c.id}" ${c.id===selected?'aria-current="page"':''}>${c.label}</button>`).join(''); }
const isAIHot = id => id==='aihot'||id==='aihot-science';
const fixedIds = new Set(['inspire','paperbench-science','spu']);
function boardStatus(b,data) {
 if(b.id==='science'||b.id==='drb-legacy')return ['paused','暂停更新'];
 if(data.fixed||fixedIds.has(b.id)||/^(scifigure|chart2code|figcode|charttide|researchqa|litreview)-/.test(b.id))return ['fixed','固定结果'];
 if(b.id.startsWith('chart-')||['literature','reading','writing','discovery','reproduction','tables','autoresearch-deep','autoresearch-wide','scidocbench','swescience','tablebench-viz','sgi','sgi-reasoning'].includes(b.id))return ['sync','跟随原榜'];
 return ['live','持续更新'];
}
function boardMetadata(b,data,sourceTime,failed){
 const [state,label]=boardStatus(b,data);
 const source=b.id==='arena'||b.id==='inspire'?b.url:data.source||b.url;
 const epoch=['gpqa','fm13','fm4'].includes(b.id);
 const license=epoch?'<a href="https://creativecommons.org/licenses/by/4.0/" target="_blank" rel="noopener noreferrer">Epoch AI · CC BY 4.0</a>':'';
 const info=failed?'<span class="update-error">更新失败，显示上次成功采集的结果</span>':'';
 return `<div class="board-meta"><span class="board-state ${state}">${label}</span><span>${escapeHTML(sourceTime)}</span><a href="${escapeHTML(source)}" target="_blank" rel="noopener noreferrer">${data.fixed||state==='fixed'?'查看来源':'查看原榜'} ↗</a>${license}${info}</div>`;
}
function extraSnapshot(type){return type==='research'?researchData: type==='literature'?literatureExtraData:type==='visual'?visualExtraData:extendedData;}
function benchmarkToolbar(b, options, isScience, isChart, data){
 const visible=options.filter((o,i)=>!o.family||options.findIndex(item=>item.family===o.family)===i);
 const controls=visible.map(o=>{const active=o.id===b.id||!!o.family&&o.family===b.family;return `<button type="button" data-benchmark="${active?b.id:o.id}" class="${active?'active':''}" aria-pressed="${active}">${escapeHTML(o.name)}</button>`}).join('');
 const variants=b.family?options.filter(o=>o.family===b.family):[];
 const variantControl=variants.length>1?`<label class="variant-label"><span>测评项</span><select data-variant aria-label="选择 ${escapeHTML(b.name)} 测评项">${variants.map(o=>`<option value="${escapeHTML(o.id)}" ${o.id===b.id?'selected':''}>${escapeHTML(o.variant)}</option>`).join('')}</select></label>`:'';
 const note=isAIHot(b.id)?'AIHOT 的第三方评测综合分，覆盖不同能力，分数不是百分比。只展示原榜列出的模型；新模型需先被原榜纳入。':b.id==='arena'?'Arena 风格控制文本榜依据真人盲选评估对话偏好；评分和票数来自官方数据集，并不直接衡量科研能力。':b.id==='inspire'?'论文结果快照：统一检索工具和预算，原始 nDCG@10（0–1）越高越好；限计算机科学。':b.id==='sciconbench'?'医学系统综述上的证据综合，F1 转为百分制。仅显示原榜最新评测月份的结果；不同模型覆盖的综述篇数可能不同。':b.id==='english-writing'?'一般英文写作综合成绩，AI 裁判评分；不能代替学术引用与研究内容的准确性评估。':b.id==='terminal-science'?'Vals AI 评测 70 个多学科研究工作流，包含数据处理、模型校准与仿真；成绩反映模型与 Mini-SWE-agent 的组合。':b.id==='spu'?'智能体在每项任务中预测实验结果排序，每次最多运行 8 小时。分数为按任务难度调整的 Spearman 相关系数；随机排序平均为 0。超随机阈值指超过该任务随机排序的 95% 分位数。':b.id==='swescience'?'测试科学软件问题修复，模型与其编程智能体配置共同决定成绩；任务与科研数据分析不同。':b.id==='paperbench-science'?'测试 93 篇科学论文的复现；部分复现分为原始公布的评估指标，不等同于完整复现率。':b.id.startsWith('scifigure-')?'论文固定结果，评估图表视觉呈现及可执行绘图代码，不代表恢复原始数据。':isScience?'102 个科研数据分析任务；使用 SAB Self-Debug 配置。原榜 2026/10/05 提示部分成本被重复计算，且受影响程度不同。':isChart?'原榜综合评估图表细节与 GPT-4o 对整体效果的评价；执行率为绘图代码成功执行的比例。':'展示底层模型明确的 ReAct 记录。提交时间、代码版本和运行参数可能不同，请查看原始记录；原始指标按 0–100 显示。';
 const detail=data?.description||b.detail||'查看原榜了解评测方法。', source=data?.source||b.url;
 return `<div class="benchmark-toolbar"><div class="benchmark-select" aria-label="选择基准">${controls}</div>${variantControl}<details class="benchmark-info"><summary>评测说明</summary><div class="benchmark-info-body"><strong>${escapeHTML(b.name)}</strong><p>${escapeHTML(detail)}</p>${b.extra?'':`<p>${escapeHTML(note)}</p>`}<p>不同基准的任务和指标各不相同，请在相同基准与条件下比较。</p><a href="${escapeHTML(source)}" target="_blank" rel="noopener noreferrer">查看基准 ↗</a></div></details></div>`;
}
const topbar = $('.topbar');
// The card title is replaced on navigation, view changes and snapshot refreshes.
const titleObserver = new IntersectionObserver(([entry]) => {
 const aboveHeader = entry.boundingClientRect.bottom <= (entry.rootBounds?.top ?? topbar.offsetHeight);
 topbar.classList.toggle('show-board', !entry.isIntersecting && aboveHeader);
}, {rootMargin: `-${topbar.offsetHeight}px 0px 0px`});

function render(){
 const c=categories.find(x=>x.id===selected), options=benchmarks[selected], b=options.find(x=>x.id===selectedBenchmark)||options[0]; selectedBenchmark=b.id;
 renderNav(); $('#title').textContent=`${c.title}榜`;
 titleObserver.disconnect();
 $('#path-category').textContent=c.label;
 $('#path-name').textContent=b.name;
 $('#path-variant').textContent=b.variant||'';
 const isScience=b.id==='science', isChart=b.id.startsWith('chart-'), isInspire=b.id==='inspire', isRecent=!!b.recent, isOverall=!!b.overall, isExtra=!!b.extra;
 const collection=isExtra?extraSnapshot(b.extra):null;
 const data=isExtra?collection?.groups?.[b.id]:isScience?scienceData:isChart?chartData:isInspire?inspireData:isRecent?recentData?.groups?.[b.id]:isOverall?overallData?.groups?.[b.id]:astaData;
 const toolbar=benchmarkToolbar(b,options,isScience,isChart,data);
 if(!data){
   topbar.classList.remove('show-board');
   $('#content').innerHTML=toolbar+`<div class="card empty-card"><h2>数据暂不可用</h2><p>可先查看官方榜单。</p><a href="${escapeHTML(b.url)}" target="_blank" rel="noopener noreferrer">查看原始来源 ↗</a></div>`;
   return;
 }
 currentRows=isScience||isInspire||isRecent||isOverall||isExtra?data.rows:isChart?data.groups[b.id==='chart-direct'?'direct':'custom']:modelBenchmarkRows(data.groups[b.id]||[]);
 const sourceKey=isExtra?b.extra:isScience?'science':isChart?'chart':isInspire?'inspire':isRecent?'recent':isOverall?'overall':'asta';
 const latest=window.UPDATE_STATUS?.[sourceKey];
 const dates=currentRows.map(r=>r.submittedAt).filter(s=>s&&!Number.isNaN(new Date(s).getTime())).sort();
 const traceDates=isScience?currentRows.map(r=>r.traceUploadedAt).filter(Boolean).sort():[];
 const chartUpdate=isChart?data.updated?.[b.id==='chart-direct'?'direct':'custom']:null;
 const traceRow=isScience?currentRows.find(r=>r.traceUploadedAt===traceDates[traceDates.length-1]):null;
 const traceHistory=traceRow?.traceUrl?.replace('/resolve/main/','/blob/main/').split('?')[0];
 const dated=isRecent||isOverall||isExtra;
 const recentDate=dated?(/^\d{4}-\d{2}(?:-\d{2})?$/.test(data.updatedAt)||data.dateLabel.includes('发布')?data.updatedAt.slice(0,10):`${submissionDate({submittedAt:data.updatedAt})}（北京时间）`):'';
 const sourceTime=isInspire?`论文发布时间 ${data.publishedAt||'未提供'}`:dated?`${data.dateLabel} ${recentDate}`:isScience?(traceDates.length===currentRows.length?`所列记录最新上传 ${submissionDate({submittedAt:traceDates[traceDates.length-1]})}（北京时间）`:'原榜记录上传时间暂不可用'):isChart?(chartUpdate?`数据文件提交 ${submissionDate({submittedAt:chartUpdate.date})}（北京时间）`:'数据文件提交时间暂不可用'):dates.length?`所列模型最新提交 ${submissionDate({submittedAt:dates[dates.length-1]})}（北京时间）`:'原榜未提供提交时间';
 const failedList=isExtra?collection.failed:isRecent?recentData.failed:isOverall?overallData.failed:null;
 const failed=failedList?.includes(b.id)||(!failedList?.length&&latest?.ok===false);
 const metric=data.metric||b.metric, hasExecution=isChart||currentRows.some(r=>Number.isFinite(r.executionRate)), hasCode=currentRows.some(r=>Number.isFinite(r.codeScore)), paper=b.id==='paperbench-science', nature=b.id==='naturebench';
 const isAA=b.id==='aa-index', aihot=isAIHot(b.id), hasFrontier=isScience||aihot||isAA;
 const switcher=hasFrontier?`<div class="view-switch" role="group" aria-label="选择视图"><button type="button" data-view="ranking" aria-pressed="${selectedView==='ranking'}">榜单</button><button type="button" data-view="frontier" aria-pressed="${selectedView==='frontier'}">斩杀线</button></div>`:'';
 const head=`<div class="card-head"><div><div class="card-title">${escapeHTML(b.name)} <span class="count">${currentRows.length}</span></div>${boardMetadata(b,data,sourceTime,failed)}${b.id.startsWith('spu')?'<div class="card-sub">各配置完成的任务数不同，名次有不确定性。</div>':''}</div><div class="card-controls">${selectedView==='ranking'?'<input id="search" class="search" type="search" placeholder="搜索模型或配置" aria-label="搜索模型或配置">':''}${switcher}</div></div>`;
 if(hasFrontier && selectedView==='frontier'){
   const rows=isScience?currentRows:currentRows.filter(r=>Number.isFinite(r.cost)&&(isAA?r.cost>=0:r.cost>0));
   const missing=currentRows.length-rows.length;
   const summary=isAA?`按 Artificial Analysis 的每题加权成本与 Intelligence Index 比较。阴影中的模型存在成本不高、评分不低的选择。${missing?` ${missing} 个配置缺少成本，未纳入图表。`:''}`:aihot?`斩杀线连接各价格下的最高评分，阴影中的模型存在价格不高、评分不低的选择。价格按缓存命中、输入、输出 7∶2∶1 折算；${missing} 个价格未核验的模型未纳入图表。`:'斩杀线连接各成本下的最佳结果；阴影中的模型可找到成本不高、正确率不低的选择。原榜提示部分成本被高估且影响程度不同，斩杀线仅供参考。';
   const footer=isAA?'数据来源：<a href="https://artificialanalysis.ai/models?cost=intelligence-vs-cost-per-task" target="_blank" rel="noopener noreferrer">Artificial Analysis 官方成本图 ↗</a>。每题成本由原榜按实际评测的 Token 用量及价格计算。':aihot?'价格和评分按 AIHOT 页面展示的数值计算，折算价为近似值；DeepSeek V4.1 Flash 1017 为非高峰价，高峰期价格翻倍。实际费用取决于用量、缓存命中率及服务商定价。':'原榜 2026/10/05 提示成本存在重复计算；请结合原始运行条件比较。';
   $('#content').innerHTML=toolbar+`<section class="card frontier-card">${head}<div class="frontier-summary">${summary}</div><div class="chart-scroll"><div class="chart-frame" id="chart"></div></div><div id="frontier-capsules" class="frontier-capsules"></div><div id="chart-tooltip" class="chart-tooltip" role="tooltip" hidden></div><div class="table-foot">${footer}</div></section>`;
   drawChart(rows,metric);
 }else{
   $('#content').innerHTML=toolbar+`<section class="card">${head}<div class="table-wrap"><table><thead><tr><th>排名</th><th>模型 / 测试配置</th>${isAIHot(b.id)?'<th>上线日期</th><th>评测覆盖</th>':b.id==='arena'?'<th>投票数</th>':''}<th class="score-heading">${escapeHTML(metric)} ↑</th>${b.id==='spu'?'<th>95% 置信区间</th><th>已评分任务</th><th>超随机阈值</th>':''}${b.id.startsWith('drb')?'<th>信息召回</th><th>分析</th><th>表达</th>':''}${isScience?'<th>总成本</th>':''}${hasExecution?'<th>执行率</th>':''}${hasCode?'<th>代码评分</th>':''}${nature?'<th>达到论文 SOTA</th>':''}${paper?'<th>完整复现率</th><th>建模</th><th>执行</th><th>验证</th>':''}</tr></thead><tbody id="rows"></tbody></table></div><div class="table-foot">${isScience?`记录时间为原榜运行轨迹文件的上传时间；原榜 2026/10/05 提示部分成本被高估且影响程度不同。${traceHistory?` <a href="${escapeHTML(traceHistory)}" target="_blank" rel="noopener noreferrer">查看原始记录 ↗</a>`:''}`:isChart?`时间为原数据文件最近提交时间；执行率来自相同任务的官方榜单。${chartUpdate?.url?` <a href="${escapeHTML(chartUpdate.url)}" target="_blank" rel="noopener noreferrer">查看文件历史 ↗</a>`:''}`:isExtra?escapeHTML(data.description||b.detail||'评测条件与原始记录见来源。'):isRecent||isOverall?escapeHTML(b.detail):isInspire?'论文表 2 的固定结果，适用计算机科学任务。':'仅展示底层模型明确的 ReAct 记录；提交时间、代码版本和运行参数可能不同。'}</div></section>`;
   $('#search').value=searchQuery; renderRows(searchQuery); $('#search').addEventListener('input',e=>{searchQuery=e.target.value;renderRows(searchQuery)});
 }
 titleObserver.observe($('.card-title'));
}
function renderRows(query){
 const q=query.trim().toLowerCase(), isScience=selectedBenchmark==='science', isChart=selectedBenchmark.startsWith('chart-'), isInspire=selectedBenchmark==='inspire', choice=benchmarks[selected].find(b=>b.id===selectedBenchmark), isRecent=!!choice?.recent, isOverall=!!choice?.overall, isAsta=!isScience&&!isChart&&!isInspire&&!isRecent&&!isOverall&&!choice?.extra, hasExecution=isChart||currentRows.some(r=>Number.isFinite(r.executionRate)), hasCode=currentRows.some(r=>Number.isFinite(r.codeScore)), paper=selectedBenchmark==='paperbench-science', nature=selectedBenchmark==='naturebench'; let lastRank=0;
 const ranked=currentRows.map((r,i)=>{const prev=currentRows[i-1];const value=r.scoreRaw??r.score;const rank=(isOverall||choice?.extra==='research'||selectedBenchmark==='english-writing'||selectedBenchmark==='spu')&&Number.isInteger(r.rank)?r.rank:prev&&value===(prev.scoreRaw??prev.score)?lastRank:i+1;lastRank=rank;return {...r,rank}});
 const rows=ranked.filter(r=>`${r.model} ${r.rawModel||''} ${modelDisplayName(r.model)} ${r.agent} ${provider(r)}`.toLowerCase().includes(q));
 const cell=(value,suffix='',precision=2)=>`<td class="cost">${Number.isFinite(value)?value.toFixed(precision)+suffix:'—'}</td>`;
 $('#rows').innerHTML=rows.length?rows.map(r=>{
   const p=provider(r), logo=Object.hasOwn(logos,p)
     ? `<img class="provider-logo" src="${providerLogo(r)}" alt="">`
     : `<span class="provider-logo provider-initial" aria-hidden="true">${escapeHTML(Array.from(p||r.model)[0].toUpperCase())}</span>`;
   const url=isScience?scienceData.source:r.source, title=modelDisplayName(r.model), date=isAsta?submissionDate(r):'';
   const agent=hasExecution?String(r.agent).replace(/ · 执行率 [\d.]+%/,''):r.agent;
   const detail=`${agent}${p?' · '+p:''}${selectedBenchmark==='spu'?` · 已评分 ${r.scoredTasks}/${r.totalTasks} 项`:''}${r.sourceDate?' · '+r.sourceDate:''}${isAIHot(selectedBenchmark)&&r.cost==null?' · 价格缺失或待核验':''}${isAsta?(date?` · 提交 ${date}（北京时间）`:' · 提交时间未提供'):''}`;
   const extra=isAIHot(selectedBenchmark)?`<td class="cost">${escapeHTML(r.releaseDate)}</td><td class="cost">${r.benchmarkCount} 项 · ${r.coveragePercent}%</td>`:selectedBenchmark==='arena'?`<td class="cost">${r.votes.toLocaleString()}</td>`:'';
   const score=r.score.toFixed(isInspire||selectedBenchmark.startsWith('spu')?3:isAIHot(selectedBenchmark)?1:selectedBenchmark==='arena'?0:2);
   return `<tr><td class="rank ${r.rank<=3?'top':''}">${String(r.rank).padStart(2,'0')}</td><td><div class="model-cell">${logo}<span><a class="model-name model-source" href="${escapeHTML(url)}" target="_blank" rel="noopener noreferrer" title="原始标识：${escapeHTML(r.rawModel||r.model)}" aria-label="查看 ${escapeHTML(title)} 的原始记录">${escapeHTML(title)}</a><span class="model-sub">${escapeHTML(detail)}</span></span></div></td>${extra}<td class="score"${selectedBenchmark==='arena'?` title="原榜评分区间：${r.ratingLower.toFixed(0)}–${r.ratingUpper.toFixed(0)}"`:''}>${score}${isScience?'%':''}</td>${selectedBenchmark==='spu'?`<td class="cost">${r.scoreLow.toFixed(3)}–${r.scoreHigh.toFixed(3)}</td><td class="cost">${r.scoredTasks} / ${r.totalTasks}</td><td class="cost">${r.aboveChance} (${r.aboveChancePercent}%)</td>`:''}${isScience?`<td class="cost">$${r.cost.toFixed(2)}</td>`:''}${selectedBenchmark.startsWith('drb')?cell(r.recall)+cell(r.analysis)+cell(r.presentation):''}${hasExecution?cell(r.executionRate,'%',1):''}${hasCode?cell(r.codeScore):''}${nature?cell(r.matchRate,'%',2):''}${paper?cell(r.fullRate,'%',2)+cell(r.modeling,'',1)+cell(r.execution,'',1)+cell(r.validation,'',1):''}</tr>`;
 }).join(''):`<tr><td colspan="${3+(selectedBenchmark.startsWith('drb')?3:0)+(isAIHot(selectedBenchmark)?2:selectedBenchmark==='arena'?1:0)+(selectedBenchmark==='spu'?3:0)+(isScience?1:0)+(hasExecution?1:0)+(hasCode?1:0)+(nature?1:0)+(paper?4:0)}">${currentRows.length?'没有找到匹配的结果。':'暂无符合条件的模型结果。'}</td></tr>`;
 const labels=[...document.querySelectorAll('.table-wrap th')].map(th=>th.textContent);
 for(const row of document.querySelectorAll('#rows tr')){
   const summary=[...row.querySelectorAll('td.cost')].map(td=>labels[td.cellIndex]+' '+td.textContent);
   if(!summary.length)continue;
   const info=document.createElement('span');
   info.className='mobile-details';
   info.textContent=summary.join(' · ');
   row.querySelector('.model-sub').after(info);
 }
}
function paretoFrontier(rows){
 const sorted=[...rows].sort((a,b)=>a.cost-b.cost||b.score-a.score); let best=-Infinity;
 return sorted.filter(row=>{if(row.score>best){best=row.score;return true}return false});
}
function placeChartLabels(points, bounds){
 const placed=[];
 const overlap=(a,b)=>a.x < b.x+b.width+4 && a.x+a.width+4 > b.x && a.y < b.y+b.height+4 && a.y+a.height+4 > b.y;
 for(const point of points){
   const width=Math.min(bounds.width,point.labelWidth??Math.max(50,8+point.label.length*6.5)), height=30;
   const positions=[], offsets=[20,-width-20,24,-width-24,28,-width-28];
   for(let dy=0;dy<=36;dy+=12){
     for(const vertical of dy?[dy,-dy]:[0]){
       for(const horizontal of offsets){
         const x=Math.max(bounds.x,Math.min(bounds.x+bounds.width-width,point.x+horizontal));
         const y=Math.max(bounds.y,Math.min(bounds.y+bounds.height-height,point.y+vertical-height/2));
         const candidate={x,y,width,height};
         if(placed.some(previous=>!previous.hidden&&overlap(candidate,previous)) || (bounds.obstacles||[]).some(icon=>overlap(candidate,icon))) continue;
         const dx=Math.max(x-point.x,point.x-x-width,0),dy=Math.max(y-point.y,point.y-y-height,0);
         const distance=Math.hypot(dx,dy);
         if(distance>30)continue;
         positions.push({...candidate,distance});
       }
     }
   }
   // ponytail: hide labels that cannot fit near their marker; hover or focus reveals them without implying a false association.
   const best=positions.sort((a,b)=>a.distance-b.distance)[0];
   if(!best){placed.push({...point,hidden:true});continue;}
   placed.push({...point,...best});
 }
 return placed;
}
function sizeChartMarkers(points){
 const sizes=points.map(p=>p.onFront?34:24);
 for(let i=0;i<points.length;i++)for(let j=i+1;j<points.length;j++){
   const clearance=Math.max(Math.abs(points[i].x-points[j].x),Math.abs(points[i].y-points[j].y))-2;
   if(clearance>0 && sizes[i]+sizes[j]>2*clearance){
     const scale=2*clearance/(sizes[i]+sizes[j]);
     sizes[i]=Math.max(12,sizes[i]*scale); sizes[j]=Math.max(12,sizes[j]*scale);
   }
 }
 // ponytail: identical or extremely close coordinates can overlap at the minimum size; cluster them if dense datasets require it.
 return sizes;
}
function drawChart(rows,metric){
 const isAA=selectedBenchmark==='aa-index', aihot=isAIHot(selectedBenchmark), isScience=selectedBenchmark==='science';
 if(!rows.length){$('#chart').innerHTML=`<p class="frontier-summary">${isAA?'当前快照暂无每题成本，可查看下方官方成本图。':'暂无可比较的价格数据。'}</p>`;return;}
 const scoreUnit=isScience?'%':'', currency=aihot?'¥':'$';
 const costLabel=isAA?'每题成本':aihot?'折算价':'总成本';
 const costAxis=isAA?'每题加权成本 / 美元':aihot?'折算价 / 人民币 / 百万 Token':'总成本 / 美元';
 const costNumber=new Intl.NumberFormat('en-US',{useGrouping:false,minimumFractionDigits:2,maximumFractionDigits:isAA?6:2});
 const score=r=>`${r.score.toFixed(aihot?1:2)}${scoreUnit}`,cost=r=>`${currency}${costNumber.format(r.cost)}`;
 const frame=$('#chart'),w=Math.max(1080,Math.min(1400,frame.clientWidth)),h=Math.max(320,Math.min(700,innerHeight-(frame.getBoundingClientRect().top+scrollY)-18)),left=65,right=30,top=35,bottom=65;
 const maxCost=Math.max(...rows.map(r=>r.cost)),minCost=Math.min(...rows.map(r=>r.cost));
 const logarithmic=minCost>0 && maxCost/minCost>=10;
 const xMin=logarithmic?Math.floor(Math.log10(minCost)):0;
 const xMax=logarithmic?Math.ceil(Math.log10(maxCost)):isAA?(maxCost||1):Math.max(10,Math.ceil(maxCost/10)*10);
 const minY=Math.max(0,Math.floor((Math.min(...rows.map(r=>r.score))-2)/5)*5);
 const maxY=Math.max(minY+5,Math.ceil((Math.max(...rows.map(r=>r.score))+2)/5)*5);
 const x=v=>left+(w-left-right)*(logarithmic?(Math.log10(v)-xMin)/(xMax-xMin):v/xMax);
 const y=v=>h-bottom-(h-top-bottom)*(v-minY)/(maxY-minY);
 const front=paretoFrontier(rows);
 const grid=Array.from({length:5},(_,i)=>minY+i*(maxY-minY)/4).map(v=>`<line class="chart-grid" x1="${left}" x2="${w-right}" y1="${y(v)}" y2="${y(v)}"/><text class="axis-text" x="${left-10}" y="${y(v)+4}" text-anchor="end">${Number(v.toFixed(1))}${scoreUnit}</text>`).join('');
 const ticks=logarithmic?Array.from({length:xMax-xMin+1},(_,i)=>10**(xMin+i)):Array.from({length:5},(_,i)=>i*xMax/4);
 const xticks=ticks.map(v=>`<line class="chart-grid" x1="${x(v)}" x2="${x(v)}" y1="${top}" y2="${h-bottom}"/><text class="axis-text" x="${x(v)}" y="${h-bottom+22}" text-anchor="middle">${currency}${Number(v.toFixed(isAA?6:2))}</text>`).join('');
 const stairs=front.map((r,i)=>i?`H ${x(r.cost)} V ${y(r.score)}`:`M ${x(r.cost)} ${y(r.score)}`).join(' ');
 const last=front[front.length-1],shade=`${stairs} H ${w-right} V ${h-bottom} H ${x(front[0].cost)} Z`;
 const textMeasure=document.createElement('canvas').getContext('2d');
 textMeasure.font="700 11px 'DM Sans','Noto Sans SC',sans-serif";
 const mapped=rows.map((r,index)=>{const label=modelDisplayName(r.model).replace(/\s+\([A-Za-z]+ \d{4}\)$/,'');return {index,x:x(r.cost),y:y(r.score),label,labelWidth:Math.max(textMeasure.measureText(label).width,textMeasure.measureText(`${score(r)} · ${cost(r)}`).width)+6,onFront:front.some(f=>f.cost===r.cost&&f.score===r.score)}});
 const sizes=sizeChartMarkers(mapped);
 const markers=mapped.map((p,i)=>({...p,drawX:p.x,drawY:p.y,size:sizes[i],box:{x:p.x-sizes[i]/2,y:p.y-sizes[i]/2,width:sizes[i],height:sizes[i]}}));
 const positions=placeChartLabels(markers.filter(p=>p.onFront).map(p=>({...p,x:p.drawX,y:p.drawY})).sort((a,b)=>a.y-b.y),{x:left,y:top,width:w-left-right,height:h-top-bottom,obstacles:markers.map(p=>p.box)});
 const labelByIndex=Object.fromEntries(positions.map(p=>[p.index,p]));
 const labels=[...markers].sort((a,b)=>Number(a.onFront)-Number(b.onFront)).map(point=>{
   const p=labelByIndex[point.index]||{...point,hidden:true};
   const r=rows[p.index],logo=providerLogo(r),size=point.size;
   return `<g class="chart-model ${p.onFront?'':'is-dominated'}" data-point="${p.index}" tabindex="0" role="button" aria-describedby="chart-tooltip" aria-label="${escapeHTML(modelDisplayName(r.model))}，${metric} ${score(r)}，${costLabel} ${cost(r)}，${p.onFront?'位于斩杀线':'被支配'}"><rect class="chart-marker" x="${point.drawX-size/2}" y="${point.drawY-size/2}" width="${size}" height="${size}" rx="${p.onFront?10:7}"/>${logo?`<image href="${logo}" x="${point.drawX-(size-8)/2}" y="${point.drawY-(size-8)/2}" width="${size-8}" height="${size-8}"/>`:''}${p.hidden?'':`<text class="chart-label-name" x="${p.x}" y="${p.y+12}">${escapeHTML(p.label)}</text><text class="chart-label-value" x="${p.x}" y="${p.y+25}">${score(r)} · ${cost(r)}</text>`}</g>`;
 }).join('');
 const hiddenLabels=positions.filter(p=>p.hidden).length;
 $('.frontier-summary').insertAdjacentHTML('beforeend',` 阴影中的模型可悬停或聚焦查看详情。${hiddenLabels?` ${hiddenLabels} 个线上的密集点名称请悬停查看。`:''}`);
 $('#chart').innerHTML=`<svg viewBox="0 0 ${w} ${h}" role="group" aria-label="模型${costLabel}与${metric}斩杀线，图标位于实际坐标，悬停或聚焦可查看详情"><path class="dominated-area" d="${shade}"/>${grid}${xticks}<path class="frontier" d="${stairs}"/><path class="frontier-extension" d="M ${x(last.cost)} ${y(last.score)} H ${w-right}"/>${labels}<text class="axis-text" x="${w-right}" y="${h-15}" text-anchor="end">${costAxis}${logarithmic?'（对数坐标）':''}</text></svg>`;
 $('#frontier-capsules').innerHTML=`<div class="capsule-title"><strong>斩杀线</strong><span>${front.length} 个模型 · 按${costLabel}从低到高</span></div><div class="capsule-list">${front.map((r,i)=>{const previous=front[i-1],label=modelDisplayName(r.model).replace(/\s+\([A-Za-z]+ \d{4}\)$/,'');const comparison=previous?(previous.cost>0?`${costLabel} ×${(r.cost/previous.cost).toFixed(1)} · `:'')+`${metric} +${(r.score-previous.score).toFixed(aihot?1:2)} ${isScience?'个百分点':'分'}`:`最低${costLabel}`;return `<button type="button" class="frontier-capsule" data-capsule="${rows.indexOf(r)}"><span class="capsule-name"><img src="${providerLogo(r)}" alt="">${escapeHTML(label)}</span><span class="capsule-score">${score(r)} <small>· ${cost(r)}</small></span><span class="capsule-comparison">${comparison}</span></button>`}).join('')}</div>`;
 const chart=$('#chart'), tooltip=$('#chart-tooltip');
 function show(target){
   const r=rows[Number(target.dataset.point)],onFront=front.some(f=>f.cost===r.cost&&f.score===r.score);
   tooltip.innerHTML=`<strong>${escapeHTML(modelDisplayName(r.model))}</strong><span>${escapeHTML(r.provider)} · ${escapeHTML(r.agent)}</span><dl><dt>${metric}</dt><dd>${score(r)}</dd><dt>${costLabel}</dt><dd>${cost(r)}</dd>${aihot?`<dt>缓存 / 输入 / 输出</dt><dd>¥${r.cachePrice} / ${r.inputPrice} / ${r.outputPrice}</dd><dt>评测覆盖</dt><dd>${r.benchmarkCount} 项 · ${r.coveragePercent}%</dd>`:''}</dl><div class="tooltip-status">${onFront?'位于斩杀线':'阴影区域 · 存在更优选择'}</div>`;
   tooltip.hidden=false;
   const box=target.querySelector('.chart-marker').getBoundingClientRect(), tip=tooltip.getBoundingClientRect();
   tooltip.style.left=`${Math.max(8,Math.min(innerWidth-tip.width-8,box.right+10))}px`;
   tooltip.style.top=`${Math.max(8,Math.min(innerHeight-tip.height-8,box.top))}px`;
 }
 chart.addEventListener('pointerover',e=>{const target=e.target.closest('[data-point]');if(target)show(target)});
 chart.addEventListener('pointerout',e=>{if(e.target.closest('[data-point]')&&!e.relatedTarget?.closest?.('[data-point]'))tooltip.hidden=true});
 chart.addEventListener('focusin',e=>{const target=e.target.closest('[data-point]');if(target)show(target)});
 chart.addEventListener('focusout',()=>{tooltip.hidden=true});
 chart.addEventListener('click',e=>{const target=e.target.closest('[data-point]');if(target)show(target)});
 chart.addEventListener('keydown',e=>{if(e.key==='Escape')tooltip.hidden=true});
 $('#frontier-capsules').addEventListener('click',e=>{const capsule=e.target.closest('[data-capsule]');if(!capsule)return;const target=chart.querySelector(`[data-point="${capsule.dataset.capsule}"]`);target?.scrollIntoView({block:'nearest',inline:'nearest'});target?.focus()});
}
function navigate(category,id){
 selected=category;
 selectedBenchmark=id||benchmarks[category][0].id;
 searchQuery='';selectedView='ranking';
 if(location.protocol!=='file:')history.replaceState(null,'','#'+selected+'/'+selectedBenchmark);
 render();
}
function readLocation(){
 const [category,id]=location.hash.slice(1).split('/');
 if(categories.some(c=>c.id===category)){
   selected=category;
   selectedBenchmark=benchmarks[category].find(b=>b.id===id)?.id||benchmarks[category][0].id;
   selectedView='ranking';searchQuery='';
 }
 render();
}
window.addEventListener('hashchange',readLocation);
$('#nav').addEventListener('click',e=>{const button=e.target.closest('[data-category]'); if(button){navigate(button.dataset.category)}});
$('#content').addEventListener('click',e=>{const view=e.target.closest('[data-view]');if(view){selectedView=view.dataset.view;render();return}const button=e.target.closest('[data-benchmark]');if(button){navigate(selected,button.dataset.benchmark)}});
$('#content').addEventListener('change',e=>{if(e.target.matches('[data-variant]')){navigate(selected,e.target.value)}});
let chartResize;
window.addEventListener('resize',()=>{if(selectedView==='frontier'&&$('#chart')){cancelAnimationFrame(chartResize);chartResize=requestAnimationFrame(render)}});
readLocation();

// Reload locally updated snapshots while the page remains open.
async function reloadSnapshots(){
 const before=[scienceData?.capturedAt,astaData?.capturedAt,chartData?.capturedAt,inspireData?.capturedAt,recentData?.capturedAt,overallData?.capturedAt,literatureExtraData?.capturedAt,visualExtraData?.capturedAt,extendedData?.capturedAt,researchData?.capturedAt,JSON.stringify(window.UPDATE_STATUS)];
 for(const file of ['data.js','asta-data.js','chart-data.js','inspire-data.js','recent-data.js','overall-data.js','literature-extra-data.js','visual-extra-data.js','extended-data.js','research-data.js','update-status.js']){
   await new Promise(resolve=>{const script=document.createElement('script');script.src=file+'?refresh='+Date.now();script.onload=script.onerror=()=>{script.remove();resolve()};document.head.appendChild(script)});
 }
 scienceData=window.BENCHMARK_DATA;astaData=window.ASTA_DATA;chartData=window.CHART_DATA;inspireData=window.INSPIRE_DATA;recentData=window.RECENT_DATA;overallData=window.OVERALL_DATA;literatureExtraData=window.LITERATURE_EXTRA_DATA;visualExtraData=window.VISUAL_EXTRA_DATA;extendedData=window.EXTENDED_DATA;researchData=window.RESEARCH_DATA;
 const after=[scienceData?.capturedAt,astaData?.capturedAt,chartData?.capturedAt,inspireData?.capturedAt,recentData?.capturedAt,overallData?.capturedAt,literatureExtraData?.capturedAt,visualExtraData?.capturedAt,extendedData?.capturedAt,researchData?.capturedAt,JSON.stringify(window.UPDATE_STATUS)];
 if(JSON.stringify(before)!==JSON.stringify(after))render();
}
setInterval(reloadSnapshots,5*60*1000);
