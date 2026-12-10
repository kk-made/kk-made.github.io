/**
 * Hero Interactive Cursor Trail Easter Egg (Original Project Stickers)
 * - 10 bespoke inline-SVG stickers drawn from Zhou Xiaokang's 5 projects & identity
 * - Smooth pop-in -> brief air hold -> gravity drop + shrink-out
 * - Triggers naturally on hover-move inside Hero, plus denser "burst" mode on click-drag
 * - Zero external image requests, zero box-shadow, respects prefers-reduced-motion
 */

const TRAIL_STICKERS = [
  // 01. ZXK 3D Extruded Pop Badge
  {
    name: 'ZXK',
    svg: `
      <svg viewBox="0 0 96 96" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
        <g transform="rotate(-8 48 48)">
          <rect x="14" y="30" width="70" height="42" rx="10" fill="#0EA5FF" stroke="#000" stroke-width="3.2"/>
          <rect x="10" y="24" width="70" height="42" rx="10" fill="#4DFFB8" stroke="#000" stroke-width="3.2"/>
          <text x="45" y="53" text-anchor="middle" fill="#000" font-family="'Anybody','Arial Black',sans-serif" font-weight="900" font-style="italic" font-size="25" letter-spacing="-1">ZXK</text>
        </g>
      </svg>
    `
  },
  // 02. ERER White Cat Mascot (Original IP)
  {
    name: 'ERER Cat',
    svg: `
      <svg viewBox="0 0 96 96" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
        <path d="M22 44 L19 18 L39 30 C44 28 52 28 57 30 L77 18 L74 44 C79 51 80 62 74 71 C67 80 58 83 48 83 C38 83 29 80 22 71 C16 62 17 51 22 44 Z" fill="#FFFEF8" stroke="#000" stroke-width="3.2" stroke-linejoin="round"/>
        <path d="M25 36 L24 24 L34 31 Z" fill="#FFE838" stroke="#000" stroke-width="2.2" stroke-linejoin="round"/>
        <path d="M71 36 L72 24 L62 31 Z" fill="#FFE838" stroke="#000" stroke-width="2.2" stroke-linejoin="round"/>
        <ellipse cx="36" cy="54" rx="5.5" ry="6.5" fill="#1B3B6F" stroke="#000" stroke-width="2.4"/>
        <ellipse cx="60" cy="54" rx="5.5" ry="6.5" fill="#1B3B6F" stroke="#000" stroke-width="2.4"/>
        <circle cx="34.5" cy="52" r="2" fill="#FFFEF8"/>
        <circle cx="58.5" cy="52" r="2" fill="#FFFEF8"/>
        <path d="M43 63 Q48 67 48 61 Q48 67 53 63" stroke="#000" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"/>
        <path d="M12 56 L24 58 M13 64 L24 63 M84 56 L72 58 M83 64 L72 63" stroke="#000" stroke-width="2.4" stroke-linecap="round"/>
        <path d="M48 16 L50.5 22 L56.5 24 L50.5 26 L48 32 L45.5 26 L39.5 24 L45.5 22 Z" fill="#0EA5FF" stroke="#000" stroke-width="2.2" stroke-linejoin="round"/>
      </svg>
    `
  },
  // 03. Retro AI Window (Muse AI & AIGC Workflow)
  {
    name: 'AI Window',
    svg: `
      <svg viewBox="0 0 96 96" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
        <g transform="rotate(6 48 48)">
          <rect x="13" y="17" width="70" height="62" rx="9" fill="#FFFEF8" stroke="#000" stroke-width="3.2"/>
          <path d="M13 33 H83" stroke="#000" stroke-width="3.2"/>
          <path d="M13 26 C13 20 17 17 22 17 H74 C79 17 83 20 83 26 V33 H13 Z" fill="#0EA5FF" stroke="#000" stroke-width="3.2"/>
          <circle cx="24" cy="25" r="3" fill="#FF6238" stroke="#000" stroke-width="1.8"/>
          <circle cx="34" cy="25" r="3" fill="#FFE838" stroke="#000" stroke-width="1.8"/>
          <circle cx="44" cy="25" r="3" fill="#4DFFB8" stroke="#000" stroke-width="1.8"/>
          <rect x="23" y="42" width="50" height="28" rx="6" fill="#4DFFB8" stroke="#000" stroke-width="2.6"/>
          <text x="48" y="63" text-anchor="middle" fill="#000" font-family="'Anybody','Arial Black',sans-serif" font-weight="900" font-size="22">AI</text>
          <path d="M74 37 L76 42 L81 44 L76 46 L74 51 L72 46 L67 44 L72 42 Z" fill="#FFE838" stroke="#000" stroke-width="2" stroke-linejoin="round"/>
        </g>
      </svg>
    `
  },
  // 04. Tropical Pineapple with Shades (15s Pineapple Juice TVC)
  {
    name: 'Pineapple',
    svg: `
      <svg viewBox="0 0 96 96" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
        <path d="M48 34 L34 15 L44 25 L48 11 L52 25 L62 15 L48 34 Z" fill="#4DFFB8" stroke="#000" stroke-width="3" stroke-linejoin="round"/>
        <rect x="26" y="31" width="44" height="52" rx="22" fill="#FFE838" stroke="#000" stroke-width="3.2"/>
        <path d="M31 44 L65 70 M31 62 L56 80 M65 44 L31 70 M65 62 L40 80" stroke="#D49B0A" stroke-width="2.2" stroke-linecap="round"/>
        <rect x="29" y="46" width="17" height="12" rx="3" fill="#000" stroke="#000" stroke-width="2.4"/>
        <rect x="50" y="46" width="17" height="12" rx="3" fill="#000" stroke="#000" stroke-width="2.4"/>
        <path d="M46 50 H50" stroke="#000" stroke-width="3"/>
        <path d="M32 49 H37 M53 49 H58" stroke="#0EA5FF" stroke-width="2.2" stroke-linecap="round"/>
        <path d="M40 66 Q48 73 56 66" stroke="#000" stroke-width="3" stroke-linecap="round"/>
      </svg>
    `
  },
  // 05. Suxing Star Spark (Independent Focus App)
  {
    name: 'Suxing Star',
    svg: `
      <svg viewBox="0 0 96 96" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
        <path d="M48 10 C51 31 65 45 86 48 C65 51 51 65 48 86 C45 65 31 51 10 48 C31 45 45 31 48 10 Z" fill="#0EA5FF" stroke="#000" stroke-width="3.2" stroke-linejoin="round"/>
        <circle cx="42" cy="46" r="3.4" fill="#000"/>
        <circle cx="54" cy="46" r="3.4" fill="#000"/>
        <circle cx="41" cy="44.8" r="1.2" fill="#FFFEF8"/>
        <circle cx="53" cy="44.8" r="1.2" fill="#FFFEF8"/>
        <path d="M44 54 Q48 58 52 54" stroke="#000" stroke-width="2.6" stroke-linecap="round"/>
        <circle cx="24" cy="24" r="5" fill="#4DFFB8" stroke="#000" stroke-width="2.4"/>
        <circle cx="74" cy="72" r="4" fill="#FFE838" stroke="#000" stroke-width="2.2"/>
      </svg>
    `
  },
  // 06. Film Clapperboard 15s (TVC Director)
  {
    name: 'Clapper 15s',
    svg: `
      <svg viewBox="0 0 96 96" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
        <g transform="rotate(-7 48 50)">
          <rect x="16" y="37" width="64" height="44" rx="7" fill="#0EA5FF" stroke="#000" stroke-width="3.2"/>
          <g transform="rotate(-11 18 36)">
            <rect x="16" y="21" width="64" height="15" rx="4" fill="#FFFEF8" stroke="#000" stroke-width="3.2"/>
            <path d="M27 21 L22 36 M41 21 L36 36 M55 21 L50 36 M69 21 L64 36" stroke="#000" stroke-width="4.2"/>
          </g>
          <path d="M41 49 L59 59 L41 69 Z" fill="#FFE838" stroke="#000" stroke-width="2.8" stroke-linejoin="round"/>
        </g>
      </svg>
    `
  },
  // 07. CNICE Packaging Tube
  {
    name: 'CNICE Pack',
    svg: `
      <svg viewBox="0 0 96 96" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
        <g transform="rotate(-14 48 48)">
          <rect x="38" y="13" width="20" height="11" rx="3" fill="#0EA5FF" stroke="#000" stroke-width="3"/>
          <path d="M31 24 H65 L71 78 H25 L31 24 Z" fill="#FFFEF8" stroke="#000" stroke-width="3.2" stroke-linejoin="round"/>
          <path d="M27.5 62 H68.5 L70 74 H26 L27.5 62 Z" fill="#4DFFB8" stroke="#000" stroke-width="2.6"/>
          <circle cx="42" cy="43" r="3" fill="#000"/>
          <circle cx="54" cy="43" r="3" fill="#000"/>
          <path d="M43 51 Q48 56 53 51" stroke="#000" stroke-width="2.6" stroke-linecap="round"/>
          <path d="M25 78 H71 V84 H25 Z" fill="#000"/>
        </g>
      </svg>
    `
  },
  // 08. 2026 Scalloped Stamp Seal
  {
    name: '2026 Seal',
    svg: `
      <svg viewBox="0 0 96 96" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
        <path d="M48 9 L55 17 L65 13 L68 23 L79 24 L77 34 L86 40 L80 48 L86 56 L77 62 L79 72 L68 73 L65 83 L55 79 L48 87 L41 79 L31 83 L28 73 L17 72 L19 62 L10 56 L16 48 L10 40 L19 34 L17 24 L28 23 L31 13 L41 17 Z" fill="#FFE838" stroke="#000" stroke-width="3" stroke-linejoin="round"/>
        <circle cx="48" cy="48" r="24" fill="#FFFEF8" stroke="#000" stroke-width="2.4"/>
        <text x="48" y="54" text-anchor="middle" fill="#000" font-family="'Anybody','Arial Black',sans-serif" font-weight="900" font-size="17">2026</text>
      </svg>
    `
  },
  // 09. Chinese Pop Burst "设计!"
  {
    name: '设计!',
    svg: `
      <svg viewBox="0 0 96 96" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
        <path d="M48 11 L57 25 L75 18 L72 35 L88 43 L74 55 L81 73 L63 70 L55 86 L43 72 L24 79 L28 60 L11 52 L26 41 L19 24 L38 28 Z" fill="#4DFFB8" stroke="#000" stroke-width="3.2" stroke-linejoin="round"/>
        <text x="49" y="57" text-anchor="middle" fill="#000" font-family="'Noto Sans SC','PingFang SC',sans-serif" font-weight="900" font-size="22">设计!</text>
      </svg>
    `
  },
  // 10. HI! Comic Speech Pill
  {
    name: 'HI!',
    svg: `
      <svg viewBox="0 0 96 96" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
        <g transform="rotate(-6 48 48)">
          <path d="M18 32 C18 22 27 16 48 16 C69 16 80 23 80 41 C80 59 68 67 48 67 C42 67 37 66 33 65 L19 77 L23 60 C19 54 18 46 18 32 Z" fill="#0EA5FF" stroke="#000" stroke-width="3.2" stroke-linejoin="round"/>
          <text x="49" y="51" text-anchor="middle" fill="#FFFEF8" font-family="'Anybody','Arial Black',sans-serif" font-weight="900" font-style="italic" font-size="25">HI!</text>
        </g>
      </svg>
    `
  }
];

export function initHeroTrail() {
  const isFinePointer = window.matchMedia('(hover: hover) and (pointer: fine)').matches;
  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const hero = document.getElementById('top');
  if (!isFinePointer || reducedMotion || !hero) return;

  // Layer inside Hero: above background giant typography (z:2), strictly below center reel card (z:10) & scroll pill (z:15)
  const layer = document.createElement('div');
  layer.className = 'zxk-trail-layer';
  layer.setAttribute('aria-hidden', 'true');
  hero.appendChild(layer);

  const MAX_ACTIVE = 28;
  let stickerIdx = 0;
  let isDragging = false;
  let lastX = -9999;
  let lastY = -9999;

  const isBlockedUi = (target) => {
    if (document.body.classList.contains('is-modal-open')) return true;
    const overlay = document.getElementById('menuOverlay');
    if (overlay && overlay.classList.contains('is-open')) return true;
    if (!target || typeof target.closest !== 'function') return false;
    // Pause on top nav, bottom scroll pill, menu overlay & center reel card so card typography stays unobstructed
    if (target.closest('.zxk-header, .zxk-scroll-pill, .zxk-overlay, #kineticReelCard')) return true;
    return false;
  };

  const isInsideHeroViewport = (clientX, clientY) => {
    const rect = hero.getBoundingClientRect();
    return (
      rect.bottom > 120 &&
      clientX >= rect.left &&
      clientX <= rect.right &&
      clientY >= Math.max(0, rect.top) &&
      clientY <= Math.min(window.innerHeight, rect.bottom)
    );
  };

  const spawnSticker = (x, y, burst = false) => {
    // Cap concurrent stickers for 60fps smoothness
    while (layer.childElementCount >= MAX_ACTIVE) {
      layer.firstElementChild?.remove();
    }

    const item = TRAIL_STICKERS[stickerIdx % TRAIL_STICKERS.length];
    stickerIdx += 1;

    const rect = hero.getBoundingClientRect();
    const localX = x - rect.left;
    const localY = y - rect.top;

    const el = document.createElement('div');
    el.className = 'zxk-trail-sticker';
    el.innerHTML = item.svg;
    el.style.left = `${localX.toFixed(1)}px`;
    el.style.top = `${localY.toFixed(1)}px`;
    layer.appendChild(el);

    const rot = (Math.random() * 52 - 26).toFixed(1);
    const endRot = (Number(rot) + (Math.random() * 26 - 13)).toFixed(1);
    const driftX = (Math.random() * 44 - 22).toFixed(1);
    const peakScale = burst ? 1.14 : 1.04;
    const holdScale = burst ? 1.08 : 1.0;

    // 3-stage pop-in / hold / gravity-drop timeline (1550ms total)
    if (typeof el.animate === 'function') {
      const anim = el.animate(
        [
          {
            offset: 0,
            opacity: 0,
            transform: `translate(-50%, -50%) translate3d(0px, 0px, 0) rotate(${rot}deg) scale(0)`
          },
          {
            offset: 0.1,
            opacity: 1,
            transform: `translate(-50%, -50%) translate3d(0px, -3px, 0) rotate(${rot}deg) scale(${(peakScale * 0.72).toFixed(2)})`
          },
          {
            offset: 0.22,
            opacity: 1,
            transform: `translate(-50%, -50%) translate3d(0px, -7px, 0) rotate(${rot}deg) scale(${peakScale})`,
            easing: 'cubic-bezier(0.22, 1, 0.36, 1)'
          },
          {
            offset: 0.28,
            opacity: 1,
            transform: `translate(-50%, -50%) translate3d(0px, 0px, 0) rotate(${rot}deg) scale(${holdScale})`,
            easing: 'ease-out'
          },
          {
            offset: 0.37,
            opacity: 1,
            transform: `translate(-50%, -50%) translate3d(0px, 4px, 0) rotate(${rot}deg) scale(${holdScale})`,
            easing: 'cubic-bezier(0.65, 0, 0.35, 1)'
          },
          {
            offset: 1,
            opacity: 1,
            transform: `translate(-50%, -50%) translate3d(${driftX}px, 225px, 0) rotate(${endRot}deg) scale(0)`
          }
        ],
        {
          duration: 1550,
          fill: 'forwards'
        }
      );
      anim.onfinish = () => el.remove();
      anim.oncancel = () => el.remove();
    } else {
      window.setTimeout(() => el.remove(), 1550);
    }
  };

  hero.addEventListener('pointerdown', (e) => {
    if (e.button !== 0 || isBlockedUi(e.target)) return;
    // Allow normal click on kinetic reel card / links without dragging artifacts
    if (e.target.closest('a, button, #kineticReelCard')) return;
    isDragging = true;
    hero.classList.add('is-trail-dragging');
    lastX = e.clientX;
    lastY = e.clientY;
    spawnSticker(e.clientX, e.clientY, true);
  });

  const endDrag = () => {
    if (!isDragging) return;
    isDragging = false;
    hero.classList.remove('is-trail-dragging');
  };

  window.addEventListener('pointerup', endDrag);
  window.addEventListener('pointercancel', endDrag);
  window.addEventListener('blur', endDrag);

  window.addEventListener(
    'pointermove',
    (e) => {
      if (!isInsideHeroViewport(e.clientX, e.clientY) || isBlockedUi(e.target)) {
        return;
      }

      // Chebyshev distance threshold (~60px at 1440px), tighter when dragging
      const baseThreshold = Math.max(56, window.innerWidth * (80 / 1920));
      const threshold = isDragging ? baseThreshold * 0.68 : baseThreshold;
      const dist = Math.max(Math.abs(e.clientX - lastX), Math.abs(e.clientY - lastY));

      if (dist >= threshold) {
        lastX = e.clientX;
        lastY = e.clientY;
        spawnSticker(e.clientX, e.clientY, isDragging);
      }
    },
    { passive: true }
  );
}
