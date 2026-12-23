/**
 * ============================================================================
 * 站点数据配置文件 (js/site-data.js)
 * ----------------------------------------------------------------------------
 * 你以后想更新装备型号、替换自己的尼康摄影原图、修改 Switch 游戏或外链时，
 * 只需要编辑这一个文件即可，完全不用动 HTML 结构。
 * ============================================================================
 */

window.SITE_DATA = {
  // 1. 个人档案与状态
  profile: {
    name: "王_疏寒",
    handle: "/ Tuotuouem",
    eyebrow: "CLINICAL PHARMACY × SUBURBAN FILM",
    bio: "白天在临床药学里校准剂量与循证逻辑，黄昏沿着远郊公路拧开油门。用尼康留住少言的风景，靠三星全家桶维持日常秩序；下雨时在 Switch 里躲一会儿，眼下正安静地学习与 AI 共处。",
    avatarWhisper: "远郊野子 · 话不多，但都在镜头和路上。",
    // 点击顶部状态胶囊可循环切换
    statuses: [
      "远郊信号微弱 · 骑行待命",
      "临床药学值守 · 理性克制",
      "尼康暗房调色 · 胶片沉淀",
      "AI 实验摸索中 · 静音模式"
    ],
    traits: [
      { label: "℞ 临床药学", accent: false },
      { label: "🏍️ 摩托司机", accent: false },
      { label: "📷 尼康摄影湿", accent: true },
      { label: "📱 三星全家桶", accent: false },
      { label: "🎮 Switch 拥有者", accent: false },
      { label: "🌿 远郊野子 · 不善言语", accent: false },
      { label: "🤖 AI 学习中", accent: true }
    ],
    metrics: [
      { code: "RX // FIELD", value: "临床药学", sub: "严谨与克制" },
      { code: "ECO // SYNC", value: "Samsung", sub: "Galaxy 全家桶" },
      { code: "EXP // NOW", value: "AI 探索", sub: "边学边造轮子" }
    ]
  },

  // 2. 三星全家桶生态条（可改成你的具体型号）
  samsungEcosystem: {
    badge: "GALAXY ECOSYSTEM",
    title: "三星全家桶死忠粉 · 无缝互联日常",
    devices: [
      "Galaxy S Ultra",
      "Galaxy Tab S",
      "Galaxy Watch",
      "Galaxy Buds"
    ]
  },

  // 3. 装备库 / EDC（示例型号，随时替换为你的真实装备）
  gearCategories: [
    { id: "all", label: "全部装备" },
    { id: "moto", label: "摩托座驾" },
    { id: "nikon", label: "尼康影像" },
    { id: "samsung", label: "三星全家桶" },
    { id: "switch", label: "Nintendo Switch" }
  ],
  gearItems: [
    {
      category: "moto",
      categoryLabel: "MOTO",
      name: "复古街车 / 巡航座驾（示例）",
      note: "不用和谁寒暄，戴上全盔那一刻世界就只剩风声和排气节奏。远郊跑山与黄昏兜风主力。",
      specs: ["远郊跑山", "复古风挡", "边包挂架"]
    },
    {
      category: "moto",
      categoryLabel: "MOTO GEAR",
      name: "全盔 + 蓝牙耳机 & 骑行手套",
      note: "护具永远排在帅前面——临床药学出身对风险评估刻在骨子里。",
      specs: ["ECE 安全认证", "防风降噪", "四季通勤"]
    },
    {
      category: "nikon",
      categoryLabel: "NIKON Z",
      name: "Nikon Z 系列全画幅机身（示例）",
      note: "偏爱尼康克制耐看的宽容度与绿色层次，阴天、雨后林道和蓝调时刻最出片。",
      specs: ["RAW 14-bit", "静音快门", "全天候密封"]
    },
    {
      category: "nikon",
      categoryLabel: "NIKKOR",
      name: "NIKKOR Z 40mm f/2 & 24-70mm（示例）",
      note: "40mm 挂机塞进摩托边包刚刚好，不打扰路人，也不给自己增加负担。",
      specs: ["40mm 定焦", "轻量挂机", "扫街/风景"]
    },
    {
      category: "samsung",
      categoryLabel: "SAMSUNG",
      name: "Galaxy S Ultra + Tab S + Watch + Buds",
      note: "从 S Pen 记药学文献批注，到跨设备剪贴板、音频无缝切换，用习惯了就真离不开。",
      specs: ["One UI", "S Pen 笔记", "多端流转"]
    },
    {
      category: "switch",
      categoryLabel: "SWITCH",
      name: "Nintendo Switch OLED（示例）",
      note: "雨天不能骑车时的最佳替代品，窝在远郊房间里打开屏幕就是另一个安静世界。",
      specs: ["掌机模式", "OLED 屏", "实体卡带党"]
    }
  ],

  // 4. 摄影作品墙（替换图片时只需把你的照片放到 assets/photos/ 并改路径和 EXIF）
  gallery: [
    {
      frame: "EXP 01A",
      src: "./assets/photos/ride.jpg",
      title: "暮色盘山路 · 停车吹风",
      location: "远郊西线垭口",
      story: "太阳落进山脊前停在碎石路肩，发动机还带着余温，远处山谷起了一层薄雾。",
      exif: {
        camera: "NIKON Z",
        lens: "40mm f/2",
        aperture: "f/2.8",
        shutter: "1/320s",
        iso: "ISO 200"
      }
    },
    {
      frame: "EXP 02A",
      src: "./assets/photos/forest.jpg",
      title: "雨后杉林 · 湿苔小径",
      location: "近山林场步道",
      story: "刚下完阵雨的郊外林道几乎没人，光线穿过湿漉漉的松针，快门声都显得多余。",
      exif: {
        camera: "NIKON Z",
        lens: "50mm f/1.8 S",
        aperture: "f/2.2",
        shutter: "1/160s",
        iso: "ISO 400"
      }
    },
    {
      frame: "EXP 03A",
      src: "./assets/photos/desk.jpg",
      title: "雨窗桌面 · 静音清单",
      location: "远郊书桌",
      story: "窗外下着连绵小雨，相机、手机、掌机和一杯冰美式排开，就是一个不用社交的下午。",
      exif: {
        camera: "NIKON Z",
        lens: "40mm f/2",
        aperture: "f/2.0",
        shutter: "1/125s",
        iso: "ISO 320"
      }
    },
    {
      frame: "EXP 04A",
      src: "./assets/photos/dusk.jpg",
      title: "蓝调水库 · 独灯守夜",
      location: "环湖公路东段",
      story: "赶在彻底天黑前绕过水库大坝，路灯刚好亮起，水面静得像一块深绿色底片。",
      exif: {
        camera: "NIKON Z",
        lens: "24-70mm f/4 S",
        aperture: "f/4.0",
        shutter: "1/60s",
        iso: "ISO 800"
      }
    }
  ],

  // 5. AI 学习实验室
  aiLab: {
    tracks: [
      {
        name: "Prompt 结构化与日常思考提效",
        percent: 72,
        desc: "把模糊需求拆成明确上下文、约束和输出格式，少说废话也能让 AI 精准理解。"
      },
      {
        name: "临床药学文献检索与循证辅助",
        percent: 58,
        desc: "尝试用 AI 速览指南更新、整理药物相互作用笔记（始终交叉核对权威一手文献）。"
      },
      {
        name: "与 AI 协作写代码 & 搭个人网页",
        percent: 65,
        desc: "从当年跟着教程写一半的 Hello.html，到现在和 AI 一起重构整套个人档案站。"
      },
      {
        name: "本地工作流 & 影像整理自动化",
        percent: 38,
        desc: "摸索自动读取尼康 EXIF、归档远郊照片与个人知识库联动的轻量脚本。"
      }
    ],
    categories: [
      { id: "all", label: "全部实验" },
      { id: "rx", label: "药学结合" },
      { id: "web", label: "建站折腾" },
      { id: "workflow", label: "效率工具" }
    ],
    logs: [
      {
        category: "web",
        tag: "建站折腾",
        date: "2026.12",
        title: "把旧版半成品重构为远郊胶片主页",
        summary: "保留了最开始选的鼠尾草绿色系，把数据抽离成独立配置文件，之后换照片和文字都省心。",
        footnote: "HTML + CSS + JS // 零构建"
      },
      {
        category: "rx",
        tag: "药学结合",
        date: "2026.11",
        title: "用药指南要点对照模板实验",
        summary: "用固定提示词框架把英文指南摘要整理成表格：适应症、剂量调整、不良反应与循证等级一目了然。",
        footnote: "严格人工复核 // 仅作笔记辅助"
      },
      {
        category: "workflow",
        tag: "效率工具",
        date: "2026.10",
        title: "摄影 EXIF 与骑行路书归档思路",
        summary: "计划让脚本批量读取尼康 RAW/JPG 的拍摄参数，自动生成网页画廊所需的 JSON 片段。",
        footnote: "学习中 // ExifTool + Script"
      },
      {
        category: "workflow",
        tag: "效率工具",
        date: "2026.09",
        title: "给社恐的 AI 使用心得：把需求写清楚",
        summary: "AI 不会催你寒暄，只要把背景和目标给够，它就是最安静靠谱的夜班搭档。",
        footnote: "思维备忘 // 低噪协作"
      }
    ]
  },

  // 6. 远郊骑行路线 & Switch 游戏
  rideRoutes: [
    {
      id: "west-ridge",
      name: "西山盘山环线",
      distance: "68 km",
      elevation: "+480 m",
      bestTime: "日落前 1.5h",
      peakLabel: "MAX 620M",
      note: "弯道节奏舒服、车少林密，垭口处能拍到很干净的山谷层次，适合秋冬季慢骑。",
      // SVG 420x130 坐标点（仅作海拔起伏视觉示意）
      points: [
        [0, 110], [45, 102], [95, 86], [155, 62],
        [215, 32], [268, 44], [325, 76], [375, 95], [420, 104]
      ]
    },
    {
      id: "reservoir",
      name: "水库环湖暮色线",
      distance: "44 km",
      elevation: "+165 m",
      bestTime: "阴天 / 蓝调时刻",
      peakLabel: "MAX 240M",
      note: "几乎没有爬坡压力，沿途松林与水面交替出现，顺手带上 40mm 定焦随时停路边捏几张。",
      points: [
        [0, 104], [55, 96], [115, 92], [180, 82],
        [240, 86], [305, 72], [360, 88], [420, 96]
      ]
    },
    {
      id: "bamboo-valley",
      name: "远郊林场轻穿越",
      distance: "92 km",
      elevation: "+640 m",
      bestTime: "雨后晴朗清晨",
      peakLabel: "MAX 790M",
      note: "越往深处手机信号越弱，反而最踏实。山顶风大，记得在边包里多塞一件防风内胆。",
      points: [
        [0, 114], [50, 98], [105, 74], [150, 80],
        [210, 48], [275, 22], [335, 58], [385, 84], [420, 102]
      ]
    }
  ],

  switchGames: [
    {
      title: "塞尔达传说：王国之泪",
      status: "常驻卡带",
      hours: "180h+",
      note: "在海拉鲁远郊逛风景、拼载具，本质上和现实里跑山差不多。"
    },
    {
      title: "怪物猎人：崛起",
      status: "偶尔开机",
      hours: "95h",
      note: "下班放空大脑打两把单人狩猎，不用开麦，干净利落。"
    },
    {
      title: "星露谷物语",
      status: "雨天限定",
      hours: "60h+",
      note: "下雨没法骑车的夜晚，听着像素雨声种田钓鱼刚刚好。"
    },
    {
      title: "空洞骑士",
      status: "慢节奏推进",
      hours: "40h",
      note: "清冷克制的美术与音乐，非常对胃口。"
    }
  ],

  // 7. 低调社交入口（把 url / handle 改成你的真实链接即可）
  contact: {
    copy: "远郊野子，日常静音。不擅长客套寒暄，但欢迎同频的朋友翻看照片、逛逛 GitHub，或者留一封不急着回复的邮件。",
    links: [
      {
        name: "GitHub",
        handle: "@tuotuo6uem",
        action: "访问 ↗",
        type: "link",
        url: "https://github.com/tuotuo6uem"
      },
      {
        name: "电子邮箱（示例）",
        handle: "tuotuouem@example.com",
        action: "复制",
        type: "copy",
        value: "tuotuouem@example.com"
      },
      {
        name: "图虫 / 摄影相册（待填）",
        handle: "Nikon Suburban Roll",
        action: "待配置",
        type: "placeholder"
      },
      {
        name: "B站 / 小红书（待填）",
        handle: "王_疏寒",
        action: "待配置",
        type: "placeholder"
      }
    ]
  }
};
