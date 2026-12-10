/**
 * Portfolio Manifest Loader & Complete Fallback Data
 * Live source of truth: ../portfolio_manifest.json
 * Uses featured_projects, extra_archive_projects, and latest_deliverables.
 */

export const FALLBACK_MANIFEST = {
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

export function getAssetBase() {
  if (typeof document !== 'undefined') {
    const meta = document.querySelector('meta[name="asset-base"]');
    if (meta && meta.content) {
      return meta.content.replace(/\/+$/, '');
    }
  }
  return '..';
}

export function resolveAssetPath(relativePath, version = '') {
  if (!relativePath) return '#';
  if (/^https?:\/\//i.test(relativePath)) return relativePath;
  const clean = relativePath.replace(/^\.?\//, '');
  const prefix = getAssetBase();
  const base = prefix === '.' ? `./${clean}` : `${prefix}/${clean}`;
  if (!version) return base;
  const sep = base.includes('?') ? '&' : '?';
  return `${base}${sep}v=${encodeURIComponent(version)}`;
}

export function resolveThumbPath(relativePath) {
  if (!relativePath) return '#';
  const mapped = activeThumbMap[relativePath];
  return resolveAssetPath(mapped || relativePath);
}

export async function copyToClipboard(text) {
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

export async function loadPortfolioManifest() {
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
