/* Shared multi-page navigation, theme persistence, and pager */
(function () {
  const PAGES = [
    { id: "hub", num: "⌂", title: "总览与学习路线", file: "../vllm-kv-cache-layout-interactive-guide.html", hubFile: "vllm-kv-cache-layout-interactive-guide.html" },
    { id: "01", num: "1", title: "核心概念：Buffer / Group / Block / Page / Slot", file: "01-concepts.html", hubFile: "guide/01-concepts.html" },
    { id: "02", num: "2", title: "6 大物理布局、全局切片与权衡", file: "02-layouts.html", hubFile: "guide/02-layouts.html" },
    { id: "03", num: "3", title: "布局自动决策与 Backend 全景", file: "03-resolver.html", hubFile: "guide/03-resolver.html" },
    { id: "04", num: "4", title: "启动分配 8 步链路与 Aliasing", file: "04-startup.html", hubFile: "guide/04-startup.html" },
    { id: "05", num: "5", title: "Qwen3.8-27B 逐字节精算实战", file: "05-qwen38.html", hubFile: "guide/05-qwen38.html" },
    { id: "06", num: "6", title: "运行时 BlockPool 与前缀缓存", file: "06-runtime.html", hubFile: "guide/06-runtime.html" },
    { id: "07", num: "7", title: "昇腾 vllm-ascend 差异与自测", file: "07-ascend.html", hubFile: "guide/07-ascend.html" }
  ];

  // Apply persisted theme & sidebar state immediately
  const savedTheme = localStorage.getItem("vllm-kv-guide-theme") || "dark";
  document.documentElement.setAttribute("data-theme", savedTheme);
  if (localStorage.getItem("vllm-kv-guide-sidebar") === "collapsed") {
    document.body.classList.add("sidebar-collapsed");
  }

  const pageId = document.body.dataset.page || "hub";
  const isHub = pageId === "hub";
  const hrefFor = (p) => (isHub ? p.hubFile : p.file);

  // Render Sidebar + Floating Toggle
  const sidebar = document.getElementById("sidebar");
  if (sidebar) {
    const idx = PAGES.findIndex(p => p.id === pageId);
    const navHtml = PAGES.map(p => `
      <a href="${hrefFor(p)}" class="${p.id === pageId ? 'active' : ''}">
        <span class="toc-num">${p.num}</span>
        <span>${p.title}</span>
      </a>
    `).join("");

    sidebar.innerHTML = `
      <div class="brand">
        <a class="brand-link" href="${hrefFor(PAGES[0])}">
          <div class="brand-title">vLLM KV Cache Layout</div>
          <div class="brand-sub">v0.30.0 分章交互指南 (${idx > 0 ? idx + ' / 7' : '导览'})</div>
        </a>
        <div style="display:flex;gap:5px;flex-shrink:0;">
          <button class="theme-btn" id="themeToggle" title="切换深浅主题">☀️/🌙</button>
          <button class="theme-btn" id="sidebarCollapseBtn" title="收起左侧导航">«</button>
        </div>
      </div>
      <div>
        <div class="toc-label">5D 逻辑轴色标 DNA</div>
        <div class="axis-legend">
          <div class="axis-pill axis-L" title="Layer 层">L</div>
          <div class="axis-pill axis-B" title="Block 块">B</div>
          <div class="axis-pill axis-H" title="Head 头">H</div>
          <div class="axis-pill axis-N" title="Token/State">N</div>
          <div class="axis-pill axis-C" title="Content 内容">C</div>
        </div>
      </div>
      <nav class="toc">
        <div class="toc-label">分章学习导航</div>
        ${navHtml}
      </nav>
      <div class="sidebar-foot">
        <div><strong>源码基准：</strong></div>
        <div><code>vllm</code> @ <code>v0.30.0</code> (<code>ced6857</code>)</div>
        <div><code>vllm-ascend</code> @ <code>v0.30.0</code> (<code>c09d3e2</code>)</div>
        <div style="margin-top:6px;">点顶部 <code>«</code> 可收起侧栏获得更宽视野。</div>
      </div>
    `;

    // Floating reopen button when sidebar is collapsed
    const fab = document.createElement("button");
    fab.className = "sidebar-fab";
    fab.id = "sidebarExpandBtn";
    fab.title = "展开左侧导航";
    fab.innerHTML = "☰ 导航";
    document.body.appendChild(fab);

    const setCollapsed = (collapsed) => {
      document.body.classList.toggle("sidebar-collapsed", collapsed);
      localStorage.setItem("vllm-kv-guide-sidebar", collapsed ? "collapsed" : "expanded");
    };
    document.getElementById("sidebarCollapseBtn").addEventListener("click", () => setCollapsed(true));
    fab.addEventListener("click", () => setCollapsed(false));

    document.getElementById("themeToggle").addEventListener("click", () => {
      const next = document.documentElement.getAttribute("data-theme") === "dark" ? "light" : "dark";
      document.documentElement.setAttribute("data-theme", next);
      localStorage.setItem("vllm-kv-guide-theme", next);
    });
  }

  // Render Bottom Prev/Next Pager
  const pager = document.getElementById("pager");
  if (pager && !isHub) {
    const idx = PAGES.findIndex(p => p.id === pageId);
    const prev = idx > 0 ? PAGES[idx - 1] : null;
    const next = idx < PAGES.length - 1 ? PAGES[idx + 1] : null;
    let html = "";
    if (prev) {
      html += `<a class="pager-btn prev" href="${hrefFor(prev)}">
        <span class="dir">← 上一页</span>
        <span class="lbl">${prev.num === '⌂' ? prev.title : '第 ' + prev.num + ' 页 · ' + prev.title}</span>
      </a>`;
    }
    if (next) {
      html += `<a class="pager-btn next" href="${hrefFor(next)}">
        <span class="dir">下一页 →</span>
        <span class="lbl">第 ${next.num} 页 · ${next.title}</span>
      </a>`;
    }
    pager.innerHTML = html;
  }
})();
