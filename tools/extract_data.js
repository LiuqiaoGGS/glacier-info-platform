// 从冰川灾害信息平台抽取事件库与资讯库，生成新平台用的静态数据。
// 只读原平台数据文件，不修改原平台任何内容。
const fs = require('fs');
const path = require('path');
const vm = require('vm');
const crypto = require('crypto');

const SRC = process.env.GLACIER_SRC_DATA || path.join(__dirname, '..', 'data', 'input');
const OUT = path.join(__dirname, '..', 'data', 'platform_data.json');

function loadJs(file) {
  const ctx = { window: {} };
  vm.createContext(ctx);
  vm.runInContext(fs.readFileSync(path.join(SRC, file), 'utf8'), ctx, { filename: file });
  return ctx.window;
}

const years = {};
for (let y = 2000; y <= 2026; y++) {
  const w = loadJs(`glacier_hazards_${y}.js`);
  const d = w[`GLACIER_EVENTS_${y}`];
  if (d && Array.isArray(d.events)) years[y] = d.events;
}

const news = JSON.parse(fs.readFileSync(path.join(SRC, 'glacier_related_news.json'), 'utf8'));

// 六省区冰川/冰湖项目政府招标信息，由本平台独立维护（不被灾害平台同步覆盖）。
const procurementPath = path.join(__dirname, '..', 'data', 'procurement_notices.json');
const procurement = fs.existsSync(procurementPath)
  ? JSON.parse(fs.readFileSync(procurementPath, 'utf8')) : { items: [] };
const procurementItems = (procurement.items || []).map(x => {
  const base = Object.assign({}, x, { category: 'procurement' });
  delete base.note;
  return base;
});

// Broader glacier literature: scholarly search for "glacier" across seven
// glaciology directions.  Kept separate from the hazard-platform news feed.
const scholarPath = path.join(__dirname, '..', 'data', 'scholar_papers.json');
const scholar = fs.existsSync(scholarPath) ? JSON.parse(fs.readFileSync(scholarPath, 'utf8')) : { papers: [] };
const norm = s => String(s || '').toLowerCase().replace(/[^a-z0-9]/g, '');
const seenTitle = new Set((news.items || []).filter(x => x.category === 'research').map(x => norm(x.title)));
const seenDoi = new Set((news.items || []).map(x => String(x.url || '').toLowerCase()));
const papers = (scholar.papers || []).filter(x => !seenTitle.has(norm(x.title)) && !seenDoi.has(x.url.toLowerCase()));

// Real paper details (authors/affiliations/study area/methods/results/
// conclusion) looked up by DOI or extracted from the publisher page for
// research news items.  Retrieval-process ``note`` is internal bookkeeping
// and is removed from the public data entirely.
const detailsPath = path.join(__dirname, '..', 'data', 'news_paper_details.json');
const details = fs.existsSync(detailsPath) ? JSON.parse(fs.readFileSync(detailsPath, 'utf8')) : {};
const newsItems = (news.items || []).map(x => {
  const base = Object.assign({}, x);
  delete base.note;
  return details[x.id] ? Object.assign(base, {
    originalTitle: details[x.id].originalTitle || '',
    authorsPlain: details[x.id].authorsPlain || '',
    authors: details[x.id].authors || '',
    affiliations: details[x.id].affiliations || '',
    abstract: details[x.id].abstract || '',
    studyArea: details[x.id].studyArea || '',
    methods: details[x.id].methods || '',
    results: details[x.id].results || '',
    conclusion: details[x.id].conclusion || '',
    contentDetail: details[x.id].contentDetail || '',
  }) : base;
});
// 本平台独立维护的补充资讯（如 BBS / bestbhutan 专题更新）与自动检索发现，不被灾害平台同步覆盖。
const extraNewsPath = path.join(__dirname, '..', 'data', 'extra_news.json');
const watchNewsPath = path.join(__dirname, '..', 'data', 'news_watch.json');
const extraNews = fs.existsSync(extraNewsPath)
  ? JSON.parse(fs.readFileSync(extraNewsPath, 'utf8')) : { items: [] };
const watchNews = fs.existsSync(watchNewsPath)
  ? JSON.parse(fs.readFileSync(watchNewsPath, 'utf8')) : { items: [] };
const extraItems = (extraNews.items || []).concat(watchNews.items || []).map(x => {
  const base = Object.assign({}, x);
  delete base.note;
  return base;
});

// 招标与补充资讯条目并入资讯；按 id 与 URL 去重，页面更新提示（watchUpdate）允许同 URL 不同 id。
const knownIds = new Set(newsItems.map(x => String(x.id)));
const knownUrls = new Set(newsItems.map(x => String(x.url || '').toLowerCase()).filter(Boolean));
const uniqueExtra = extraItems.filter(x => !knownIds.has(String(x.id))
  && (x.watchUpdate || !(x.url && knownUrls.has(String(x.url).toLowerCase()))));
uniqueExtra.forEach(x => { knownIds.add(String(x.id)); if (x.url) knownUrls.add(String(x.url).toLowerCase()); });
const allNews = newsItems.concat(procurementItems.filter(x => !knownIds.has(String(x.id))), uniqueExtra);

// 英文内容翻译层（data/content_en.json）：只挂载 en 子对象，中文原文字段完整保留，便于溯源与切换。
const enPath = path.join(__dirname, '..', 'data', 'content_en.json');
const EN = fs.existsSync(enPath) ? JSON.parse(fs.readFileSync(enPath, 'utf8')) : {};
const EN_EV_FIELDS = ['name', 'dateText', 'place', 'coordNote', 'type', 'process', 'impact', 'authority', 'dedupNote'];
const EN_NEWS_FIELDS = ['title', 'summary', 'source', 'contentDetail', 'studyArea',
  'authorsPlain', 'affiliations', 'methods', 'results', 'conclusion', 'abstract'];
const md5 = s => crypto.createHash('md5').update(String(s || ''), 'utf8').digest('hex').slice(0, 12);
function attachEn(item, prefix, fields) {
  const tr = EN[prefix + item.id];
  if (!tr) return item;
  const en = {};
  for (const f of fields) if (tr[f]) en[f] = tr[f];
  if (Array.isArray(item.sources)) en.sources = item.sources.map(s => EN['src.' + md5(s.name)] || s.name);
  if (Object.keys(en).length) item.en = en;
  return item;
}
for (const y of Object.keys(years)) years[y] = years[y].map(e => attachEn(e, 'events.', EN_EV_FIELDS));
const outNews = allNews.map(x => attachEn(x, 'news.', EN_NEWS_FIELDS));

// 页面顶部“数据 XXX”应显示本次真实构建时间，而不是源资讯文件的旧时间戳。
const pad = n => String(n).padStart(2, '0');
const now = new Date();
const builtAt = `${now.getFullYear()}-${pad(now.getMonth() + 1)}-${pad(now.getDate())} ` +
                `${pad(now.getHours())}:${pad(now.getMinutes())}:${pad(now.getSeconds())}`;

const out = {
  generatedAt: builtAt,
  years,
  news: outNews,
  categories: Object.assign({}, news.categories || {}, { procurement: '政府招标' }),
  papers,
  paperSource: scholar.source || '',
  paperGeneratedAt: scholar.generatedAt || '',
};
fs.mkdirSync(path.dirname(OUT), { recursive: true });
fs.writeFileSync(OUT, JSON.stringify(out, null, 0), 'utf8');

const counts = Object.fromEntries(Object.entries(years).map(([y, a]) => [y, a.length]));
console.log(JSON.stringify({ out: OUT, counts, news: out.news.length, procurement: procurementItems.length, papers: papers.length, bytes: fs.statSync(OUT).size }, null, 2));
