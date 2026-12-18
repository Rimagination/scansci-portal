"""Public research benchmarks. Parse published data, never evaluate upstream scripts."""
from collections import Counter
import csv
import html
import io
import json
import re
import sys
import time
import zipfile
from concurrent.futures import ThreadPoolExecutor
from datetime import datetime, timezone
from pathlib import Path
from urllib.request import Request, urlopen

from source_tables import Tables
from update_overall import aihot
from update_recent import rows_for

TARGET = Path(__file__).with_name('research-data.js')
PREFIX = 'window.RESEARCH_DATA = '
EPOCH = 'https://epoch.ai'
AA = 'https://artificialanalysis.ai/evaluations/'
SLE = 'https://sciences-last-exam.org/'
DRB = 'https://huggingface.co/spaces/muset-ai/DeepResearch-Bench-Leaderboard'
SGI = 'https://internscience.github.io/SGI-Page/'


def now():
    return datetime.now(timezone.utc).isoformat(timespec='seconds')


def fetch(url, binary=False):
    for attempt in range(2):
        try:
            with urlopen(Request(url, headers={'User-Agent': 'Mozilla/5.0 ScanSci-ResearchIndex/1.0'}), timeout=35) as response:
                data = response.read(16_000_001)
            if len(data) > 16_000_000:
                raise ValueError('Oversized source')
            return data if binary else data.decode('utf8')
        except OSError:
            if attempt:
                raise
            time.sleep(2)


def after(text, marker):
    return json.JSONDecoder().raw_decode(text.split(marker, 1)[1].lstrip())[0]


def entry(model, agent, value, url, **fields):
    value = float(value)
    if not model.strip() or not agent or not 0 <= value <= 100:
        raise ValueError('Invalid model or score')
    return dict(model=model.strip(), agent=agent, score=round(value, 4),
                scoreRaw=value, source=url, **fields)


def board(url, rows, description, minimum, date=None, label='原榜更新', fixed=False):
    if len(rows) < minimum or len({(r['model'], r['agent']) for r in rows}) != len(rows):
        raise ValueError('Incomplete or duplicate rows')
    if date:
        datetime.fromisoformat(date.replace('Z', '+00:00'))
    rows.sort(key=lambda r: -r['scoreRaw'])
    return dict(source=url, rows=rows, description=description, updatedAt=date or now(),
                dateLabel=label if date else '数据采集', fixed=fixed)


def aihot_published_research(page):
    """Read AIHOT's own research board from its public multi-board snapshot."""
    raw = after(page, 'window.__reactRouterContext.streamController.enqueue(')
    pool = json.loads(raw)
    if not isinstance(pool, list) or not 5 <= len(pool) <= 100000:
        raise ValueError('Invalid AIHOT data table')

    # AIHOT serializes its router data as an indexed JSON list. Only resolve
    # fields used by the public ranking, without running any supplied code.
    def read(index):
        if index == -5:  # undefined
            return None
        if type(index) is not int or not 0 <= index < len(pool):
            raise ValueError('Unexpected AIHOT reference')
        value = pool[index]
        if isinstance(value, dict):
            return {pool[int(key[1:])]: ref for key, ref in value.items()}
        return value

    def field(parent, key):
        return read(parent[key])

    def display_price(value):
        if value is None:
            return None
        if not isinstance(value, (int, float)) or not 0 <= value < 1e7:
            raise ValueError('Invalid AIHOT price')
        return round(value, 4 if value < 0.1 else 2)

    data = field(field(read(0), 'loaderData'), 'leaderboard-boards')
    updated = field(field(data, 'run'), 'generatedAt')
    models = field(data, 'models')
    boards = [read(i) for i in field(data, 'boards')]
    science = next(b for b in boards if field(field(b, 'board'), 'key') == 'reasoning')
    url = 'https://aihot.news/leaderboard/category/reasoning'
    rows = []
    for index in field(science, 'entries'):
        item = read(index)
        slug, rank = field(item, 'slug'), field(item, 'rank')
        info = field(models, slug)
        model = field(info, 'model')
        if not re.fullmatch('[a-z0-9-]+', slug) or rank != len(rows)+1 or field(model, 'slug') != slug:
            raise ValueError('Unexpected AIHOT ranking')
        coverage = field(item, 'coverage')
        count = field(item, 'sourceCount')
        if not 0 <= coverage <= 1 or not isinstance(count, int) or count < 1:
            raise ValueError('Invalid AIHOT coverage')
        prices = field(info, 'price') or {}
        cache, inp, out = [display_price(field(prices,k)) if k in prices else None
                           for k in ('cachedCny', 'inputCny', 'outputCny')]
        cost = None if None in (cache, inp, out) else (cache * 7 + inp * 2 + out) / 10
        rows.append(entry(field(model,'name'), 'AIHOT 科研', field(item,'score'),
                          f'https://aihot.news/leaderboard/{slug}?from=reasoning',
                          rank=rank, provider=field(model,'provider'), releaseDate=field(model,'releasedAt'),
                          benchmarkCount=count, coveragePercent=int(coverage*100 + 0.5),
                          cachePrice=cache, inputPrice=inp, outputPrice=out, cost=cost))
    if len(rows) < 50:
        raise ValueError('Incomplete AIHOT research board')
    return dict(source=url, updatedAt=updated, rows=rows)


def aihot_science():
    try:
        data = aihot_published_research(fetch('https://aihot.news/leaderboard'))
    except (ValueError, OSError, TypeError, KeyError, IndexError, StopIteration):
        data = aihot(science=True)
    return {'aihot-science': board(data['source'], data['rows'],
            'AIHOT 科研分类的标准化评分，含数学、物理、逻辑和科研工作流等评测。不同模型的评测覆盖率有差异，分差小于 3 分时名次可能变化。',
            40, data['updatedAt'])}


def vals():
    url = 'https://www.vals.ai/benchmarks/science_index'
    page = fetch(url)
    table = Tables()
    table.feed(page)
    date = datetime.strptime(re.search(r'Updated\s+(\d+/\d+/\d{4})', page)[1], '%m/%d/%Y')
    rows = []
    for rank, model, value, cost, tokens, duration in rows_for(table, ['Rank', 'Model', 'Accuracy', 'Cost / Test']):
        if int(rank) != len(rows) + 1 or not value.endswith('%'):
            raise ValueError('Vals rank or unit changed')
        detail = 'Vals AI' + (f' · 每题 {cost}' if cost.startswith('$') else '')
        rows.append(entry(model, detail, value[:-1], url, rank=int(rank)))
    return {'vals-science': board(url, rows,
            'Vals AI 将 BioMysteryBench、MysteryMechanism 和 Terminal-Bench Science 等权平均。费用为原榜每项测试的平均费用。',
            30, date.date().isoformat())}


def epoch():
    buf = fetch(EPOCH + '/data/benchmark_data.zip', binary=True)
    out = {}
    with zipfile.ZipFile(io.BytesIO(buf)) as archive:
        def records(name):
            if archive.getinfo(name).file_size > 15_000_000:
                raise ValueError('Unexpected Epoch CSV size')
            return csv.DictReader(io.StringIO(archive.read(name).decode('utf-8-sig')))
        names = {r['model_version']: r['display_name'] for r in records('model_metadata.csv') if r['display_name']}
        meta = {r['source_file']: r for r in records('benchmark_metadata.csv')}
        for key, filename, title, desc, count in [
            ('gpqa', 'gpqa_diamond.csv', 'GPQA Diamond', '物理、化学和生物的博士级选择题。高分模型间差距较小。', 330),
            ('fm13', 'frontiermath_tiers_1_3_v2.csv', 'FrontierMath v2 · Tier 1–3', '第 1 至 3 级私有题集，从本科数学到研究生层次的探索题。', 120),
            ('fm4', 'frontiermath_tier_4_v2.csv', 'FrontierMath v2 · Tier 4', '第 4 级私有题集，考查研究级数学问题。', 85),
        ]:
            if meta[filename]['score_column'] != 'Best score (across scorers)' or meta[filename]['superseded_by']:
                raise ValueError('Epoch version or metric changed')
            url = EPOCH + ('/benchmarks/gpqa-diamond?tab=leaderboard&view=table' if key == 'gpqa' else '/frontiermath/tiers-1-4')
            rows, starts = [], []
            for item in records(filename):
                raw = item['Model version']
                if item['Started at']:
                    starts.append(item['Started at'])
                value = float(item['Best score (across scorers)']) * 100
                rows.append(entry(names.get(raw, raw), title, value, url, rawModel=raw,
                                  provider=item['Organization']))
            counts = Counter(r['model'] for r in rows)
            for row in rows:
                if counts[row['model']] > 1:
                    row['agent'] = row['rawModel']
            out[key] = board(url, rows, desc + ' 来源为 Epoch AI《Capabilities & benchmarking》（CC BY 4.0），按原表指定的跨评分器最佳得分换算为百分制。每个版本及推理配置独立展示。',
                             count, max(starts), '所列评测最近启动')
    return out


def artificial(slug):
    url = AA + slug
    page = fetch(url).replace('\\"', '"')
    if slug == 'hle-diamond':
        models = after(page, '"initialModels":')
        out = {}
        for key, part, title in [('hle', None, '全部'), ('hle-reason', 'reasoning', '推理'), ('hle-knowledge', 'knowledge', '知识')]:
            rows = []
            for m in models:
                areas = m['scoreByPartition']
                if abs((areas['knowledge'] + areas['reasoning']) / 2 - m['score']) > 0.00001:
                    raise ValueError('HLE partitions changed')
                score = areas[part] if part else m['score']
                rows.append(entry(m['name'], 'HLE-Diamond · ' + title, score * 100, url, provider=m['creator']['name']))
            out[key] = board(url, rows, 'Artificial Analysis 独立评测。1,000 道跨学科难题，知识和推理各 500 道，含图像题。模型不使用工具。仅收录原榜公开展示的配置。', 25)
        return out
    out = {}
    for key, suffix, title in [('crit-hard', '-hard', '困难子集'), ('crit-full', '', '完整集')]:
        link = url + ('?critpt-subset=hard' if suffix else '')
        models = after(page, '"slug":"critpt-v2' + suffix + '","initialModels":')
        rows = [entry(m['name'], 'CritPt v2 · ' + title, m['score'] * 100, link, provider=m['creator']['name']) for m in models]
        out[key] = board(link, rows, 'Artificial Analysis 独立评测。研究级物理推理，可在离线环境中执行代码。完整集和困难子集分别排名。仅收录原榜公开展示的配置。', 25)
    return out


def deep_research():
    config = after(fetch('https://muset-ai-deepresearch-bench-leaderboard.hf.space/'), 'window.gradio_config = ')
    components = {c['id']: c for c in config['components']}

    def walk(node, path=()):
        c = components.get(node['id'], {})
        props = c.get('props', {})
        if c.get('type') == 'tabitem':
            path += (props['label'],)
        if c.get('type') == 'dataframe' and 'DeepResearch Bench II' in path:
            yield path[-1], props['value']
        for item in node.get('children', []):
            yield from walk(item, path)

    out = {}
    for label, table in walk(config['layout']):
        if table['headers'][:6] != ['Rank', 'model', 'TotalScore', 'InfoRecall', 'Analysis', 'Presentation']:
            raise ValueError('DeepResearch Bench II columns changed')
        judge = next(j for j in ('GPT-5.5', 'Gemini-2.5') if j + ' Eval' in label)
        old = judge == 'Gemini-2.5'
        rows = []
        for cells in table['data']:
            name = html.unescape(re.sub(r'<[^>]+>', '', cells[1])).strip().lstrip('🚀 ').strip()
            rank = int(re.search(r'\d+', re.sub(r'<[^>]+>', '', str(cells[0])))[0])
            if rank != len(rows) + 1:
                raise ValueError('Invalid DRB rank')
            rows.append(entry(name, judge + ' 评审', cells[2], DRB, rank=rank, provider=cells[6],
                              recall=cells[3], analysis=cells[4], presentation=cells[5]))
        out['drb-legacy' if old else 'drb'] = board(DRB, rows,
            '深度调研系统的报告质量，按专家制定的评分细则评测信息召回、分析和表达。' +
            ('历史版采用 Gemini 2.5 Pro 评审，已停止接收新提交。' if old else '当前采用 GPT-5.5 评审，与历史版分开排名。'),
            18 if old else 12)
    return out


def sgi():
    page = fetch(SGI)
    # Only numeric and string literals in the public tables. No JavaScript execution.
    def records(name):
        block = page.split('const ' + name + '_DATA = [', 1)[1].split('];', 1)[0]
        items = {}
        for obj in re.findall(r'\{([^{}]+)\}', block):
            parsed = json.loads('{' + re.sub(r'(\w+)\s*:', r'"\1":', obj) + '}')
            items[parsed['model']] = parsed
        if len(items) != block.count('model:'):
            raise ValueError('SGI row format changed')
        return items

    tables = [records(name) for name in ('DEEP', 'IDEA', 'DRY', 'WET', 'ER')]
    columns = [('em',), ('eff','nov','det','feas'), ('p5',), ('ss','pa'), ('mca',)]
    if 'row.sgi = (row.task1+row.task2+row.task3+row.task4+row.task5)/5' not in page:
        raise ValueError('SGI formula changed')
    rows = []
    for name, item in records('OVERVIEW').items():
        values = []
        for i, (table, cols) in enumerate(zip(tables, columns), 1):
            override = item.get('task' + str(i))
            values.append(override if override is not None else sum(table[name][c] for c in cols) / len(cols))
        rows.append(entry(name, 'SGI-Bench · 五项均值', sum(values) / 5, SGI))
    reasoning = [entry(name, 'SGI-Bench · 实验推理', item['mca'], SGI)
                 for name, item in tables[4].items()]
    return {'sgi': board(SGI, rows, '上海人工智能实验室等发布。按官网总表设置对深度检索、创意生成、计算实验、湿实验和实验推理五项分数取平均，保留原表指定的单项值。', 18),
            'sgi-reasoning': board(SGI, reasoning, '依据实验信息回答选择题，采用原榜 Experimental Reasoning 的多选项问答准确率。与预测未公开实验结果的任务不同。', 18)}


def science_exam():
    url = SLE + 'leaderboard'
    page = fetch(url)
    def asset(name):
        path = re.search(r'src="(assets/' + name + r'\.[a-f0-9]+\.js)"', page)[1]
        return fetch(SLE + path)
    data = after(re.sub(r'(?m)^\s*//.*', '', asset('data')), 'leaderboard: ')
    date = datetime.strptime(re.search(r'Updated (\d+ \w+ \d{4})', page)[1], '%d %B %Y').date()
    tasks = json.loads(fetch(SLE + 'assets/community-tasks.json'))
    formula = fetch(SLE + 'assets/leaderboard-current.mjs')
    fields = data['aggregation']['members']
    # Mirror the published community update. The two end-to-end tasks have
    # no established validation, so the official dashboard only updates sc.
    if (set(fields) != {'sc','so','eo','hd','e2e','pp'} or '23 + computing.length' not in formula
            or 'scores.length' not in formula or "id === 'qwen' ? 0 : null" not in formula
            or len(tasks) + 113 != int(re.search(r'(\d+) tasks in the scored release', page)[1])):
        raise ValueError('SLE scoring or task count changed')
    passes = dict(re.findall(r'(\w+): (\d+)', formula.split('const previousPasses = {')[1].split('}')[0]))
    ids = dict(re.findall(r"(\w+): '([^']+)'", formula.split('const communityIds = {')[1].split('}')[0]))
    computing = [t for t in tasks if t['capability'] == 'scientific-computing']
    if len(tasks) - len(computing) != 2:
        raise ValueError('Check SLE community research scores')
    rows = []
    for model in data['models']:
        key = model['id']
        scores = {f: data['results'][f][key]['score'] for f in fields}
        community = [t['scores'].get(ids[key], 0 if key == 'qwen' else None) for t in tasks]
        if None in community or scores['e2e'] != 0:
            raise ValueError('SLE task coverage changed')
        wins = sum(t['scores'].get(ids[key]) == 1 for t in computing)
        scores['sc'] = 100 * (int(passes[key]) + wins) / (23 + len(computing))
        agent = model['harness'] + ' · ' + model['setting']
        if model['name'].endswith('*'):
            agent += ' · 暂定成绩'
        rows.append(entry(model['name'].rstrip('*'), agent, sum(scores.values()) / len(fields), url))
    return {'sle': board(url, rows, '按照 Science’s Last Exam 当前榜的六项等权均值计算，包含社区新增的科学计算题。Gemini 4 Argon 的假设发现成绩为暂定值。', 9, date.isoformat())}


def frontier_science():
    url = 'https://openai.com/index/frontierscience/'
    page = fetch(url).replace('\\"', '"')
    out = {}
    for key, track, desc in [('fs-research','Research','博士阶段的开放式科研子任务'), ('fs-olympiad','Olympiad','奥林匹克竞赛级问题')]:
        chart = page.split('FrontierScience-' + track + ' accuracy across models', 1)[1]
        values = after(chart, '"name":"values","values":')
        rows = [entry(v['model'], 'FrontierScience · ' + track, v['accuracy_pct'], url) for v in values]
        out[key] = board(url, rows, 'OpenAI 发布时的固定成绩，涵盖物理、化学和生物。此项为' + desc + '。按原图准确率排名，未合并后续厂商自报成绩。',
                         8, '2025-12-16', '基准发布', True)
    return out


def paperbanana():
    url = 'https://arxiv.org/html/2601.23265v2'
    page = Tables()
    page.feed(fetch(url))
    table = next(t for t in page.tables if t['id'] == 'S4.T1.11')
    rows = []
    group = ''
    for cells in table['rows']:
        values = [c['text'] for c in cells]
        if values[0] == 'Method':
            if 'Overall' not in values[-1]:
                raise ValueError('PaperBanana metric changed')
        elif len(values) == 1 or values == ['PaperBanana (Ours)', '']:
            group = values[0]
        elif values[0] != 'Human':
            if len(values) != 6:
                raise ValueError('PaperBanana row changed')
            name = values[0].replace('w/ ', 'PaperBanana · ', 1) if group.startswith('PaperBanana') else values[0]
            rows.append(entry(name, group.replace(' (Ours)', ''), values[-1], url + '#S4.T1'))
    return {'paperbanana': board(url + '#S4.T1', rows, '论文第二版表 1。根据论文内容和图注生成方法示意图。评审模型对照人工参考图评分，人工参考值为 50，不参与系统排名。', 6, '2026-03-24', '论文 v2 发布', True)}


def spu_private():
    url = 'https://arxiv.org/html/2611.15049v1'
    page = Tables()
    page.feed(fetch(url))
    table = next(t for t in page.tables if t['id'] == 'S3.T2.4')
    rows = []
    for cells in table['rows'][1:]:
        model, n, score, above, _ = [c['text'] for c in cells]
        if not 1 <= int(n) <= 16 or not above.endswith('of ' + n):
            raise ValueError('SPU sample count changed')
        value = float(score.split()[0])
        if not -1 <= value <= 1:
            raise ValueError('Invalid SPU mean')
        rows.append(dict(model=model, agent=f'原文配置 · 已评分 {n}/16 项 · 超随机阈值 {above.split()[0]} 项',
                         source=url + '#S3.T2', score=value, scoreRaw=value))
    return {'spu-private': board(url + '#S3.T2', rows, 'SPU 论文表 2。按各配置实际评分的私有任务平均 Spearman 系数排序，保留论文配置简称。覆盖仅 2 到 16 项，不能据此断定模型优劣，也不能与公开任务的调整均值混排。', 13, '2026-11-11', '论文发布', True)}


SOURCES = {
    ('aihot-science',): aihot_science,
    ('vals-science',): vals,
    ('gpqa', 'fm13', 'fm4'): epoch,
    ('hle', 'hle-reason', 'hle-knowledge'): lambda: artificial('hle-diamond'),
    ('crit-hard', 'crit-full'): lambda: artificial('critpt-v2'),
    ('drb', 'drb-legacy'): deep_research,
    ('sgi', 'sgi-reasoning'): sgi,
    ('sle',): science_exam,
    ('fs-research', 'fs-olympiad'): frontier_science,
    ('paperbanana',): paperbanana,
    ('spu-private',): spu_private,
}


def main():
    groups = {}
    if TARGET.exists():
        groups = json.loads(TARGET.read_text(encoding='utf8').removeprefix(PREFIX).strip().removesuffix(';'))['groups']
    failed = []
    with ThreadPoolExecutor(max_workers=4) as pool:
        jobs = {keys: pool.submit(load) for keys, load in SOURCES.items()}
        for keys, job in jobs.items():
            try:
                updates = job.result()
                if set(updates) != set(keys):
                    raise ValueError('Unexpected variants')
                for key, data in updates.items():
                    old = groups.get(key)
                    if old and len(data['rows']) < 0.85 * len(old['rows']):
                        raise ValueError('Unexpected drop in result count')
                    if old and old['dateLabel'] == data['dateLabel'] and old['updatedAt'] > data['updatedAt']:
                        raise ValueError('Source date regressed')
                groups.update(updates)
                print(' '.join(f"{key} {len(data['rows'])}" for key, data in updates.items()))
            except Exception as exc:
                failed.extend(keys)
                print(','.join(keys), type(exc).__name__, str(exc)[:120], file=sys.stderr)
    snapshot = dict(capturedAt=now(), groups=groups, failed=failed)
    tmp = TARGET.with_suffix('.js.tmp')
    tmp.write_text(PREFIX + json.dumps(snapshot, ensure_ascii=False, indent=2, allow_nan=False) + ';\n', encoding='utf8')
    tmp.replace(TARGET)
    return int(bool(failed))


if __name__ == '__main__':
    sys.exit(main())
