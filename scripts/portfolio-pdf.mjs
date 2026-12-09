import fs from "node:fs";
import path from "node:path";
import { pathToFileURL } from "node:url";

const root = process.cwd();
const zh = JSON.parse(fs.readFileSync(path.join(root, "src/content/zh.json"), "utf8"));
const img = (p) => pathToFileURL(path.join(root, "src", p)).href;
const projectById = (id) => zh.projects.find((p) => p.id === id);

const yunjin = projectById("yunjin");
const detail = yunjin.detail;
const [overview, rolePara] = detail.sections[0].paragraphs;
const fenghua = projectById("guyi");
const feiyi = projectById("feiyi");
const qingfeng = projectById("qingfeng");
const chime = projectById("chime-bench");

const paragraphs = (segs) =>
  segs.map((p) => `<p>${p.map((s) => (s.strong ? `<strong>${s.text}</strong>` : s.text)).join("")}</p>`).join("");
const chips = (items) => `<div class="chips">${items.map((t) => `<span class="chip">${t}</span>`).join("")}</div>`;
const head = (label) => `<div class="runhead"><span>王怡雯 · 作品集</span><span>${label}</span></div>`;
const foot = (n) => `<div class="pagefoot"><span>Yiwen Wang · Portfolio 2026</span><span>${n}</span></div>`;

const css = `
  @page { size: A4; margin: 0; }
  * { box-sizing: border-box; }
  html, body { margin: 0; padding: 0; background: #d9d5cb; }
  body { font-family: "Microsoft YaHei", "PingFang SC", "Hiragino Sans GB", sans-serif; color: #3f4954; -webkit-print-color-adjust: exact; }
  .page { position: relative; width: 210mm; height: 297mm; padding: 16mm 17mm 15mm; background: #fbfaf6; overflow: hidden;
    page-break-after: always; break-after: page; display: flex; flex-direction: column; }
  .page:last-child { page-break-after: auto; }
  .runhead { display: flex; justify-content: space-between; align-items: baseline; padding-bottom: 3mm; flex: 0 0 auto;
    border-bottom: 0.4pt solid #ddd6c8; font-size: 7.4pt; letter-spacing: 0.16em; color: #8b8f95; }
  .pagefoot { position: absolute; left: 17mm; right: 17mm; bottom: 8mm; display: flex; justify-content: space-between;
    font-size: 7pt; letter-spacing: 0.12em; color: #a3a29b; }
  h1, h2, h3, h4, h5 { font-family: "Songti SC", "SimSun", Georgia, serif; font-weight: 600; color: #22303c; margin: 0; }
  p { margin: 0; font-size: 9pt; line-height: 1.85; }
  .sec { display: flex; align-items: baseline; gap: 4mm; margin: 8mm 0 5mm; flex: 0 0 auto; }
  .sec .num { font-family: Georgia, serif; font-size: 9pt; letter-spacing: 0.1em; color: #a8442f; }
  .sec h2 { font-size: 19pt; letter-spacing: 0.02em; }
  .sec .en { font-size: 7.4pt; letter-spacing: 0.2em; color: #a8a49a; text-transform: uppercase; margin-left: auto; }
  .chip { display: inline-block; padding: 1mm 2.4mm; border: 0.4pt solid #e4dfd2; border-radius: 1.6mm; background: #fffdf8; font-size: 7.2pt; color: #6f7882; }
  .chips { display: flex; flex-wrap: wrap; gap: 1.4mm; }

  /* cover */
  .cover { padding: 18mm 18mm 14mm; justify-content: space-between; }
  .cover-top { display: flex; justify-content: space-between; font-size: 7.6pt; letter-spacing: 0.28em; color: #9a968c; }
  .cover-grid { display: grid; grid-template-columns: 1fr 82mm; gap: 12mm; align-items: end; }
  .eyebrow { font-size: 7.8pt; letter-spacing: 0.12em; color: #7b848c; margin-bottom: 7mm; }
  .cover h1 { font-size: 34pt; letter-spacing: 0.06em; line-height: 1.15; }
  .latin { margin-top: 3mm; font-family: Georgia, serif; font-size: 9pt; letter-spacing: 0.34em; color: #9c978c; text-transform: uppercase; }
  .lead { margin-top: 9mm; font-family: "Songti SC", "SimSun", serif; font-size: 13pt; line-height: 1.95; color: #2f5670; }
  .facts { list-style: none; margin: 10mm 0 0; padding: 0; font-size: 8pt; line-height: 2.1; color: #59646f; }
  .facts b { display: inline-block; width: 12mm; color: #a8a49a; font-weight: 400; letter-spacing: 0.1em; }
  .cover-photo { width: 82mm; height: 108mm; border-radius: 41mm 41mm 4mm 4mm; overflow: hidden; border: 1mm solid #fff; box-shadow: 0 0 0 0.4pt #e3ded1; }
  .cover-photo img { width: 100%; height: 100%; object-fit: cover; object-position: center 18%; }
  .cover-rule { height: 0.4pt; background: #ddd6c8; margin: 0 0 4mm; }
  .cover-foot { display: flex; justify-content: space-between; font-size: 7.4pt; letter-spacing: 0.16em; color: #9a968c; }

  /* about */
  .about-grid { display: grid; grid-template-columns: 118mm 1fr; gap: 10mm; }
  .about-main p { margin-bottom: 3.4mm; font-size: 8.6pt; line-height: 1.95; text-align: justify; }
  .about-main p:last-child { margin-bottom: 0; }
  strong { color: #22303c; font-weight: 600; }
  .quote-card { border: 0.4pt solid #e6e0d1; background: #fdfbf5; border-radius: 2mm; padding: 6mm 6mm 5mm; }
  .quote-card .mark { font-family: Georgia, serif; font-size: 20pt; color: #c9b79b; line-height: 0.6; }
  .quote-card p { font-family: "Songti SC", "SimSun", serif; font-size: 9.6pt; line-height: 1.9; color: #3c4a58; margin-top: 3mm; }
  .quote-card footer { margin-top: 3mm; font-size: 7.4pt; color: #9a968c; letter-spacing: 0.08em; }
  .side-block { margin-top: 7mm; }
  .side-block h4 { font-size: 8pt; letter-spacing: 0.18em; color: #a8442f; margin-bottom: 3mm; }
  .side-block ul { margin: 0; padding: 0; }
  .side-block li { list-style: none; font-size: 7.8pt; line-height: 1.9; color: #59646f; }

  .skill-strip { display: grid; grid-template-columns: repeat(4, 1fr); gap: 5mm; margin-top: 7mm; padding: 5mm 0; border-top: 0.4pt solid #eae5d8; border-bottom: 0.4pt solid #eae5d8; }
  .skill-strip h5 { font-size: 8pt; color: #2f5670; margin-bottom: 1.6mm; letter-spacing: 0.04em; }
  .skill-strip p { font-size: 7.2pt; line-height: 1.8; color: #7b848c; }

  .edu-band { margin-top: auto; padding-top: 7mm; display: grid; grid-template-columns: 1fr 1fr; gap: 9mm; }
  .edu-item .period { font-family: Georgia, serif; font-size: 7.6pt; letter-spacing: 0.1em; color: #a8442f; }
  .edu-item h3 { font-size: 11pt; margin: 1.4mm 0 0.6mm; }
  .edu-item .deg { font-size: 7.8pt; color: #6f7882; }
  .edu-item p { font-size: 7.2pt; color: #7b848c; line-height: 1.85; margin-top: 1.4mm; }

  /* yunjin */
  .proj-title { display: flex; align-items: flex-end; justify-content: space-between; gap: 6mm; margin: 5mm 0 3.5mm; }
  .proj-title h3 { font-size: 17pt; letter-spacing: 0.02em; }
  .proj-title .sub { font-size: 8pt; color: #7b848c; margin-top: 1.2mm; }
  .proj-meta { text-align: right; font-size: 7.4pt; color: #8b8f95; line-height: 1.9; }
  .proj-meta b { color: #2f5670; font-weight: 600; }
  .hero-img { width: 100%; height: 96mm; object-fit: cover; border-radius: 2.4mm; border: 0.4pt solid #e6e0d1; }
  .two-col { column-count: 2; column-gap: 8mm; }
  .two-col p { font-size: 8.4pt; line-height: 1.92; text-align: justify; }
  .kw-row { margin-top: 4mm; }
  .quote-line { margin-top: 4mm; padding-left: 4mm; border-left: 0.8pt solid #d9cdb8; font-size: 8pt; color: #6f7882; line-height: 1.9; }
  .p3-strip { display: grid; grid-template-columns: 1fr 1fr; gap: 3mm; margin-top: auto; }
  .p3-strip img { width: 100%; height: 44mm; object-fit: cover; border-radius: 1.8mm; border: 0.4pt solid #e6e0d1; }

  .duty-grid { display: grid; grid-template-columns: 1fr 1fr; gap: 4.5mm 8mm; }
  .duty h4 { font-size: 8.6pt; color: #2f5670; margin-bottom: 2mm; }
  .duty ul { margin: 0; padding-left: 3.6mm; }
  .duty li { font-size: 7.5pt; line-height: 1.8; color: #4d5865; margin-bottom: 1mm; }
  .feature-row { display: grid; grid-template-columns: repeat(5, 1fr); gap: 2.6mm; }
  .feature { border-top: 1.2pt solid #2f5670; padding-top: 2.2mm; }
  .feature h5 { font-size: 7.8pt; margin-bottom: 1.2mm; }
  .feature p { font-size: 6.8pt; line-height: 1.7; color: #7b848c; }
  .thumb-row { display: grid; grid-template-columns: repeat(3, 1fr); gap: 3mm; margin-top: auto; }
  .thumb-row img { width: 100%; height: 40mm; object-fit: cover; border-radius: 1.6mm; border: 0.4pt solid #e6e0d1; }

  /* wide project blocks */
  .wide-proj { padding: 4mm 0 5mm; border-bottom: 0.4pt solid #eae5d8; margin-top: auto; }
  .wide-proj:first-of-type { margin-top: 0; }
  .wide-proj:last-of-type { border-bottom: 0; }
  .wp-media { display: grid; grid-template-columns: 1.62fr 1fr; gap: 2mm; }
  .wp-media.single { grid-template-columns: 1fr; }
  .wp-media img { width: 100%; height: 64mm; object-fit: cover; border-radius: 1.8mm; border: 0.4pt solid #e6e0d1; }
  .wp-body { display: grid; grid-template-columns: 1fr 46mm; gap: 7mm; margin-top: 3.4mm; }
  .wp-head h3 { font-size: 13pt; }
  .wp-head .sub { font-size: 7.6pt; color: #7b848c; margin-top: 1.2mm; }
  .wp-text p { font-size: 7.9pt; line-height: 1.88; text-align: justify; }
  .wp-side { display: flex; flex-direction: column; justify-content: space-between; align-items: flex-start; }
  .wp-side .meta { font-size: 7pt; color: #9a968c; letter-spacing: 0.06em; line-height: 1.9; }

  /* experience */
  .exp-item { border-left: 1.4pt solid #dfd7c6; padding: 0 0 4.6mm 5mm; position: relative; }
  .exp-item::before { content: ""; position: absolute; left: -1.2mm; top: 1.4mm; width: 2mm; height: 2mm; border-radius: 50%; background: #2f5670; }
  .exp-head { display: flex; justify-content: space-between; align-items: baseline; }
  .exp-head h3 { font-size: 10.2pt; }
  .exp-head span { font-size: 7.2pt; color: #9a968c; }
  .exp-role { font-size: 7.6pt; color: #2f5670; margin: 0.8mm 0 1.6mm; }
  .exp-item ul { margin: 0; padding-left: 3.6mm; }
  .exp-item li { font-size: 7.4pt; line-height: 1.78; color: #5b6675; }
  .award-grid { display: grid; grid-template-columns: 1fr 1fr; gap: 2.6mm 6mm; }
  .award { display: flex; align-items: baseline; gap: 3mm; padding-bottom: 2mm; border-bottom: 0.3pt dotted #ddd6c8; }
  .award .yr { font-family: Georgia, serif; font-size: 7pt; color: #a8442f; min-width: 13mm; }
  .award .t { font-size: 7.6pt; color: #4d5865; line-height: 1.6; }
  .award .t b { display: block; font-size: 6.9pt; color: #9a968c; font-weight: 400; margin-top: 0.4mm; }
  .news { display: grid; gap: 1.6mm; }
  .news-item { display: flex; gap: 5mm; align-items: baseline; }
  .news-item .d { font-family: Georgia, serif; font-size: 7pt; color: #a8442f; min-width: 14mm; }
  .news-item p { font-size: 7.6pt; line-height: 1.7; color: #5b6675; }

  /* closing */
  .closing { justify-content: center; align-items: center; text-align: center; padding: 30mm; }
  .closing .mark { font-family: Georgia, serif; font-size: 26pt; color: #c9b79b; }
  .closing blockquote { margin: 6mm 0 0; font-family: "Songti SC", "SimSun", serif; font-size: 16pt; line-height: 1.95; color: #2f5670; }
  .closing .who { margin-top: 5mm; font-size: 7.6pt; letter-spacing: 0.2em; color: #9a968c; }
  .closing .rule { width: 24mm; height: 0.4pt; background: #d9cdb8; margin: 14mm auto; }
  .closing .name { font-family: "Songti SC", "SimSun", serif; font-size: 15pt; letter-spacing: 0.3em; color: #22303c; }
  .closing .contact { margin-top: 4mm; font-size: 8pt; color: #6f7882; letter-spacing: 0.06em; }
`;

const pages = [];

pages.push(`
<section class="page cover">
  <div class="cover-top"><span>P O R T F O L I O</span><span>2 0 2 6</span></div>
  <div class="cover-grid">
    <div>
      <div class="eyebrow">中央民族大学 · 软件工程　→　浙江大学 · 科学与技术教育</div>
      <h1>王怡雯</h1>
      <div class="latin">Yiwen Wang</div>
      <div class="lead">懂技术、重体验、能落地。<br>用人机交互设计，连接用户需求与技术实现。</div>
      <ul class="facts">
        <li><b>方向</b>AI for Education · 教育评价与多智能体</li>
        <li><b>角色</b>产品负责人 / 前端开发</li>
        <li><b>联系</b>19534220121@163.com</li>
      </ul>
    </div>
    <div class="cover-photo"><img src="${img(zh.hero.photo)}" alt="王怡雯"></div>
  </div>
  <div>
    <div class="cover-rule"></div>
    <div class="cover-foot"><span>作品集 · 2026 年 12 月</span><span>北京 / 杭州</span></div>
  </div>
</section>`);

pages.push(`
<section class="page">
  ${head("关于")}
  <div class="sec"><span class="num">01</span><h2>关于我</h2><span class="en">About</span></div>
  <div class="about-grid">
    <div class="about-main">${paragraphs(zh.about.paragraphs)}</div>
    <aside>
      <div class="quote-card">
        <div class="mark">“</div>
        <p>${zh.about.quote.text}</p>
        <footer>— ${zh.about.quote.author}</footer>
      </div>
      <div class="side-block">
        <h4>关注方向</h4>
        <ul>
          <li>教育开放题自动评分 · 反思性提示词</li>
          <li>多智能体在真实课堂中的交互</li>
          <li>非遗数字化 · 文化知识智能交互</li>
          <li>前端实现与产品体验设计</li>
        </ul>
      </div>
    </aside>
  </div>
  <div class="skill-strip">
    <div><h5>产品</h5><p>需求分析 / 信息架构 / 交互流程 / MVP 与迭代规划</p></div>
    <div><h5>设计</h5><p>页面 UI / 跨端一致性 / 可用性验证 / 文化视觉转译</p></div>
    <div><h5>技术</h5><p>React 前端 / 小程序 / Three.js / 数据可视化</p></div>
    <div><h5>研究</h5><p>多模态基准 / 提示词设计 / 自动评分 / 数据流程</p></div>
  </div>
  <div class="edu-band">
    ${zh.education.items
      .map(
        (e) => `<div class="edu-item">
      <div class="period">${e.period}</div>
      <h3>${e.institution}</h3>
      <div class="deg">${e.degree}</div>
      <p>${e.field}<br>${e.description}</p>
    </div>`,
      )
      .join("")}
  </div>
  ${foot("02")}
</section>`);

pages.push(`
<section class="page">
  ${head("代表作品 / 01")}
  <div class="proj-title">
    <div>
      <h3>${yunjin.title}</h3>
      <div class="sub">${detail.subtitle}</div>
    </div>
    <div class="proj-meta">
      <div><b>${detail.role}</b></div>
      <div>2025 – 2026 · 团队项目</div>
    </div>
  </div>
  <img class="hero-img" src="${img(yunjin.images[0])}" alt="云锦经纬 纹样 DIY">
  <div class="chips kw-row">${detail.keywords.map((k) => `<span class="chip">${k}</span>`).join("")}</div>
  <div class="two-col" style="margin-top:5mm">${overview}<p>${rolePara}</p></div>
  <div class="quote-line">从 0 到 1 定义产品：把“文化基因解码—数字媒介转译—社群协同共创”的传承模型，拆成可浏览、可提问、可创作、可购买、可共创的产品结构。</div>
  <div class="p3-strip">
    <img src="${img(yunjin.images[1])}" alt="锦绣千韵 文化地图">
    <img src="${img(yunjin.images[3])}" alt="定制购物小程序">
  </div>
  ${foot("03")}
</section>`);

pages.push(`
<section class="page">
  ${head("代表作品 / 01")}
  <div class="sec" style="margin-top:5mm"><span class="num">02</span><h2>核心职责与产品产出</h2></div>
  <div class="duty-grid">
    ${detail.sections[1].blocks
      .map((b) => `<div class="duty"><h4>${b.title}</h4><ul>${b.bullets.map((x) => `<li>${x}</li>`).join("")}</ul></div>`)
      .join("")}
  </div>
  <div class="sec" style="margin:8mm 0 2mm"><span class="num">03</span><h2>关键功能与产品亮点</h2></div>
  <div class="feature-row">
    ${detail.sections[2].blocks.map((b) => `<div class="feature"><h5>${b.title}</h5><p>${b.paragraphs[0]}</p></div>`).join("")}
  </div>
  <div class="thumb-row">
    <img src="${img(yunjin.images[2])}" alt="纹样全集">
    <img src="${img(yunjin.images[0])}" alt="纹样 DIY 编辑台">
    <img src="${img(yunjin.images[1])}" alt="锦绣千韵文化地图">
  </div>
  ${foot("04")}
</section>`);

const wideProject = (p, no, single = false) => `
  <div class="wide-proj">
    <div class="wp-media${single ? " single" : ""}">
      <img src="${img(p.images[0])}" alt="${p.title}">
      ${single ? "" : `<img src="${img(p.images[1])}" alt="${p.title}">`}
    </div>
    <div class="wp-body">
      <div class="wp-head">
        <h3>${p.title}</h3>
        <div class="sub">${p.subtitle}</div>
        <div class="wp-text" style="margin-top:2.4mm"><p>${p.text}</p></div>
      </div>
      <div class="wp-side">
        <div class="meta">${no} · ${p.meta}${p.note ? " · " + p.note : ""}</div>
        ${chips(p.tags)}
      </div>
    </div>
  </div>`;

pages.push(`
<section class="page">
  ${head("代表作品 / 02 · 03")}
  <div class="sec"><span class="num">04</span><h2>数字展馆与数据叙事</h2><span class="en">Web3D / Visualization</span></div>
  ${wideProject(fenghua, "02")}
  ${wideProject(feiyi, "03")}
  ${foot("05")}
</section>`);

pages.push(`
<section class="page">
  ${head("代表作品 / 04 · 05")}
  <div class="sec"><span class="num">05</span><h2>文化网页与研究基准</h2><span class="en">Web / Research</span></div>
  ${wideProject(qingfeng, "04")}
  <div class="wide-proj">
    <div class="wp-media single">
      <img src="${img("assets/projects/project-chime.jpg")}" alt="CHIME-Bench 概念示意">
    </div>
    <div class="wp-body">
      <div class="wp-head">
        <h3>${chime.title}</h3>
        <div class="sub">${chime.subtitle}</div>
        <div class="wp-text" style="margin-top:2.4mm"><p>${chime.text}</p></div>
      </div>
      <div class="wp-side">
        <div class="meta">05 · ${chime.meta}</div>
        ${chips(chime.tags)}
      </div>
    </div>
  </div>
  ${foot("06")}
</section>`);

pages.push(`
<section class="page">
  ${head("经历与荣誉")}
  <div class="sec"><span class="num">06</span><h2>实践经历</h2><span class="en">Experience</span></div>
  <div style="display:flex;flex-direction:column;gap:3.4mm">
    ${zh.experience
      .map(
        (e) => `<div class="exp-item">
      <div class="exp-head"><h3>${e.organization}</h3><span>${e.period}</span></div>
      <div class="exp-role">${e.role}${e.location ? " · " + e.location : ""}</div>
      <ul>${e.details.map((d) => `<li><strong>${d.label}</strong>${d.text}</li>`).join("")}</ul>
    </div>`,
      )
      .join("")}
  </div>
  <div class="sec" style="margin-top:7mm"><span class="num">07</span><h2>荣誉奖项</h2><span class="en">Honours</span></div>
  <div class="award-grid">
    ${zh.awards.items.map((a) => `<div class="award"><span class="yr">${a.year}</span><span class="t">${a.title}<b>${a.organization}</b></span></div>`).join("")}
  </div>
  <div class="sec" style="margin-top:7mm"><span class="num">08</span><h2>近期动态</h2><span class="en">News</span></div>
  <div class="news">
    ${zh.news
      .map(
        (n) => `<div class="news-item"><span class="d">${n.date}</span><p>${n.segments
          .map((s) => (s.strong ? `<strong>${s.text}</strong>` : s.text))
          .join("")}</p></div>`,
      )
      .join("")}
  </div>
  ${foot("07")}
</section>`);

pages.push(`
<section class="page closing">
  <div class="mark">“</div>
  <blockquote>像明日将逝一般生活，<br>像永生一般学习。</blockquote>
  <div class="who">— 甘地</div>
  <div class="rule"></div>
  <div class="name">王 怡 雯</div>
  <div class="contact">Yiwen Wang　·　19534220121@163.com　·　2026</div>
</section>`);

const html = `<!doctype html><html lang="zh-CN"><head><meta charset="utf-8"><title>王怡雯 · 作品集</title><style>${css}</style></head><body>${pages.join("\n")}</body></html>`;
fs.writeFileSync(path.join(root, "portfolio-print.html"), html);
console.log("html written", html.length);