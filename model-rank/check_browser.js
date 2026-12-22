// Run with playwright-cli run-code --filename=model-rank/check_browser.js
// after serving the repository at http://127.0.0.1:8765/.
async page => {
  const errors = [];
  page.on('pageerror', error => errors.push(error.message));
  const check = (condition, message) => { if (!condition) throw new Error(message); };
  const checkHeaderAlignment = async () => {
    const aligned = await page.evaluate(() => {
      const box = selector => document.querySelector(selector).getBoundingClientRect();
      const header = box('.topbar'), path = box('.board-path');
      const sameLine = ['.brand-section', '#path-category', '.path-arrow', '.path-board'].every(selector => {
        const rect = box(selector);
        return !rect.width || Math.abs(rect.top + rect.height / 2 - header.height / 2) <= 1;
      });
      return sameLine && Math.abs(path.left + path.width / 2 - header.width / 2) <= 1 &&
        box('.brand').right < path.left;
    });
    check(aligned, 'The current board must be centered in the header and clear of the brand');
  };
  await page.setViewportSize({ width: 1440, height: 900 });
  await page.goto('http://127.0.0.1:8765/model-rank/', { waitUntil: 'load' });
  check(await page.locator('[data-benchmark]').first().getAttribute('data-benchmark') === 'aa-index', 'Artificial Analysis is not the first benchmark');
  check(await page.locator('[data-benchmark="aa-index"]').getAttribute('aria-pressed') === 'true', 'Artificial Analysis is not selected on load');
  if (await page.evaluate(() => Boolean(window.EXTENDED_DATA?.groups?.['aa-index']))) {
    const path = page.locator('.board-path');
    check(await path.isHidden(), 'Board name repeated at the top of the page');
    await page.evaluate(() => window.scrollTo({top: 500, behavior: 'instant'}));
    await path.waitFor({state: 'visible'});
    await checkHeaderAlignment();
    check(await path.locator('#path-category').innerText() === '综合能力' &&
          await path.locator('#path-name').innerText() === 'Artificial Analysis', 'Wrong board in the sticky header');
    await page.evaluate(() => window.scrollTo({top: 0, behavior: 'instant'}));
    await path.waitFor({state: 'hidden'});
    check(await page.locator('[data-view="frontier"]').isVisible(), 'Artificial Analysis frontier tab is missing');
    await page.evaluate(() => {
      const board = window.EXTENDED_DATA.groups['aa-index'];
      board.rows = board.rows.slice(0, 4).map(({ cost, ...row }) => row);
    });
    await page.locator('[data-view="frontier"]').click();
    check(await page.getByText('当前快照暂无每题成本', { exact: false }).isVisible(), 'Older snapshots are missing the cost explanation');
    check(await page.getByRole('link', { name: 'Artificial Analysis 官方成本图 ↗' }).isVisible(), 'Official cost chart link is missing');
    await page.evaluate(() => {
      const rows = window.EXTENDED_DATA.groups['aa-index'].rows;
      Object.assign(rows[0], { score: 60, cost: 0.24 });
      Object.assign(rows[1], { score: 55, cost: 0.32 });
      Object.assign(rows[2], { score: 45, cost: 0 });
    });
    await page.locator('[data-view="frontier"]').click();
    check(await page.locator('#chart .chart-model').count() === 3, 'Artificial Analysis excluded a valid cost or plotted a missing cost');
    check(await page.locator('#chart .is-dominated').count() === 1, 'Artificial Analysis frontier is incorrect');
    check(await page.locator('#frontier-capsules [data-capsule]').count() === 2, 'Artificial Analysis frontier labels are missing');
    check((await page.locator('#chart').textContent()).includes('每题加权成本 / 美元'), 'Artificial Analysis cost unit is missing');
    check(await page.getByText('1 个配置缺少成本', { exact: false }).isVisible(), 'Artificial Analysis missing-cost count is incorrect');
    await page.reload({ waitUntil: 'load' });
    await page.locator('[data-benchmark="aa-index"]').waitFor();
  }
  const categories = await page.locator('[data-category]').evaluateAll(nodes => nodes.map(node => node.dataset.category));
  check(categories.length === 11, 'Expected eleven task categories');
  let families = 0, variants = 0;
  const seen = new Set();
  for (const category of categories) {
    await page.locator(`[data-category="${category}"]`).click();
    const count = await page.locator('[data-benchmark]').count();
    for (let i = 0; i < count; i++) {
      await page.locator('[data-benchmark]').nth(i).click();
      families++;
      const selected = await page.locator('[data-benchmark][aria-pressed="true"]').getAttribute('data-benchmark');
      if (selected === 'aa-index') {
        if (await page.getByText('数据暂不可用').isVisible()) {
          check((await page.getByRole('link', { name: '查看原始来源 ↗' }).getAttribute('href')).includes('artificialanalysis.ai'), 'Artificial Analysis source link is missing');
        } else {
          check(await page.locator('#rows tr').count() >= 5, 'Artificial Analysis results are incomplete');
        }
        seen.add(selected);
        continue;
      }
      const items = await page.locator('[data-variant] option').evaluateAll(nodes => nodes.map(node => node.value));
      for (const item of items.length ? items : [selected]) {
        if (items.length) await page.locator('[data-variant]').selectOption(item);
        const rows = await page.locator('#rows tr').count();
        const contents = await page.locator('#rows').innerText();
        check(rows > 0 && !contents.includes('暂无符合条件') && !contents.includes('NaN'), `${category}/${item} has no usable results`);
        seen.add(item);
        check(await page.locator('.board-state').count() === 1, 'Missing status for ' + item);
        check(await page.locator('.board-meta a[href^="https://"]').count(), 'Missing source for ' + item);
        const expected = await page.evaluate(key => window.RESEARCH_DATA.groups[key]?.rows.length, item);
        if (expected) check(rows === expected, 'Missing research entries for ' + item);
        variants++;
      }
    }
  }
  await page.locator('[data-category="prediction"]').click();
  const missing = await page.evaluate(ids => Object.keys(window.RESEARCH_DATA.groups).filter(key => !ids.includes(key)), [...seen]);
  check(!missing.length && seen.size >= 65, 'Unreachable boards: ' + missing + ' size ' + seen.size);
  const spu = await page.evaluate(() => window.RECENT_DATA.groups.spu);
  check((await page.locator('#rows tr').count()) === spu.rows.length, 'SPU rows are missing');
  for (const name of ['95% 置信区间', '已评分任务', '超随机阈值']) check(await page.getByRole('columnheader', { name, exact: true }).count(), `SPU ${name} is missing`);
  const firstSpu = await page.locator('#rows tr').first().innerText();
  check(firstSpu.includes(spu.rows[0].score.toFixed(3)) && firstSpu.includes(`${spu.rows[0].scoredTasks} / ${spu.rows[0].totalTasks}`), 'SPU score or task coverage is incorrect');
  check((await page.locator('.table-foot').innerText()).includes('组内排名仍有不确定性'), 'SPU coverage caveat is missing');
  await page.locator('#search').fill('Codex');
  check((await page.locator('#rows tr').count()) > 0 && (await page.locator('#rows').innerText()).includes('Codex'), 'SPU configuration search failed');
  await page.locator('[data-category="visualization"]').click();
  await page.locator('[data-benchmark="chart2code-direct"]').click();
  await page.locator('[data-variant]').selectOption('chart2code-edit');
  const gpt = page.locator('#rows tr').filter({ hasText: 'GPT-5.2' }).first();
  check((await gpt.innerText()).includes('33.03') && (await gpt.innerText()).includes('75.66'), 'Chart2Code paper values changed');
  await page.locator('[data-category="reproduction"]').click();
  for (const name of ['完整复现率', '建模', '执行', '验证']) check(await page.getByRole('columnheader', { name, exact: true }).count(), `PaperBench ${name} is missing`);
  await page.locator('[data-category="writing"]').click();
  check(await page.locator('th').filter({hasText:'信息召回'}).isVisible(), 'Missing research report metrics');
  await page.locator('[data-benchmark="litreview-utility"]').click();
  check((await page.locator('#rows').innerText()).includes('人类'), 'LitReview Arena human reference is missing');
  await page.locator('[data-benchmark="english-writing"]').click();
  check((await page.locator('#rows tr').count()) >= 100, 'English writing results were truncated');
  await page.locator('[data-category="overall"]').click();
  check(await page.locator('[data-benchmark="aa-index"]').getAttribute('aria-pressed') === 'true', 'Returning to overall did not select Artificial Analysis');
  await page.locator('[data-benchmark="aihot"]').click();
  const missingPrice = page.locator('#rows tr').filter({ hasText: '价格缺失或待核验' }).first();
  if (await missingPrice.count()) {
    await page.locator('#search').fill(await missingPrice.locator('.model-name').innerText());
    check((await page.locator('#rows').innerText()).includes('价格缺失或待核验'), 'AIHOT search lost the missing-price label');
  }
  await page.locator('[data-view="frontier"]').click();
  check(await page.locator('#chart svg').count(), 'AIHOT frontier is missing');
  check((await page.locator('.frontier-summary').innerText()).includes('价格未核验的模型未纳入图表'), 'AIHOT missing price is not excluded from frontier');
  await page.setViewportSize({ width: 390, height: 844 });
  await page.locator('[data-category="prediction"]').click();
  check((await page.locator('#rows tr').count()) === spu.rows.length, 'SPU mobile results are missing');
  await page.locator('[data-category="visualization"]').click();
  await page.locator('[data-benchmark="figcode-python"]').click();
  await page.locator('[data-variant]').selectOption('figcode-r');
  check((await page.locator('#rows tr').count()) === 24, 'FigCode R results are missing');
  await page.locator('[data-category="math"]').click();
  await page.locator('[data-variant]').selectOption('fm4');
  await page.reload();
  await page.locator('[data-variant]').waitFor();
  check(await page.locator('[data-variant]').inputValue() === 'fm4', 'Variant not restored');
  await page.evaluate(() => window.scrollTo({top: 600, behavior: 'instant'}));
  await page.locator('.board-path').waitFor({state: 'visible'});
  await checkHeaderAlignment();
  check(await page.locator('#path-category').innerText() === '数学能力' &&
        await page.locator('#path-name').innerText() === 'FrontierMath v2' &&
        await page.locator('#path-variant').innerText() === 'Tier 4 · 研究级', 'Wrong mobile header after variant change');
  await page.evaluate(() => window.scrollTo({top: 0, behavior: 'instant'}));
  await page.locator('[data-category="reasoning"]').click();
  await page.locator('[data-benchmark="gpqa"]').click();
  const raw = await page.evaluate(() => window.RESEARCH_DATA.groups.gpqa.rows[0].rawModel);
  await page.locator('#search').fill(raw);
  check(await page.locator('#rows .score').count() >= 1, 'Raw ID search failed');
  for (const width of [320,390,768,1280]) {
    await page.setViewportSize({width, height:820});
    for (const category of categories) {
      await page.locator('[data-category="'+category+'"]').click();
      check(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth), 'Page overflow: '+category+' '+width);
      if (width<=390) check(await page.evaluate(() => document.querySelector('#rows .score').getBoundingClientRect().right<=innerWidth), 'Mobile score is off screen: '+category);
    }
  }
  await page.setViewportSize({width:390,height:844});
  const dimensions = await page.evaluate(() => ({ viewport: window.innerWidth, content: document.documentElement.scrollWidth }));
  check(dimensions.content <= dimensions.viewport, `Mobile page overflows: ${JSON.stringify(dimensions)}`);
  check(errors.length === 0, `Browser errors: ${errors.join('; ')}`);
  return { categories: categories.length, families, variants, unique: seen.size, errors, dimensions };
}
