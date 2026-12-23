/**
 * 王_疏寒 · Tuotuo6uem — 主交互与渲染脚本
 * 纯原生 JavaScript，无任何外部依赖
 */
(function () {
  "use strict";

  const data = window.SITE_DATA;
  if (!data) return;

  // 常用工具
  const $ = (sel, parent = document) => parent.querySelector(sel);
  const $$ = (sel, parent = document) => Array.from(parent.querySelectorAll(sel));

  // 精简内联 SVG 图标库
  const ICONS = {
    sun: `<svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2 12h2M20 12h2M6.34 17.66l-1.41 1.41M19.07 4.93l-1.41 1.41"/></svg>`,
    moon: `<svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"/></svg>`,
    moto: `<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><circle cx="5.5" cy="17.5" r="3.5"/><circle cx="18.5" cy="17.5" r="3.5"/><path d="M15 6h3l2 5h-5l-3 5H8l2-5h5"/><path d="M9 17.5 11.5 11 8 8H5"/></svg>`,
    nikon: `<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M23 19a2 2 0 0 1-2 2H3a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h4l2-3h6l2 3h4a2 2 0 0 1 2 2z"/><circle cx="12" cy="13" r="4"/></svg>`,
    samsung: `<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><rect x="6" y="2" width="12" height="20" rx="2.5"/><path d="M11 18h2"/><path d="M10 6h4"/></svg>`,
    switch: `<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><rect x="2" y="5" width="20" height="14" rx="4"/><line x1="8" y1="5" x2="8" y2="19"/><line x1="16" y1="5" x2="16" y2="19"/><circle cx="5" cy="10" r="1"/><circle cx="19" cy="14" r="1"/></svg>`
  };

  // ==================== Toast 轻提示 ====================
  let toastTimer = null;
  function showToast(message) {
    const el = $("#toast");
    if (!el) return;
    el.textContent = message;
    el.classList.add("show");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => el.classList.remove("show"), 2400);
  }

  // ==================== 主题切换（日间胶片 / 夜骑暗房） ====================
  function initTheme() {
    const root = document.documentElement;
    const btn = $("#themeToggle");
    const icon = $("#themeIcon");
    const label = $("#themeLabel");

    const saved = localStorage.getItem("shuhan-theme");
    const initial = saved || "light";

    function applyTheme(theme) {
      root.setAttribute("data-theme", theme);
      if (theme === "dark") {
        icon.innerHTML = ICONS.sun;
        label.textContent = "胶片";
      } else {
        icon.innerHTML = ICONS.moon;
        label.textContent = "暗房";
      }
      localStorage.setItem("shuhan-theme", theme);
    }

    applyTheme(initial);

    btn.addEventListener("click", () => {
      const next = root.getAttribute("data-theme") === "dark" ? "light" : "dark";
      applyTheme(next);
      showToast(next === "dark" ? "已切换至夜骑暗房模式" : "已切换至日间胶片模式");
    });
  }

  // ==================== 本地时钟 & 移动端菜单 ====================
  function initHeaderUtils() {
    const clockEl = $("#liveClock");
    function tick() {
      const now = new Date();
      const hh = String(now.getHours()).padStart(2, "0");
      const mm = String(now.getMinutes()).padStart(2, "0");
      if (clockEl) clockEl.textContent = `远郊 ${hh}:${mm}`;
    }
    tick();
    setInterval(tick, 15000);

    const yearEl = $("#footerYear");
    if (yearEl) yearEl.textContent = String(new Date().getFullYear());

    // 移动端抽屉菜单
    const menuBtn = $("#mobileMenuBtn");
    const mobileNav = $("#mobileNav");
    if (menuBtn && mobileNav) {
      menuBtn.addEventListener("click", () => {
        const expanded = menuBtn.getAttribute("aria-expanded") === "true";
        menuBtn.setAttribute("aria-expanded", String(!expanded));
        mobileNav.hidden = expanded;
      });

      $$(".mobile-nav-link", mobileNav).forEach((link) => {
        link.addEventListener("click", () => {
          menuBtn.setAttribute("aria-expanded", "false");
          mobileNav.hidden = true;
        });
      });
    }
  }

  // ==================== 1. 渲染个人档案 & 交互 ====================
  function initProfile() {
    const p = data.profile;
    $("#heroEyebrow").textContent = p.eyebrow;
    $("#heroName").textContent = p.name;
    $("#heroHandle").textContent = p.handle;
    $("#heroBio").textContent = p.bio;
    $("#avatarWhisper").textContent = p.avatarWhisper;

    // 属性标签
    const traitList = $("#traitList");
    traitList.innerHTML = p.traits
      .map(
        (t) =>
          `<span class="trait-chip${t.accent ? " accent" : ""}">${t.label}</span>`
      )
      .join("");

    // 微档案三格
    const metricsEl = $("#heroMetrics");
    metricsEl.innerHTML = p.metrics
      .map(
        (m) => `
        <div class="metric-tile">
          <span class="metric-code">${m.code}</span>
          <strong class="metric-val">${m.value}</strong>
          <span class="metric-sub">${m.sub}</span>
        </div>`
      )
      .join("");

    // 状态胶囊点击循环
    let statusIdx = 0;
    const statusPill = $("#statusPill");
    const statusText = $("#statusText");
    statusText.textContent = p.statuses[0];
    statusPill.addEventListener("click", () => {
      statusIdx = (statusIdx + 1) % p.statuses.length;
      statusText.textContent = p.statuses[statusIdx];
    });

    // 头像卡片轻微 3D 视差倾斜（仅桌面端非减弱动效）
    const avatarCard = $("#avatarCard");
    const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (avatarCard && !prefersReduced) {
      avatarCard.addEventListener("mousemove", (e) => {
        const rect = avatarCard.getBoundingClientRect();
        const x = (e.clientX - rect.left) / rect.width - 0.5;
        const y = (e.clientY - rect.top) / rect.height - 0.5;
        avatarCard.style.transform = `perspective(700px) rotateX(${(-y * 5).toFixed(2)}deg) rotateY(${(x * 5).toFixed(2)}deg)`;
      });
      avatarCard.addEventListener("mouseleave", () => {
        avatarCard.style.transform = "";
      });
    }
  }

  // ==================== 2. 渲染装备库 & 分类筛选 ====================
  function initGear() {
    // 三星生态条
    const eco = data.samsungEcosystem;
    $("#ecosystemBar").innerHTML = `
      <div class="eco-label">
        <span class="eco-badge">${eco.badge}</span>
        <span class="eco-title">${eco.title}</span>
      </div>
      <div class="eco-nodes">
        ${eco.devices.map((d) => `<span class="eco-node"><i></i>${d}</span>`).join("")}
      </div>
    `;

    const filtersEl = $("#gearFilters");
    const gridEl = $("#gearGrid");
    let currentCat = "all";

    function renderFilters() {
      filtersEl.innerHTML = data.gearCategories
        .map(
          (cat) => `
          <button
            type="button"
            class="filter-btn${cat.id === currentCat ? " active" : ""}"
            role="tab"
            aria-selected="${cat.id === currentCat}"
            data-cat="${cat.id}"
          >${cat.label}</button>`
        )
        .join("");

      $$(".filter-btn", filtersEl).forEach((btn) => {
        btn.addEventListener("click", () => {
          currentCat = btn.dataset.cat;
          renderFilters();
          renderCards();
        });
      });
    }

    function renderCards() {
      const items =
        currentCat === "all"
          ? data.gearItems
          : data.gearItems.filter((item) => item.category === currentCat);

      gridEl.innerHTML = items
        .map(
          (item) => `
          <article class="card gear-card" data-cat="${item.category}">
            <div class="gear-card-top">
              <div class="gear-icon-box" aria-hidden="true">${ICONS[item.category] || ICONS.nikon}</div>
              <span class="gear-cat-pill">${item.categoryLabel}</span>
            </div>
            <h3 class="gear-name">${item.name}</h3>
            <p class="gear-note">${item.note}</p>
            <div class="gear-specs">
              ${item.specs.map((s) => `<span class="spec-tag">${s}</span>`).join("")}
            </div>
          </article>`
        )
        .join("");
    }

    renderFilters();
    renderCards();
  }

  // ==================== 3. 尼康胶片墙 & 观片灯箱 ====================
  function initGallery() {
    const gridEl = $("#galleryGrid");
    const exifBtn = $("#exifToggleBtn");
    const photos = data.gallery;

    gridEl.innerHTML = photos
      .map(
        (photo, idx) => `
        <article class="photo-card" tabindex="0" role="button" aria-label="查看大图：${photo.title}" data-index="${idx}">
          <div class="photo-frame">
            <img src="${photo.src}" alt="${photo.title}" loading="lazy" />
            <span class="photo-frame-code">${photo.frame}</span>
            <div class="photo-exif-overlay">
              <strong>${photo.exif.camera} · ${photo.exif.lens}</strong>
              <span>${photo.exif.aperture} · ${photo.exif.shutter} · ${photo.exif.iso}</span>
            </div>
          </div>
          <div class="photo-info">
            <h3 class="photo-title">${photo.title}</h3>
            <span class="photo-loc">${photo.location}</span>
          </div>
        </article>`
      )
      .join("");

    // EXIF 参数显隐切换
    exifBtn.addEventListener("click", () => {
      const isShowing = exifBtn.classList.toggle("active");
      exifBtn.setAttribute("aria-pressed", String(isShowing));
      exifBtn.textContent = isShowing ? "EXIF 参数：开" : "EXIF 参数：关";
      gridEl.classList.toggle("hide-exif", !isShowing);
    });

    // 灯箱逻辑
    const lightbox = $("#lightbox");
    const lbImg = $("#lightboxImg");
    const lbFrame = $("#lightboxFrame");
    const lbTitle = $("#lightboxTitle");
    const lbStory = $("#lightboxStory");
    const lbExif = $("#lightboxExif");
    let activeIndex = 0;

    function openLightbox(index) {
      activeIndex = (index + photos.length) % photos.length;
      const p = photos[activeIndex];
      lbImg.src = p.src;
      lbImg.alt = p.title;
      lbFrame.textContent = `${p.frame} // ${p.location}`;
      lbTitle.textContent = p.title;
      lbStory.textContent = p.story;
      lbExif.textContent = `${p.exif.camera} · ${p.exif.lens} · ${p.exif.aperture} · ${p.exif.shutter} · ${p.exif.iso}`;
      lightbox.hidden = false;
      document.body.style.overflow = "hidden";
    }

    function closeLightbox() {
      lightbox.hidden = true;
      document.body.style.overflow = "";
    }

    $$(".photo-card", gridEl).forEach((card) => {
      const idx = Number(card.dataset.index);
      card.addEventListener("click", () => openLightbox(idx));
      card.addEventListener("keydown", (e) => {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          openLightbox(idx);
        }
      });
    });

    $("#lightboxClose").addEventListener("click", closeLightbox);
    $("#lightboxBackdrop").addEventListener("click", closeLightbox);
    $("#lightboxPrev").addEventListener("click", () => openLightbox(activeIndex - 1));
    $("#lightboxNext").addEventListener("click", () => openLightbox(activeIndex + 1));

    document.addEventListener("keydown", (e) => {
      if (lightbox.hidden) return;
      if (e.key === "Escape") closeLightbox();
      if (e.key === "ArrowLeft") openLightbox(activeIndex - 1);
      if (e.key === "ArrowRight") openLightbox(activeIndex + 1);
    });
  }

  // ==================== 4. AI 学习实验室 ====================
  function initAiLab() {
    const lab = data.aiLab;
    $("#labTracks").innerHTML = lab.tracks
      .map(
        (t) => `
        <div class="track-item">
          <div class="track-head">
            <span class="track-name">${t.name}</span>
            <span class="track-pct">${t.percent}%</span>
          </div>
          <div class="track-bar">
            <div class="track-fill" style="width: ${t.percent}%"></div>
          </div>
          <p class="track-desc">${t.desc}</p>
        </div>`
      )
      .join("");

    const filtersEl = $("#labFilters");
    const gridEl = $("#labLogsGrid");
    let activeCat = "all";

    function renderLabFilters() {
      filtersEl.innerHTML = lab.categories
        .map(
          (c) => `
          <button
            type="button"
            class="filter-btn${c.id === activeCat ? " active" : ""}"
            role="tab"
            aria-selected="${c.id === activeCat}"
            data-cat="${c.id}"
          >${c.label}</button>`
        )
        .join("");

      $$(".filter-btn", filtersEl).forEach((btn) => {
        btn.addEventListener("click", () => {
          activeCat = btn.dataset.cat;
          renderLabFilters();
          renderLogs();
        });
      });
    }

    function renderLogs() {
      const list =
        activeCat === "all"
          ? lab.logs
          : lab.logs.filter((l) => l.category === activeCat);

      gridEl.innerHTML = list
        .map(
          (l) => `
          <article class="card lab-log-card">
            <div class="lab-log-meta">
              <span class="lab-log-tag">${l.tag}</span>
              <span class="mono-tag">${l.date}</span>
            </div>
            <h3 class="lab-log-title">${l.title}</h3>
            <p class="lab-log-summary">${l.summary}</p>
            <div class="lab-log-foot">${l.footnote}</div>
          </article>`
        )
        .join("");
    }

    renderLabFilters();
    renderLogs();
  }

  // ==================== 5. 骑行路线海拔图 & Switch 游戏 ====================
  function buildSmoothPath(points) {
    if (!points.length) return "";
    let d = `M ${points[0][0]} ${points[0][1]}`;
    for (let i = 0; i < points.length - 1; i++) {
      const [x0, y0] = points[i];
      const [x1, y1] = points[i + 1];
      const cx = (x0 + x1) / 2;
      d += ` C ${cx} ${y0}, ${cx} ${y1}, ${x1} ${y1}`;
    }
    return d;
  }

  function initLifeSection() {
    const routes = data.rideRoutes;
    const tabsEl = $("#routeTabs");
    const linePath = $("#elevLinePath");
    const areaPath = $("#elevAreaPath");
    const peakLabel = $("#elevPeakLabel");
    const metaGrid = $("#routeMetaGrid");
    const noteEl = $("#routeNote");
    let activeIdx = 0;

    function renderRoute(idx) {
      activeIdx = idx;
      const r = routes[idx];
      const smooth = buildSmoothPath(r.points);
      const lastX = r.points[r.points.length - 1][0];
      linePath.setAttribute("d", smooth);
      areaPath.setAttribute("d", `${smooth} L ${lastX} 130 L 0 130 Z`);
      peakLabel.textContent = r.peakLabel;

      metaGrid.innerHTML = `
        <div class="route-stat"><span>里程</span><strong>${r.distance}</strong></div>
        <div class="route-stat"><span>${r.stat2Label || "累计爬升"}</span><strong>${r.elevation}</strong></div>
        <div class="route-stat"><span>${r.stat3Label || "推荐时段"}</span><strong>${r.bestTime}</strong></div>
      `;
      noteEl.textContent = r.note;

      $$(".route-tab", tabsEl).forEach((btn, i) => {
        btn.classList.toggle("active", i === activeIdx);
        btn.setAttribute("aria-selected", String(i === activeIdx));
      });
    }

    tabsEl.innerHTML = routes
      .map(
        (r, i) => `
        <button
          type="button"
          class="route-tab${i === 0 ? " active" : ""}"
          role="tab"
          aria-selected="${i === 0}"
          data-idx="${i}"
        >${r.name}</button>`
      )
      .join("");

    $$(".route-tab", tabsEl).forEach((btn) => {
      btn.addEventListener("click", () => renderRoute(Number(btn.dataset.idx)));
    });

    renderRoute(0);

    // Switch 游戏架
    $("#switchList").innerHTML = data.switchGames
      .map(
        (g) => `
        <div class="game-row">
          <div>
            <h3 class="game-title">${g.title}</h3>
            <p class="game-note">${g.note}</p>
          </div>
          <div class="game-meta">
            <span class="game-status">${g.status}</span>
            <span class="game-hours">${g.hours}</span>
          </div>
        </div>`
      )
      .join("");
  }

  // ==================== 6. 低调社交与复制功能 ====================
  function initContact() {
    $("#contactCopy").textContent = data.contact.copy;
    const grid = $("#socialGrid");

    grid.innerHTML = data.contact.links
      .map((item, i) => {
        if (item.type === "link") {
          return `
            <a class="social-item" href="${item.url}" target="_blank" rel="noopener noreferrer">
              <span>
                <span class="social-name">${item.name}</span>
                <span class="social-handle">${item.handle}</span>
              </span>
              <span class="social-action">${item.action}</span>
            </a>`;
        }
        return `
          <button type="button" class="social-item" data-social-idx="${i}">
            <span>
              <span class="social-name">${item.name}</span>
              <span class="social-handle">${item.handle}</span>
            </span>
            <span class="social-action">${item.action}</span>
          </button>`;
      })
      .join("");

    $$("button.social-item", grid).forEach((btn) => {
      btn.addEventListener("click", () => {
        const item = data.contact.links[Number(btn.dataset.socialIdx)];
        if (item.type === "copy") {
          const label = item.copyLabel || item.name;
          if (navigator.clipboard && navigator.clipboard.writeText) {
            navigator.clipboard
              .writeText(item.value)
              .then(() => showToast(`已复制${label}：${item.value}`))
              .catch(() => showToast(`${label}：${item.value}`));
          } else {
            showToast(`${label}：${item.value}`);
          }
        } else {
          showToast("可在 js/site-data.js 中填入你的主页链接");
        }
      });
    });
  }

  // ==================== 滚动显隐 & 导航高亮 ====================
  function initScrollEffects() {
    const revealEls = $$(".reveal");
    if ("IntersectionObserver" in window) {
      const io = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              entry.target.classList.add("is-visible");
              io.unobserve(entry.target);
            }
          });
        },
        { threshold: 0.1 }
      );
      revealEls.forEach((el) => io.observe(el));
    } else {
      revealEls.forEach((el) => el.classList.add("is-visible"));
    }

    // 导航当前区块高亮
    const sections = $$("main section[id]");
    const navLinks = $$(".site-nav .nav-link");
    const spy = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const id = entry.target.getAttribute("id");
            navLinks.forEach((link) => {
              link.classList.toggle("active", link.getAttribute("href") === `#${id}`);
            });
          }
        });
      },
      { rootMargin: "-35% 0px -55% 0px" }
    );
    sections.forEach((s) => spy.observe(s));
  }

  // 启动
  initTheme();
  initHeaderUtils();
  initProfile();
  initGear();
  initGallery();
  initAiLab();
  initLifeSection();
  initContact();
  initScrollEffects();
})();
