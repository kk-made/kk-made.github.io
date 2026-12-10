/**
 * Unified 2026 Final Edition Project Column Renderer
 * Precision-aligned multi-row grids with strict native aspect ratios.
 */

import { CASE_STUDIES, CASE_ORDER } from './case-data.js?v=20261210232459';
import { loadPortfolioManifest, resolveAssetPath } from './manifest-data.js?v=20261210232459';
import { createLightbox, enhanceImagesWithRetry } from './sections.js?v=20261210232459';

function collectImages(data) {
  const list = [];
  const pushUnique = (src) => {
    if (src && !list.includes(src)) list.push(src);
  };

  if (data.show_hero_banner) {
    pushUnique(data.hero_image);
  }

  data.sections.forEach((sec) => {
    if (sec.rows) {
      sec.rows.forEach((row) => row.items.forEach((item) => pushUnique(item.src)));
    }
    if (sec.items) {
      sec.items.forEach((item) => pushUnique(item.src));
    }
    if (sec.left) pushUnique(sec.left.src);
    if (sec.right) sec.right.forEach((item) => pushUnique(item.src));
  });

  if (!list.length && data.hero_image) pushUnique(data.hero_image);
  return list;
}

async function renderCasePage() {
  document.documentElement.classList.add('zxk-js-ready');
  const manifest = await loadPortfolioManifest();
  const pdfLink = document.getElementById('casePdfLink');
  const pdfInfo = manifest?.latest_deliverables?.portfolio_pdf_light;
  if (pdfLink && pdfInfo?.path) {
    pdfLink.href = resolveAssetPath(pdfInfo.path, pdfInfo.version);
  }

  const params = new URLSearchParams(window.location.search);
  const rawId = params.get('id') || 'suxing';
  const id = CASE_STUDIES[rawId] ? rawId : 'suxing';
  const data = CASE_STUDIES[id];

  document.title = `${data.order} · ${data.title_zh} — 周萧康 2026 作品集专栏`;

  // Top chapter switcher (01 .. 05)
  const switcher = document.getElementById('caseSwitcher');
  if (switcher) {
    switcher.innerHTML = CASE_ORDER.map((key) => {
      const c = CASE_STUDIES[key];
      const active = key === id ? ' is-current' : '';
      return `<a href="./case.html?id=${key}" class="case-switcher__link${active}" title="${c.title_zh}">${c.order}</a>`;
    }).join('');
  }

  const allImages = collectImages(data);
  const lightbox = createLightbox();

  const specsHtml = data.specs
    .map(
      (s) => `
        <div class="case-spec">
          <div class="case-spec__label">${s.label}</div>
          <div class="case-spec__val">${s.value}</div>
        </div>
      `
    )
    .join('');

  const paletteHtml = (data.palette || [])
    .map((hex) => `<span class="zxk-palette-dot" style="background-color:${hex};" title="${hex}"></span>`)
    .join('');

  const actionsHtml = (data.external_links || [])
    .map(
      (link) => `
        <a href="${link.href}" target="_blank" rel="noopener" class="zxk-btn zxk-btn--link">
          <span>${link.label}</span>
          <span class="zxk-btn__sub">${link.sub}</span>
          <span class="zxk-btn__icon" aria-hidden="true">↗</span>
        </a>
      `
    )
    .join('');

  // Top lead media: either the Video player OR a single crisp Hero spread (never stacked duplicates)
  let leadMediaHtml = '';
  if (data.video) {
    leadMediaHtml = `
      <div class="case-lead-media">
        <div class="zxk-tvc-cinema">
          <div class="zxk-tvc-cinema__bar">
            <span>${data.video.title}</span>
            <span>${data.video.meta}</span>
          </div>
          <video
            class="zxk-tvc-cinema__video${data.video.aspect === '16x9' ? ' zxk-tvc-cinema__video--16x9' : ''}"
            controls
            playsinline
            preload="none"
            poster="${resolveAssetPath(data.video.poster)}"
          >
            <source src="${resolveAssetPath(data.video.src)}" type="video/mp4" />
            您的浏览器暂不支持 HTML5 视频播放。
          </video>
        </div>
      </div>
    `;
  } else if (data.show_hero_banner && data.hero_image) {
    const ratio = data.hero_ratio || '16 / 9';
    leadMediaHtml = `
      <div class="case-lead-media">
        <button
          type="button"
          class="case-hero-visual"
          style="--hero-ratio: ${ratio};"
          data-zoom-idx="0"
          aria-label="放大查看主视觉"
        >
          <img src="${resolveAssetPath(data.hero_image)}" alt="${data.title_zh}" decoding="async" />
        </button>
      </div>
    `;
  }

  // Designer's Note — Authentic editorial reflection (matches 12-col monograph grid)
  let designNoteHtml = '';
  if (data.design_note && data.design_note.paragraphs?.length) {
    const parasHtml = data.design_note.paragraphs
      .map((p) => `<p class="case-note__p">${p}</p>`)
      .join('');
    designNoteHtml = `
      <section class="case-note" aria-label="设计手记">
        <div class="case-note__meta">
          <span class="case-note__badge">NOTE · 设计手记</span>
          <h2 class="case-note__title">${data.design_note.title}</h2>
          <p class="case-note__en">${data.design_note.en || `DESIGN NOTES · ${data.order}`}</p>
        </div>
        <div class="case-note__body">
          ${parasHtml}
        </div>
      </section>
    `;
  }

  const sectionsHtml = data.sections
    .map((sec) => {
      let bodyHtml = '';

      if (sec.layout === 'storyboard') {
        const shots = sec.items
          .map((shot) => {
            const idx = Math.max(0, allImages.indexOf(shot.src));
            return `
              <div class="case-shot">
                <div class="case-shot__bar">
                  <span>${shot.title}</span>
                  <span>${shot.time}</span>
                </div>
                <button type="button" class="case-shot__img-btn" data-zoom-idx="${idx}" aria-label="放大查看 ${shot.title}">
                  <img src="${resolveAssetPath(shot.src)}" alt="${shot.title}" loading="lazy" decoding="async" />
                </button>
                <p class="case-shot__desc">${shot.caption}</p>
              </div>
            `;
          })
          .join('');
        bodyHtml = `<div class="case-grid--storyboard">${shots}</div>`;
      } else if (sec.layout === 'split-feature') {
        const leftIdx = Math.max(0, allImages.indexOf(sec.left.src));
        const rightHtml = sec.right
          .map((item) => {
            const idx = Math.max(0, allImages.indexOf(item.src));
            return `
              <figure class="case-figure">
                <button type="button" class="case-figure__btn" data-zoom-idx="${idx}" aria-label="放大查看 ${item.caption}">
                  <img src="${resolveAssetPath(item.src)}" alt="${item.caption}" loading="lazy" decoding="async" />
                </button>
                <figcaption class="case-figure__caption">${item.caption}</figcaption>
              </figure>
            `;
          })
          .join('');

        bodyHtml = `
          <div class="case-split-feature">
            <figure class="case-figure case-split-feature__left">
              <button type="button" class="case-figure__btn" data-zoom-idx="${leftIdx}" aria-label="放大查看 ${sec.left.caption}">
                <img src="${resolveAssetPath(sec.left.src)}" alt="${sec.left.caption}" loading="lazy" decoding="async" />
              </button>
              <figcaption class="case-figure__caption">${sec.left.caption}</figcaption>
            </figure>
            <div class="case-split-feature__right">${rightHtml}</div>
          </div>
        `;
      } else if (sec.rows) {
        const rowsHtml = sec.rows
          .map((row) => {
            const cols = row.cols || 2;
            const ratio = row.ratio || '4 / 3';
            const containCls = row.fit === 'contain' ? ' case-figure__btn--contain' : '';

            const itemsHtml = row.items
              .map((item) => {
                const idx = Math.max(0, allImages.indexOf(item.src));
                return `
                  <figure class="case-figure">
                    <button
                      type="button"
                      class="case-figure__btn${containCls}"
                      style="--tile-ratio: ${ratio};"
                      data-zoom-idx="${idx}"
                      aria-label="放大查看 ${item.caption}"
                    >
                      <img src="${resolveAssetPath(item.src)}" alt="${item.caption}" loading="lazy" decoding="async" />
                    </button>
                    <figcaption class="case-figure__caption">${item.caption}</figcaption>
                  </figure>
                `;
              })
              .join('');

            return `<div class="case-row case-row--cols-${cols}">${itemsHtml}</div>`;
          })
          .join('');
        bodyHtml = `<div class="case-rows-stack">${rowsHtml}</div>`;
      }

      return `
        <section class="case-section">
          <div class="case-section__head">
            <div class="case-section__title-block">
              <span class="case-section__index">${data.order} · ${sec.index}</span>
              <h2 class="case-section__title">${sec.title}</h2>
              <p class="case-section__en">${sec.en}</p>
            </div>
            <p class="case-section__desc">${sec.desc}</p>
          </div>
          ${bodyHtml}
        </section>
      `;
    })
    .join('');

  // Previous / Next Chapter Links
  const pos = CASE_ORDER.indexOf(id);
  const prevKey = CASE_ORDER[(pos - 1 + CASE_ORDER.length) % CASE_ORDER.length];
  const nextKey = CASE_ORDER[(pos + 1) % CASE_ORDER.length];
  const prevCase = CASE_STUDIES[prevKey];
  const nextCase = CASE_STUDIES[nextKey];

  const root = document.getElementById('caseRoot');
  if (!root) return;

  root.innerHTML = `
    <header class="case-hero">
      <div class="case-hero__left">
        <div class="case-hero__eyebrow">
          <span class="case-hero__num">${data.order}</span>
          <span class="case-hero__cat">${data.category}</span>
          <div class="zxk-palette-dots">${paletteHtml}</div>
        </div>
        <h1 class="case-hero__title">${data.title_zh}</h1>
        <p class="case-hero__en">${data.title_en}</p>
      </div>
      <div class="case-hero__right">
        <p class="case-hero__lead">${data.lead}</p>
        <div class="case-hero__actions">
          ${actionsHtml}
        </div>
      </div>
    </header>

    <div class="case-specs">${specsHtml}</div>

    ${leadMediaHtml}

    ${designNoteHtml}

    ${sectionsHtml}

    <nav class="case-pager" aria-label="章节切换">
      <a href="./case.html?id=${prevKey}" class="case-pager__link">
        <span class="case-pager__dir">← 上一章 · ${prevCase.order}</span>
        <span class="case-pager__name">${prevCase.title_zh}</span>
      </a>
      <a href="./case.html?id=${nextKey}" class="case-pager__link case-pager__link--next">
        <span class="case-pager__dir">下一章 · ${nextCase.order} →</span>
        <span class="case-pager__name">${nextCase.title_zh}</span>
      </a>
    </nav>
  `;

  root.querySelectorAll('[data-zoom-idx]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const idx = Number(btn.dataset.zoomIdx || 0);
      lightbox.open(`${data.order} · ${data.title_zh}`, allImages, idx);
    });
  });

  enhanceImagesWithRetry(root);
}

renderCasePage();
