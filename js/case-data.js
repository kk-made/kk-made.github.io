/**
 * Authoritative 2026 Final Edition Project Column Data
 * Every section groups images by EXACT native aspect ratios so all rows align
 * to the pixel with zero jagged edges and zero orphan slots.
 */

export const CASE_STUDIES = {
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

export const CASE_ORDER = ['suxing', 'erer', 'cnice', 'muse', 'tvc'];
