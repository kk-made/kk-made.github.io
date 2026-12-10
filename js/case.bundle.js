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
    "education": "湖南工业大学 · 包装设计艺术学院 · 视觉传达设计（本科）",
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
      "version": "20261208",
      "title": "个人简历 · 2026 版（PDF）",
      "usage": "一页 A4 排版 · 含证件照（0.77MB）"
    },
    "resume_html_source": {
      "path": "files/html/resume-2026.html",
      "version": "20261208",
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

  /* ===== case-data.js ===== */
/**
 * Authoritative 2026 Final Edition Project Column Data
 * Every section groups images by EXACT native aspect ratios so all rows align
 * to the pixel with zero jagged edges and zero orphan slots.
 */

const CASE_STUDIES = {
  suxing: {
    id: 'suxing',
    order: '01',
    title_zh: '溯星 suxing-focus',
    title_en: 'INDEPENDENT OFFLINE FOCUS APP · UI / UX & CODE',
    category: '独立数字产品 · UI / UX & 前端开发',
    lead: '主导核心操作逻辑梳理与交互路径精简，建立日夜双色界面规范与原创图标体系；围绕“无打扰沉浸体验”重点打磨开屏逐笔字标动画、专注成长反馈动效及界面过渡微交互。',
    hero_image: 'assets/suxing/scene_01_day_splash.webp',
    show_hero_banner: false, // Leads directly with the 16:9 promo video player
    palette: ['#EAE6DE', '#141412', '#D7E5DF'],
    specs: [
      { label: '技术栈', value: 'Vue 3 · TypeScript · MIT' },
      { label: '开源发布', value: 'Android APK v1.0.3' },
      { label: '核心体验', value: '22 笔逐笔字标 · 手绘 SVG 纸感' },
      { label: '音频系统', value: '5 首离线白噪音 · 本地存储' }
    ],
    video: {
      src: 'assets/suxing/suxing-promo.mp4',
      poster: 'assets/suxing/scene_04_day_focus.webp',
      title: '《溯星 suxing-focus》产品宣传演示视频',
      meta: 'SUXING PROMO · 16:9 MP4',
      aspect: '16x9'
    },
    external_links: [
      { label: '访问 GitHub 开源仓库', sub: 'GITHUB', href: 'https://github.com/kk-made/suxing-focus' }
    ],
    design_note: {
      title: '一场对抗引力的飞行',
      en: 'DESIGN NOTES · 01',
      paragraphs: [
        '或许我想，应该用 AI 做点什么出来，于是便有了溯星这款软件。',
        '和 AI 一起做东西常被叫作许愿式编程，可真许起愿来才知道，明明想要圣诞，得到的偏偏是撒旦。AI 总会创造出很多奇怪的需求与方案，交互逻辑也常透着一股机械的别扭，只能一遍遍推翻方案，重新提出需求。认识原本就是螺旋式上升、波浪式前进的，每次看似回到起点重写提示词，心里都已经比上一次更清楚自己真正想要什么 UX 和 UI 设计。',
        '以前我去过一次浏阳，一个人在傍晚看了许久的烟花。那时候天色还没全暗，远处的山影和天空都染着一层温柔的靛青，烟花就是从那样半明半暗的暮色里升起来的……后来做溯星时，我便特意在任务完成的时候加了几缕细细的线条烟花动画，我觉得这样很美。「溯星」这两个字也是我故意在纸上用左手写下扫描进去的，这种真实的参与感以及笨拙的生疏感，我觉得会很好玩。',
        '溯星的意思其实是一场<strong>对抗引力的飞行</strong>。可人在日常里要面对的事，大多带着往下坠的引力惯性，很像西西弗斯日复一日推着石头上山。于是我在软件里放了一棵树，只要真的花时间静下来专注，树梢就会慢慢结出几颗果子。就算石头明天还会滚落，至少此刻挂在枝头的，是时间实实在在留下的回应。如果哪天你也打开了这个软件，不妨试试专注时候的音乐，挺好听的 ^_^'
      ]
    },
    sections: [
      {
        index: '01',
        title: '白昼与夜航实景',
        en: 'DAYLIGHT & NIGHT MODE',
        desc: '白昼延续暖白纸张的柔和墨色，夜航转为低眩光深空墨黑，保持专注时的视觉安定感。',
        rows: [
          {
            cols: 2,
            ratio: '16 / 9',
            items: [
              { src: 'assets/suxing/scene_01_day_splash.webp', caption: '白昼模式 · 启动纸感与手绘字标' },
              { src: 'assets/suxing/scene_03_night_dark.webp', caption: '夜航模式 · 暗色沉浸专注' }
            ]
          },
          {
            cols: 3,
            ratio: '3 / 4',
            items: [
              { src: 'assets/suxing/scene_02_hand_today.webp', caption: '白昼 · 手持今日计划实景' },
              { src: 'assets/suxing/scene_07_dark_hand_stats.webp', caption: '夜航 · 专注数据统计实景' },
              { src: 'assets/suxing/ext_vinyl_v3.webp', caption: '延展 · 离线白噪音原声黑胶' }
            ]
          }
        ]
      },
      {
        index: '02',
        title: '核心界面体系',
        en: 'PRODUCT SCREENS · DAY & NIGHT',
        desc: '覆盖启动页、今日计划、排期抽屉、专注运行、目标、统计与成就图鉴，全部以手绘 SVG 组件编码落地。',
        rows: [
          {
            cols: 5,
            ratio: '9 / 19.5',
            fit: 'contain',
            items: [
              { src: 'assets/suxing/03-splash-cover.png', caption: '启动页' },
              { src: 'assets/suxing/04-today.png', caption: '今日计划' },
              { src: 'assets/suxing/05-today-schedule-sheet.png', caption: '排期抽屉' },
              { src: 'assets/suxing/06-focus-running.png', caption: '专注运行' },
              { src: 'assets/suxing/08-goals.png', caption: '目标追踪' }
            ]
          },
          {
            cols: 4,
            ratio: '9 / 19.5',
            fit: 'contain',
            items: [
              { src: 'assets/suxing/11-stats.png', caption: '白昼 · 专注统计' },
              { src: 'assets/suxing/12-achievement-book.png', caption: '白昼 · 成就图鉴' },
              { src: 'assets/suxing/15-dark-today.png', caption: '夜航 · 今日视图' },
              { src: 'assets/suxing/17-dark-achievement-book.png', caption: '夜航 · 成就图鉴' }
            ]
          }
        ]
      },
      {
        index: '03',
        title: '书桌场景与纸品延展',
        en: 'DESK FOCUS & STATIONERY',
        desc: '将 App 内的温润纸面触感延展至书桌实景与线下纸品卡片贴纸。',
        rows: [
          {
            cols: 2,
            ratio: '4 / 3',
            items: [
              { src: 'assets/suxing/scene_05_desk_focus.webp', caption: '书桌专注场景 FOCUS SCENE' },
              { src: 'assets/suxing/ext_stationery.webp', caption: '纸品卡片与贴纸 STATIONERY' }
            ]
          }
        ]
      }
    ]
  },

  erer: {
    id: 'erer',
    order: '02',
    title_zh: '二二 ERER',
    title_en: 'ORIGINAL CHARACTER IP & VISUAL WORLD',
    category: '原创角色 IP · 插画 · 生活周边',
    lead: '以岩彩绀青与箔金绘制的原创角色 IP《二二》，围绕银发猫耳少女与小白猫，延展至绘本装帧、插画与生活周边。',
    hero_image: 'assets/erer/art_hero_drifting.webp',
    show_hero_banner: true,
    hero_ratio: '4 / 3',
    palette: ['#23466E', '#C8A559', '#FAF8F3', '#B83B2A'],
    specs: [
      { label: '核心角色', value: '银发猫耳少女 × 小白猫' },
      { label: '视觉调性', value: '岩彩绀青 × 箔金 × 暖纸白' },
      { label: '项目范围', value: '角色设定 / 绘本插画 / 衍生周边' },
      { label: '延展形态', value: '实体装帧 · 快闪空间 · 日常周边' }
    ],
    external_links: [],
    design_note: {
      title: '站在 22 岁的十字路口',
      en: 'DESIGN NOTES · 02',
      paragraphs: [
        '「二二」既是指 22 岁，也像站在一个看得见分岔的十字路口——往前看，人生摆着好几种完全不同的走法。',
        '整套画面的底色只有蓝和金：蓝取自<strong>毕加索的蓝调时刻</strong>，是低谷，也是人难免会撞上的至暗时刻；金则借了<strong>王小波的黄金时代</strong>，象征着最好的时光。22 岁大概就是这样，一边陷在看不清前路的蓝里，一边又总盼着那点金。视觉上我没往常规的软萌二次元走，而是刻意偏了<strong>构成主义</strong>，用冷硬的几何关系和空间分割，去撑住那种选择的拉扯感。',
        '画里的几个场景都带着现实的影子：<strong>玻璃温室</strong>像永恒的感情，也像一成不变、安于当下的日子；<strong>不可能三角</strong>是社会达尔文式的竞争，总以为咬牙往上爬就能到顶，爬上去才发现人上有人，兜兜转转还是内卷；<strong>奶油房子</strong>暗喻 08 年次贷危机，甜美又脆弱，提醒着资本主义总有阶段性的困境。',
        '走到最后，便引出了另一条路——去<strong>「西布（西部）」织布</strong>。从远处看，工地上立起来的塔吊其实很像一根根针，穿引着天空，织布即是建设。'
      ]
    },
    sections: [
      {
        index: '01',
        title: '角色设定',
        en: 'CHARACTER SHEET',
        desc: '建立统一的角色比例、神态与伴生宠物视觉规范。',
        rows: [
          {
            cols: 1,
            ratio: '16 / 9.6',
            fit: 'contain',
            items: [
              { src: 'assets/erer/spec_turnaround.webp', caption: '角色标准三视图设定' }
            ]
          },
          {
            cols: 2,
            ratio: '4 / 3',
            fit: 'contain',
            items: [
              { src: 'assets/erer/pose_reading.webp', caption: '角色立绘 · 阅读姿态' },
              { src: 'assets/erer/cutout_cat_sit_clean.png', caption: '伴生角色 · 小白猫' }
            ]
          }
        ]
      },
      {
        index: '02',
        title: '绘本与插画',
        en: 'STORYBOOK & PLATES',
        desc: '岩彩肌理与蓝金配色贯穿主画幅与实体装帧。',
        rows: [
          {
            cols: 4,
            ratio: '2 / 3',
            items: [
              { src: 'assets/erer/art_fish_hero.webp', caption: '绀青游鱼' },
              { src: 'assets/erer/art_cream_tower.webp', caption: '奶油高塔' },
              { src: 'assets/erer/art_amber_ribbon.webp', caption: '琥珀丝带' },
              { src: 'assets/erer/art_poster_lantern.webp', caption: '灯笼夜游' }
            ]
          },
          {
            cols: 2,
            ratio: '16 / 10',
            items: [
              { src: 'assets/erer/scene_01_butterfly_book.webp', caption: '实体绘本装帧展示' },
              { src: 'assets/erer/scene_03_postcards_flatlay.webp', caption: '插画明信片平铺' }
            ]
          }
        ]
      },
      {
        index: '03',
        title: '快闪空间与周边衍生',
        en: 'EXHIBITION & MERCH',
        desc: '将角色画面延展至画廊快闪展陈与日常织物配件。',
        rows: [
          {
            cols: 1,
            ratio: '16 / 9',
            items: [
              { src: 'assets/erer/scene_gallery_popup_v2.webp', caption: '画廊快闪展陈空间' }
            ]
          },
          {
            cols: 2,
            ratio: '4 / 3',
            items: [
              { src: 'assets/erer/scene_07_merch_render.webp', caption: '立体亚克力立牌周边' },
              { src: 'assets/erer/scene_08_tote_art.webp', caption: '帆布托特包衍生' },
              { src: 'assets/erer/scene_09_cases_art.webp', caption: '艺术手机壳系列' },
              { src: 'assets/erer/scene_10_cafe_art.webp', caption: '茶饮联名视觉延展' }
            ]
          }
        ]
      }
    ]
  },

  cnice: {
    id: 'cnice',
    order: '03',
    title_zh: '纳爱斯牙膏 CNICE 包装升级',
    title_en: 'CNICE ORAL CARE · FMCG PACKAGING UPGRADE',
    category: '商业包装设计 · 品牌视觉',
    lead: '围绕「星际亮白」「植萃护龈」「薄荷星球」三条产品线重塑日化包装视觉，以暖白棉纸质感与克制印艺替代传统高光覆膜。',
    hero_image: 'assets/cnice/v3_hero_editorial.webp',
    show_hero_banner: true,
    hero_ratio: '16 / 9',
    palette: ['#D7E5DF', '#1F3B36', '#F5F3EE'],
    specs: [
      { label: '产品矩阵', value: '星际亮白 / 植萃护龈 / 薄荷星球' },
      { label: '核心材质', value: '无涂布暖白棉纸 · 哑光专色' },
      { label: '印艺亮点', value: '局部 UV 凸印 · 留香涂层' },
      { label: '交付内容', value: '结构包装 · 场景图 · 系列海报' }
    ],
    external_links: [],
    design_note: {
      title: '让看不见的美白被看见',
      en: 'DESIGN NOTES · 03',
      paragraphs: [
        '做牙膏包装时，我先想了一个自己平时刷牙总会遇到的小事：很多美白牙膏都说能变白，可每天挤一点、用上几周，镜子里很难看出明显变化，用着用着就懒得坚持了。',
        '于是我试着在包装上做了一个<strong>「牙齿美白可视化」</strong>的交互巧思——把管身剩余的牙膏量，和一套从暗黄到亮白的美白标尺对应起来。牙膏每往下挤一截，标尺就会跟着走近一点，把原本看不见的周期，变成每天刷牙时肉眼可见的正向反馈。',
        '顺着“帮人更顺手地做决定、用产品”这个念头，我又给另外两条线加了两个具体的小设计：出门带整支牙膏总是占地方，便延展了方便随身装的<strong>差旅胶囊</strong>；而在商超货架前买牙膏，大家其实最怕买回家才发现味道不喜欢，于是做了<strong>薄荷星球香氛方块</strong>——不用拆封购买，在货架旁用手指搓一下就能提前闻到牙膏的气味，帮消费者在挑选中少走点弯路。材质上则避开了日化常见的亮面覆膜，换成暖白无涂布棉纸与哑光专色，拿在手里更清爽克制。'
      ]
    },
    sections: [
      {
        index: '01',
        title: '全系包装与印艺',
        en: 'PACKAGING & CRAFT',
        desc: '以柔和哑光与清晰的色系区分三条功效线，提升货架辨识度。',
        rows: [
          {
            cols: 2,
            ratio: '4 / 3',
            items: [
              { src: 'assets/cnice/v5_cnice_3tubes.webp', caption: '三条产品线管身阵列' },
              { src: 'assets/cnice/v3_paper_craft_flatlay.webp', caption: '棉纸材质与印艺细节' }
            ]
          }
        ]
      },
      {
        index: '02',
        title: '场景与结构延展',
        en: 'LIFESTYLE & STRUCTURE',
        desc: '覆盖居家洗漱、差旅胶囊与桌面薄荷香氛方块等细分形态。',
        rows: [
          {
            cols: 3,
            ratio: '4 / 3',
            items: [
              { src: 'assets/cnice/v3_bathroom_lifestyle.webp', caption: '日常洗漱台实景' },
              { src: 'assets/cnice/v2_capsule_sleek.webp', caption: '差旅便携胶囊结构' },
              { src: 'assets/cnice/v3_scent_cube_lifestyle.webp', caption: '薄荷星球香氛方块' }
            ]
          }
        ]
      },
      {
        index: '03',
        title: '品牌主视觉海报',
        en: 'CAMPAIGN POSTERS',
        desc: '统一色彩与构图节奏的系列视觉海报。',
        rows: [
          {
            cols: 4,
            ratio: '3 / 4',
            items: [
              { src: 'assets/cnice/v5_gum_care_editorial.webp', caption: '植萃护龈主视觉' },
              { src: 'assets/cnice/poster_v4_starry.webp', caption: '星际焕白海报' },
              { src: 'assets/cnice/poster_v5_botanical.webp', caption: '植萃护龈海报' },
              { src: 'assets/cnice/poster_v4_mintcube.webp', caption: '薄荷星球海报' }
            ]
          }
        ]
      }
    ]
  },

  muse: {
    id: 'muse',
    order: '04',
    title_zh: '商业产品效果图制作与优化',
    title_en: 'MUSE AI · COMMERCIAL PRODUCT VISUALIZATION & AIGC WORKFLOW',
    category: '商业 AIGC 视觉 · 产品融图 · 小红书投放',
    lead: '服务启初、newpage、Giving、松达、戴可思等母婴消费品牌的小红书真实商业投放视觉，覆盖冰感材质合成、手持实景融图、多角度角色一致与前后肤质对照，严格保持瓶身印刷文字清晰不变形。',
    hero_image: 'assets/muse/ice_hero_wet.webp',
    show_hero_banner: false, // All assets are 3:4 portrait; open cleanly with aligned 3:4 editorial grids
    palette: ['#141412', '#EAE6DE', '#7FA69B'],
    specs: [
      { label: '核心控制', value: '瓶身小字 100% 清晰无变形' },
      { label: '服务品牌', value: '启初 / newpage / Giving / 松达 / 戴可思' },
      { label: '工作模块', value: '冰感合成 · 手持融图 · 肤质对照' },
      { label: '交付规格', value: '小红书 3:4 信息流实投样张' }
    ],
    external_links: [],
    design_note: {
      title: '在专业与随手拍之间',
      en: 'DESIGN NOTES · 04',
      paragraphs: [
        '做商业视觉久了会发现一件挺有意思的事：它并不是一味追求精致。做品牌主图和冰感材质时，得把光影、水珠和瓶身小字磨得极度克制、体现专业；可一旦要发小红书、对接博主达人种草，图太精致反而假，这时候又得费劲把画面做得<strong>“随便一点”</strong>，像谁在窗边顺手拍下的日常。',
        '很多人以为 AI 生图就是写句词抽卡，真落地到商业投放才知道，靠的是<strong>生图加人工修图</strong>，而且最磨人的往往不在生成本身，而在一遍遍对齐需求、推翻重做。要像随手拍，但瓶身背标一个小字都不能糊；要自然真实，可同一个模特换四个角度又不能换脸，肤质的前后对比还得经得起细看。',
        '说白了，AI 只是先把氛围和光影的毛坯搭出来，剩下的抠图锚定、文字贴回、修穿帮、抠细节，全得靠人一点点对齐、一点点修出来。'
      ]
    },
    sections: [
      {
        index: '01',
        title: '青蒿冰感材质合成',
        en: 'COOLING MATERIAL SYNTHESIS',
        desc: '在凝露水珠与自然溪水光影下突出清凉体感，同时锁死瓶身原始文字与比例。',
        rows: [
          {
            cols: 3,
            ratio: '3 / 4',
            items: [
              { src: 'assets/muse/ice_hero_wet.webp', caption: '湿润凝露冰感主视觉' },
              { src: 'assets/muse/ice_green_hand.webp', caption: '青蒿植萃手持冷感' },
              { src: 'assets/muse/ice_clear_creek_clean.webp', caption: '自然溪流清爽合成' }
            ]
          }
        ]
      },
      {
        index: '02',
        title: '手持场景融图工作流',
        en: 'SCENE FUSION · REAL CUTOUT TO LIVE SCENE',
        desc: '以实拍产品抠图为锚点，自然融入真实手持与四品牌横评场景。',
        rows: [
          {
            cols: 3,
            ratio: '3 / 4',
            fit: 'contain',
            items: [
              { src: 'assets/muse/cutout_hand_duo.webp', caption: '双瓶手持精准抠图锚点' },
              { src: 'assets/muse/cutout_hand_blue.webp', caption: '单瓶手持自然光融合' },
              { src: 'assets/muse/ugc_4brands_clean.webp', caption: '四品牌实投横评合成' }
            ]
          }
        ]
      },
      {
        index: '03',
        title: '角色一致与肤质对照',
        en: 'FACIAL CONSISTENCY & BEFORE / AFTER',
        desc: '保持同一模特多角度面部一致性，生成自然可信的舒缓前后对照。',
        rows: [
          {
            cols: 4,
            ratio: '3 / 4',
            items: [
              { src: 'assets/muse/char_4angles.webp', caption: '同一模特四角度一致' },
              { src: 'assets/muse/ba_girl_clean.webp', caption: '女童舒缓前后对照' },
              { src: 'assets/muse/ba_boy_clean.webp', caption: '男童舒缓前后对照' },
              { src: 'assets/muse/ba_split_face.webp', caption: '半屏肤质对比特写' }
            ]
          }
        ]
      },
      {
        index: '04',
        title: '小红书信息流实投成品',
        en: 'LIVE FEED VISUALS · 3:4 UNCROPPED',
        desc: '面向信息流直接投放的最终样张，兼顾自然窗光质感、膏体细节与背标清晰度。',
        rows: [
          {
            cols: 4,
            ratio: '3 / 4',
            items: [
              { src: 'assets/muse/feed_window.webp', caption: '01 · 窗台修护' },
              { src: 'assets/muse/feed_stone_open.webp', caption: '02 · 膏体质地' },
              { src: 'assets/muse/ugc_4brands_feed.webp', caption: '03 · 横评封面' },
              { src: 'assets/muse/feed_box_detail.webp', caption: '04 · 背标细节' }
            ]
          }
        ]
      }
    ]
  },

  tvc: {
    id: 'tvc',
    order: '05',
    title_zh: '青春方程式 100% NFC 菠萝汁 · 热带出逃计划',
    title_en: 'GOLDEN SPIRAL BOTTLE PACKAGING & 15S COMMERCIAL TVC',
    category: '3D 包装造型 · 商业广告分镜 · AI 视频成片',
    lead: '源于菠萝天然生长的黄金螺旋规律，转化为透明玻璃瓶壁的立体折光棱纹与同向斜纹瓶盖，并延展完成 2.39:1 宽银幕 6 镜分镜脚本与 15 秒商业广告成片。',
    hero_image: 'assets/tvc/bottle_golden_v3.webp',
    show_hero_banner: false, // Leads directly with the 2.39:1 commercial TVC player
    palette: ['#FFE661', '#82B982', '#F7F3E3', '#121210'],
    specs: [
      { label: '成片规格', value: '15s · 6 镜 · 2.39:1 宽银幕' },
      { label: '核心造型', value: '黄金螺旋折光玻璃瓶 × 斜纹盖' },
      { label: '音频节奏', value: '120 BPM · Tropical Acoustic' },
      { label: '全流程', value: '瓶型造型 → 分镜 → 视频成片' }
    ],
    video: {
      src: 'files/tvc-15s-final.mp4',
      poster: 'assets/tvc/film_motion_coast_239.webp',
      title: '《青春方程式 · 热带出逃计划》15 秒 2.39:1 商业广告终版',
      meta: 'FINAL CUT · 2.39:1 MP4',
      aspect: '239'
    },
    external_links: [
      { label: '在线观看完整成片', sub: 'ONLINE FILM', href: 'https://kk-made.github.io/tropical-escape-tvc/' }
    ],
    design_note: {
      title: '一颗菠萝长出的黄金螺旋',
      en: 'DESIGN NOTES · 05',
      paragraphs: [
        '这个项目的起点，其实来自观察一颗真正的菠萝。仔细看菠萝的果皮，它自然生长出来的鳞片纹路，本身就是遵循<strong>黄金螺旋</strong>的几何规律排布的。',
        '做这款 100% NFC 菠萝汁的容器时，我不想在瓶子上贴满花哨的印刷标签去反复强调“我很新鲜”，而是直接把黄金螺旋做成了高透玻璃瓶壁上的立体棱纹。阳光穿过金黄色的果汁折射出来，不用说话，瓶身自己就能传递出菠萝汁的自然属性。',
        '沿着这套结构语言，瓶盖也打破了市面常见的竖向防滑纹，改成了和瓶身同向延展的<strong>旋转斜纹</strong>——一方面呼应拧开瓶盖时手指发力的旋转方向，握感更顺手；另一方面让瓶盖和瓶身连成一条完整的螺旋韵律。后来顺着这支瓶子，我又继续完成了 6 镜分镜和 15 秒商业短片，从都市午后的闷热，到指尖旋开瓶盖迸出冰雾，把这份清爽完整地延展到了动态画面里。'
      ]
    },
    sections: [
      {
        index: '01',
        title: '黄金螺旋瓶型视觉',
        en: 'GOLDEN SPIRAL GLASS BOTTLE',
        desc: '将菠萝果皮的黄金螺旋规律转化为瓶壁立体折光棱纹，瓶盖采用同向斜螺旋防滑纹强化握持手感。',
        layout: 'split-feature',
        left: { src: 'assets/tvc/bottle_golden_v3.webp', caption: '黄金螺旋折光玻璃瓶终版视觉' },
        right: [
          { src: 'assets/tvc/tvc_s05_v3.webp', caption: '微距水波焦散与螺旋玻璃棱面特写' },
          { src: 'assets/tvc/tvc_s03_fruit_splash.webp', caption: '鲜榨菠萝与冰块高速升格爆汁画面' }
        ]
      },
      {
        index: '02',
        title: '15 秒商业广告 6 镜分镜',
        en: 'STORYBOARD · 06 SHOTS · 2.39:1',
        desc: '以 120 BPM 热带原声节拍串联都市热浪蓄力到海岛露台释放的 6 镜完整叙事。',
        layout: 'storyboard',
        items: [
          { src: 'assets/tvc/tvc_s01_v3.webp', time: '00:00 — 00:02', title: 'SHOT 01 · 都市热浪（中景推进）', caption: '午后窗边举起冰镇菠萝汁，凝露与螺旋瓶壁透出暖金日光。' },
          { src: 'assets/tvc/tvc_s02_v3.webp', time: '00:02 — 00:04', title: 'SHOT 02 · 拧开瞬间（高速微距）', caption: '指尖拧开白色斜纹盖，细密冰雾与果液微粒向四周散开。' },
          { src: 'assets/tvc/tvc_s03_fruit_splash.webp', time: '00:04 — 00:07', title: 'SHOT 03 · 鲜榨爆汁（高速升格）', caption: '鲜切菠萝与冰块空中碰撞，迸发通透明亮的果汁浪花。' },
          { src: 'assets/tvc/tvc_s04_v3.webp', time: '00:07 — 00:10', title: 'SHOT 04 · 热带出逃（自然光跟拍）', caption: '转场至海岛露台，女孩手握螺旋玻璃瓶微笑，腕间映出金色光斑。' },
          { src: 'assets/tvc/tvc_s05_v3.webp', time: '00:10 — 00:12', title: 'SHOT 05 · 光影特写（微距滑轨）', caption: '镜头贴近瓶身划过黄金螺旋玻璃棱面，水波折射暖金光影。' },
          { src: 'assets/tvc/tvc_s06_v3.webp', time: '00:12 — 00:15', title: 'SHOT 06 · 双瓶定格（产品落版）', caption: '双瓶立于浅水石台，左侧留白呈现「青春方程式」品牌落版。' }
        ]
      },
      {
        index: '03',
        title: '宽银幕成片关键截帧',
        en: '2.39:1 FINAL CUT FRAMES',
        desc: '最终成片的开盖瞬间、海风转场与双瓶矢量落版截帧。',
        rows: [
          {
            cols: 3,
            ratio: '2.39 / 1',
            items: [
              { src: 'assets/tvc/film_motion_cap_239.webp', caption: '00:02.7 · 开盖瞬间' },
              { src: 'assets/tvc/film_motion_coast_239.webp', caption: '00:07.8 · 热带出逃转场' },
              { src: 'assets/tvc/film_endcard_239.webp', caption: '00:15.0 · 双瓶品牌落版' }
            ]
          }
        ]
      }
    ]
  }
};

const CASE_ORDER = ['suxing', 'erer', 'cnice', 'muse', 'tvc'];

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

  /* ===== case.js ===== */
/**
 * Unified 2026 Final Edition Project Column Renderer
 * Precision-aligned multi-row grids with strict native aspect ratios.
 */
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

})();
