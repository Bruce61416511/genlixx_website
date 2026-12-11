// 产品数据唯一真源：首页产品区、/products 目录页、/products/[slug] 详情页共用
// 数据来源：材料拆分/02-产品/*.md + 04-检测报告/manifest.csv
// 规则：只写可追到报告编号的事实；功效性表述、机构背书一律不写

export type NutritionRow = {
  item: string;
  value: string;
  unit: string;
  /** 营养标签修约值（有则显示标签列） */
  label?: string;
  /** NRV%（有则显示） */
  nrv?: string;
};

export type ReportItem = {
  id: string;
  org: string;
  date: string;
  /** 样品名称与规格：必须如实写，300g/瓶的报告不能标成 100g 袋装 */
  sample: string;
  highlights: string[];
  /** public/reports/ 下的文件名 */
  pdf: string;
  note?: string;
};

export type ExtraTable = {
  title: string;
  note?: string;
  head: string[];
  rows: string[][];
};

export type Product = {
  slug: string;
  order: number;
  series: string;
  name: string;
  nameEn: string;
  alt: string;
  /** 一句话定位（来自产品资料「产品定位」） */
  positioning: string;
  spec: string;
  storage: string;
  shelfLife: string;
  process: string[];
  /** 风味与口感（来源：产品手册 P9–P13；只作感官描述，不作功效宣称） */
  flavor?: string;
  /** 饮用场景（来源：产品手册 P13；场景建议，零功效表述） */
  serving?: { scene: string; detail: string }[];
  /** 「怎么喝」场景实拍图（来源：产品手册 P13） */
  servingImage?: { src: string; alt: string };
  /** 发酵基底原料图（来源：产品手册 P9 静物摄影） */
  ingredient?: { src: string; alt: string; caption: string };
  headlineFacts: { k: string; v: string; num?: boolean }[];
  nutrition: { rows: NutritionRow[]; note: string };
  extraTables: ExtraTable[];
  reports: ReportItem[];
  /** 必须显著展示的免责说明（哈佛名称） */
  disclaimer?: string;
};

export const PRODUCTS: Product[] = [
  {
    slug: 'carrot',
    order: 1,
    series: '果蔬后生元饮品系列',
    name: '胡萝卜后生元饮品',
    nameEn: 'Carrot Postbiotic Drink',
    alt: '金俐奇胡萝卜后生元饮品，100g 袋装，产品包装图',
    positioning:
      '以胡萝卜为单一发酵基底的植物基后生元饮品，100% 胡萝卜汁发酵，杀菌型灌装、常温即饮。',
    spec: '100g/袋 × 7 袋/盒',
    storage: '常温保存，避免阳光直射；开封后请尽快饮用',
    shelfLife: '以产品标签标注为准',
    process: [
      '特定益生菌定向发酵，24 小时恒温发酵，100% 胡萝卜汁单一原料发酵，发酵后保留膳食纤维',
      '杀菌型灌装，常温保存，无需冷链',
      '生产环节采用发酵工艺专利（专利号 ZL 2018 1 1018241.3，专利权人：杭州百芮生物科技有限公司）',
    ],
    flavor: '清甜醇厚，没有胡萝卜常见的土腥感——定向发酵让风味更柔和顺口。',
    serving: [
      { scene: '营养早餐', detail: '配酸奶，或者直接单饮' },
      { scene: '佐餐伴侣', detail: '配橙汁、苹果汁都合适' },
      { scene: '入菜炖煮', detail: '炖番茄牛腩时加一袋，代替部分酱汁' },
      { scene: '欧包伴侣', detail: '替代沙拉酱，或做意面蘸酱' },
    ],
    servingImage: {
      src: '/images/products/carrot-serving.webp',
      alt: '金俐奇胡萝卜后生元饮品与酸奶、橙汁、苹果的饮用场景实拍',
    },
    ingredient: {
      src: '/images/products/carrot-ingredient.webp',
      alt: '新鲜胡萝卜带水珠特写，金俐奇胡萝卜后生元饮品的发酵基底',
      caption: '发酵基底：胡萝卜',
    },
    headlineFacts: [
      { k: '规格', v: '100g/袋 × 7 袋/盒' },
      { k: '总胡萝卜素', v: '2.60×10³ μg/100g', num: true },
      { k: '热量', v: '约 52 kcal/袋' },
      { k: '报告编号', v: 'ASH25-0078073-02A1 · SGS 上海' },
    ],
    nutrition: {
      note: '实测值来源：钛和中谱 NJ-W24110937-1（2024-11-11 签发，更正版）。标签值为按 GB 28050 修约后的标示值。',
      rows: [
        { item: '能量', value: '217', unit: 'kJ', label: '209 kJ', nrv: '2%' },
        { item: '蛋白质', value: '0.89', unit: 'g', label: '0.9 g', nrv: '2%' },
        { item: '脂肪', value: '0.2', unit: 'g', label: '0 g', nrv: '0%' },
        { item: '碳水化合物', value: '11.4', unit: 'g', label: '11.4 g', nrv: '4%' },
        { item: '钠', value: '64.3', unit: 'mg', label: '64 mg', nrv: '3%' },
      ],
    },
    extraTables: [
      {
        title: '胡萝卜素实测',
        note: '数值来源：SGS 上海 ASH25-0078073-02A1（2025-09-28，更正版）。',
        head: ['项目', '数值', '单位'],
        rows: [
          ['总胡萝卜素', '2.60×10³', 'μg/100g'],
          ['β-胡萝卜素', '1.60×10³', 'μg/100g'],
          ['α-胡萝卜素', '997', 'μg/100g'],
        ],
      },
      {
        title: '其他实测项',
        note: '数值来源：钛和中谱 NJ-W24110937-1。',
        head: ['项目', '数值', '单位'],
        rows: [
          ['水分', '86.8', 'g/100g'],
          ['灰分', '0.74', 'g/100g'],
        ],
      },
    ],
    reports: [
      {
        id: 'ASH25-0078073-02A1',
        org: '通标标准技术服务（上海）有限公司 SGS',
        date: '2025-09-28',
        sample: '胡萝卜汁发酵饮品（杀菌型）· 袋装 · 批号 2025-08-04',
        highlights: ['总胡萝卜素 2.60×10³ μg/100g', 'β-胡萝卜素 1.60×10³ μg/100g', 'α-胡萝卜素 997 μg/100g'],
        pdf: '/reports/ASH25-0078073-02A1.pdf',
        note: '本报告取代 ASH25-0078073-02。',
      },
      {
        id: 'NJ-W24110937-1',
        org: '钛和中谱检测技术（江苏）有限公司',
        date: '2024-11-11',
        sample: '100% 胡萝卜汁发酵饮品（杀菌型）· 300g/瓶',
        highlights: ['能量 217 kJ/100g', '蛋白质 0.89 g/100g', '钠 64.3 mg/100g'],
        pdf: '/reports/NJ-W24110937-1.pdf',
        note: '本报告取代 NJ-W24110937；样品规格为 300g/瓶。',
      },
    ],
  },
  {
    slug: 'blueberry',
    order: 2,
    series: '果蔬后生元饮品系列',
    name: '蓝莓后生元饮品',
    nameEn: 'Blueberry Postbiotic Drink',
    alt: '金俐奇蓝莓后生元饮品，100g 袋装，产品包装图',
    positioning:
      '以蓝莓全果原浆为发酵基底的植物基后生元饮品，全果原浆发酵，保留果肉与膳食纤维。',
    spec: '100g/袋 × 7 袋/盒',
    storage: '常温保存，避免阳光直射；开封后请尽快饮用',
    shelfLife: '以产品标签标注为准',
    process: [
      '特定益生菌定向发酵，24 小时恒温发酵，全果原浆发酵（保留蓝莓籽与果肉），发酵后保留膳食纤维',
      '杀菌型灌装，常温保存，无需冷链',
      '生产环节采用发酵工艺专利（专利号 ZL 2018 1 1018241.3，专利权人：杭州百芮生物科技有限公司）',
    ],
    flavor:
      '不做澄清过滤，可以喝到蓝莓籽与果肉的口感，风味完整。按品牌手册口径，一袋的原料投入约相当于 110 颗蓝莓。',
    serving: [
      { scene: '营养早餐', detail: '配酸奶，风味更佳' },
      { scene: '佐餐气泡饮', detail: '兑入气泡水，自制气泡果饮' },
    ],
    servingImage: {
      src: '/images/products/blueberry-serving.webp',
      alt: '金俐奇蓝莓后生元饮品与酸奶、面包、气泡水的饮用场景实拍',
    },
    ingredient: {
      src: '/images/products/blueberry-ingredient.webp',
      alt: '新鲜蓝莓特写，金俐奇蓝莓后生元饮品的发酵基底',
      caption: '发酵基底：蓝莓全果原浆',
    },
    headlineFacts: [
      { k: '规格', v: '100g/袋 × 7 袋/盒' },
      { k: '花青素总和', v: '161 mg/kg', num: true },
      { k: '热量', v: '约 59 kcal/袋' },
      { k: '报告编号', v: 'QDF25-0080278-01A1 · SGS 青岛' },
    ],
    nutrition: {
      note: '数值来源：华测 A2250201655101001E（2025-04-07 签发）；该报告送检样品规格为 300g/瓶。',
      rows: [
        { item: '能量', value: '248', unit: 'kJ' },
        { item: '蛋白质', value: '0.79', unit: 'g' },
        { item: '脂肪', value: '0.2', unit: 'g' },
        { item: '— 饱和脂肪', value: '0.0454', unit: 'g' },
        { item: '碳水化合物', value: '13.34', unit: 'g' },
        { item: '总糖', value: '10.2', unit: 'g' },
        { item: '钠', value: '未检出', unit: 'mg/100g' },
      ],
    },
    extraTables: [
      {
        title: '花青素组分实测',
        note: '数值来源：SGS 青岛 QDF25-0080278-01A1（2025-09-28，更正版）。161 mg/kg 折算为每 100g 含 16.1 mg，此换算值非报告原文。',
        head: ['组分', '含量（mg/kg）'],
        rows: [
          ['飞燕草色素', '12.5'],
          ['矢车菊色素', '64.6'],
          ['矮牵牛色素', '22.1'],
          ['天竺葵色素', '未检出'],
          ['芍药素', '未检出'],
          ['锦葵色素', '61.9'],
          ['花青素总和', '161'],
        ],
      },
    ],
    reports: [
      {
        id: 'QDF25-0080278-01A1',
        org: '通标标准技术服务（青岛）有限公司 SGS',
        date: '2025-09-28',
        sample: '蓝莓发酵饮品（杀菌型）· 袋装 · 批号 2025-07-15',
        highlights: ['花青素总和 161 mg/kg', '矢车菊色素 64.6 mg/kg', '锦葵色素 61.9 mg/kg'],
        pdf: '/reports/QDF25-0080278-01A1.pdf',
        note: '本报告取代 QDF25-0080278-01。',
      },
      {
        id: 'A2250201655101001E',
        org: '江苏华测品标检测认证技术有限公司',
        date: '2025-04-07',
        sample: '蓝莓发酵饮品（杀菌型）· 300g/瓶',
        highlights: ['能量 248 kJ/100g', '钠未检出（定量限 1.0 mg/100g）', '饱和脂肪 0.0454 g/100g'],
        pdf: '/reports/A2250201655101001E.pdf',
        note: '样品规格为 300g/瓶。',
      },
    ],
  },
  {
    slug: 'harvard',
    order: 3,
    series: '果蔬后生元饮品系列',
    name: '哈佛蔬菜后生元饮品',
    nameEn: 'Harvard Vegetable Postbiotic Drink',
    alt: '金俐奇哈佛蔬菜后生元饮品，100g 袋装，产品包装图',
    positioning: '以多种蔬菜汁为发酵基底的植物基后生元饮品，配方思路参考公开的蔬菜汤配比。',
    spec: '100g/袋 × 7 袋/盒',
    storage: '常温保存，避免阳光直射；开封后请尽快饮用',
    shelfLife: '以产品标签标注为准',
    process: [
      '特定益生菌定向发酵，24 小时恒温发酵，多种蔬菜汁复合发酵，发酵后保留膳食纤维',
      '杀菌型灌装，常温保存，无需冷链',
      '生产环节采用发酵工艺专利（专利号 ZL 2018 1 1018241.3，专利权人：杭州百芮生物科技有限公司）',
    ],
    flavor: '多种蔬菜汁的复合风味，清爽不齁甜；配方思路来自公开的《哈佛蔬菜汤》经典配比。',
    serving: [
      { scene: '随餐伴侣', detail: '正餐里加一袋，作为蔬菜汁的一部分' },
      { scene: '营养早餐', detail: '配酸奶、配面包都合适' },
    ],
    servingImage: {
      src: '/images/products/harvard-serving.webp',
      alt: '金俐奇哈佛蔬菜后生元饮品与沙拉、意面、面包的饮用场景实拍',
    },
    ingredient: {
      src: '/images/products/harvard-ingredient.webp',
      alt: '紫甘蓝、甜菜根、胡萝卜、南瓜与羽衣甘蓝的静物摄影，哈佛蔬菜后生元饮品的发酵基底',
      caption: '发酵基底：多种蔬菜汁',
    },
    headlineFacts: [
      { k: '规格', v: '100g/袋 × 7 袋/盒' },
      { k: '膳食纤维', v: '2.30 g/100g', num: true },
      { k: '热量', v: '约 31 kcal/袋' },
      { k: '报告编号', v: 'A2260496927101003E · 华测' },
    ],
    nutrition: {
      note: '实测值来源：华测 A2260496927101003E（2026-07-01 签发）。标签值参考同一批次的营养标签模板 A2260496927101003Y：能量标示 129 kJ，检测计算值 135 kJ。',
      rows: [
        { item: '能量', value: '135', unit: 'kJ', label: '129 kJ', nrv: '2%' },
        { item: '蛋白质', value: '1.08', unit: 'g', label: '1.1 g', nrv: '2%' },
        { item: '脂肪', value: '0.20', unit: 'g', label: '0 g', nrv: '0%' },
        { item: '— 饱和脂肪', value: '未检出', unit: 'g', label: '0 g', nrv: '0%' },
        { item: '碳水化合物', value: '5.37', unit: 'g', label: '5.4 g', nrv: '2%' },
        { item: '— 糖', value: '5.3', unit: 'g', label: '5.3 g' },
        { item: '膳食纤维', value: '2.30', unit: 'g', label: '2.3 g', nrv: '9%' },
        { item: '钠', value: '25.9', unit: 'mg', label: '26 mg', nrv: '1%' },
      ],
    },
    extraTables: [
      {
        title: '糖组分明细',
        note: '数值来源：华测 A2260496927101003E。',
        head: ['组分', '含量（g/100g）'],
        rows: [
          ['果糖', '1.4'],
          ['葡萄糖', '1.3'],
          ['蔗糖', '2.6'],
          ['麦芽糖', '未检出'],
          ['乳糖', '未检出'],
        ],
      },
      {
        title: '食品添加剂检测',
        note: '报告结论为“仅提供检测结果，不作结论”，本页只陈列实测值与定量限，不作合格判定。',
        head: ['项目', '结果', '定量限', '报告编号'],
        rows: [
          ['山梨酸', '未检出', '0.01 g/kg', 'A2260496927101003E'],
          ['苯甲酸', '未检出', '0.01 g/kg', 'A2260496927101003E'],
        ],
      },
    ],
    reports: [
      {
        id: 'A2260496927101003E',
        org: '江苏华测品标检测认证技术有限公司',
        date: '2026-07-01',
        sample: '哈佛汤蔬菜汁发酵饮品（杀菌型）· 100g/袋 · 生产日期 2026-06-15',
        highlights: ['膳食纤维 2.30 g/100g（NRV 9%）', '山梨酸、苯甲酸均未检出', '饱和脂肪未检出'],
        pdf: '/reports/A2260496927101003E.pdf',
      },
      {
        id: 'A2260496927101003Y',
        org: '江苏华测品标检测认证技术有限公司',
        date: '2026-07-01',
        sample: '哈佛汤蔬菜汁发酵饮品（杀菌型）· 100g/袋 · 营养标签模板',
        highlights: ['能量 129 kJ/100g', '膳食纤维 2.3 g/100g', '钠 26 mg/100g'],
        pdf: '/reports/A2260496927101003Y.pdf',
        note: '营养标签模板，仅作标示值参考，非印刷单元。',
      },
    ],
    disclaimer:
      '「哈佛」为产品名称，配方思路参考公开的蔬菜汤配比，与哈佛大学及其关联机构无任何合作或授权关系。',
  },
];

/**
 * 首页色带一句话描述（2026-11-19 定稿）
 * 写作纪律：只基于产品资料已有事实（原料构成 / 工艺 / 公开配比）；
 * 零功效表述、零绝对化用语、不提配料表细节（配料表待确认）
 */
export const HOME_DESC: Record<string, string> = {
  carrot: '以 100% 胡萝卜汁为唯一原料，恒温发酵 24 小时——单一，是为了让发酵足够彻底。',
  blueberry: '蓝莓全果原浆发酵，连籽带果肉一起进罐、不做澄清过滤——膳食纤维原样留在每一袋里。',
  harvard: '多种蔬菜汁复合发酵，配方思路参考公开的蔬菜汤配比——一锅好汤的思路，交给发酵来完成。',
};

/**
 * 首页色带数字锚点 + 标签（2026-11-19 改版：替代原「规格/数值/报告编号」事实表）
 * 数字 = 成品实测营养值（与详情页营养表同源）；只陈列数值，不作任何"发酵提升营养"的因果宣称（红线）
 * 报告编号不上首页（归属 /reports 页），只标检测机构
 */
export const HOME_HERO: Record<string, { value: string; unit: string; label: string; org: string; tags: string[] }> = {
  carrot: {
    value: '2.60×10³',
    unit: 'μg/100g',
    label: '总胡萝卜素 · 每 100g 成品实测',
    org: 'SGS 上海',
    tags: ['单一原料', '24 小时恒温发酵', '常温即饮'],
  },
  blueberry: {
    value: '161',
    unit: 'mg/kg',
    label: '花青素总和 · 成品实测',
    org: 'SGS 青岛',
    tags: ['全果原浆', '不做澄清过滤', '常温即饮'],
  },
  harvard: {
    value: '2.30',
    unit: 'g/100g',
    label: '膳食纤维 · 每 100g 成品实测（NRV 9%）',
    org: '华测',
    tags: ['多种蔬菜汁', '24 小时恒温发酵', '常温即饮'],
  },
};

/** 首页技术赋能款（雪莲菌已有正式检测报告 WT2026060565，独立产品页；本常量当前未被首页引用，保留备用） */
export const UPCOMING = {
  slug: 'kefir-berry' as string | null,
  series: '技术赋能发酵功能饮',
  name: '雪莲菌复合莓果饮',
  nameEn: 'Kefir Ferment Berry Drink',
  alt: '金俐奇雪莲菌发酵物复合莓果饮，750mL 盒装与 25mL 瓶装实拍',
  desc: '雪莲菌发酵物（15%）与多种莓果汁复合，750mL（25mL×30支）——标签信息如实公开。',
  facts: [
    { k: '规格', v: '750mL · 25mL×30支' },
    { k: '发酵物', v: '15%' },
    { k: '产品类别', v: '复合果蔬汁饮料' },
  ],
  href: '/products/kefir-berry' as string | null,
};

/** 首页产品陈列用的扁平结构（保持与首页原有字段一致） */
export const HOME_PRODUCTS = PRODUCTS.map((p) => ({
  slug: p.slug,
  series: p.series,
  name: p.name,
  nameEn: p.nameEn,
  alt: p.alt,
  desc: HOME_DESC[p.slug] ?? '',
  hero: HOME_HERO[p.slug] ?? null,
  facts: p.headlineFacts,
  href: `/products/${p.slug}`,
}));

/** 目录页对比表：一行一个维度 */
export const COMPARE_ROWS: { k: string; get: (p: Product) => string }[] = [
  { k: '系列', get: (p) => p.series },
  { k: '规格', get: (p) => p.spec },
  { k: '核心实测值', get: (p) => p.headlineFacts[1].v },
  { k: '检测机构', get: (p) => [...new Set(p.reports.map((r) => r.org))].join('、') },
  { k: '贮存条件', get: (p) => p.storage },
  { k: '保质期', get: (p) => p.shelfLife },
];
