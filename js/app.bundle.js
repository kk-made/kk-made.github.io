(function () {
  'use strict';

  /* ===== manifest-data.js ===== */
/**
 * Portfolio Manifest Loader & Complete Fallback Data
 * Live source of truth: ../portfolio_manifest.json
 * Uses featured_projects, extra_archive_projects, and latest_deliverables.
 */

const FALLBACK_MANIFEST = {
  "schema_version": "1.0",
  "updated_at": "2026-12-08",
  "designer": {
    "name_zh": "周萧康",
    "name_en": "Zhou Xiaokang",
    "education": "湖南工业大学 · 包装设计艺术学院 · 视觉传达设计",
    "positioning": "视觉传达设计 · 品牌包装 × AIGC 商业视觉 × 独立数字产品",
    "contact": {
      "email": "2428215638@qq.com",
      "wechat": "_22112112212",
      "github": "https://github.com/kk-made"
    },
    "qr_codes": {
      "suxing_github": "assets/qr_suxing_github.png",
      "tvc_online": "assets/qr_tvc_online.png"
    }
  },
  "latest_deliverables": {
    "portfolio_pdf_light": {
      "path": "files/portfolio-2026.pdf",
      "usage": "招聘平台 / 邮箱 / 微信直投首选（22页，<15MB）"
    },
    "portfolio_html_source": {
      "path": "files/html/portfolio-2026.html",
      "usage": "2026全案终版网页源码（所有图片路径已验证可用）"
    },
    "resume_pdf": {
      "path": "files/resume-2026.pdf",
      "version": "20261214",
      "title": "个人简历 · 2026 版（PDF）",
      "usage": "一页 A4 排版 · 含证件照（0.77MB）"
    },
    "resume_html_source": {
      "path": "files/html/resume-2026.html",
      "version": "20261214",
      "title": "个人简历 · 2026 版（在线网页版）",
      "usage": "网页版简历 · 支持浏览器直接查看与打印"
    },
    "tvc_final_video": {
      "path": "files/tvc-15s-final.mp4",
      "usage": "15秒 2.39:1 商业广告最终成片（对应 v2 热带活力实录版）"
    }
  },
  "featured_projects": [
    {
      "id": "suxing",
      "order": 1,
      "title_zh": "溯星 suxing-focus",
      "title_en": "SUXING — Independent Offline Focus App",
      "category": "独立数字产品 / UI & UX & Code",
      "tags": [
        "Independent App",
        "UI/UX",
        "SVG Illustration",
        "Frontend",
        "Open Source"
      ],
      "summary": "主导核心操作逻辑梳理与交互路径精简，建立日夜双色界面规范与原创图标体系；围绕“无打扰沉浸体验”重点打磨开屏逐笔字标动画、专注成长反馈动效及界面过渡微交互。",
      "palette": [
        "#EAE6DE",
        "#141412",
        "#D7E5DF"
      ],
      "external_links": {
        "github": "https://github.com/kk-made/suxing-focus"
      },
      "chapter_deliverables": {
        "demo_video_mp4": "assets/suxing/suxing-promo.mp4",
        "demo_video_poster": "assets/suxing/scene_04_day_focus.webp"
      },
      "hero_image": "assets/suxing/scene_01_day_splash.webp",
      "curated_images": [
        "assets/suxing/scene_01_day_splash.webp",
        "assets/suxing/scene_02_hand_today.webp",
        "assets/suxing/scene_03_night_dark.webp",
        "assets/suxing/scene_04_day_focus.webp",
        "assets/suxing/scene_05_desk_focus.webp",
        "assets/suxing/scene_07_dark_hand_stats.webp",
        "assets/suxing/ext_vinyl_v3.webp",
        "assets/suxing/ext_stationery.webp",
        "assets/suxing/03-splash-cover.png",
        "assets/suxing/04-today.png",
        "assets/suxing/05-today-schedule-sheet.png",
        "assets/suxing/06-focus-running.png",
        "assets/suxing/08-goals.png",
        "assets/suxing/11-stats.png",
        "assets/suxing/12-achievement-book.png",
        "assets/suxing/15-dark-today.png",
        "assets/suxing/17-dark-achievement-book.png"
      ]
    },
    {
      "id": "erer",
      "order": 2,
      "title_zh": "二二 ERER",
      "title_en": "ERER — Original Character IP & Art Storybook",
      "category": "原创角色 IP / 绘本装帧 / 跨界联名衍生",
      "tags": [
        "Original IP",
        "Character Design",
        "Editorial Book",
        "Merchandise",
        "Pop-up Exhibition"
      ],
      "summary": "以岩彩绀青与箔金绘制的原创角色 IP《二二》，围绕银发猫耳少女与小白猫，延展至绘本装帧、插画与生活周边。",
      "palette": [
        "#1B3B6F",
        "#D4AF37",
        "#F7F4EE",
        "#B83B2A"
      ],
      "external_links": {},
      "chapter_deliverables": {},
      "hero_image": "assets/erer/art_hero_drifting.webp",
      "curated_images": [
        "assets/erer/art_hero_drifting.webp",
        "assets/erer/spec_turnaround.webp",
        "assets/erer/scene_01_butterfly_book.webp",
        "assets/erer/scene_gallery_popup_v2.webp",
        "assets/erer/art_fish_hero.webp",
        "assets/erer/art_cream_tower.webp",
        "assets/erer/art_amber_ribbon.webp",
        "assets/erer/art_poster_lantern.webp",
        "assets/erer/pose_reading.webp",
        "assets/erer/cutout_cat_sit_clean.png",
        "assets/erer/scene_07_merch_render.webp",
        "assets/erer/scene_08_tote_art.webp",
        "assets/erer/scene_09_cases_art.webp",
        "assets/erer/scene_10_cafe_art.webp",
        "assets/erer/scene_03_postcards_flatlay.webp"
      ]
    },
    {
      "id": "cnice",
      "order": 3,
      "title_zh": "纳爱斯牙膏 CNICE",
      "title_en": "CNICE Oral Care — FMCG Packaging Upgrade",
      "category": "商业包装设计 / 材质印艺 / 品牌视觉",
      "tags": [
        "FMCG Packaging",
        "3D Visualization",
        "Print Craft",
        "Campaign Poster"
      ],
      "summary": "围绕「星际亮白」「植萃护龈」「薄荷星球」三条产品线重塑日化包装视觉，以暖白棉纸质感与克制印艺替代传统高光覆膜。",
      "palette": [
        "#D7E5DF",
        "#1F3B36",
        "#F5F3EE"
      ],
      "external_links": {},
      "chapter_deliverables": {},
      "hero_image": "assets/cnice/v3_hero_editorial.webp",
      "curated_images": [
        "assets/cnice/v3_hero_editorial.webp",
        "assets/cnice/v5_cnice_3tubes.webp",
        "assets/cnice/v3_paper_craft_flatlay.webp",
        "assets/cnice/v3_bathroom_lifestyle.webp",
        "assets/cnice/v5_gum_care_editorial.webp",
        "assets/cnice/v2_capsule_sleek.webp",
        "assets/cnice/v3_scent_cube_lifestyle.webp",
        "assets/cnice/poster_v4_starry.webp",
        "assets/cnice/poster_v5_botanical.webp",
        "assets/cnice/poster_v4_mintcube.webp",
        "assets/cnice/logo_cnice.webp"
      ]
    },
    {
      "id": "muse",
      "order": 4,
      "title_zh": "秒思 Muse AI 商业视觉实战",
      "title_en": "Muse AI — Commercial Product Visualization & AIGC Workflow",
      "category": "商业 AIGC 视觉 / 产品融图 / 社交媒体投放",
      "tags": [
        "Commercial AIGC",
        "Product Visualization",
        "Xiaohongshu UGC",
        "Consistency Control"
      ],
      "summary": "服务启初、newpage、Giving、松达、戴可思等母婴消费品牌的小红书商业投放视觉，涵盖冰感材质合成、真实手持实景融图、角色一致与前后肤质对照，保持瓶身文字清晰不变形。",
      "palette": [
        "#141412",
        "#EAE6DE",
        "#7FA69B"
      ],
      "external_links": {},
      "chapter_deliverables": {},
      "hero_image": "assets/muse/ice_hero_wet.webp",
      "curated_images": [
        "assets/muse/ice_hero_wet.webp",
        "assets/muse/ice_green_hand.webp",
        "assets/muse/ice_clear_creek_clean.webp",
        "assets/muse/cutout_hand_blue.webp",
        "assets/muse/cutout_hand_duo.webp",
        "assets/muse/ugc_4brands_clean.webp",
        "assets/muse/ugc_4brands_feed.webp",
        "assets/muse/char_4angles.webp",
        "assets/muse/ba_girl_clean.webp",
        "assets/muse/ba_boy_clean.webp",
        "assets/muse/ba_split_face.webp",
        "assets/muse/feed_window.webp",
        "assets/muse/feed_stone_open.webp",
        "assets/muse/feed_box_detail.webp"
      ]
    },
    {
      "id": "tvc",
      "order": 5,
      "title_zh": "青春方程式 100% NFC 菠萝汁 · 热带出逃计划",
      "title_en": "Youth Formula 100% NFC Pineapple Juice — Packaging & 15s TVC",
      "category": "3D 包装造型 / 商业广告分镜 / AI 视频成片",
      "tags": [
        "Bottle Packaging",
        "Golden Spiral",
        "15s TVC",
        "Storyboard",
        "AI Video"
      ],
      "summary": "以菠萝天然黄金螺旋纹路为灵感的透明玻璃果汁瓶设计，并延伸完成 2.39:1 宽银幕 6 镜分镜脚本与 15 秒商业广告成片制作。",
      "palette": [
        "#F4DF4D",
        "#121210",
        "#D99F6F"
      ],
      "external_links": {
        "online_film": "https://kk-made.github.io/tropical-escape-tvc/"
      },
      "chapter_deliverables": {
        "final_video_mp4": "files/tvc-15s-final.mp4"
      },
      "hero_image": "assets/tvc/tvc_s06_v3.webp",
      "curated_images": [
        "assets/tvc/tvc_s06_v3.webp",
        "assets/tvc/tvc_s05_v3.webp",
        "assets/tvc/tvc_s03_fruit_splash.webp",
        "assets/tvc/tvc_s01_v3.webp",
        "assets/tvc/bottle_golden_v3.webp",
        "assets/tvc/tvc_s02_v3.webp",
        "assets/tvc/tvc_s04_v3.webp",
        "assets/tvc/film_motion_cap_239.webp",
        "assets/tvc/film_motion_coast_239.webp",
        "assets/tvc/film_endcard_239.webp"
      ]
    }
  ],
  "extra_archive_projects": [
    {
      "id": "muse-ai-videos",
      "title_zh": "Muse 视觉实验",
      "category": "Muse AI 视频生成 / 1080p 视听剪辑与配乐",
      "note": "基于 Muse AI 生成的 3 支 1080p 配乐版风景短片（大理洱海 / 烟雨江南 / 西藏旅行）",
      "hover_poster": "assets/muse-videos/dali_erhai_poster.webp",
      "videos": [
        {
          "src": "assets/muse-videos/dali_erhai_1080p_scored.mp4",
          "title": "大理洱海四镜头纪录片（1080p 配乐版）",
          "duration": "00:40"
        },
        {
          "src": "assets/muse-videos/jiangnan_spring_1080p_scored.mp4",
          "title": "烟雨江南 · 春日私语（1080p 配乐版）",
          "duration": "00:15"
        },
        {
          "src": "assets/muse-videos/tibet_travel_15s_1080p_scored.mp4",
          "title": "西藏 15 秒旅行短片（1080p 配乐版）",
          "duration": "00:15"
        }
      ]
    },
    {
      "id": "comfyui-lab",
      "title_zh": "ComfyUI 工作流视觉实验",
      "category": "ComfyUI 节点工作流 / AIGC 视觉",
      "note": "基于 ComfyUI 节点工作流产出的高清视觉实验图集（共 9 张）",
      "images": [
        "assets/comfyui/comfyui_01.webp",
        "assets/comfyui/comfyui_02.webp",
        "assets/comfyui/comfyui_03.webp",
        "assets/comfyui/comfyui_04.webp",
        "assets/comfyui/comfyui_05.webp",
        "assets/comfyui/comfyui_06.webp",
        "assets/comfyui/comfyui_07.webp",
        "assets/comfyui/comfyui_08.webp",
        "assets/comfyui/comfyui_09.webp"
      ]
    },
    {
      "id": "xiaoxiang-duanwu",
      "title_zh": "AIGC 下的潇湘端午文化",
      "category": "城市文旅视觉策划 / AIGC",
      "note": "未收入 2026 22页精简总集，但具备无字高清视觉图，可用于个人网站 Archive / 更多作品区",
      "images": [
        "assets/aigc-juzizhou.webp",
        "assets/aigc-ifs-kaws.webp",
        "assets/aigc-kaifusi.webp"
      ]
    }
  ],
  "thumbs": {
    "assets/aigc-ifs-kaws.webp": "assets/_thumbs/aigc-ifs-kaws.webp",
    "assets/aigc-juzizhou.webp": "assets/_thumbs/aigc-juzizhou.webp",
    "assets/aigc-kaifusi.webp": "assets/_thumbs/aigc-kaifusi.webp",
    "assets/cnice/logo_cnice.webp": "assets/_thumbs/cnice/logo_cnice.webp",
    "assets/cnice/poster_v4_mintcube.webp": "assets/_thumbs/cnice/poster_v4_mintcube.webp",
    "assets/cnice/poster_v4_starry.webp": "assets/_thumbs/cnice/poster_v4_starry.webp",
    "assets/cnice/poster_v5_botanical.webp": "assets/_thumbs/cnice/poster_v5_botanical.webp",
    "assets/cnice/v2_capsule_sleek.webp": "assets/_thumbs/cnice/v2_capsule_sleek.webp",
    "assets/cnice/v3_bathroom_lifestyle.webp": "assets/_thumbs/cnice/v3_bathroom_lifestyle.webp",
    "assets/cnice/v3_hero_editorial.webp": "assets/_thumbs/cnice/v3_hero_editorial.webp",
    "assets/cnice/v3_paper_craft_flatlay.webp": "assets/_thumbs/cnice/v3_paper_craft_flatlay.webp",
    "assets/cnice/v3_scent_cube_lifestyle.webp": "assets/_thumbs/cnice/v3_scent_cube_lifestyle.webp",
    "assets/cnice/v5_cnice_3tubes.webp": "assets/_thumbs/cnice/v5_cnice_3tubes.webp",
    "assets/cnice/v5_gum_care_editorial.webp": "assets/_thumbs/cnice/v5_gum_care_editorial.webp",
    "assets/comfyui/comfyui_01.webp": "assets/_thumbs/comfyui/comfyui_01.webp",
    "assets/comfyui/comfyui_02.webp": "assets/_thumbs/comfyui/comfyui_02.webp",
    "assets/comfyui/comfyui_03.webp": "assets/_thumbs/comfyui/comfyui_03.webp",
    "assets/comfyui/comfyui_04.webp": "assets/_thumbs/comfyui/comfyui_04.webp",
    "assets/comfyui/comfyui_05.webp": "assets/_thumbs/comfyui/comfyui_05.webp",
    "assets/comfyui/comfyui_06.webp": "assets/_thumbs/comfyui/comfyui_06.webp",
    "assets/comfyui/comfyui_07.webp": "assets/_thumbs/comfyui/comfyui_07.webp",
    "assets/comfyui/comfyui_08.webp": "assets/_thumbs/comfyui/comfyui_08.webp",
    "assets/comfyui/comfyui_09.webp": "assets/_thumbs/comfyui/comfyui_09.webp",
    "assets/erer/art_amber_ribbon.webp": "assets/_thumbs/erer/art_amber_ribbon.webp",
    "assets/erer/art_cream_tower.webp": "assets/_thumbs/erer/art_cream_tower.webp",
    "assets/erer/art_fish_hero.webp": "assets/_thumbs/erer/art_fish_hero.webp",
    "assets/erer/art_hero_drifting.webp": "assets/_thumbs/erer/art_hero_drifting.webp",
    "assets/erer/art_poster_lantern.webp": "assets/_thumbs/erer/art_poster_lantern.webp",
    "assets/erer/cutout_cat_sit_clean.png": "assets/_thumbs/erer/cutout_cat_sit_clean.webp",
    "assets/erer/pose_reading.webp": "assets/_thumbs/erer/pose_reading.webp",
    "assets/erer/scene_01_butterfly_book.webp": "assets/_thumbs/erer/scene_01_butterfly_book.webp",
    "assets/erer/scene_03_postcards_flatlay.webp": "assets/_thumbs/erer/scene_03_postcards_flatlay.webp",
    "assets/erer/scene_07_merch_render.webp": "assets/_thumbs/erer/scene_07_merch_render.webp",
    "assets/erer/scene_08_tote_art.webp": "assets/_thumbs/erer/scene_08_tote_art.webp",
    "assets/erer/scene_09_cases_art.webp": "assets/_thumbs/erer/scene_09_cases_art.webp",
    "assets/erer/scene_10_cafe_art.webp": "assets/_thumbs/erer/scene_10_cafe_art.webp",
    "assets/erer/scene_gallery_popup_v2.webp": "assets/_thumbs/erer/scene_gallery_popup_v2.webp",
    "assets/erer/spec_turnaround.webp": "assets/_thumbs/erer/spec_turnaround.webp",
    "assets/muse/ba_boy_clean.webp": "assets/_thumbs/muse/ba_boy_clean.webp",
    "assets/muse/ba_girl_clean.webp": "assets/_thumbs/muse/ba_girl_clean.webp",
    "assets/muse/ba_split_face.webp": "assets/_thumbs/muse/ba_split_face.webp",
    "assets/muse/char_4angles.webp": "assets/_thumbs/muse/char_4angles.webp",
    "assets/muse/cutout_hand_blue.webp": "assets/_thumbs/muse/cutout_hand_blue.webp",
    "assets/muse/cutout_hand_duo.webp": "assets/_thumbs/muse/cutout_hand_duo.webp",
    "assets/muse/feed_box_detail.webp": "assets/_thumbs/muse/feed_box_detail.webp",
    "assets/muse/feed_stone_open.webp": "assets/_thumbs/muse/feed_stone_open.webp",
    "assets/muse/feed_window.webp": "assets/_thumbs/muse/feed_window.webp",
    "assets/muse/ice_clear_creek_clean.webp": "assets/_thumbs/muse/ice_clear_creek_clean.webp",
    "assets/muse/ice_green_hand.webp": "assets/_thumbs/muse/ice_green_hand.webp",
    "assets/muse/ice_hero_wet.webp": "assets/_thumbs/muse/ice_hero_wet.webp",
    "assets/muse/ugc_4brands_clean.webp": "assets/_thumbs/muse/ugc_4brands_clean.webp",
    "assets/muse/ugc_4brands_feed.webp": "assets/_thumbs/muse/ugc_4brands_feed.webp",
    "assets/suxing/03-splash-cover.png": "assets/_thumbs/suxing/03-splash-cover.webp",
    "assets/suxing/04-today.png": "assets/_thumbs/suxing/04-today.webp",
    "assets/suxing/05-today-schedule-sheet.png": "assets/_thumbs/suxing/05-today-schedule-sheet.webp",
    "assets/suxing/06-focus-running.png": "assets/_thumbs/suxing/06-focus-running.webp",
    "assets/suxing/08-goals.png": "assets/_thumbs/suxing/08-goals.webp",
    "assets/suxing/11-stats.png": "assets/_thumbs/suxing/11-stats.webp",
    "assets/suxing/12-achievement-book.png": "assets/_thumbs/suxing/12-achievement-book.webp",
    "assets/suxing/15-dark-today.png": "assets/_thumbs/suxing/15-dark-today.webp",
    "assets/suxing/17-dark-achievement-book.png": "assets/_thumbs/suxing/17-dark-achievement-book.webp",
    "assets/suxing/ext_stationery.webp": "assets/_thumbs/suxing/ext_stationery.webp",
    "assets/suxing/ext_vinyl_v3.webp": "assets/_thumbs/suxing/ext_vinyl_v3.webp",
    "assets/suxing/scene_01_day_splash.webp": "assets/_thumbs/suxing/scene_01_day_splash.webp",
    "assets/suxing/scene_02_hand_today.webp": "assets/_thumbs/suxing/scene_02_hand_today.webp",
    "assets/suxing/scene_03_night_dark.webp": "assets/_thumbs/suxing/scene_03_night_dark.webp",
    "assets/suxing/scene_04_day_focus.webp": "assets/_thumbs/suxing/scene_04_day_focus.webp",
    "assets/suxing/scene_05_desk_focus.webp": "assets/_thumbs/suxing/scene_05_desk_focus.webp",
    "assets/suxing/scene_07_dark_hand_stats.webp": "assets/_thumbs/suxing/scene_07_dark_hand_stats.webp",
    "assets/tvc/bottle_golden_v3.webp": "assets/_thumbs/tvc/bottle_golden_v3.webp",
    "assets/tvc/film_endcard_239.webp": "assets/_thumbs/tvc/film_endcard_239.webp",
    "assets/tvc/film_motion_cap_239.webp": "assets/_thumbs/tvc/film_motion_cap_239.webp",
    "assets/tvc/film_motion_coast_239.webp": "assets/_thumbs/tvc/film_motion_coast_239.webp",
    "assets/tvc/tvc_s01_v3.webp": "assets/_thumbs/tvc/tvc_s01_v3.webp",
    "assets/tvc/tvc_s02_v3.webp": "assets/_thumbs/tvc/tvc_s02_v3.webp",
    "assets/tvc/tvc_s03_fruit_splash.webp": "assets/_thumbs/tvc/tvc_s03_fruit_splash.webp",
    "assets/tvc/tvc_s04_v3.webp": "assets/_thumbs/tvc/tvc_s04_v3.webp",
    "assets/tvc/tvc_s05_v3.webp": "assets/_thumbs/tvc/tvc_s05_v3.webp",
    "assets/tvc/tvc_s06_v3.webp": "assets/_thumbs/tvc/tvc_s06_v3.webp"
  }
};

let activeThumbMap = {};

function getAssetBase() {
  if (typeof document !== 'undefined') {
    const meta = document.querySelector('meta[name="asset-base"]');
    if (meta && meta.content) {
      return meta.content.replace(/\/+$/, '');
    }
  }
  return '..';
}

function resolveAssetPath(relativePath, version = '') {
  if (!relativePath) return '#';
  if (/^https?:\/\//i.test(relativePath)) return relativePath;
  const clean = relativePath.replace(/^\.?\//, '');
  const prefix = getAssetBase();
  const base = prefix === '.' ? `./${clean}` : `${prefix}/${clean}`;
  if (!version) return base;
  const sep = base.includes('?') ? '&' : '?';
  return `${base}${sep}v=${encodeURIComponent(version)}`;
}

function resolveThumbPath(relativePath) {
  if (!relativePath) return '#';
  const mapped = activeThumbMap[relativePath];
  return resolveAssetPath(mapped || relativePath);
}

async function copyToClipboard(text) {
  if (navigator.clipboard && window.isSecureContext) {
    try {
      await navigator.clipboard.writeText(text);
      return true;
    } catch {
      // Fallback below
    }
  }
  try {
    const ta = document.createElement('textarea');
    ta.value = text;
    ta.setAttribute('readonly', '');
    ta.style.position = 'fixed';
    ta.style.top = '-9999px';
    ta.style.opacity = '0';
    document.body.appendChild(ta);
    ta.select();
    const ok = document.execCommand('copy');
    ta.remove();
    return ok;
  } catch {
    return false;
  }
}

async function loadPortfolioManifest() {
  // In standalone dist builds (asset-base="."), FALLBACK_MANIFEST is synced 1:1 at build time.
  // Returning it immediately avoids an extra overseas RTT on slow mobile/WeChat networks.
  if (getAssetBase() === '.' && FALLBACK_MANIFEST && FALLBACK_MANIFEST.thumbs) {
    activeThumbMap = FALLBACK_MANIFEST.thumbs;
    return FALLBACK_MANIFEST;
  }

  try {
    const manifestUrl = resolveAssetPath('portfolio_manifest.json');
    const controller = typeof AbortController !== 'undefined' ? new AbortController() : null;
    const timer = controller ? window.setTimeout(() => controller.abort(), 2500) : null;
    const res = await fetch(manifestUrl, {
      cache: 'no-store',
      signal: controller ? controller.signal : undefined
    });
    if (timer) window.clearTimeout(timer);
    if (!res.ok) throw new Error(`HTTP ${res.status}`);
    const data = await res.json();
    if (data && typeof data.thumbs === 'object' && data.thumbs) {
      activeThumbMap = data.thumbs;
    }
    return data;
  } catch {
    if (FALLBACK_MANIFEST && typeof FALLBACK_MANIFEST.thumbs === 'object') {
      activeThumbMap = FALLBACK_MANIFEST.thumbs;
    }
    return FALLBACK_MANIFEST;
  }
}

  /* ===== kinetic-engine.js ===== */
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

class KineticAccordionEngine {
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

  /* ===== hero-trail.js ===== */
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

function initHeroTrail() {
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

  /* ===== sections.js ===== */
/**
 * Lower Sections Renderer & Interactive Controllers
 * - Wide Asymmetric Featured Projects (01-05) + Chapter 05 2.39:1 MP4 Cinema Player
 * - Giant Interactive Archive List (03) + Floating Cursor-Following Image Preview
 * - Full-Screen Curated Lightbox Gallery (Keyboard & Thumbnail Strip)
 * - About Contact (Click-to-Copy) + Latest Deliverables Download Hub
 * - IntersectionObserver Staggered Bottom-to-Top Reveal + Sticky Header on Scroll
 */
function createLightbox() {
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

function enhanceImagesWithRetry(scope = document) {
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

function renderFeaturedProjects(manifest, lightbox) {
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

function renderArchiveSection(manifest, lightbox) {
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

function renderAboutAndDeliverables(manifest, showToast) {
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

function initScrollBehaviors() {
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

  /* ===== main.js ===== */
/**
 * Main Entry — Full Portfolio Site (Hero + Featured 05 + Archive 03 + About & Deliverables)
 * Dual Google Variable Fonts (Roboto Flex × Anybody) + live ../portfolio_manifest.json
 */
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

})();
