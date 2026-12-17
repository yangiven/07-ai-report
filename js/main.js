/* 全站交互：首页（总览 / 接口表 / 入口卡片 / 下载）与个人子页面（五次实验 / 成果 / 报告 / 切换）共用一套脚本。
   通过 <body data-member="key"> 判定当前为某成员子页面，否则渲染首页。 */
(function () {
  "use strict";
  var D = window.SHOWCASE;
  if (!D) return;

  var members = D.members;
  var key = document.body.getAttribute("data-member") || "";
  var current = null;
  members.forEach(function (m) { if (m.key === key) current = m; });
  var isPage = !!current;

  function el(tag, cls, text) {
    var n = document.createElement(tag);
    if (cls) n.className = cls;
    if (text != null) n.textContent = text; // 动态文本一律 textContent
    return n;
  }
  function shorten(s, n) { return s && s.length > n ? s.slice(0, n) + "…" : (s || ""); }

  /* ==================== 首页 ==================== */

  /* 整合接口表：每人一行，五次实验 + 个人成果页入口 */
  function renderMatrix() {
    var tbody = document.getElementById("matrix-body");
    if (!tbody) return;
    members.forEach(function (m) {
      var tr = el("tr");
      var td0 = el("td");
      var nm = el("a", "who", m.name);
      nm.href = m.page;
      td0.appendChild(nm);
      td0.appendChild(el("span", "sid", m.sid));
      tr.appendChild(td0);
      m.exps.forEach(function (x) {
        var td = el("td");
        td.appendChild(el("span", "pill", shorten(x.topic, 24)));
        tr.appendChild(td);
      });
      var last = el("td");
      var go = el("a", "pill pill-link", "进入成果页 →");
      go.href = m.page;
      last.appendChild(go);
      tr.appendChild(last);
      tbody.appendChild(tr);
    });
  }

  /* 四位成员入口卡片：结构完全一致，点击进各自子页面 */
  function renderEntries() {
    var host = document.getElementById("entry-host");
    if (!host) return;
    members.forEach(function (m, idx) {
      var card = el("article", "entry");
      var link = el("a", "entry-link");
      link.href = m.page;

      var top = el("div", "entry-top");
      top.appendChild(el("span", "avatar", m.name.slice(0, 1)));
      var id = el("div", "member-id");
      id.appendChild(el("h3", null, (idx + 1) + " · " + m.name));
      id.appendChild(el("div", "meta", "学号 " + m.sid));
      id.appendChild(el("div", "role", m.role));
      top.appendChild(id);
      top.appendChild(el("span", "entry-go", "进入成果页 →"));
      link.appendChild(top);

      var pills = el("div", "entry-exps");
      D.experiments.forEach(function (e, i) {
        pills.appendChild(el("span", "pill", e.short + " " + shorten(m.exps[i].topic, 12)));
      });
      link.appendChild(pills);

      var foot = el("div", "entry-foot");
      var img = el("img");
      img.src = m.gallery[0].src; img.alt = m.gallery[0].cap; img.loading = "lazy";
      foot.appendChild(img);
      foot.appendChild(el("span", null, "5 次实验 · 5 份报告 · 3 张成果图 · 1 段视频 · 1 个科普作品"));
      link.appendChild(foot);

      card.appendChild(link);
      host.appendChild(card);
    });
  }

  /* 首页下载中心 */
  function renderDownloads() {
    var host = document.getElementById("download-host");
    if (!host) return;
    members.forEach(function (m) {
      var card = el("div", "dl-card");
      var h = el("h3");
      var av = el("span", "avatar", m.name.slice(0, 1));
      av.style.width = "30px"; av.style.height = "30px"; av.style.flex = "0 0 30px";
      av.style.fontSize = "14px"; av.style.borderRadius = "8px";
      h.appendChild(av);
      var nm = el("a", null, m.name + " · 实验报告");
      nm.href = m.page;
      h.appendChild(nm);
      card.appendChild(h);
      var ul = el("ul");
      m.docs.forEach(function (d) {
        var li = el("li"), a = el("a");
        a.href = d.href; a.download = "";
        a.appendChild(el("span", null, d.label));
        a.appendChild(el("span", null, "DOCX"));
        li.appendChild(a); ul.appendChild(li);
      });
      card.appendChild(ul);
      host.appendChild(card);
    });
  }

  /* ==================== 个人子页面 ==================== */

  /* 顶部成员导航：四位成员入口，当前高亮 */
  function renderTopNav() {
    var host = document.getElementById("top-nav");
    if (!host) return;
    var home = el("a", "nav-home", "← 总览");
    home.href = "index.html";
    host.appendChild(home);
    members.forEach(function (m) {
      var a = el("a", null, m.name);
      a.href = m.page;
      if (m.key === current.key) {
        a.className = "active";
        a.setAttribute("aria-current", "page");
      }
      host.appendChild(a);
    });
  }

  /* 个人资料 Hero */
  function renderProfile() {
    var host = document.getElementById("sub-hero");
    if (!host) return;
    var row = el("div", "wrap profile");
    row.appendChild(el("div", "avatar avatar-lg", current.name.slice(0, 1)));
    var info = el("div", "profile-info");
    info.appendChild(el("span", "kicker", "MEMBER PROFILE · " + current.sid));
    info.appendChild(el("h1", null, current.name));
    info.appendChild(el("p", "lead", current.role));
    var stats = el("div", "profile-stats");
    [["5", "次实验"], ["5", "份报告"], ["3", "张成果图"], ["1", "段视频"], ["1", "科普作品"]].forEach(function (p) {
      var s = el("div", "pstat");
      s.appendChild(el("b", null, p[0]));
      s.appendChild(el("small", null, p[1]));
      stats.appendChild(s);
    });
    info.appendChild(stats);
    row.appendChild(info);
    host.appendChild(row);
  }

  /* 五次实验详情：实验名 + 选题任务 + 成果产出 */
  function renderExperiments() {
    var host = document.getElementById("sub-exps");
    if (!host) return;
    var grid = el("div", "exp-list");
    D.experiments.forEach(function (e, i) {
      var card = el("article", "exp-detail");
      card.id = "exp-" + e.n;
      var h = el("div", "exp-detail-head");
      h.appendChild(el("span", "no", String(e.n)));
      var t = el("div");
      t.appendChild(el("span", "exp-tag", e.short));
      t.appendChild(el("h3", null, e.name));
      h.appendChild(t);
      card.appendChild(h);
      var body = el("div", "exp-detail-body");
      [["选题 / 任务", current.exps[i].topic], ["成果 / 产出", current.exps[i].out]].forEach(function (pair) {
        var f = el("div", "exp-field");
        f.appendChild(el("span", "field-label", pair[0]));
        f.appendChild(el("p", null, pair[1]));
        body.appendChild(f);
      });
      card.appendChild(body);
      grid.appendChild(card);
    });
    host.appendChild(grid);
  }

  /* 成果媒体：代表图 + 视频 + 科普作品 */
  function renderMedia() {
    var host = document.getElementById("sub-media");
    if (!host) return;
    var grid = el("div", "media-grid media-grid-page");
    var colL = el("div"), colR = el("div");

    colL.appendChild(el("h3", "subhead", "代表成果图（点击放大）"));
    var gal = el("div", "gallery gallery-page");
    current.gallery.forEach(function (g) {
      var fig = el("figure");
      var img = el("img");
      img.src = g.src; img.alt = g.cap; img.loading = "lazy";
      img.addEventListener("click", function () { openLightbox(g.src, g.cap); });
      fig.appendChild(img);
      fig.appendChild(el("figcaption", null, g.cap));
      gal.appendChild(fig);
    });
    colL.appendChild(gal);
    colL.appendChild(el("p", "note", "AI 生成图像仅作教学示意，已人工核对关键内容。"));

    colR.appendChild(el("h3", "subhead", "演示视频"));
    var vid = el("video");
    vid.controls = true; vid.preload = "metadata"; vid.poster = current.video.poster;
    var src = el("source");
    src.src = current.video.src; src.type = "video/mp4";
    vid.appendChild(src);
    colR.appendChild(vid);
    colR.appendChild(el("p", "note", current.video.cap));

    colR.appendChild(el("h3", "subhead", "科普作品 · 在线预览"));
    var f = el("iframe", "work-frame work-frame-page");
    f.src = current.work.src; f.title = current.work.name; f.loading = "lazy";
    colR.appendChild(f);
    var a = el("a", "note", "↗ 在新窗口打开完整作品");
    a.href = current.work.src; a.target = "_blank"; a.rel = "noopener";
    colR.appendChild(a);
    colR.appendChild(el("p", "note", current.work.note));

    grid.appendChild(colL); grid.appendChild(colR);
    host.appendChild(grid);
  }

  /* 个人报告下载 */
  function renderMemberDocs() {
    var host = document.getElementById("sub-docs");
    if (!host) return;
    var links = el("div", "dl-links dl-links-page");
    current.docs.forEach(function (d) {
      var a = el("a", "btn btn-lg");
      a.href = d.href; a.download = "";
      a.appendChild(el("span", "ic", "↓"));
      a.appendChild(el("span", null, d.label));
      links.appendChild(a);
    });
    host.appendChild(links);
    host.appendChild(el("p", "note", "文档为 DOCX 格式，点击即可下载或在新窗口打开。"));
  }

  /* 成员切换：上一位 / 下一位 / 返回总览 */
  function renderSwitcher() {
    var host = document.getElementById("member-nav");
    if (!host) return;
    var grid = el("div", "switcher");
    var i = members.indexOf(current);
    var prev = members[(i - 1 + members.length) % members.length];
    var next = members[(i + 1) % members.length];
    [[prev, "← 上一位"], [next, "下一位 →"]].forEach(function (pair) {
      var a = el("a", "switch-card");
      a.href = pair[0].page;
      a.appendChild(el("span", "switch-label", pair[1]));
      a.appendChild(el("strong", null, pair[0].name));
      a.appendChild(el("span", "sid", pair[0].sid));
      grid.appendChild(a);
    });
    var home = el("a", "switch-card switch-home");
    home.href = "index.html";
    home.appendChild(el("span", "switch-label", "总览"));
    home.appendChild(el("strong", null, "返回首页"));
    home.appendChild(el("span", "sid", "四人 · 五次实验 · 二十份报告"));
    grid.appendChild(home);
    host.appendChild(grid);
  }

  /* ==================== 通用交互 ==================== */

  var lb, lbImg, lbCap;
  function openLightbox(src, cap) {
    if (!lb) return;
    lbImg.src = src; lbImg.alt = cap || "";
    lbCap.textContent = cap || "";
    lb.classList.add("open");
    document.body.style.overflow = "hidden";
  }
  function closeLightbox() {
    if (!lb) return;
    lb.classList.remove("open");
    lbImg.src = "";
    document.body.style.overflow = "";
  }
  function initLightbox() {
    lb = document.getElementById("lightbox");
    if (!lb) return;
    lbImg = lb.querySelector("img");
    lbCap = lb.querySelector(".lb-cap");
    lb.querySelector(".close").addEventListener("click", closeLightbox);
    lb.addEventListener("click", function (e) { if (e.target === lb) closeLightbox(); });
    document.addEventListener("keydown", function (e) { if (e.key === "Escape") closeLightbox(); });
  }

  function initNav() {
    var toggle = document.querySelector(".menu-toggle");
    var links = document.getElementById("nav-links");
    if (toggle && links) {
      toggle.addEventListener("click", function () { links.classList.toggle("open"); });
      links.addEventListener("click", function (e) {
        if (e.target.tagName === "A") links.classList.remove("open");
      });
    }
    var top = document.getElementById("toTop");
    if (top) {
      top.addEventListener("click", function () { window.scrollTo({ top: 0, behavior: "smooth" }); });
      window.addEventListener("scroll", function () {
        top.classList.toggle("show", window.scrollY > 600);
      }, { passive: true });
    }
  }

  /* ==================== 路由 ==================== */
  if (isPage) {
    document.title = current.name + " · 综合实践成果 | 人工智能基础及应用（三）";
    renderTopNav();
    renderProfile();
    renderExperiments();
    renderMedia();
    renderMemberDocs();
    renderSwitcher();
  } else {
    renderMatrix();
    renderEntries();
    renderDownloads();
  }
  initLightbox();
  initNav();
})();
