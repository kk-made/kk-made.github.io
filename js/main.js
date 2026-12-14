/**
 * Main Entry — Full Portfolio Site (Hero + Featured 05 + Archive 03 + About & Deliverables)
 * Dual Google Variable Fonts (Roboto Flex × Anybody) + live ../portfolio_manifest.json
 */

import { loadPortfolioManifest, resolveAssetPath, resolveThumbPath, copyToClipboard } from './manifest-data.js?v=20261214122614';
import { KineticAccordionEngine } from './kinetic-engine.js?v=20261214122614';
import { initHeroTrail } from './hero-trail.js?v=20261214122614';
import {
  createLightbox,
  renderFeaturedProjects,
  renderArchiveSection,
  renderAboutAndDeliverables,
  initScrollBehaviors,
  enhanceImagesWithRetry
} from './sections.js?v=20261214122614';

function initRollText(el, override) {
  if (!el) return;
  const text = override || el.dataset.zxkRoll || el.textContent.trim();
  el.innerHTML = '';
  Array.from(text).forEach((ch, idx) => {
    const span = document.createElement('span');
    span.className = 'zxk-roll-char';
    span.dataset.char = ch === ' ' ? '\u00A0' : ch;
    span.style.setProperty('--i', idx);
    span.textContent = ch === ' ' ? '\u00A0' : ch;
    el.appendChild(span);
  });
}

function initCursor() {
  const isFine = window.matchMedia('(hover: hover) and (pointer: fine)').matches;
  const cursorEl = document.getElementById('zxkCursor');
  const labelEl = document.getElementById('zxkCursorLabel');
  if (!isFine || !cursorEl) return;

  const pos = { x: -120, y: -120, tx: -120, ty: -120 };
  let rafId = null;

  const loop = () => {
    const dx = pos.tx - pos.x;
    const dy = pos.ty - pos.y;
    if (Math.abs(dx) < 0.15 && Math.abs(dy) < 0.15) {
      pos.x = pos.tx;
      pos.y = pos.ty;
      cursorEl.style.transform = `translate3d(${pos.x.toFixed(1)}px, ${pos.y.toFixed(1)}px, 0)`;
      rafId = null;
      return;
    }
    pos.x += dx * 0.22;
    pos.y += dy * 0.22;
    cursorEl.style.transform = `translate3d(${pos.x.toFixed(1)}px, ${pos.y.toFixed(1)}px, 0)`;
    rafId = window.requestAnimationFrame(loop);
  };

  const wake = () => {
    if (!rafId) rafId = window.requestAnimationFrame(loop);
  };

  window.addEventListener(
    'pointermove',
    (e) => {
      const wasHidden = !cursorEl.classList.contains('is-visible');
      cursorEl.classList.add('is-visible');
      pos.tx = e.clientX;
      pos.ty = e.clientY;
      if (wasHidden) {
        pos.x = pos.tx;
        pos.y = pos.ty;
      }

      const target = e.target.closest('[data-cursor]');
      if (target) {
        labelEl.textContent = target.dataset.cursor;
        cursorEl.classList.add('is-pill');
      } else {
        cursorEl.classList.remove('is-pill');
      }
      wake();
    },
    { passive: true }
  );

  window.addEventListener('pointerdown', () => cursorEl.classList.add('is-pressed'));
  window.addEventListener('pointerup', () => cursorEl.classList.remove('is-pressed'));
  document.addEventListener('pointerleave', () => {
    cursorEl.classList.remove('is-visible');
    if (rafId) {
      window.cancelAnimationFrame(rafId);
      rafId = null;
    }
  });
}

function createToast() {
  const el = document.getElementById('previewToast');
  let timer = null;
  return (msg) => {
    if (!el) return;
    el.textContent = msg;
    el.classList.add('is-visible');
    if (timer) window.clearTimeout(timer);
    timer = window.setTimeout(() => el.classList.remove('is-visible'), 2500);
  };
}

function initKineticReel(engine) {
  const stage = document.getElementById('kineticReelCard');
  const inner = document.getElementById('postcardFlipInner');
  const frontFace = document.getElementById('postcardFront');
  const backFace = document.getElementById('postcardBack');
  if (!stage || !inner || !frontFace || !backFace) return;

  const SLIDES = [
    {
      index: 0,
      topLeft: '01 / 04',
      topRight: 'VISUAL COMMUNICATION',
      footLeft: '视觉传达设计 · 湖南工业大学',
      footRight: 'CLICK TO FLIP ↻',
      artClass: 'zxk-art--playful',
      artHtml: `
        <span class="zxk-bounce-glyph" style="--r: -9deg; --y: 6px; --d: 0ms;">周</span>
        <span class="zxk-bounce-glyph zxk-bounce-glyph--dot" style="--r: 12deg; --y: -14px; --d: 60ms;">·</span>
        <span class="zxk-bounce-glyph" style="--r: 7deg; --y: -6px; --d: 110ms;">萧</span>
        <span class="zxk-bounce-glyph" style="--r: -11deg; --y: 10px; --d: 170ms;">康</span>
      `
    },
    {
      index: 1,
      topLeft: '02 / 04',
      topRight: 'BRAND & PACKAGING',
      footLeft: '品牌包装 · 纳爱斯 CNICE · 青春方程式',
      footRight: '02 WORKS',
      artClass: 'zxk-art--anybody',
      artHtml: `
        <span class="zxk-reel-line">BRAND</span>
        <span class="zxk-reel-line zxk-reel-line--tight">PACKAGING</span>
      `
    },
    {
      index: 2,
      topLeft: '03 / 04',
      topRight: 'COMMERCIAL WORKFLOW',
      footLeft: '秒思 Muse AI · 15s 商业广告成片',
      footRight: 'WORKFLOW',
      artClass: 'zxk-art--roboto',
      artHtml: `
        <span class="zxk-reel-line">AIGC × TVC</span>
        <span class="zxk-reel-line zxk-reel-line--sub">COMMERCIAL VISUAL</span>
      `
    },
    {
      index: 3,
      topLeft: '04 / 04',
      topRight: 'INDEPENDENT PRODUCT & IP',
      footLeft: '溯星 App（UI & Code）· 二二 ERER',
      footRight: '05 + 03 WORKS',
      artClass: 'zxk-art--mixed',
      artHtml: `
        <span class="zxk-reel-line zxk-reel-line--wide">DIGITAL</span>
        <span class="zxk-reel-line zxk-reel-line--narrow">PRODUCT × IP</span>
      `
    }
  ];

  const reducedMotion =
    window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const SLIDE_DURATION = 3200;
  const FLIP_LOCK_MS = 420;

  let currentSlide = 0;
  let flipStep = 0;
  let elapsed = 0;
  let isHovered = false;
  let isInViewport = true;
  let isPageVisible = !document.hidden;
  let lastFlipTime = 0;
  let lastTick = null;
  let rafId = null;

  const renderFace = (faceEl, slideData) => {
    faceEl.setAttribute('data-slide-index', String(slideData.index));
    faceEl.innerHTML = `
      <div class="zxk-slide__top">
        <span class="zxk-slide__tag">${slideData.topLeft}</span>
        <span class="zxk-slide__tag">${slideData.topRight}</span>
      </div>
      <div class="zxk-slide__art ${slideData.artClass}">
        ${slideData.artHtml}
      </div>
      <div class="zxk-slide__foot">
        <span>${slideData.footLeft}</span>
        <span>${slideData.footRight}</span>
      </div>
      <div class="zxk-reel-progress" aria-hidden="true">
        <span class="zxk-reel-progress__bar"></span>
      </div>
    `;
  };

  const getActiveBar = () => {
    const activeFace = flipStep % 2 === 0 ? frontFace : backFace;
    return activeFace.querySelector('.zxk-reel-progress__bar');
  };

  const updateProgress = () => {
    const bar = getActiveBar();
    if (!bar) return;
    const ratio = Math.min(1, Math.max(0, elapsed / SLIDE_DURATION));
    bar.style.transform = `scaleX(${ratio.toFixed(4)})`;
  };

  const flipToNext = (fromUser = false) => {
    const now = performance.now();
    if (fromUser && !reducedMotion && now - lastFlipTime < FLIP_LOCK_MS) {
      return;
    }
    lastFlipTime = now;

    currentSlide = (currentSlide + 1) % SLIDES.length;
    elapsed = 0;
    stage.dataset.slide = String(currentSlide);

    if (fromUser && engine && typeof engine.triggerWordWave === 'function') {
      engine.triggerWordWave(currentSlide % 2 === 0 ? 'top' : 'bottom');
    }

    if (reducedMotion) {
      renderFace(frontFace, SLIDES[currentSlide]);
      updateProgress();
      return;
    }

    flipStep += 1;
    const incomingFace = flipStep % 2 === 0 ? frontFace : backFace;
    renderFace(incomingFace, SLIDES[currentSlide]);
    inner.style.transform = `rotateY(${-180 * flipStep}deg)`;
    updateProgress();
  };

  const tick = (now) => {
    if (isHovered || !isInViewport || !isPageVisible) {
      rafId = null;
      lastTick = null;
      return;
    }

    if (lastTick !== null) {
      const dt = Math.min(100, Math.max(0, now - lastTick));
      elapsed += dt;
      if (elapsed >= SLIDE_DURATION) {
        flipToNext(false);
      }
    }
    lastTick = now;
    updateProgress();
    rafId = window.requestAnimationFrame(tick);
  };

  const syncReelLoop = () => {
    const shouldRun = !isHovered && isInViewport && isPageVisible;
    if (shouldRun && !rafId) {
      lastTick = null;
      rafId = window.requestAnimationFrame(tick);
    } else if (!shouldRun && rafId) {
      window.cancelAnimationFrame(rafId);
      rafId = null;
      lastTick = null;
    }
  };

  renderFace(frontFace, SLIDES[0]);
  renderFace(backFace, SLIDES[1]);
  stage.dataset.slide = '0';

  stage.addEventListener('mouseenter', () => {
    isHovered = true;
    syncReelLoop();
    if (engine && typeof engine.triggerWordWave === 'function') {
      engine.triggerWordWave('both');
    }
  });

  stage.addEventListener('mouseleave', () => {
    isHovered = false;
    syncReelLoop();
  });

  stage.addEventListener('click', () => flipToNext(true));
  stage.addEventListener('keydown', (e) => {
    if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault();
      flipToNext(true);
    }
  });

  document.addEventListener('visibilitychange', () => {
    isPageVisible = !document.hidden;
    syncReelLoop();
  });

  const heroEl = document.getElementById('top');
  if ('IntersectionObserver' in window && heroEl) {
    const io = new IntersectionObserver(
      (entries) => {
        isInViewport = Boolean(entries[0]?.isIntersecting);
        syncReelLoop();
      },
      { threshold: 0.01 }
    );
    io.observe(heroEl);
  }

  updateProgress();
  syncReelLoop();
}

function hydrateMenuChrome(manifest, showToast) {
  const featured = manifest.featured_projects || [];
  const archive = manifest.extra_archive_projects || [];
  const deliverables = manifest.latest_deliverables || {};
  const contact = manifest.designer?.contact || {};
  const suxingProject = featured.find((p) => p.id === 'suxing');

  const featuredPad = String(featured.length).padStart(2, '0');
  const archivePad = String(archive.length).padStart(2, '0');

  const workCount = document.getElementById('menuWorkCount');
  const archiveCount = document.getElementById('menuArchiveCount');
  const menuNameZh = document.getElementById('menuNameZh');
  const scrollCount = document.getElementById('scrollWorkCount');
  const scrollCountClone = document.getElementById('scrollWorkCountClone');

  if (workCount) workCount.textContent = featuredPad;
  if (archiveCount) archiveCount.textContent = archivePad;
  if (menuNameZh && manifest.designer?.name_zh) {
    menuNameZh.textContent = manifest.designer.name_zh;
  }
  if (scrollCount) scrollCount.textContent = `${featuredPad} 个精选全案`;
  if (scrollCountClone) scrollCountClone.textContent = `${featuredPad} 个精选全案`;

  // Menu Quick Access: 1 Resume PDF + 1 Complete 2026 Final Portfolio PDF + Suxing App + 15s TVC
  const filesWrap = document.getElementById('menuDeliverablesList');
  if (filesWrap && filesWrap.dataset.ssg !== '1') {
    filesWrap.innerHTML = '';
    const menuItems = [];

    if (deliverables.resume_pdf) {
      menuItems.push({
        title: deliverables.resume_pdf.title || '个人简历 · 2026 版（PDF）',
        usage: deliverables.resume_pdf.usage || '一页 A4 排版 · 含证件照（0.77MB）',
        href: resolveAssetPath(deliverables.resume_pdf.path, deliverables.resume_pdf.version),
        badge: '查看 PDF ↗'
      });
    }

    if (deliverables.portfolio_pdf_light) {
      menuItems.push({
        title: '个人作品集 · 2026 完整版（22 页）',
        usage: '完整作品集 PDF（<15MB）',
        href: resolveAssetPath(deliverables.portfolio_pdf_light.path),
        badge: '查看 PDF ↗'
      });
    }

    if (suxingProject) {
      menuItems.push({
        title: '溯星 suxing-focus · 独立离线专注 App',
        usage: '含宣传演示视频、核心界面与 GitHub 开源仓库',
        href: './case.html?id=suxing',
        badge: '进入专栏 ↗',
        sameTab: true
      });
    }

    if (deliverables.tvc_final_video) {
      menuItems.push({
        title: '青春方程式 · 15s 商业 TVC 终版',
        usage: '含 2.39:1 终版视频、黄金螺旋瓶型与 6 镜分镜',
        href: './case.html?id=tvc',
        badge: '进入专栏 ↗',
        sameTab: true
      });
    }

    menuItems.forEach((item) => {
      const a = document.createElement('a');
      a.className = 'zxk-file-item';
      a.href = item.href;
      if (!item.sameTab) {
        a.target = '_blank';
        a.rel = 'noopener';
      }
      a.dataset.cursor = '打开 ↗';
      a.innerHTML = `
        <div>
          <div class="zxk-file-item__title">${item.title}</div>
          <div class="zxk-file-item__usage">${item.usage}</div>
        </div>
        <span class="zxk-file-item__badge">${item.badge}</span>
      `;
      filesWrap.appendChild(a);
    });
  }

  // Menu Contact: Click-to-copy Email & WeChat (supports SSG in-place hydration)
  const contactRow = document.getElementById('menuContactRow');
  if (contactRow) {
    if (contactRow.dataset.ssg === '1') {
      contactRow.querySelectorAll('[data-copy-value]').forEach((btn) => {
        if (btn.dataset.boundCopy === '1') return;
        btn.dataset.boundCopy = '1';
        btn.addEventListener('click', async () => {
          const label = btn.dataset.copyLabel || '';
          const value = btn.dataset.copyValue || '';
          const copied = await copyToClipboard(value);
          showToast(copied ? `已复制${label}：${value}` : `${label}：${value}`);
        });
      });
    } else {
      contactRow.innerHTML = '';
      const channels = [
        { label: '邮箱', value: contact.email || '2428215638@qq.com' },
        { label: '微信', value: contact.wechat || '_22112112212' }
      ];

      channels.forEach(({ label, value }) => {
        const btn = document.createElement('button');
        btn.type = 'button';
        btn.className = 'zxk-social-link';
        btn.dataset.cursor = '复制';
        btn.dataset.copyLabel = label;
        btn.dataset.copyValue = value;
        btn.innerHTML = `
          <span>${label}</span>
          <span class="zxk-social-link__val">${value}</span>
          <span class="zxk-social-link__hint">复制</span>
        `;
        btn.addEventListener('click', async () => {
          const copied = await copyToClipboard(value);
          showToast(copied ? `已复制${label}：${value}` : `${label}：${value}`);
        });
        contactRow.appendChild(btn);
      });
    }
  }
}

function initMenuOverlay() {
  const menuBtn = document.getElementById('menuToggle');
  const menuMask = document.getElementById('menuBtnMask');
  const overlay = document.getElementById('menuOverlay');

  const setOpen = (open) => {
    if (!menuBtn || !overlay) return;
    overlay.classList.toggle('is-open', open);
    overlay.setAttribute('aria-hidden', String(!open));
    menuBtn.setAttribute('aria-expanded', String(open));
    menuBtn.dataset.cursor = open ? 'CLOSE' : 'MENU';
    const cursorLabel = document.getElementById('zxkCursorLabel');
    if (cursorLabel && menuBtn.matches(':hover')) {
      cursorLabel.textContent = menuBtn.dataset.cursor;
    }
    document.body.classList.toggle('is-modal-open', open);
    initRollText(menuMask, open ? 'CLOSE' : 'MENU');
  };

  if (menuBtn && overlay) {
    menuBtn.addEventListener('click', () => {
      setOpen(!overlay.classList.contains('is-open'));
    });

    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && overlay.classList.contains('is-open')) {
        setOpen(false);
      }
    });
  }

  document.querySelectorAll('[data-menu-jump]').forEach((link) => {
    link.addEventListener('click', () => {
      setOpen(false);
    });
  });
}

function preloadImageUrl(src, timeoutMs = 6000) {
  if (!src) return Promise.resolve();
  return new Promise((resolve) => {
    let settled = false;
    const done = () => {
      if (settled) return;
      settled = true;
      window.clearTimeout(timer);
      resolve();
    };
    const timer = window.setTimeout(done, timeoutMs);
    const img = new Image();
    img.decoding = 'async';
    img.onload = done;
    img.onerror = done;
    img.src = src;
  });
}

/**
 * Gently warm project hero covers, video posters & archive posters in scroll order
 * (concurrency = 2) once the page is idle so scrolling feels instant without blocking first paint.
 */
function warmRemainingMediaInBackground(manifest) {
  const urls = [];
  const seen = new Set();
  const push = (u) => {
    if (u && !seen.has(u)) {
      seen.add(u);
      urls.push(u);
    }
  };

  const featured = manifest?.featured_projects || [];
  featured.forEach((p) => {
    if (p.hero_image) push(resolveAssetPath(p.hero_image));
  });
  document.querySelectorAll('main video[poster]').forEach((v) => {
    const p = v.getAttribute('poster');
    if (p) push(p);
  });
  (manifest?.extra_archive_projects || []).forEach((item) => {
    if (item.hover_poster) {
      push(resolveAssetPath(item.hover_poster));
    } else if (item.images && item.images[0]) {
      push(resolveThumbPath(item.images[0]));
    }
  });

  if (!urls.length) return;

  const runQueue = () => {
    let cursor = 0;
    const worker = async () => {
      while (cursor < urls.length) {
        const nextUrl = urls[cursor++];
        await preloadImageUrl(nextUrl, 6000);
      }
    };
    const concurrency = Math.min(2, urls.length);
    for (let i = 0; i < concurrency; i += 1) {
      worker();
    }
  };

  const schedule = () => {
    if (typeof window.requestIdleCallback === 'function') {
      window.requestIdleCallback(runQueue, { timeout: 1200 });
    } else {
      window.setTimeout(runQueue, 350);
    }
  };

  window.setTimeout(schedule, 300);
}

async function bootstrap() {
  window.__zxkAppBooted = true;
  document.documentElement.classList.add('zxk-js-ready');

  const safeRun = (fn) => {
    try {
      return fn();
    } catch (err) {
      console.error('[portfolio init]', err);
      return null;
    }
  };

  safeRun(() => document.querySelectorAll('[data-zxk-roll]').forEach((el) => initRollText(el)));

  const engine = safeRun(
    () =>
      new KineticAccordionEngine([
        document.getElementById('kineticTop'),
        document.getElementById('kineticBottom')
      ])
  ) || { measureGlyphs() {}, triggerEntrance() {}, triggerWordWave() {} };

  const showToast = createToast();
  const lightbox = createLightbox();

  safeRun(() => initCursor());
  safeRun(() => initKineticReel(engine));
  safeRun(() => initHeroTrail());
  safeRun(() => initMenuOverlay());

  const manifest = await loadPortfolioManifest();
  safeRun(() => hydrateMenuChrome(manifest, showToast));
  safeRun(() => renderFeaturedProjects(manifest, lightbox));
  safeRun(() => renderArchiveSection(manifest, lightbox));
  safeRun(() => renderAboutAndDeliverables(manifest, showToast));
  safeRun(() => enhanceImagesWithRetry(document.querySelector('main') || document));
  safeRun(() => initScrollBehaviors());

  warmRemainingMediaInBackground(manifest);
}

bootstrap();
