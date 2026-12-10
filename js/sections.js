/**
 * Lower Sections Renderer & Interactive Controllers
 * - Wide Asymmetric Featured Projects (01-05) + Chapter 05 2.39:1 MP4 Cinema Player
 * - Giant Interactive Archive List (03) + Floating Cursor-Following Image Preview
 * - Full-Screen Curated Lightbox Gallery (Keyboard & Thumbnail Strip)
 * - About Contact (Click-to-Copy) + Latest Deliverables Download Hub
 * - IntersectionObserver Staggered Bottom-to-Top Reveal + Sticky Header on Scroll
 */

import { resolveAssetPath, resolveThumbPath, copyToClipboard } from './manifest-data.js?v=20261210232459';

export function createLightbox() {
  const modal = document.getElementById('galleryLightbox');
  const titleEl = document.getElementById('lightboxTitle');
  const counterEl = document.getElementById('lightboxCounter');
  const imgEl = document.getElementById('lightboxImg');
  const videoEl = document.getElementById('lightboxVideo');
  const stripEl = document.getElementById('lightboxStrip');
  const closeBtn = document.getElementById('lightboxClose');
  const prevBtn = document.getElementById('lightboxPrev');
  const nextBtn = document.getElementById('lightboxNext');

  let currentItems = [];
  let currentIndex = 0;
  let baseTitle = '';

  const normalizeItem = (item) => {
    if (typeof item === 'string') {
      const isVid = /\.(mp4|webm|mov)(\?.*)?$/i.test(item);
      return { type: isVid ? 'video' : 'image', src: item, title: '', duration: '' };
    }
    const src = item?.src || '';
    const type = item?.type || (/\.(mp4|webm|mov)(\?.*)?$/i.test(src) ? 'video' : 'image');
    return {
      type,
      src,
      title: item?.title || '',
      duration: item?.duration || ''
    };
  };

  const stopVideo = () => {
    if (!videoEl) return;
    videoEl.pause();
    videoEl.removeAttribute('src');
    videoEl.load();
  };

  const renderFrame = () => {
    if (!currentItems.length) return;
    const item = currentItems[currentIndex];
    const src = resolveAssetPath(item.src);
    counterEl.textContent = `${String(currentIndex + 1).padStart(2, '0')} / ${String(currentItems.length).padStart(2, '0')}`;
    titleEl.textContent = item.title ? `${baseTitle} — ${item.title}` : baseTitle;

    if (item.type === 'video' && videoEl) {
      if (imgEl) imgEl.hidden = true;
      videoEl.hidden = false;
      videoEl.src = src;
      videoEl.load();
      videoEl.play().catch(() => {});
    } else {
      stopVideo();
      if (videoEl) videoEl.hidden = true;
      if (imgEl) {
        imgEl.hidden = false;
        imgEl.src = src;
        imgEl.alt = `${titleEl.textContent} — ${currentIndex + 1}/${currentItems.length}`;
      }
    }

    stripEl.querySelectorAll('.zxk-lightbox__thumb, .zxk-lightbox__video-tab').forEach((btn, idx) => {
      btn.classList.toggle('is-active', idx === currentIndex);
    });
  };

  const open = (title, items, startIndex = 0) => {
    if (!modal || !items || !items.length) return;
    currentItems = items.map(normalizeItem);
    currentIndex = Math.max(0, Math.min(startIndex, currentItems.length - 1));
    baseTitle = title;
    titleEl.textContent = title;

    stripEl.innerHTML = '';
    currentItems.forEach((entry, idx) => {
      const btn = document.createElement('button');
      btn.type = 'button';
      if (entry.type === 'video') {
        btn.className = 'zxk-lightbox__video-tab';
        btn.setAttribute('aria-label', `播放视频 ${idx + 1}: ${entry.title || entry.src}`);
        const num = String(idx + 1).padStart(2, '0');
        const label = entry.title || `视频 ${num}`;
        const durHtml = entry.duration
          ? `<span class="zxk-lightbox__video-dur">${entry.duration}</span>`
          : '';
        btn.innerHTML = `<span class="zxk-lightbox__video-num">▶ ${num}</span><span>${label}</span>${durHtml}`;
      } else {
        btn.className = 'zxk-lightbox__thumb';
        btn.setAttribute('aria-label', `Image ${idx + 1}`);
        btn.innerHTML = `<img src="${resolveThumbPath(entry.src)}" alt="" loading="lazy" decoding="async" />`;
      }
      btn.addEventListener('click', () => {
        currentIndex = idx;
        renderFrame();
      });
      stripEl.appendChild(btn);
    });

    const multi = currentItems.length > 1;
    prevBtn.style.display = multi ? '' : 'none';
    nextBtn.style.display = multi ? '' : 'none';

    renderFrame();
    modal.classList.add('is-open');
    modal.setAttribute('aria-hidden', 'false');
    document.body.classList.add('is-modal-open');
  };

  const close = () => {
    if (!modal) return;
    stopVideo();
    modal.classList.remove('is-open');
    modal.setAttribute('aria-hidden', 'true');
    document.body.classList.remove('is-modal-open');
  };

  const step = (delta) => {
    if (!currentItems.length) return;
    currentIndex = (currentIndex + delta + currentItems.length) % currentItems.length;
    renderFrame();
  };

  closeBtn?.addEventListener('click', close);
  prevBtn?.addEventListener('click', () => step(-1));
  nextBtn?.addEventListener('click', () => step(1));

  modal?.addEventListener('click', (e) => {
    if (e.target === modal) close();
  });

  document.addEventListener('keydown', (e) => {
    if (!modal?.classList.contains('is-open')) return;
    if (e.key === 'Escape') close();
    if (e.key === 'ArrowLeft') step(-1);
    if (e.key === 'ArrowRight') step(1);
  });

  return { open, close };
}

export function enhanceImagesWithRetry(scope = document) {
  if (!scope) return;
  const retryDelays = [1200, 2600, 4500];
  const failedImages = new Set();

  const attach = (img) => {
    if (!img || img.dataset.zxkRetryBound === '1') return;
    img.dataset.zxkRetryBound = '1';
    img.classList.add('zxk-media-img');

    const frame = img.closest(
      '.zxk-project__hero-btn, .zxk-thumb-btn, .case-hero-visual, .case-figure__btn, .case-shot__img-btn'
    );
    const origSrc = img.getAttribute('src') || '';
    if (!origSrc || origSrc === '#') return;
    img.dataset.origSrc = origSrc;

    let attempts = 0;
    let retryTimer = null;

    const removeRetryBadge = () => {
      if (!frame) return;
      const old = frame.querySelector('.zxk-media-retry');
      if (old) old.remove();
    };

    const markLoaded = () => {
      if (retryTimer) {
        window.clearTimeout(retryTimer);
        retryTimer = null;
      }
      failedImages.delete(img);
      img.classList.add('is-loaded');
      frame?.classList.remove('is-media-loading');
      removeRetryBadge();
    };

    const reloadWithBust = (bump) => {
      const base = img.dataset.origSrc || origSrc;
      const sep = base.includes('?') ? '&' : '?';
      frame?.classList.add('is-media-loading');
      img.classList.remove('is-loaded');
      img.src = `${base}${sep}retry=${bump}_${Date.now() % 10000}`;
    };

    const showManualRetry = () => {
      failedImages.add(img);
      frame?.classList.remove('is-media-loading');
      if (!frame || frame.querySelector('.zxk-media-retry')) return;
      const pill = document.createElement('span');
      pill.className = 'zxk-media-retry';
      pill.setAttribute('role', 'button');
      pill.setAttribute('tabindex', '0');
      pill.textContent = frame.classList.contains('zxk-thumb-btn') ? '重试 ↻' : '网络较慢 · 点击重试 ↻';
      const triggerRetry = (ev) => {
        ev.preventDefault();
        ev.stopPropagation();
        removeRetryBadge();
        attempts = 0;
        reloadWithBust('manual');
      };
      pill.addEventListener('click', triggerRetry);
      pill.addEventListener('keydown', (ev) => {
        if (ev.key === 'Enter' || ev.key === ' ') triggerRetry(ev);
      });
      frame.appendChild(pill);
    };

    const handleError = () => {
      if (attempts < retryDelays.length) {
        const delay = retryDelays[attempts];
        attempts += 1;
        retryTimer = window.setTimeout(() => {
          reloadWithBust(attempts);
        }, delay);
      } else {
        showManualRetry();
      }
    };

    img.addEventListener('load', markLoaded);
    img.addEventListener('error', handleError);

    if (img.complete) {
      if (img.naturalWidth > 0) {
        markLoaded();
      } else {
        handleError();
      }
    } else {
      frame?.classList.add('is-media-loading');
    }
  };

  scope.querySelectorAll('img').forEach(attach);

  if (!window.__zxkOnlineRetryBound) {
    window.__zxkOnlineRetryBound = true;
    window.addEventListener('online', () => {
      document.querySelectorAll('.zxk-media-retry').forEach((pill) => {
        pill.click();
      });
    });
  }
}

export function renderFeaturedProjects(manifest, lightbox) {
  const root = document.getElementById('featuredProjectsRoot');
  const badge = document.getElementById('workSectionBadge');
  const featured = manifest.featured_projects || [];

  if (badge) {
    badge.textContent = `${String(featured.length).padStart(2, '0')} CHAPTERS`;
  }
  if (!root) return;

  // In-place hydration for build-time pre-rendered HTML (preserves in-flight image downloads!)
  if (root.dataset.ssg === '1') {
    featured.forEach((project, idx) => {
      const num = String(project.order || idx + 1).padStart(2, '0');
      const curated = project.curated_images && project.curated_images.length
        ? project.curated_images
        : project.hero_image
          ? [project.hero_image]
          : [];
      const article = document.getElementById(`project-${project.id}`);
      if (!article) return;
      article.querySelectorAll('[data-open-idx]').forEach((btn) => {
        if (btn.dataset.boundOpen === '1') return;
        btn.dataset.boundOpen = '1';
        btn.addEventListener('click', () => {
          const startIdx = Number(btn.dataset.openIdx || 0);
          lightbox.open(`${num} · ${project.title_zh}`, curated, startIdx);
        });
      });
    });
    return;
  }

  root.innerHTML = '';

  const tvcVideoPath =
    manifest.latest_deliverables?.tvc_final_video?.path ||
    '01_最新交付成品/青春方程式_热带出逃计划_15s商业TVC_终版.mp4';

  featured.forEach((project, idx) => {
    const num = String(project.order || idx + 1).padStart(2, '0');
    const isFlipped = idx % 2 === 1;
    const curated = project.curated_images && project.curated_images.length
      ? project.curated_images
      : project.hero_image
        ? [project.hero_image]
        : [];
    const heroImg = project.hero_image || curated[0] || '';

    const isTvc = project.id === 'tvc';
    const article = document.createElement('article');
    article.id = `project-${project.id}`;
    article.className = `zxk-project sr-reveal${isFlipped ? ' zxk-project--flipped' : ''}${isTvc ? ' zxk-project--video-first' : ''}`;

    // Build thumbnail previews (up to 3 distinct non-hero thumbnails + "+N ALL" tile)
    const thumbCandidates = curated.filter((p) => p !== heroImg).slice(0, 3);
    const thumbButtonsHtml = thumbCandidates
      .map((imgPath) => {
        const imgIdx = Math.max(0, curated.indexOf(imgPath));
        return `
          <button
            type="button"
            class="zxk-thumb-btn"
            data-open-idx="${imgIdx}"
            data-cursor="VIEW"
            aria-label="Open ${project.title_zh} image ${imgIdx + 1}"
          >
            <img src="${resolveThumbPath(imgPath)}" alt="${project.title_zh}" loading="lazy" decoding="async" />
          </button>
        `;
      })
      .join('');

    const moreTileHtml = `
      <button
        type="button"
        class="zxk-thumb-btn zxk-thumb-btn--more"
        data-open-idx="0"
        data-cursor="图集"
        aria-label="查看《${project.title_zh}》全部 ${curated.length} 张图片"
      >
        <span>+${curated.length}</span>
        <span>全部图片</span>
      </button>
    `;

    // Generic embedded MP4 video player (supports Chapter 05 TVC 2.39:1 & Chapter 01 suxing demo once added)
    const videoPath =
      project.demo_video ||
      project.chapter_deliverables?.demo_video_mp4 ||
      project.chapter_deliverables?.final_video_mp4 ||
      (project.id === 'tvc' ? tvcVideoPath : '');

    const customPoster =
      project.chapter_deliverables?.demo_video_poster ||
      project.chapter_deliverables?.final_video_poster;
    const tvcPosterFallback =
      curated.find((p) => p.includes('film_motion_coast_239')) ||
      'assets/tvc/film_motion_coast_239.jpg';
    const videoPoster = isTvc
      ? resolveAssetPath(customPoster || tvcPosterFallback)
      : resolveAssetPath(customPoster || heroImg);
    const videoBarLeft = isTvc
      ? '15 秒 2.39:1 商业广告终版成片'
      : '《溯星 suxing-focus》产品宣传演示视频';
    const videoBarRight = isTvc ? 'TVC FINAL CUT · MP4' : 'SUXING PROMO · 16:9 MP4';
    const videoClass = isTvc
      ? 'zxk-tvc-cinema__video'
      : 'zxk-tvc-cinema__video zxk-tvc-cinema__video--16x9';

    const videoBlockHtml = videoPath
      ? `
        <div class="zxk-tvc-cinema" data-cursor="播放">
          <div class="zxk-tvc-cinema__bar">
            <span>${videoBarLeft}</span>
            <span>${videoBarRight}</span>
          </div>
          <video
            class="${videoClass}"
            controls
            playsinline
            preload="none"
            poster="${videoPoster}"
          >
            <source src="${resolveAssetPath(videoPath)}" type="video/mp4" />
            您的浏览器暂不支持 HTML5 视频播放。
          </video>
        </div>
      `
      : '';

    const paletteDotsHtml = (project.palette || [])
      .map(
        (hex) =>
          `<span class="zxk-palette-dot" style="background-color:${hex};" title="${hex}"></span>`
      )
      .join('');

    const tagsHtml = (project.tags || [])
      .map((tag) => `<span class="zxk-tag">${tag}</span>`)
      .join('');

    // Clear Chinese-first clickable pill buttons (English as subtle sub-label)
    // Outdated standalone chapter HTMLs are intentionally omitted; all visuals follow 2026 全案终版.
    const extLinks = project.external_links || {};
    let extraBtnsHtml = '';

    if (extLinks.github) {
      extraBtnsHtml += `
        <a href="${extLinks.github}" target="_blank" rel="noopener" class="zxk-btn zxk-btn--link" data-cursor="打开 ↗">
          <span>访问 GitHub 开源仓库</span>
          <span class="zxk-btn__sub">GITHUB</span>
          <span class="zxk-btn__icon" aria-hidden="true">↗</span>
        </a>
      `;
    }
    if (extLinks.online_film) {
      extraBtnsHtml += `
        <a href="${extLinks.online_film}" target="_blank" rel="noopener" class="zxk-btn zxk-btn--link" data-cursor="观看 ↗">
          <span>在线观看完整成片</span>
          <span class="zxk-btn__sub">FILM</span>
          <span class="zxk-btn__icon" aria-hidden="true">↗</span>
        </a>
      `;
    }

    const heroBtnHtml = `
      <button
        type="button"
        class="zxk-project__hero-btn"
        data-open-idx="0"
        data-cursor="查看大图"
        aria-label="打开《${project.title_zh}》精选图集"
      >
        <img
          class="zxk-project__hero-img"
          src="${resolveAssetPath(heroImg)}"
          alt="${project.title_zh}"
          loading="${idx === 0 ? 'eager' : 'lazy'}"
          ${idx === 0 ? 'fetchpriority="high"' : ''}
          decoding="async"
        />
        <span class="zxk-project__hero-caption">点击浏览图集 · ${curated.length} 张 ↗</span>
      </button>
    `;

    article.innerHTML = `
      <div class="zxk-project__media">
        ${isTvc ? `${videoBlockHtml}${heroBtnHtml}` : `${heroBtnHtml}${videoBlockHtml}`}

        <div class="zxk-thumb-strip">
          ${thumbButtonsHtml}
          ${moreTileHtml}
        </div>
      </div>

      <div class="zxk-project__story">
        <div class="zxk-project__num-row">
          <span class="zxk-project__num">${num}</span>
          <div class="zxk-palette-dots" aria-label="项目配色">
            ${paletteDotsHtml}
          </div>
        </div>

        <div>
          <p class="zxk-project__cat">${project.category || ''}</p>
          <h3 class="zxk-project__title-zh">${project.title_zh}</h3>
          <p class="zxk-project__title-en">${project.title_en || ''}</p>
        </div>

        <p class="zxk-project__summary">${project.summary || ''}</p>

        <div class="zxk-tag-list" aria-label="项目关键词标签">${tagsHtml}</div>

        <div class="zxk-project__actions">
          <a
            href="./case.html?id=${project.id}"
            class="zxk-btn"
            data-cursor="进入专栏"
          >
            <span>进入项目专栏</span>
            <span class="zxk-btn__sub">CASE STUDY</span>
            <span class="zxk-btn__icon" aria-hidden="true">↗</span>
          </a>
          ${extraBtnsHtml}
        </div>
      </div>
    `;

    // Wire all gallery open buttons inside this chapter
    article.querySelectorAll('[data-open-idx]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const startIdx = Number(btn.dataset.openIdx || 0);
        lightbox.open(`${num} · ${project.title_zh}`, curated, startIdx);
      });
    });

    root.appendChild(article);
  });
}

export function renderArchiveSection(manifest, lightbox) {
  const root = document.getElementById('archiveListRoot');
  const badge = document.getElementById('archiveSectionBadge');
  const previewBox = document.getElementById('archiveHoverPreview');
  const previewImg = document.getElementById('archiveHoverImg');
  const previewVideo = document.getElementById('archiveHoverVideo');
  const previewBadge = document.getElementById('archiveHoverBadge');

  const archive = manifest.extra_archive_projects || [];
  if (badge) {
    badge.textContent = `${String(archive.length).padStart(2, '0')} PROJECT${archive.length === 1 ? '' : 'S'}`;
  }
  if (!root) return;
  const isSsg = root.dataset.ssg === '1';
  if (!isSsg) {
    root.innerHTML = '';
  }

  const isFine = window.matchMedia('(hover: hover) and (pointer: fine)').matches;
  const pos = { x: -400, y: -400, tx: -400, ty: -400, visible: false };
  let previewRafId = null;

  const stopPreviewLoop = () => {
    if (previewRafId) {
      window.cancelAnimationFrame(previewRafId);
      previewRafId = null;
    }
  };

  const runPreviewLoop = () => {
    if (!pos.visible || !previewBox) {
      previewRafId = null;
      return;
    }
    const dx = pos.tx - pos.x;
    const dy = pos.ty - pos.y;
    if (Math.abs(dx) < 0.2 && Math.abs(dy) < 0.2) {
      pos.x = pos.tx;
      pos.y = pos.ty;
      previewBox.style.transform = `translate3d(${pos.x.toFixed(1)}px, ${pos.y.toFixed(1)}px, 0) rotate(-3deg) scale(1)`;
      previewRafId = null;
      return;
    }
    pos.x += dx * 0.18;
    pos.y += dy * 0.18;
    previewBox.style.transform = `translate3d(${pos.x.toFixed(1)}px, ${pos.y.toFixed(1)}px, 0) rotate(-3deg) scale(1)`;
    previewRafId = window.requestAnimationFrame(runPreviewLoop);
  };

  const wakePreviewLoop = () => {
    if (pos.visible && !previewRafId) {
      previewRafId = window.requestAnimationFrame(runPreviewLoop);
    }
  };

  const hidePreview = () => {
    pos.visible = false;
    stopPreviewLoop();
    previewBox?.classList.remove('is-visible');
    if (previewVideo) {
      previewVideo.pause();
    }
  };

  if (isFine && previewBox) {
    window.addEventListener(
      'pointermove',
      (e) => {
        if (!pos.visible) return;
        const clampedX = Math.min(window.innerWidth - 370, Math.max(20, e.clientX + 28));
        const clampedY = Math.min(window.innerHeight - 280, Math.max(20, e.clientY - 130));
        pos.tx = clampedX;
        pos.ty = clampedY;
        wakePreviewLoop();
      },
      { passive: true }
    );
  }

  archive.forEach((item, idx) => {
    const code = `A${String(idx + 1).padStart(2, '0')}`;
    const videos = item.videos || [];
    const imgs = item.images || [];
    const isVideoArchive = videos.length > 0 && imgs.length === 0;
    const mediaList = isVideoArchive
      ? videos.map((v) => (typeof v === 'string' ? { type: 'video', src: v } : { type: 'video', ...v }))
      : imgs;
    const firstVideoPoster = isVideoArchive
      ? item.hover_poster || (typeof videos[0] === 'object' ? videos[0]?.poster : '') || ''
      : '';
    const firstVideoPosterSrc = firstVideoPoster ? resolveAssetPath(firstVideoPoster) : '';
    const firstVideoSrc = isVideoArchive
      ? resolveAssetPath(typeof videos[0] === 'string' ? videos[0] : videos[0]?.src)
      : '';
    const firstImgSrc = imgs[0] ? resolveThumbPath(imgs[0]) : '';
    const countLabel = isVideoArchive
      ? `播放 ${String(videos.length).padStart(2, '0')} 支 ↗`
      : `查看 ${String(imgs.length).padStart(2, '0')} 张 ↗`;

    let row = isSsg ? root.querySelector(`[data-archive-id="${item.id}"]`) : null;
    if (!row) {
      row = document.createElement('button');
      row.type = 'button';
      row.className = 'zxk-archive-row sr-reveal';
      row.dataset.archiveId = item.id;
      row.dataset.cursor = isVideoArchive ? '播放' : '查看';
      row.innerHTML = `
        <span class="zxk-archive-row__num">${code}</span>
        <span class="zxk-archive-row__title">${item.title_zh}</span>
        <span class="zxk-archive-row__cat">${item.category || ''}</span>
        <span class="zxk-archive-row__count">${countLabel}</span>
      `;
      root.appendChild(row);
    }

    row.addEventListener('mouseenter', (e) => {
      if (!isFine || !previewBox) return;
      if (isVideoArchive && previewImg && firstVideoPosterSrc) {
        // Use lightweight static poster on hover instead of streaming full 1080p MP4
        if (previewVideo) {
          previewVideo.pause();
          previewVideo.hidden = true;
        }
        if (previewBadge) previewBadge.hidden = false;
        previewImg.hidden = false;
        previewImg.src = firstVideoPosterSrc;
      } else if (isVideoArchive && previewVideo && firstVideoSrc) {
        if (previewImg) previewImg.hidden = true;
        previewVideo.hidden = false;
        if (previewBadge) previewBadge.hidden = false;
        if (previewVideo.dataset.src !== firstVideoSrc) {
          previewVideo.dataset.src = firstVideoSrc;
          previewVideo.src = firstVideoSrc;
          previewVideo.load();
        }
        previewVideo.play().catch(() => {});
      } else if (previewImg && firstImgSrc) {
        if (previewVideo) {
          previewVideo.pause();
          previewVideo.hidden = true;
        }
        if (previewBadge) previewBadge.hidden = true;
        previewImg.hidden = false;
        previewImg.src = firstImgSrc;
      } else {
        return;
      }

      pos.tx = Math.min(window.innerWidth - 370, Math.max(20, e.clientX + 28));
      pos.ty = Math.min(window.innerHeight - 280, Math.max(20, e.clientY - 130));
      pos.x = pos.tx;
      pos.y = pos.ty;
      pos.visible = true;
      previewBox.style.transform = `translate3d(${pos.x.toFixed(1)}px, ${pos.y.toFixed(1)}px, 0) rotate(-3deg) scale(1)`;
      previewBox.classList.add('is-visible');
    });

    row.addEventListener('mouseleave', hidePreview);

    row.addEventListener('click', () => {
      hidePreview();
      if (mediaList.length) {
        lightbox.open(`${code} · ${item.title_zh}`, mediaList, 0);
      }
    });
  });
}

export function renderAboutAndDeliverables(manifest, showToast) {
  const contactRoot = document.getElementById('aboutContactList');
  const delivRoot = document.getElementById('aboutDeliverablesList');
  const contact = manifest.designer?.contact || {};
  const deliverables = manifest.latest_deliverables || {};

  if (contactRoot) {
    if (contactRoot.dataset.ssg === '1') {
      contactRoot.querySelectorAll('[data-copy-value]').forEach((btn) => {
        if (btn.dataset.boundCopy === '1') return;
        btn.dataset.boundCopy = '1';
        btn.addEventListener('click', async () => {
          const label = btn.dataset.copyLabel || '';
          const value = btn.dataset.copyValue || '';
          const copied = await copyToClipboard(value);
          showToast(copied ? `已复制 ${label}：${value}` : `${label}：${value}`);
        });
      });
    } else {
      contactRoot.innerHTML = '';

      const copyable = [
        { label: '微信 WECHAT', value: contact.wechat || '_22112112212' },
        { label: '邮箱 EMAIL', value: contact.email || '2428215638@qq.com' }
      ];

      copyable.forEach(({ label, value }) => {
        const btn = document.createElement('button');
        btn.type = 'button';
        btn.className = 'zxk-contact-row';
        btn.dataset.cursor = '复制';
        btn.dataset.copyLabel = label;
        btn.dataset.copyValue = value;
        btn.innerHTML = `
          <span class="zxk-contact-row__label">${label}</span>
          <span class="zxk-contact-row__value">${value} · 点击复制</span>
        `;
        btn.addEventListener('click', async () => {
          const copied = await copyToClipboard(value);
          showToast(copied ? `已复制 ${label}：${value}` : `${label}：${value}`);
        });
        contactRoot.appendChild(btn);
      });

      if (contact.github) {
        const gh = document.createElement('a');
        gh.className = 'zxk-contact-row';
        gh.href = contact.github;
        gh.target = '_blank';
        gh.rel = 'noopener';
        gh.dataset.cursor = '打开 ↗';
        gh.innerHTML = `
          <span class="zxk-contact-row__label">代码仓库 GITHUB</span>
          <span class="zxk-contact-row__value">${contact.github.replace(/^https?:\/\//, '')} · 前往主页 ↗</span>
        `;
        contactRoot.appendChild(gh);
      }
    }
  }

  if (delivRoot && delivRoot.dataset.ssg !== '1') {
    delivRoot.innerHTML = '';
    const items = [
      {
        key: 'resume_pdf',
        title: deliverables.resume_pdf?.title || '个人简历 · 2026 版（PDF）',
        usage: deliverables.resume_pdf?.usage || '一页 A4 排版 · 含证件照（0.77MB）',
        action: '预览 / 下载 PDF ↗'
      },
      {
        key: 'resume_html_source',
        title: deliverables.resume_html_source?.title || '个人简历 · 2026 版（在线网页版）',
        usage: deliverables.resume_html_source?.usage || '网页版简历 · 支持浏览器直接查看与打印',
        action: '在线浏览 ↗'
      },
      {
        key: 'portfolio_pdf_light',
        title: '个人作品集 · 2026 完整版（22 页）',
        usage: '完整作品集 PDF，适合在线翻阅与投递（<15MB）',
        action: '预览 / 下载 PDF ↗'
      },
      {
        key: 'portfolio_html_source',
        title: '个人作品集 · 2026 网页版画册',
        usage: '完整网页版作品集，浏览器直接阅读',
        action: '在线翻阅 ↗'
      },
      {
        key: 'tvc_final_video',
        title: '青春方程式 · 15s 商业 TVC 终版',
        usage: '15秒 2.39:1 商业广告最终成片（MP4）',
        action: '观看 / 下载 MP4 ↗'
      }
    ].filter((i) => Boolean(deliverables[i.key]));

    items.forEach((item) => {
      const info = deliverables[item.key];
      const a = document.createElement('a');
      a.className = 'zxk-dl-row';
      a.href = resolveAssetPath(info.path, info.version);
      a.target = '_blank';
      a.rel = 'noopener';
      a.dataset.cursor = '打开 ↗';
      a.innerHTML = `
        <div>
          <div class="zxk-dl-row__title">${item.title}</div>
          <div class="zxk-dl-row__usage">${item.usage || info.usage || ''}</div>
        </div>
        <span class="zxk-dl-row__action">${item.action}</span>
      `;
      delivRoot.appendChild(a);
    });
  }
}

export function initScrollBehaviors() {
  // 1. Sticky header reveals left ZHOU XIAOKANG link once scrolled past Hero
  const header = document.getElementById('siteHeader');
  const updateHeader = () => {
    if (!header) return;
    const scrolled = window.scrollY > window.innerHeight * 0.65;
    header.classList.toggle('is-scrolled', scrolled);
  };
  window.addEventListener('scroll', updateHeader, { passive: true });
  updateHeader();

  // 2. Bulletproof staggered bottom-to-top reveal (progressive: only armed once JS runs)
  const targets = Array.from(document.querySelectorAll('.sr-reveal'));
  document.documentElement.classList.add('zxk-reveal-ready');
  const revealAboveOrNear = () => {
    const cutoff = window.innerHeight + 160;
    targets.forEach((el) => {
      if (el.classList.contains('is-inview')) return;
      const rect = el.getBoundingClientRect();
      if (rect.top <= cutoff) {
        el.classList.add('is-inview');
      }
    });
  };

  if (!('IntersectionObserver' in window)) {
    targets.forEach((el) => el.classList.add('is-inview'));
    return;
  }

  const io = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-inview');
          io.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.01, rootMargin: '160px 0px 160px 0px' }
  );

  targets.forEach((el) => io.observe(el));
  window.addEventListener('scroll', revealAboveOrNear, { passive: true });
  revealAboveOrNear();
}
