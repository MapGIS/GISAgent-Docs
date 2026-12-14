#!/usr/bin/env node
// 生成「技能离线」文档：docs/skills/index.mdx（总览）+ 每个技能一页 docs/skills/<slug>.mdx，并在 docs.json 加 Tab。
//
// 两步：
//   1) collect：从各处实测结果合成一份快照 scripts/skill-offline-status.json（随仓库提交，便于复查与重新生成）
//      node scripts/gen-skill-offline-docs.mjs collect \
//        --review   <docker/config>/openspecs/changes/docker-offline-data/artifacts/SKILL-OFFLINE-REVIEW.html \
//        --desc     skill-desc.tsv            # 每行：id<TAB>SKILL.md 一级标题<TAB>description（从 175 /workspace/skills 读出）
//        --pw-classify offline-classify.md    # 浏览器断网截图分类表（gisagent openspec/changes/unittest 报告里的同一份）
//        --pw-blocked  offline-blocked.jsonl  # tests/test-results/offline-blocked.jsonl（E2E_OFFLINE=1 那次）
//        --pw-report   report.json            # 同一次运行的 Playwright JSON 报告
//        --catalog  <数据树>/CATALOG.json
//        --matrix   docs/offline-deploy.mdx   # 静态扫描 70 行矩阵
//        [--pw-retest <dir>]                  # 可选：修复后单独复测的目录，含 classify.md、offline-blocked.jsonl、report.json；
//                                             #   复测过的技能以复测结果为准，首轮结果留在页面上
//   2) render：按快照写页面与 docs.json；--shots 给出断网截图目录时，复制到 docs/skills/shots/
//      node scripts/gen-skill-offline-docs.mjs render [--shots <dir with <slug>.png>] [--shots-retest <dir>]
import fs from 'node:fs';
import path from 'node:path';

const ROOT = path.resolve(path.dirname(new URL(import.meta.url).pathname.replace(/^\/([A-Za-z]:)/, '$1')), '..');
const STATUS = path.join(ROOT, 'scripts', 'skill-offline-status.json');
const [cmd, ...rest] = process.argv.slice(2);
const args = {};
for (let i = 0; i < rest.length; i += 2) args[rest[i].replace(/^--/, '')] = rest[i + 1];

const slugOf = (id) => id.replace(/[^a-z0-9-]/gi, '-').toLowerCase();
const read = (f) => fs.readFileSync(f, 'utf8');

// 浏览器断网实测：主体是公网瓦片 / 在线计算的 B 类判“离线不可用”，其余 B 类（数据没命中、页面样式错、待核）判“部分可用”
const PW_P3 = new Set(['3d-terrain-map', 'sld-dem-terrain', 'change-detection-map', 'nightlight-map', 'ndvi-vegetation-map',
  'nowcasting-map', 'city-isochrone-map', 'route-navigation', 'stac-browser-map', 'china-historical-map']);
// 本就只回文字、没有页面的技能，C 类不扣分
const TEXT_ONLY = new Set(['knowledge-cli', 'postgis-cli']);

function collect() {
  for (const k of ['review', 'desc', 'pw-classify', 'pw-blocked', 'pw-report', 'catalog', 'matrix']) {
    if (!args[k]) throw new Error(`collect 需要 --${k}`);
  }
  // 1. 断网容器逐个跑 SKILL.md 的判定（77 个技能）
  const html = read(args.review);
  const at = html.indexOf('const SKILLS = [');
  let depth = 0, end = at + 'const SKILLS = '.length;
  for (; end < html.length; end++) {
    if (html[end] === '[') depth++;
    if (html[end] === ']' && --depth === 0) break;
  }
  const review = new Function(`return ${html.slice(at + 'const SKILLS = '.length, end + 1)}`)();

  // 2. 技能名与描述
  const desc = new Map();
  for (const line of read(args.desc).split(/\r?\n/)) {
    const [id, h1, d] = line.split('\t');
    if (id && !desc.has(id)) desc.set(id, { h1: h1 || id, desc: d || '' });
  }

  // 3. 浏览器断网 Playwright（首轮全量；可选的修复后复测）
  const pwRun = (classifyFile, blockedFile, reportFile) => {
    const cls = new Map();
    for (const l of read(classifyFile).split(/\r?\n/)) {
      const m = l.match(/^\| ([a-z0-9-]+) \| ([ABCD]) \| (.+?) \|\s*$/);
      if (m) cls.set(m[1], { cat: m[2], desc: m[3] });
    }
    const blocked = new Map();
    for (const l of read(blockedFile).split(/\r?\n/)) if (l.trim()) { const j = JSON.parse(l); blocked.set(j.test, j); }
    const timing = new Map();
    (function walk(s) {
      for (const x of s.suites || []) walk(x);
      for (const sp of s.specs || []) for (const t of sp.tests || []) {
        const rs = t.results || [];
        if (rs.length) timing.set(sp.title, { ok: rs.some((r) => r.status === 'passed'), sec: rs.reduce((a, r) => a + (r.duration || 0), 0) / 1000, tries: rs.length });
      }
    })(JSON.parse(read(reportFile)));
    return (id, slug) => {
      const c = cls.get(slug);
      if (!c) return null;
      const b = blocked.get(id);
      const t = timing.get(id);
      return {
        cat: c.cat, desc: c.desc, ok: t ? t.ok : null, sec: t ? Math.round(t.sec) : null, tries: t ? t.tries : null,
        preview: b ? (b.preview || null) : null,
        blocked: Object.fromEntries(Object.entries(b?.blocked || {}).map(([h, v]) => [h, { n: v.n, types: v.types }])),
      };
    };
  };
  const pwFirst = pwRun(args['pw-classify'], args['pw-blocked'], args['pw-report']);
  const R = args['pw-retest'];
  const pwRetest = R ? pwRun(path.join(R, 'classify.md'), path.join(R, 'offline-blocked.jsonl'), path.join(R, 'report.json')) : () => null;

  // 4. 静态扫描矩阵
  const matrix = new Map();
  for (const l of read(args.matrix).split(/\r?\n/)) {
    const m = l.match(/^\| `([^`]+)` \| ([^|]*) \| ([^|]*) \| ([^|]*) \| ([^|]*) \| ([^|]*) \| ([^|]*) \| ([^|]*) \|/);
    if (m) matrix.set(m[1].replace(/^ui-ux-pro-max-skill\//, 'ui-ux-pro-max/'), {
      level: m[2].trim(), lib: m[3].trim(), basemap: m[4].trim(), font: m[5].trim(), online: m[6].trim(), prefetch: m[7].trim(), packed: m[8].trim(),
    });
  }

  // 5. 离线数据目录
  const catalog = new Map();
  for (const s of JSON.parse(read(args.catalog)).skills || []) {
    catalog.set(s.id, { kind: s.kind, files: (s.entries || []).length, fetched_at: s.fetched_at || null });
  }

  const rank = { ok: 0, partial: 1, fail: 2 };
  const skills = review.map((r) => {
    const slug = slugOf(r.id);
    const d = desc.get(r.id) || { h1: r.id, desc: '' };
    const first = pwFirst(r.id, slug);
    const again = pwRetest(r.id, slug);
    const pw = again ? { ...again, retest: true, first: first ? { cat: first.cat, desc: first.desc } : null } : first;

    const verdicts = [];
    const rv = { 'offline-ok': 'ok', mixed: 'partial', 'offline-fail': 'fail' }[r.src];
    if (rv) verdicts.push(rv);
    if (pw) {
      if (pw.cat === 'A' || pw.cat === 'D') verdicts.push('ok');
      else if (pw.cat === 'C') verdicts.push(TEXT_ONLY.has(r.id) ? 'ok' : 'partial');
      else verdicts.push(PW_P3.has(r.id) ? 'fail' : 'partial');
    }
    let rollup = verdicts.length ? verdicts.reduce((a, v) => (rank[v] > rank[a] ? v : a)) : 'na';
    // 断网容器判不可用、但浏览器里页面完整出来了（如缺打包文件而非缺网络）：记为部分可用
    if (rv === 'fail' && pw && (pw.cat === 'A' || pw.cat === 'D')) rollup = 'partial';

    let note = r.note || '';
    if (/^\{"ok":\s*true/.test(note)) note = 'CLI 自检返回 ok: true';
    return {
      id: r.id, slug, title: d.h1, desc: d.desc,
      review: { src: r.src, label: r.srcLabel, note, reason: r.reason || '', err: r.err || '' },
      pw, matrix: matrix.get(r.id) || null, data: catalog.get(r.id) || null, rollup,
    };
  });
  const out = { generated_at: new Date().toISOString(), sources: {
    review: '175 断网容器逐个跑 SKILL.md 命令，并用断网浏览器打开生成页（docker/config docker-offline-data SKILL-OFFLINE-REVIEW，2026-12-06，含晚间修复部署后复测）',
    pw: '175 浏览器断网 Playwright（E2E_OFFLINE=1、真实 WebGL，2026-12-06 19:50–21:16，gisagent openspec/changes/unittest/HTTP_175-BROWSER-OFFLINE-PLAYWRIGHT-REPORT.md）'
      + (R ? `；修复后单独复测的技能以复测为准（${args['retest-label'] || '修复后复测'}）` : ''),
    matrix: '静态扫描 70 技能矩阵（2026-11-25，本站「离线部署」）',
    data: `离线数据目录 CATALOG.json（docker-offline-data ${args['data-rev'] || '9cda99e'}，与 175 部署一致）`,
  }, skills };
  fs.writeFileSync(STATUS, JSON.stringify(out, null, 2) + '\n');
  const n = {}; for (const s of skills) n[s.rollup] = (n[s.rollup] || 0) + 1;
  console.log(`collect: ${skills.length} skills ->`, STATUS, JSON.stringify(n), R ? `retest: ${skills.filter((x) => x.pw?.retest).map((x) => x.id).join(', ')}` : '');
}

// ---------- render ----------
const ROLLUP = {
  ok: { label: '离线可用', dot: '🟢', group: '离线可用', box: 'Check' },
  partial: { label: '部分可用', dot: '🟡', group: '部分可用', box: 'Warning' },
  fail: { label: '离线不可用', dot: '🔴', group: '离线不可用', box: 'Danger' },
  na: { label: '公共库 / 未实测', dot: '⚪', group: '公共库与未实测', box: 'Info' },
};
const PW_CAT = { A: 'A 可用（只缺底图）', B: 'B 主体缺失', C: 'C 无页面', D: 'D 完整' };
const esc = (s) => String(s ?? '').replace(/\r?\n/g, ' ').replace(/\|/g, '\\|')
  .replace(/[{}<>]/g, (c) => ({ '{': '&#123;', '}': '&#125;', '<': '&lt;', '>': '&gt;' }[c]));
const yaml = (s) => JSON.stringify(String(s ?? ''));
const short = (s, n = 90) => { const t = String(s || '').split(/。|触发[:：]/)[0].trim(); return t.length > n ? t.slice(0, n) + '…' : t; };
const fmtSec = (s) => (s == null ? '—' : s >= 60 ? `${(s / 60).toFixed(1)} min` : `${s} s`);
const hostGroup = (h) => (/^t\d\.tianditu\.gov\.cn$/.test(h) ? '天地图瓦片 t0–t7.tianditu.gov.cn' : h);
const HOST_NOTE = {
  '天地图瓦片 t0–t7.tianditu.gov.cn': '底图（矢量 / 影像 / 注记）',
  's3.amazonaws.com': 'AWS Terrarium 高程瓦片',
  'gibs.earthdata.nasa.gov': 'NASA GIBS 影像（夜光 / NDVI）',
  'wayback.maptiles.arcgis.com': 'Esri Wayback 历史影像',
  'tilecache.rainviewer.com': 'RainViewer 雷达图块',
  'router.project-osrm.org': 'OSRM 在线路由',
  'services.swpc.noaa.gov': 'NOAA SWPC 空间天气产品图',
  'timespace-china.fudan.edu.cn': '复旦大学中国历史地理瓦片',
  'gis.sinica.edu.tw': '中研院中国历史地图瓦片',
  'tiles.openfreemap.org': '在线矢量底图瓦片',
  'api.rainviewer.com': 'RainViewer 雷达索引',
  'typhoon.slt.zj.gov.cn': '浙江水利厅台风/天气实况',
  'www.mobill.cn': '旅游热度页图片来源',
};
const groupBlocked = (blocked) => {
  const g = new Map();
  for (const [h, v] of Object.entries(blocked || {})) {
    const k = hostGroup(h);
    const cur = g.get(k) || { n: 0, types: {} };
    cur.n += v.n;
    for (const [t, c] of Object.entries(v.types || {})) cur.types[t] = (cur.types[t] || 0) + c;
    g.set(k, cur);
  }
  return [...g].sort((a, b) => b[1].n - a[1].n);
};

function why(s) {
  const parts = [`断网容器：${s.review.label}`];
  if (s.pw) parts.push(`浏览器断网：${PW_CAT[s.pw.cat]}`);
  return parts.join('；');
}

function skillPage(s, shotsDir) {
  const r = ROLLUP[s.rollup];
  const L = [];
  L.push('---', `title: ${yaml(s.id)}`, `sidebarTitle: ${yaml(s.id)}`, `description: ${yaml(short(s.desc) || s.title)}`, '---', '');
  L.push(`<${r.box}>`, `**${r.dot} ${r.label}**　${esc(why(s))}`, `</${r.box}>`, '');
  if (s.title && s.title !== s.id) L.push(`**${esc(s.title)}**：${esc(short(s.desc, 200))}`, '');

  L.push('## 结论依据', '', '| 来源 | 结果 | 说明 |', '| :--- | :--- | :--- |');
  const rv = s.review;
  L.push(`| 断网容器跑 SKILL.md（12-06） | ${esc(rv.label)} | ${esc([rv.note, rv.reason && `原因：${rv.reason}`, rv.err && `报错：${rv.err}`].filter(Boolean).join('；')) || '—'} |`);
  if (s.pw) {
    const run = s.pw.ok == null ? '' : `${s.pw.ok ? '通过' : '失败'}，${fmtSec(s.pw.sec)}${s.pw.tries > 1 ? `（${s.pw.tries} 次）` : ''}`;
    const label = s.pw.retest ? '浏览器断网 Playwright（12-06 修复后复测）' : `浏览器断网 Playwright（${s.pw.run || '12-06'}）`;
    L.push(`| ${label} | ${esc(PW_CAT[s.pw.cat])} | ${esc(s.pw.desc)}。用例${esc(run)}，预览 ${esc(s.pw.preview || '未出现')} |`);
    if (s.pw.first) L.push(`| 浏览器断网 Playwright（12-06 首轮） | ${esc(PW_CAT[s.pw.first.cat])} | ${esc(s.pw.first.desc)} |`);
  } else {
    L.push('| 浏览器断网 Playwright（12-06） | 未覆盖 | 不在 52 个用例里 |');
  }
  if (s.matrix) {
    const m = s.matrix;
    const bmNote = s.pw?.run?.startsWith('12-13') ? '（2026-12-13 起底图改走内网网关 `gaode_vec`）' : '';
    L.push(`| 静态扫描（11-25） | ${esc(m.level)} | 底图 ${esc(m.basemap)}${bmNote}；在线数据 ${esc(m.online)}；预抓 ${esc(m.prefetch)}；打包机 ${esc(m.packed)} |`);
  } else {
    L.push('| 静态扫描（11-25） | — | 不在 70 技能矩阵里 |');
  }
  L.push(s.data
    ? `| 离线数据目录 | ${s.data.files} 个文件 | 类型 ${esc(s.data.kind)}，fetched_at ${esc(s.data.fetched_at || '—')} |`
    : '| 离线数据目录 | 无 | CATALOG 里没有这个技能（不需要预抓数据，或尚未预抓） |');
  L.push('');

  if (s.pw) {
    const g = groupBlocked(s.pw.blocked);
    L.push('## 断网时被拦的公网请求', '');
    if (g.length) {
      L.push('| 主机 | 用途 | 请求数 | 资源类型 |', '| :--- | :--- | ---: | :--- |');
      for (const [h, v] of g) L.push(`| ${esc(h)} | ${esc(HOST_NOTE[h] || '—')} | ${v.n} | ${esc(Object.entries(v.types).map(([t, c]) => `${t} ${c}`).join('，'))} |`);
    } else {
      L.push('没有。页面没有向公网发请求（或没有生成页面）。');
    }
    L.push('');
    const shot = path.join(ROOT, 'docs', 'skills', 'shots', `${s.slug}.png`);
    if (fs.existsSync(shot)) {
      L.push('## 断网截图', '', `左边是对话，右边是交付页在断网浏览器里的样子（只放行 GISAgent 与内网）${s.pw.retest ? '；这是修复后复测的截图' : ''}。`, '',
        `![${esc(s.id)} 断网截图](/docs/skills/shots/${s.slug}.png)`, '');
    }
  }

  const todo = [];
  if (s.review.reason) todo.push(s.review.reason);
  if (s.pw && groupBlocked(s.pw.blocked).some(([h]) => h.startsWith('天地图'))) todo.push('底图：天地图瓦片离线全部被拦，需要内网底图服务（P3）');
  if (s.rollup === 'partial' && s.pw?.cat === 'B' && !PW_P3.has(s.id)) todo.push(`浏览器实测：${s.pw.desc}`);
  if (todo.length) {
    L.push('## 待补', '');
    for (const t of [...new Set(todo)]) L.push(`- ${esc(t)}`);
    L.push('');
  }
  L.push('[返回技能离线总览](/docs/skills)', '');
  return L.join('\n');
}

function indexPage(data) {
  const S = data.skills;
  const count = (k) => S.filter((s) => s.rollup === k).length;
  const pwN = S.filter((s) => s.pw).length;
  const hostAgg = new Map();
  for (const s of S) if (s.pw) for (const [h, v] of groupBlocked(s.pw.blocked)) {
    const cur = hostAgg.get(h) || { skills: 0, n: 0 };
    cur.skills += 1; cur.n += v.n; hostAgg.set(h, cur);
  }
  const L = [];
  L.push('---', 'title: "技能离线状态"', 'sidebarTitle: "总览"', 'description: "175 断网环境逐个技能实测：能不能出图、缺什么、被拦了哪些公网请求"', '---', '');
  L.push(`> 一句话结论：**${S.length}** 个技能里，**${count('ok')}** 个离线可用，**${count('partial')}** 个部分可用，**${count('fail')}** 个离线不可用，**${count('na')}** 个是公共库或未实测。`);
  L.push('> **2026-12-13/14 三轮接线后，底图与专题瓦片已改走内网 postgis-gateway**：浏览器断网实测的出图技能里，除 poi（无底图）和 diorama（取数失败）外都能离线出页/出底图（r5 32 例 29 页；r6 10 例 9 页；r7/r8 新接线的 3 个技能全部出页，qwen3.7-plus 复测），页面 HTML 里天地图瓦片引用为 0。应用外壳（首页/工作台）自己的世界底图仍是天地图，断网时首页那层是空的，属产品层待办。', '');
  L.push('> **三级口径**：L1 数据离线（快照/内置数据）→ L2 底图离线（网关瓦片）→ L3 完全离线（打开页面无任何公网请求）。当前 42 例中 38 例到 L2、0 例到 L3；历史图、短临雷达、SWPC 图片、台风详情、徒步高程 5 类仍要公网。详见 `gisagent/openspec/changes/unittest/OFFLINE-ACCEPTANCE-LEVELS.md`。', '');
  L.push('## 判定口径', '', '| 来源 | 做法 |', '| :--- | :--- |');
  L.push(`| 断网容器 | ${esc(data.sources.review)} |`);
  L.push(`| 浏览器断网 | ${esc(data.sources.pw)}；本轮覆盖 32 个出图技能（其余沿用 12-06），每张截图按右侧交付页归为 A 可用（只缺底图）/ B 主体缺失 / C 无页面 / D 完整 |`);
  L.push(`| 静态扫描 | ${esc(data.sources.matrix)} |`);
  L.push(`| 离线数据 | ${esc(data.sources.data)} |`);
  L.push('');
  L.push('综合结论以**最新一轮实测**为准（12-13 r5 覆盖 32 个出图技能）；12-06 容器结果保留在每页的「结论依据」里作为历史证据：');
  L.push('', '- 🟢 **离线可用**：数据离线能取到，页面主体能画出来（底图除外）。');
  L.push('- 🟡 **部分可用**：只有部分区域 / 城市有离线数据，或页面本身有问题，或结论待核。');
  L.push('- 🔴 **离线不可用**：主体是公网瓦片、在线路由或在线检索，离线只剩空壳。');
  L.push('- ⚪ **公共库 / 未实测**：公共库不单独出图；或两次实测都没覆盖。', '');

  L.push('## 被拦的公网主机', '', '| 主机 | 用途 | 涉及技能 | 请求数 |', '| :--- | :--- | ---: | ---: |');
  for (const [h, v] of [...hostAgg].sort((a, b) => b[1].skills - a[1].skills || b[1].n - a[1].n)) {
    L.push(`| ${esc(h)} | ${esc(HOST_NOTE[h] || '—')} | ${v.skills} | ${v.n} |`);
  }
  L.push('');
  L.push('> 表内统计混有 12-06 与 12-13 两轮数据。**12-13 r5 的 32 个出图技能页面已不再请求天地图瓦片**；表里的天地图一行来自 12-06 的其它技能与应用外壳。', '');
  for (const k of ['ok', 'partial', 'fail', 'na']) {
    const list = S.filter((s) => s.rollup === k).sort((a, b) => a.id.localeCompare(b.id));
    if (!list.length) continue;
    L.push(`## ${ROLLUP[k].dot} ${ROLLUP[k].label}（${list.length}）`, '', '| 技能 | 断网容器 | 浏览器断网 | 说明 |', '| :--- | :--- | :--- | :--- |');
    for (const s of list) {
      const note = s.pw?.desc || s.review.reason || s.review.note || short(s.desc, 40);
      L.push(`| [${esc(s.id)}](/docs/skills/${s.slug}) | ${esc(s.review.label)} | ${s.pw ? esc(PW_CAT[s.pw.cat]) + (s.pw.retest ? '（复测）' : '') : '—'} | ${esc(short(note, 70))} |`);
    }
    L.push('');
  }
  L.push('## 不在这里的用例', '', '- `upload-hong-kong-osm-pbf-map`（上传香港 OSM PBF 入库并出图）是上传用例，不是单个技能：断网实测地图全白，原因是生成页把 `text-halo-width` 写进了 `layout`，MapLibre 拒绝整张样式；内网矢量瓦片本身正常。maplibre-common 加了样式检查（`check-style.mjs`）后复测，agent 交付前检查样式，地图完整画出（内网 Gateway 矢量瓦片，断网不受影响）。', '');
  L.push(`快照数据：仓库 \`scripts/skill-offline-status.json\`，由 \`scripts/gen-skill-offline-docs.mjs\` 生成（${esc(data.generated_at.slice(0, 10))}）。`, '');
  return L.join('\n');
}

function render() {
  const data = JSON.parse(read(STATUS));
  const dir = path.join(ROOT, 'docs', 'skills');
  const shotsDir = path.join(dir, 'shots');
  fs.mkdirSync(shotsDir, { recursive: true });
  if (args.shots) {
    let n = 0;
    for (const s of data.skills) {
      const src = path.join(args.shots, `${s.slug}.png`);
      if (fs.existsSync(src)) { fs.copyFileSync(src, path.join(shotsDir, `${s.slug}.png`)); n++; }
    }
    console.log(`render: copied ${n} screenshots`);
  }
  if (args['shots-retest']) {
    let n = 0;
    for (const s of data.skills.filter((x) => x.pw?.retest)) {
      const src = path.join(args['shots-retest'], `${s.slug}.png`);
      if (fs.existsSync(src)) { fs.copyFileSync(src, path.join(shotsDir, `${s.slug}.png`)); n++; }
    }
    console.log(`render: copied ${n} retest screenshots`);
  }
  for (const f of fs.readdirSync(dir)) if (f.endsWith('.mdx')) fs.unlinkSync(path.join(dir, f));
  fs.writeFileSync(path.join(dir, 'index.mdx'), indexPage(data));
  for (const s of data.skills) fs.writeFileSync(path.join(dir, `${s.slug}.mdx`), skillPage(s, shotsDir));

  // docs.json：替换或新增「技能离线」Tab，放在「离线部署」后面
  const docsPath = path.join(ROOT, 'docs.json');
  const raw = read(docsPath);
  const crlf = raw.includes('\r\n');
  const docs = JSON.parse(raw);
  const tabs = docs.navigation.tabs.filter((t) => t.tab !== '技能离线');
  const groups = [{ group: '总览', pages: ['docs/skills/index'] }];
  for (const k of ['ok', 'partial', 'fail', 'na']) {
    const pages = data.skills.filter((s) => s.rollup === k).sort((a, b) => a.id.localeCompare(b.id)).map((s) => `docs/skills/${s.slug}`);
    if (pages.length) groups.push({ group: `${ROLLUP[k].dot} ${ROLLUP[k].group}`, pages });
  }
  const at = tabs.findIndex((t) => t.tab === '离线部署');
  tabs.splice(at >= 0 ? at + 1 : tabs.length, 0, { tab: '技能离线', groups });
  docs.navigation.tabs = tabs;
  const out = JSON.stringify(docs, null, 2) + '\n';
  fs.writeFileSync(docsPath, crlf ? out.replace(/\n/g, '\r\n') : out);
  console.log(`render: ${data.skills.length + 1} pages in docs/skills, tab 技能离线 with ${groups.length} groups`);
}

if (cmd === 'collect') collect();
else if (cmd === 'render') render();
else { console.error('usage: gen-skill-offline-docs.mjs collect|render [options]'); process.exit(2); }
