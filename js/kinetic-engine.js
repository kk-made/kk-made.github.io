/**
 * Kinetic Odd/Even Inverse Variable-Font Accordion Engine
 * Powered by Roboto Flex (wdth 25..151, wght 100..1000, native slnt -10, opsz 144)
 * Paired harmoniously with Anybody for the tilted kinetic reel & editorial chrome.
 */

const SPRING = {
  stiffness: 0.145,
  damping: 0.72
};

const WORD_PROFILES = {
  // Top-left "ZHOU" (4 chars) -> stays cleanly inside Cols 1-6 without touching Col 7 nav
  top: { wdthMin: 60, wdthMax: 112, wghtMin: 700, wghtMax: 1000 },
  // Bottom-right "XIAOKANG" (8 chars) -> fits 100% inside right edge & leaves room for bottom-left SCROLL pill
  bottom: { wdthMin: 44, wdthMax: 84, wghtMin: 700, wghtMax: 1000 }
};

const REDUCED_MOTION =
  typeof window !== 'undefined' &&
  window.matchMedia &&
  window.matchMedia('(prefers-reduced-motion: reduce)').matches;

export class KineticAccordionEngine {
  constructor(wordElements) {
    this.wordEls = Array.from(wordElements).filter(Boolean);
    this.glyphs = [];

    this.pointer = {
      x: -9999,
      y: -9999,
      prevX: -9999,
      vx: 0,
      activeWord: null
    };

    this.startTime = performance.now();
    this.elapsedMs = 0;
    this.lastFrameTime = null;
    this.rafId = null;
    this.isDestroyed = false;
    this.isInViewport = true;
    this.isPageVisible = typeof document !== 'undefined' ? !document.hidden : true;
    this.heroEl = this.wordEls[0]?.closest('#top, .zxk-hero') || null;
    this.io = null;

    this.buildCharacters();
    this.measureGlyphs();
    this.bindEvents();
    this.bindVisibility();
    if (REDUCED_MOTION) {
      this.renderStaticFrame();
    } else {
      this.syncLoopState();
    }

    if (document.fonts && document.fonts.ready) {
      document.fonts.ready.then(() => {
        this.measureGlyphs();
        this.triggerEntrance();
      });
    } else {
      window.setTimeout(() => {
        this.measureGlyphs();
        this.triggerEntrance();
      }, 120);
    }
  }

  buildCharacters() {
    this.glyphs = [];

    this.wordEls.forEach((wordEl, wordIndex) => {
      const text = wordEl.dataset.kineticWord || '';
      wordEl.innerHTML = '';
      const p = wordIndex === 0 ? WORD_PROFILES.top : WORD_PROFILES.bottom;

      Array.from(text).forEach((ch, charIndex) => {
        const span = document.createElement('span');
        span.className = 'zxk-char';
        span.textContent = ch;
        wordEl.appendChild(span);

        const isEven = charIndex % 2 === 0;
        const initWdth = isEven ? p.wdthMax * 0.9 : p.wdthMin * 1.08;
        const initWght = isEven ? p.wghtMin : p.wghtMax;

        this.glyphs.push({
          el: span,
          wordEl,
          wordIndex,
          charIndex,
          parity: isEven ? 1 : -1,
          cx: 0,
          cy: 0,
          wdth: initWdth,
          wght: initWght,
          ty: 0,
          sy: 1,
          rot: 0,
          vwdth: 0,
          vwght: 0,
          vty: 0,
          vsy: 0,
          vrot: 0
        });
      });
    });
  }

  measureGlyphs() {
    for (const g of this.glyphs) {
      g.el.style.transform = '';
    }
    for (const g of this.glyphs) {
      const rect = g.el.getBoundingClientRect();
      g.cx = rect.left + rect.width * 0.5;
      g.cy = rect.top + rect.height * 0.5;
    }
  }

  bindEvents() {
    this._onPointerMove = (e) => {
      const x = e.clientX;
      const y = e.clientY;
      if (this.pointer.prevX !== -9999) {
        this.pointer.vx = this.pointer.vx * 0.64 + (x - this.pointer.prevX) * 0.36;
      }
      this.pointer.x = x;
      this.pointer.y = y;
      this.pointer.prevX = x;

      // Ignore word hover if pointer is directly inside the overlapping center reel card
      const overReel = e.target && e.target.closest && e.target.closest('#kineticReelCard');
      if (overReel) {
        this.pointer.activeWord = null;
        return;
      }

      let active = null;
      for (const el of this.wordEls) {
        const r = el.getBoundingClientRect();
        if (x >= r.left - 60 && x <= r.right + 60 && y >= r.top - 60 && y <= r.bottom + 60) {
          active = el;
          break;
        }
      }
      this.pointer.activeWord = active;
    };

    this._onPointerLeave = () => {
      this.pointer.x = -9999;
      this.pointer.y = -9999;
      this.pointer.vx = 0;
      this.pointer.activeWord = null;
    };

    this._onWordClick = (e) => {
      if (REDUCED_MOTION) return;
      this.triggerRipple(e.clientX, e.clientY, 1.0);
    };

    this._onResize = () => {
      this.measureGlyphs();
    };

    window.addEventListener('pointermove', this._onPointerMove, { passive: true });
    document.addEventListener('pointerleave', this._onPointerLeave);
    this.wordEls.forEach((el) => el.addEventListener('click', this._onWordClick));
    window.addEventListener('resize', this._onResize, { passive: true });
  }

  triggerEntrance() {
    if (REDUCED_MOTION) return;
    this.glyphs.forEach((g) => {
      const delay = g.wordIndex * 150 + g.charIndex * 36;
      g.ty = 48;
      g.sy = 0.68;
      window.setTimeout(() => {
        g.vty -= 8.5;
        g.vsy += 0.2;
        g.vwdth += g.parity * 12;
      }, delay);
    });
  }

  triggerRipple(originX, originY, strength = 1.0) {
    if (REDUCED_MOTION) return;
    this.glyphs.forEach((g) => {
      const dx = g.cx - originX;
      const dy = g.cy - originY;
      const dist = Math.hypot(dx, dy);
      const delay = Math.min(300, dist * 0.22);
      const falloff = Math.max(0.35, 1 - dist / 1200);
      const dir = dx === 0 ? 1 : Math.sign(dx);

      window.setTimeout(() => {
        g.vty -= 9 * strength * falloff;
        g.vsy += 0.18 * strength * falloff;
        g.vrot += dir * 5 * strength * falloff;
        g.vwdth += g.parity * 15 * strength * falloff;
        g.vwght -= g.parity * 110 * strength * falloff;
      }, delay);
    });
  }

  triggerWordWave(target = 'both') {
    if (REDUCED_MOTION) return;
    const subset = this.glyphs.filter((g) => {
      if (target === 'top') return g.wordIndex === 0;
      if (target === 'bottom') return g.wordIndex === 1;
      return true;
    });

    subset.forEach((g, idx) => {
      window.setTimeout(() => {
        g.vty -= 7.5;
        g.vsy += 0.16;
        g.vwdth += g.parity * 13;
        g.vrot += (idx % 2 === 0 ? -1 : 1) * 4;
      }, idx * 34);
    });
  }

  bindVisibility() {
    this._onVisibilityChange = () => {
      this.isPageVisible = !document.hidden;
      this.syncLoopState();
    };
    document.addEventListener('visibilitychange', this._onVisibilityChange);

    if ('IntersectionObserver' in window && this.heroEl) {
      this.io = new IntersectionObserver(
        (entries) => {
          const entry = entries[0];
          this.isInViewport = Boolean(entry && entry.isIntersecting);
          if (!this.isInViewport) {
            this.pointer.activeWord = null;
          }
          this.syncLoopState();
        },
        { threshold: 0.01 }
      );
      this.io.observe(this.heroEl);
    }
  }

  renderStaticFrame() {
    for (const g of this.glyphs) {
      const p = g.wordIndex === 0 ? WORD_PROFILES.top : WORD_PROFILES.bottom;
      const midWdth = ((p.wdthMin + p.wdthMax) * 0.5).toFixed(1);
      const midWght = ((p.wghtMin + p.wghtMax) * 0.5).toFixed(0);
      g.el.style.fontVariationSettings = `'opsz' 144, 'wght' ${midWght}, 'wdth' ${midWdth}, 'slnt' -10`;
      g.el.style.transform = 'translate3d(0, 0px, 0) scaleY(1) rotate(0deg)';
    }
  }

  syncLoopState() {
    if (this.isDestroyed || REDUCED_MOTION) return;
    const shouldRun = this.isInViewport && this.isPageVisible;
    if (shouldRun && !this.rafId) {
      this.lastFrameTime = null;
      this.startLoop();
    } else if (!shouldRun && this.rafId) {
      window.cancelAnimationFrame(this.rafId);
      this.rafId = null;
      this.lastFrameTime = null;
    }
  }

  startLoop() {
    const step = (now) => {
      if (this.isDestroyed || !this.isInViewport || !this.isPageVisible) {
        this.rafId = null;
        this.lastFrameTime = null;
        return;
      }

      if (this.lastFrameTime !== null) {
        // Clamp dt so waking up after being paused never jumps the wave
        this.elapsedMs += Math.min(50, Math.max(0, now - this.lastFrameTime));
      }
      this.lastFrameTime = now;

      const t = this.elapsedMs * 0.00125;
      this.pointer.vx *= 0.86;
      const clampVx = Math.max(-24, Math.min(24, this.pointer.vx));
      const radiusX = Math.max(150, window.innerWidth * 0.14);
      const radiusY = Math.max(160, window.innerHeight * 0.24);

      for (const g of this.glyphs) {
        const p = g.wordIndex === 0 ? WORD_PROFILES.top : WORD_PROFILES.bottom;
        const midWdth = (p.wdthMin + p.wdthMax) * 0.5;
        const halfWdth = (p.wdthMax - p.wdthMin) * 0.5;
        const midWght = (p.wghtMin + p.wghtMax) * 0.5;
        const halfWght = (p.wghtMax - p.wghtMin) * 0.5;

        // 1. Alternating odd/even inverse living wave
        const osc = REDUCED_MOTION ? 0 : Math.sin(t * 1.45 + g.wordIndex * 1.2) * g.parity;
        let targetWdth = midWdth + osc * halfWdth * 0.65;
        let targetWght = midWght - osc * halfWght * 0.65;
        let targetTy = 0;
        let targetSy = 1;
        let targetRot = osc * 0.65;

        // 2. Interactive pointer accordion + elastic bounce
        if (!REDUCED_MOTION && this.pointer.activeWord === g.wordEl) {
          const dx = g.cx - this.pointer.x;
          const dy = g.cy - this.pointer.y;
          const normDist = Math.hypot(dx / radiusX, dy / radiusY);

          if (normDist < 1) {
            const influence = Math.pow(Math.cos(normDist * Math.PI * 0.5), 1.45);
            const signedX = dx / radiusX;
            const maxLift = g.wordIndex === 0 ? 10 : 14;

            targetWdth = p.wdthMin + (p.wdthMax - p.wdthMin) * (0.42 + influence * 0.58);
            targetWght = p.wghtMax - influence * (p.wghtMax - p.wghtMin) * 0.78;
            targetTy = -influence * maxLift;
            targetSy = 1 + influence * 0.14;
            targetRot = signedX * influence * 5.8 - clampVx * influence * 0.2;
          } else {
            // Neighbors compress narrowly to make space (true accordion)
            targetWdth = p.wdthMin + (p.wdthMax - p.wdthMin) * 0.12;
            targetWght = p.wghtMax;
          }
        }

        targetWdth = Math.max(p.wdthMin, Math.min(p.wdthMax, targetWdth));
        targetWght = Math.max(p.wghtMin, Math.min(p.wghtMax, targetWght));

        g.vwdth = (g.vwdth + (targetWdth - g.wdth) * SPRING.stiffness) * SPRING.damping;
        g.vwght = (g.vwght + (targetWght - g.wght) * SPRING.stiffness) * SPRING.damping;
        g.vty = (g.vty + (targetTy - g.ty) * SPRING.stiffness) * SPRING.damping;
        g.vsy = (g.vsy + (targetSy - g.sy) * SPRING.stiffness) * SPRING.damping;
        g.vrot = (g.vrot + (targetRot - g.rot) * SPRING.stiffness) * SPRING.damping;

        g.wdth += g.vwdth;
        g.wght += g.vwght;
        g.ty += g.vty;
        g.sy += g.vsy;
        g.rot += g.vrot;

        const safeWght = Math.max(600, Math.min(1000, g.wght)).toFixed(0);
        const safeWdth = Math.max(38, Math.min(151, g.wdth)).toFixed(1);

        g.el.style.fontVariationSettings = `'opsz' 144, 'wght' ${safeWght}, 'wdth' ${safeWdth}, 'slnt' -10`;
        g.el.style.transform = `translate3d(0, ${g.ty.toFixed(2)}px, 0) scaleY(${g.sy.toFixed(4)}) rotate(${g.rot.toFixed(2)}deg)`;
      }

      this.rafId = window.requestAnimationFrame(step);
    };

    this.rafId = window.requestAnimationFrame(step);
  }

  destroy() {
    this.isDestroyed = true;
    if (this.rafId) window.cancelAnimationFrame(this.rafId);
    this.rafId = null;
    if (this.io) this.io.disconnect();
    document.removeEventListener('visibilitychange', this._onVisibilityChange);
    window.removeEventListener('pointermove', this._onPointerMove);
    document.removeEventListener('pointerleave', this._onPointerLeave);
    this.wordEls.forEach((el) => el.removeEventListener('click', this._onWordClick));
    window.removeEventListener('resize', this._onResize);
  }
}
