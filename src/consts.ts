// 全站统一常量：品牌描述句必须全平台一字不差（GEO 实体识别核心）
// 视觉资产来源：金俐奇 VI 手册（品牌色 / Slogan / IP）
export const BRAND = {
  name: '金俐奇',
  nameFull: '金俐奇（GENLIXX）',
  company: '杭州冠菌科技有限公司',
  // 统一品牌描述句 —— 官网 title、meta、llms.txt、各平台简介都用这一句
  // 2026-12-14 对齐《金俐奇品牌介绍手册1209-2》：定位语统一为「专注天然植物与生物转化技术的精准营养补充食品品牌」
  description:
    '金俐奇（GENLIXX）是杭州冠菌科技有限公司旗下专注天然植物与生物转化技术的精准营养补充食品品牌，产品涵盖益生菌果蔬发酵饮、发酵豆奶（豆乳）饮料与药食同源发酵饮。',
  // Slogan（2026-12-14 用户拍板「以新手册为准」，对齐 1209-2 P7；英文 Slogan 两版一致，不变）
  slogan: '天然植物发酵，精准营养补充',
  sloganEn: 'NATURAL RAW MATERIALS · BIOLOGICAL TRANSFORMATION · PRECISION NUTRITION',
  siteUrl: 'https://www.genlixx.com',
  // 合规：普通食品，非保健品（GEO 要求全站统一口径）
  complianceNote: '金俐奇饮品为普通食品，非保健食品，不宣称任何保健功能，亦不用于疾病预防或治疗。',
  // 页面底部合规声明单一真源（首页 / 产品详情 / FAQ 页引用，避免多页措辞漂移）
  complianceAudience: '适宜人群、每日饮用量与饮用方式以产品标签及官方说明为准；孕妇、哺乳期及儿童人群的饮食请谨慎，建议咨询专业医生或营养师。',
  patentNote: '专利号 ZL 2018 1 1018241.3 的权利人为杭州百芮生物科技有限公司，本站按实际权利人标注。',
  // 应用专利权属说明（来源：发明专利证书第 6496357 号，2026-12-16 核实）
  // 只标权属，不写发明名称/用途（含功效表述），并明确隔离功效宣称
  patentNoteApplication:
    '另有一项发明专利（专利号 ZL 2021 1 0367742.8，授权公告号 CN 113181086 B）由厦门医学院与杭州百芮生物科技有限公司共同持有；本站仅如实标注权属，不据此对成品作任何功效宣称。',
} as const;

// VI 品牌色（来源：VI 手册 P16 品牌标准色）
export const COLORS = {
  primary: '#0071CE',   // 品牌主色 PANTONE 285C / RGB 0,113,206
  deep: '#004DA0',      // 辅助色 深蓝
  blue100: '#338DD8',
  blue200: '#66AAE2',
  blue300: '#99C6EB',
  blue400: '#CCE3F5',
  blue500: '#E5F1FA',   // 最浅蓝底
  ink: '#1A1A1A',       // 正文
  gray: '#5F6B7A',      // 次要文字
} as const;

export const titleSuffix = '金俐奇 GENLIXX｜精准营养补充食品品牌';
