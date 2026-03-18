// PDD Holdings 2024 年报数据
// 数据来源：SEC EDGAR 20-F Filing (2024财年)
// 金额单位：千元人民币（除非另有说明）
// 汇率：RMB 7.2993 = US$1.00 (2024年12月31日)

// ═══════════════════════════════════════════
// 概览指标
// ═══════════════════════════════════════════
export const overviewMetrics = {
  totalRevenue: { value: 393_836_097, yoy: 59.0, unit: '千元RMB' },
  netIncome: { value: 112_434_512, yoy: 87.3, unit: '千元RMB' },
  operatingProfit: { value: 108_422_862, yoy: 84.7, unit: '千元RMB' },
  operatingMargin: { value: 27.5, yoyDelta: 3.8 },
  netMargin: { value: 28.5, yoyDelta: 4.3 },
  basicEPS: { value: 20.31, yoy: 83.3, unit: 'RMB' },
  totalAssets: { value: 505_034_316, yoy: 45.1, unit: '千元RMB' },
  operatingCashFlow: { value: 121_929_292, yoy: 29.5, unit: '千元RMB' },
  cashAndEquivalents: { value: 57_768_053, yoy: -3.4, unit: '千元RMB' },
}

// ═══════════════════════════════════════════
// 收入结构 (2022-2024)
// ═══════════════════════════════════════════
export const revenueBreakdown = [
  {
    year: '2022',
    onlineMarketing: 102_931_095,
    onlineMarketingPct: 78.8,
    transactionServices: 27_626_494,
    transactionServicesPct: 21.2,
    totalRevenue: 130_557_589,
  },
  {
    year: '2023',
    onlineMarketing: 153_540_553,
    onlineMarketingPct: 62.0,
    transactionServices: 94_098_652,
    transactionServicesPct: 38.0,
    totalRevenue: 247_639_205,
  },
  {
    year: '2024',
    onlineMarketing: 197_934_192,
    onlineMarketingPct: 50.3,
    transactionServices: 195_901_905,
    transactionServicesPct: 49.7,
    totalRevenue: 393_836_097,
  },
]

// ═══════════════════════════════════════════
// 利润表 (2022-2024，千元RMB)
// ═══════════════════════════════════════════
export const incomeStatement = {
  periods: ['2022', '2023', '2024'],
  totalRevenue: [130_557_589, 247_639_205, 393_836_097],
  costOfRevenue: [-31_462_298, -91_723_577, -153_900_374],
  grossProfit: [99_095_291, 155_915_628, 239_935_723],
  salesMarketing: [-54_343_719, -82_188_870, -111_300_533],
  generalAdmin: [-3_964_935, -4_075_622, -7_552_967],
  researchDev: [-10_384_716, -10_952_374, -12_659_361],
  totalOperatingExpenses: [-68_693_370, -97_216_866, -131_512_861],
  operatingProfit: [30_401_921, 58_698_762, 108_422_862],
  interestInvestmentIncome: [3_997_100, 10_238_080, 20_553_493],
  interestExpense: [-51_655, -43_987, 0],
  foreignExchange: [-149_710, 35_721, 587_866],
  otherIncomeNet: [2_221_358, 2_952_579, 3_119_847],
  profitBeforeTax: [36_419_014, 71_881_155, 132_684_068],
  incomeTax: [-4_725_667, -11_849_904, -20_266_781],
  shareOfEquityInvestees: [-155_285, -4_707, 17_225],
  netIncome: [31_538_062, 60_026_544, 112_434_512],
  basicEPS: [6.24, 11.08, 20.31],
  dilutedEPS: [5.48, 10.29, 19.00],
  basicShares: [5_057_540, 5_416_106, 5_536_049], // 千股
  dilutedShares: [5_761_291, 5_839_630, 5_916_592], // 千股
}

// ═══════════════════════════════════════════
// 费用分析
// ═══════════════════════════════════════════
export const expenseAnalysis = [
  {
    year: '2022',
    revenue: 130_557_589,
    costOfRevenue: 31_462_298,
    costPct: 24.1,
    salesMarketing: 54_343_719,
    salesPct: 41.6,
    generalAdmin: 3_964_935,
    adminPct: 3.0,
    researchDev: 10_384_716,
    rdPct: 8.0,
    operatingProfit: 30_401_921,
    opPct: 23.3,
  },
  {
    year: '2023',
    revenue: 247_639_205,
    costOfRevenue: 91_723_577,
    costPct: 37.0,
    salesMarketing: 82_188_870,
    salesPct: 33.2,
    generalAdmin: 4_075_622,
    adminPct: 1.6,
    researchDev: 10_952_374,
    rdPct: 4.4,
    operatingProfit: 58_698_762,
    opPct: 23.7,
  },
  {
    year: '2024',
    revenue: 393_836_097,
    costOfRevenue: 153_900_374,
    costPct: 39.1,
    salesMarketing: 111_300_533,
    salesPct: 28.3,
    generalAdmin: 7_552_967,
    adminPct: 1.9,
    researchDev: 12_659_361,
    rdPct: 3.2,
    operatingProfit: 108_422_862,
    opPct: 27.5,
  },
]

// ═══════════════════════════════════════════
// 资产负债表 (千元RMB)
// ═══════════════════════════════════════════
export const balanceSheet = {
  periods: ['2023-12-31', '2024-12-31'],
  // 流动资产
  cashAndEquivalents: [59_794_469, 57_768_053],
  restrictedCash: [61_985_436, 68_426_368],
  receivablesFromPayment: [3_914_117, 3_679_309],
  shortTermInvestments: [157_415_365, 273_791_856],
  amountsDueFromRelated: [7_428_070, 7_569_180],
  prepaymentsAndOther: [4_213_015, 4_413_466],
  totalCurrentAssets: [294_750_472, 415_648_232],
  // 非流动资产
  propertyEquipmentSoftware: [979_597, 879_327],
  intangibleAssets: [21_148, 19_170],
  rightOfUseAssets: [4_104_889, 5_064_351],
  deferredTaxAssets: [270_738, 15_998],
  otherNonCurrentAssets: [47_951_276, 83_407_238],
  totalNonCurrentAssets: [53_327_648, 89_386_084],
  totalAssets: [348_078_120, 505_034_316],
  // 流动负债
  amountsDueToRelated: [1_238_776, 801_859],
  customerAdvances: [2_144_610, 2_947_041],
  payableToMerchants: [74_997_252, 91_655_947],
  accruedExpenses: [55_351_399, 69_141_831],
  merchantDeposits: [16_878_746, 16_460_600],
  convertibleBondsCurrent: [648_570, 5_309_597],
  leaseliabilitiesCurrent: [1_641_548, 2_105_978],
  totalCurrentLiabilities: [152_900_901, 188_422_853],
  // 非流动负债
  convertibleBondsNonCurrent: [5_231_523, 0],
  leaseLiabilitiesNonCurrent: [2_644_260, 3_191_565],
  deferredTaxLiabilities: [59_829, 106_774],
  totalNonCurrentLiabilities: [7_935_612, 3_298_339],
  totalLiabilities: [160_836_513, 191_721_192],
  // 股东权益
  additionalPaidInCapital: [107_293_091, 117_829_308],
  accumulatedOCI: [10_011_093, 13_111_878],
  retainedEarnings: [69_937_246, 182_371_758],
  totalShareholdersEquity: [187_241_607, 313_313_124],
  sharesOutstanding: [5_503_491_148, 5_568_585_848], // 股
}

// Note 4: 短期投资明细 (千元RMB) — 年报 F-22 (PDF p.160)
export const shortTermInvestmentBreakdown = {
  page: 'F-22',
  items: [
    { label: '定期存款及持有至到期债券', values: [139_740_216, 210_368_027] },
    { label: '权益类证券', values: [17_151_086, 44_479_404] },
    { label: '可供出售债券', values: [0, 6_319_014] },
    { label: '其他债务投资', values: [524_063, 12_625_411] },
  ],
}

// Note 2(g): 受限制现金 — 年报 F-15 (PDF p.153)
export const restrictedCashBreakdown = {
  page: 'F-15',
  items: [
    { label: '消费者付款暂存银行监管账户（待向商家结算）', values: [61_985_436, 68_426_368] },
  ],
}

// 应付商家款说明 — 年报 F-31 (Note 13)
export const payableToMerchantsBreakdown = {
  page: 'F-31',
  items: [
    { label: '应付商家款（待结算）', values: [74_997_252, 91_655_947] },
  ],
  note: '平台代收消费者付款后尚未结算给商家的金额，含部分合同负债',
}

// Note 9: 应计费用明细 (千元RMB) — 年报 F-26 (PDF p.164)
export const accruedExpensesBreakdown = {
  page: 'F-26',
  items: [
    { label: '应计广告及营销费用', values: [13_485_287, 11_070_464] },
    { label: '增值税及其他应交税费', values: [16_928_603, 22_805_311] },
    { label: '应付薪酬', values: [3_200_108, 4_026_851] },
    { label: '应付账款', values: [16_905_439, 28_280_328] },
    { label: '其他', values: [4_831_962, 2_958_877] },
  ],
}

// Note 8: 其他非流动资产明细 (千元RMB) — 年报 F-24 (PDF p.162)
export const otherNonCurrentAssetsBreakdown = {
  page: 'F-24',
  items: [
    { label: '定期存款及持有至到期债券', values: [28_784_997, 57_309_555] },
    { label: '可供出售债券', values: [16_816_377, 23_855_196] },
    { label: '权益法投资', values: [1_922_988, 1_809_260] },
    { label: '其他', values: [426_914, 433_227] },
  ],
}

// Note 11: 现金等价物公允价值 (千元RMB) — 年报 F-29 (PDF p.167)
export const cashEquivalentsBreakdown = {
  page: 'F-29',
  items: [
    { label: '货币市场基金 (Level 1)', values: [23_593_093, 31_335_350] },
  ],
}

// ═══════════════════════════════════════════
// 现金流量表 (千元RMB)
// ═══════════════════════════════════════════
export const cashFlow = {
  periods: ['2022', '2023', '2024'],
  // ── 经营活动 ──
  netIncome: [31_538_062, 60_026_544, 112_434_512],
  // 调整项
  interestExpense: [51_655, 43_987, 0],
  allowanceCreditLosses: [118_384, 265_159, 329_902],
  depreciationAmort: [2_224_169, 786_235, 708_763],
  deferredIncomeTax: [-1_028_586, 801_100, 222_176],
  amortizationROU: [510_915, 1_101_970, 1_932_124],
  interestInvestmentGainNet: [-606_447, -1_354_785, -2_827_453],
  lossOnDisposal: [10_697, 1_755, 3_858],
  shareBasedComp: [7_718_365, 7_078_794, 9_883_564],
  fxGainLossOp: [149_710, -35_721, -587_866],
  shareOfEquityInvestees: [155_285, 4_707, -17_225],
  fairValueChangeInvestments: [242_236, -1_013_475, -6_816_454],
  // 经营性资产负债变动
  receivablesChange: [86_041, -3_326_421, 48_814],
  amountsDueFromRelatedChange: [-2_068_675, -1_096_240, -141_110],
  prepaymentsChange: [758_282, -2_121_308, -782_012],
  customerAdvancesChange: [222_891, 754_955, 802_431],
  amountsDueToRelatedChange: [-286_616, -437_615, -436_917],
  payableToMerchantsChange: [749_373, 11_623_138, 16_885_188],
  accruedExpensesChange: [7_003_998, 34_258_159, 13_781_239],
  merchantDepositsChange: [1_480_677, 1_820_517, -418_146],
  leaseLiabilitiesChange: [-487_068, -977_788, -1_879_851],
  shortTermInvestmentsChange: [0, -13_856_982, -21_356_654],
  otherNonCurrentAssetsChange: [-34_492, -184_154, 160_409],
  otherNonCurrentLiabilitiesChange: [-996, 0, 0],
  operatingCashFlow: [48_507_860, 94_162_531, 121_929_292],
  // ── 投资活动 ──
  purchaseShortTermInvestments: [-160_414_453, -147_131_673, -210_272_769],
  proceedsShortTermInvestments: [141_928_351, 130_317_231, 147_287_723],
  purchaseAFS: [-3_581_868, -17_318_333, -13_732_957],
  proceedsAFS: [0, 4_206_359, 1_140_417],
  purchaseLongTermInvestments: [-6_795_838, -25_051_222, -43_847_005],
  proceedsLongTermInvestments: [7_137_814, 0, 2_000_000],
  capex: [-635_716, -583_879, -967_137],
  proceedsFromDisposal: [40, 450, 540],
  othersInvesting: [0, 129_789, 35_152],
  investingCashFlow: [-22_361_670, -55_431_278, -118_356_036],
  // ── 筹资活动 ──
  repurchaseConvertibleBonds: [0, -8_968_817, -91],
  othersFinancing: [10_079, 8_191, 1_255],
  financingCashFlow: [10_079, -8_960_626, 1_164],
  // ── 汇总 ──
  fxEffect: [100_177, -291_139, 840_096],
  netCashChange: [26_256_446, 29_479_488, 4_414_516],
  cashBeginning: [66_043_971, 92_300_417, 121_779_905],
  cashEnding: [92_300_417, 121_779_905, 126_194_421],
}

// ═══════════════════════════════════════════
// 股东结构 (截至 2025年3月31日)
// ═══════════════════════════════════════════
// 股东持股数据基准日期：2025年3月31日（20-F, p.114）
// 总股本基准：5,678,585,848 Class A，无 Class B
export const shareholderStructure = [
  {
    name: '黄峥 (Zheng Huang) 关联实体',
    shares: 1_409_744_080,
    pct: 24.8,
    note: '通过 Walnut Street Investment, Ltd. 及 Walnut Street Management, Ltd. (BVI)，均由 Steam Water Limited 控制，黄峥通过 BVI 信托实益持有',
  },
  {
    name: '腾讯 (Tencent) 关联实体',
    shares: 783_468_116,
    pct: 13.8,
    note: '通过 Tencent Mobility Limited (HK)、TPP Follow-on I Holding G Limited (Cayman)、Chinese Rose Investment Limited (BVI)、Distribution Pool Limited (BVI) 四个实体持有',
  },
  {
    name: 'PDD Partnership 关联实体',
    shares: 370_772_220,
    pct: 6.5,
    note: '通过 Quantum Dot Limited (BVI) 持有，后者为 Qubit Partners L.P. (Cayman) 全资子公司',
  },
  {
    name: '全体董事及高管',
    shares: 76_640_788,
    pct: 1.3,
    note: '含所有董事和高管的直接及间接持股',
  },
]

export const shareCapital = {
  classA: 5_568_585_848,         // 截至 2024-12-31 (20-F, p.1)
  classAMar2025: 5_678_585_848,  // 截至 2025-03-31 (20-F, p.114，股东表基准)
  classB: 0,                      // 已全部转换
  adsRatio: '1 ADS = 4 Class A',
  parValue: 'US$0.000005',
  note: '2024年末无 Class B 股份流通；股东持股数据基于2025年3月31日的5,678,585,848股计算',
}

// ═══════════════════════════════════════════
// 董事及高管
// ═══════════════════════════════════════════
export const directors = [
  { name: 'Lei Chen (陈磊)', age: 45, title: '董事长 & 联席CEO', since: '2020', bio: '公司创始成员，2021年3月起任董事长，2023年4月起任联席CEO。此前任CEO（2020-2023）、CTO（2016-2020）。清华大学计算机本科、威斯康星大学麦迪逊分校计算机博士，数据科学家，曾在Google、Yahoo、IBM实习' },
  { name: 'Jiazhen Zhao (赵佳臻)', age: 41, title: '董事 & 联席CEO', since: '2023', bio: '公司创始成员，2023年4月起任董事及联席CEO，此前任SVP（2018-2023）。创立多多买菜业务，负责拼多多平台农业等核心品类运营及供应链。华南理工大学电子商务学士' },
  { name: 'Anthony Kam Ping Leung', age: 64, title: '独立董事（审计委员会及薪酬委员会主席）', since: '2019', bio: '2019年8月起任独立董事。30+年亚洲金融服务经验，CFA及新加坡特许会计师。现任华侨银行(中国)独立董事。曾任汇丰中国副CEO及执行董事（2016-2018）、汇丰中国CFO（2013-2016）、汇丰新加坡CFO（2005-2013）。港大理学学士、麦考瑞大学应用金融硕士' },
  { name: 'Haifeng Lin (林海峰)', age: 48, title: '董事', since: '2017', bio: '2017年6月起任董事。现任腾讯金融科技负责人及腾讯公司VP。此前任腾讯并购部总经理、微软财务/战略/业务运营部门（2003-2010）、诺基亚中国（1999-2001）。另任联易融(Linklogis)非执行董事。浙江大学工学学士、宾大沃顿商学院MBA' },
  { name: 'Ivonne M.C.M. Rietjens', age: 66, title: '独立董事', since: '2023', bio: '2023年8月起任独立董事，兼审计委员会及提名与公司治理委员会成员。25+年食品安全经验，2001年起任荷兰瓦赫宁根大学正教授。荷兰皇家科学院(KNAW)院士、美国FEMA专家组主席、法国农业科学院外籍院士。瓦赫宁根大学分子生命科学学士硕士及毒理学博士，2024年获EUROTOX Merit Award' },
  { name: 'George Yong-Boon Yeo (杨荣文)', age: 70, title: '独立董事（提名与公司治理委员会主席）', since: '2018', bio: '2018年7月起任独立董事，兼审计委员会及薪酬委员会成员。曾任新加坡外交部长及多个内阁职位（23年政府服务）。现任新加坡国立大学李光耀公共政策学院访问学者、友邦保险(AIA)独立非执行董事、创新科技(Creative Technology)独董、丰益国际(Wilmar)独董。剑桥大学工程学士、哈佛商学院MBA(Baker Scholar)' },
  { name: 'Jun Liu (刘珺)', age: 42, title: '财务VP', since: '2022', bio: '2022年1月起任财务VP，此前任公司财务总监（2017-2021）。曾任小红书财务总监、兰亭集势(LightInTheBox)财务副总监、普华永道深圳（2005-2013）。中南财经政法大学经济学学士' },
  { name: 'Junyun Xiao (肖钧允)', age: 45, title: '运营SVP', since: '2016', bio: '公司创始成员，2016年起任运营SVP。此前任Xinyoudi Studio运营总监（2011年起）、欧酷网(Ouku.com)创始团队及运营经理（2007-2010）' },
  { name: 'Zhenwei Zheng (郑振伟)', age: 41, title: '产品开发SVP', since: '2016', bio: '公司创始成员，2016年起任产品开发SVP。此前任Xinyoudi Studio CEO（2011年起）、百度（2008-2010）。浙江大学计算机学士及硕士' },
]

// PDD Partnership 治理架构 (20-F, pp.104-106)
export const pddPartnership = {
  description: '为确保公司可持续发展和治理，并使之更好地与股东利益保持一致，管理层建立了PDD Partnership（开曼群岛豁免有限合伙企业）。该制度旨在推动拥有多元技能但拥有共同核心价值观和信念的人才持续管理公司。',
  keyPoints: [
    '【合伙人选举】合伙人每年通过提名流程选举：现有合伙人向合伙人委员会提名候选人，委员会审核后提交全体合伙人投票，需获得75%以上全体合伙人赞成票方可当选',
    '【候选人资格】候选人须具备高标准品格与诚信，持续服务公司不少于5年，持续践行公司使命、愿景和价值观，并有业务贡献记录',
    '【合伙人委员会】合伙人委员会为PDD Partnership核心管理机构，不超过5名成员，多数票决策，任期3年可连任',
    '【核心权利（尚未生效）】PDD Partnership有权提名执行董事和推荐CEO人选。但此权利需满足"不少于5名有限合伙人"的条件方可行使——目前有限合伙人不足5人，该权利尚未生效',
    '【持股要求】合伙人委员会可要求合伙人在任期内维持有意义的公司股权水平',
    '【退出机制】合伙人可随时退休或退出；年满60岁或终止雇佣关系者须强制退休。满足条件的退休合伙人可被授予荣誉合伙人称号',
    '【奖金分配】年度奖金总池由董事会批准后，合伙人委员会决定在全体合伙人间的具体分配',
    '【协议修改】修改合伙协议需75%合伙人同意',
  ],
  page: '20-F, pp.104-106',
}

// ═══════════════════════════════════════════
// 可转债 (2025 Notes)
// ═══════════════════════════════════════════
// 可转债 — 来源：20-F, p.38（风险因素）、pp.92-93（流动性）、F-26~F-28（财务报表注释10）
export const convertibleBonds = {
  name: '2025 可转换优先票据 (2025 Notes)',
  issuanceDate: '2020年11月',
  maturityDate: '2025年12月1日',
  principalAmount: 2_000_000_000, // US$，含US$2.5亿超额配售
  couponRate: 0, // 零息（0.00%）
  initialConversionRate: '5.2459 ADS / US$1,000',
  initialConversionPrice: 'US$190.63 / ADS',
  repurchaseDate: '2023年12月1日',
  repurchasedAmount: 1_261_366_000, // US$
  remainingPrincipal: 738_634_000, // US$
  balanceSheet2023: { current: 648_570, nonCurrent: 5_231_523 }, // 千元RMB
  balanceSheet2024: { current: 5_309_597, nonCurrent: 0 }, // 千元RMB (全部转为流动)
  page: '20-F, F-26~F-28',
  timeline: [
    { date: '2020-11', event: '发行 US$20亿零息可转债（含US$2.5亿超额配售）', amount: 2_000_000_000 },
    { date: '2023-10', event: '向持有人发出回购要约（持有人有权在指定日期要求回购）', amount: null },
    { date: '2023-12-01', event: '回购日：US$12.61亿本金被有效交回并以现金回购', amount: -1_261_366_000 },
    { date: '2024-12', event: '剩余US$7.39亿本金全部转为流动负债（账面RMB53.10亿）', amount: null },
    { date: '2025-12-01', event: '到期日：US$7.39亿待偿还或转换', amount: -738_634_000 },
  ],
}

// ═══════════════════════════════════════════
// 监管环境
// ═══════════════════════════════════════════
// 监管环境 — 来源：20-F, pp.72-87 (Item 4B Regulations in the PRC)
export const regulatoryEnvironment = [
  {
    category: '电子商务法规',
    icon: 'ShoppingCart',
    page: 'pp.77-80',
    items: [
      '《电子商务法》(2019年1月生效)：要求平台运营者向市场监管部门登记，审核入驻商家资质并公示其营业执照信息',
      '平台须建立信用评价体系并公示规则，制定并公开平台服务协议和交易规则',
      '消费者权益：须尊重和保护消费者合法权益，不得以默认勾选方式进行搭售',
      '知识产权侵权或商品缺陷：平台知道或应当知道而未采取必要措施的，与商家承担连带责任',
      '跨境电商：进口商品需缴纳关税、进口增值税和消费税；个人年度交易限额RMB26,000',
      '直播监管：《关于加强网络秀场直播和电商直播管理的通知》(2020年)要求直播平台履行登记、内容审核等合规义务',
      '网上交易管理：《网络交易监督管理办法》(2021年5月生效)要求年交易额≥RMB10万的个体商户及时办理市场主体登记',
    ],
  },
  {
    category: '反垄断与反不正当竞争',
    icon: 'Scale',
    page: 'pp.81-82',
    items: [
      '《反不正当竞争法》(2019年修订)：禁止不当影响交易、混淆误导消费者、商业贿赂、侵犯商业秘密和商业诋毁等行为',
      '《平台经济反垄断指南》(2021年2月)：禁止大数据杀熟、强制"二选一"、技术手段屏蔽竞争对手接口、未经同意收集用户数据',
      '将涉及VIE架构的经营者集中纳入市场监管总局审查范围',
      '《反垄断法》(2022年8月修订)：违反经营者集中规定的最高罚款提至上一年度销售额的10%',
      '《禁止网络不正当竞争暂行规定》(2024年5月)：禁止利用数据、算法等技术手段劫持流量或非法获取使用其他经营者数据',
    ],
  },
  {
    category: '数据安全与隐私保护',
    icon: 'Shield',
    page: 'pp.78-80',
    items: [
      '《个人信息保护法》(PIPL, 2021年11月生效)：个人信息处理须与处理目的直接相关，遵循最小必要原则；向境外提供需通过安全评估或获得认证',
      '《数据安全法》(2021年9月生效)：建立数据分类分级保护制度，对重要数据实施更严格保护',
      '《网络数据安全管理条例》(2025年1月1日生效)：规范网络数据处理者处理个人信息的具体要求',
      '《个人信息保护合规审计管理办法》(2025年5月1日生效)：处理超1,000万人个人信息的处理者须至少每两年开展一次合规审计',
      '《网络安全法》：要求关键信息基础设施运营者进行安全审查，公司截至年报日未被认定为关键信息基础设施运营者',
    ],
  },
  {
    category: '网络安全审查',
    icon: 'Lock',
    page: 'pp.79-80',
    items: [
      '《网络安全审查办法》：掌握超100万用户个人信息的网络平台赴境外上市须申请网络安全审查',
      '关键信息基础设施运营者采购可能影响国家安全的网络产品和服务须审查',
      '网络安全审查工作机制成员单位（网信办、工信部、证监会等）认为数据处理活动影响或可能影响国家安全的，可主动发起审查',
      '公司已在纳斯达克完成上市且在《网络安全审查办法》颁布前完成公开发行，截至年报日未收到网信办的审查要求',
    ],
  },
  {
    category: '产品质量与消费者权益',
    icon: 'ShoppingCart',
    page: 'pp.81, 24-25',
    items: [
      '《消费者权益保护法》(2014年修订)：消费者享有网购商品7日无理由退货权',
      '平台须制定交易规则、监控商家信息，发现违法行为须向监管部门报告',
      '《消费者权益保护法实施条例》(2024年7月1日生效)：禁止经营者利用技术、平台规则或市场支配地位侵害消费者权益，包括价格歧视和虚假广告',
      'Temu平台：须遵守运营所在各国消费者保护法，包括美国消费品安全委员会和欧盟《一般产品安全条例》等规定',
    ],
  },
  {
    category: '外商投资与增值电信',
    icon: 'Building',
    page: 'pp.72-76',
    items: [
      '《外商投资法》(2020年1月生效)：实行准入前国民待遇+负面清单管理，VIE架构是否属于外商投资尚无明确规定',
      '增值电信业务：外资持股比例不得超过50%（电子商务业务除外，2015年起可超50%），公司通过VIE架构运营',
      '公司已取得境内运营所需全部重要牌照和许可，包括增值电信业务经营许可证',
      '支付服务：《非银行支付机构监督管理条例》(2024年5月生效)要求支付机构须获得央行颁发的支付业务许可证',
    ],
  },
  {
    category: '互联网广告',
    icon: 'Globe',
    page: 'p.82',
    items: [
      '《互联网广告管理办法》(2023年5月1日生效)：替代原暂行办法，规范境内通过文字、图片、音视频等方式发布的商业广告',
      '利用互联网发布的广告不得影响用户正常使用网络，弹窗广告须提供显著关闭标志',
      '广告代言人不得为未使用过的商品或服务代言',
    ],
  },
  {
    category: '税收与股利分配',
    icon: 'Building',
    page: 'pp.85-87',
    items: [
      '企业所得税统一税率25%；高新技术企业适用15%优惠税率',
      '外国企业来源于中国境内的所得适用10%预提税（税收协定可降低）',
      '中国子公司向境外母公司分配股利须缴纳10%预提税',
      '中国子公司须按税后利润的10%提取法定公积金直至达注册资本的50%，法定公积金不得用于股利分配',
      '外汇管理：境内居民设立境外SPV须向外汇管理局登记（SAFE第37号通知）',
    ],
  },
]

// PDD 相关监管执法事件（来源：公开报道）
export const regulatoryEvents = [
  {
    category: '电子商务与消费者保护',
    events: [
      {
        date: '2021-03',
        title: '社区团购不正当价格行为处罚',
        description: '市场监管总局对5家社区团购平台处罚共RMB650万，拼多多旗下多多买菜被罚RMB150万',
        sources: [
          { name: '澎湃新闻', url: 'https://www.thepaper.cn/newsDetail_forward_11537454' },
          { name: 'SCMP', url: 'https://www.scmp.com/tech/policy/article/3123894/community-group-buying-chinese-regulators-fine-businesses-tied-big-tech' },
        ],
      },
      {
        date: '2024-07',
        title: '商家抗议Temu不合理罚款',
        description: '数百名商家到PDD总部抗议，称Temu对商家罚款不合理',
        sources: [
          { name: 'Bloomberg', url: 'https://www.bloomberg.com/news/articles/2024-07-30/hundreds-of-merchants-join-china-protest-against-temu-over-fines' },
        ],
      },
      {
        date: '2024-11',
        title: '"仅退款"规则约谈整改',
        description: '市场监管总局约谈6家电商平台（含拼多多），要求整改"仅退款"规则，指出挤压商家生存空间、助长低质低价竞争',
        sources: [
          { name: '新华网', url: 'https://app.xinhuanet.com/news/article.html?articleId=a4eb6d59d5b996494bfaeb7930dae5f7' },
          { name: '澎湃新闻', url: 'https://www.thepaper.cn/newsDetail_forward_30701538' },
        ],
      },
    ],
  },
  {
    category: '反垄断与竞争',
    events: [
      {
        date: '2021-04',
        title: '34家平台反垄断行政指导',
        description: '市场监管总局约谈34家平台企业（含拼多多），要求自查反垄断/反不正当竞争/税务合规并公开承诺',
        sources: [
          { name: '中央网信办', url: 'https://www.cac.gov.cn/2021-04/16/c_1620152752013857.htm' },
        ],
      },
    ],
  },
  {
    category: '数据安全与网络安全',
    events: [
      {
        date: '2023-03',
        title: 'Google Play下架拼多多App',
        description: 'Google发现拼多多非官方版本含恶意软件（可提权获取用户数据），暂停Play Store版本下载',
        sources: [
          { name: 'Bloomberg', url: 'https://www.bloomberg.com/news/articles/2023-03-21/google-suspends-pdd-s-main-app-after-finding-malware-in-versions' },
          { name: 'SCMP', url: 'https://www.scmp.com/tech/big-tech/article/3214328/google-play-suspends-chinese-shopping-app-pinduoduo-over-suspected-malware' },
        ],
      },
      {
        date: '2025-12',
        title: '美国亚利桑那州起诉Temu',
        description: '亚利桑那州检察长起诉Temu及母公司PDD Holdings，指控窃取用户数据、违反州消费者保护法',
        sources: [
          { name: 'Washington Post', url: 'https://www.washingtonpost.com/business/2025/12/02/arizona-temu-lawsuit/9dbbb2c2-cfc9-11f0-92cb-561ee4e6a771_story.html' },
        ],
      },
    ],
  },
  {
    category: 'Temu海外监管',
    events: [
      {
        date: '2024-05',
        title: '欧盟认定Temu为"超大型在线平台"',
        description: '欧盟委员会将Temu认定为VLOP，须遵守《数字服务法》(DSA)更严格义务',
        sources: [
          { name: '欧盟委员会', url: 'https://ec.europa.eu/commission/presscorner/detail/en/ip_24_3047' },
        ],
      },
      {
        date: '2024-10',
        title: '欧盟对Temu启动DSA正式调查',
        description: '欧盟委员会就Temu平台上违禁产品风险启动正式调查程序',
        sources: [
          { name: '欧盟委员会', url: 'https://ec.europa.eu/commission/presscorner/detail/en/ip_24_5622' },
          { name: 'TechCrunch', url: 'https://techcrunch.com/2024/10/11/temu-gets-more-questions-from-the-eu-about-illegal-product-risks/' },
        ],
      },
      {
        date: '2025',
        title: '欧盟初步裁定Temu违反DSA',
        description: '欧盟初步裁定Temu对平台上违禁产品风险评估不足，违反DSA。最高可罚全球营收的6%',
        sources: [
          { name: '欧盟委员会', url: 'https://ec.europa.eu/commission/presscorner/detail/en/ip_25_1913' },
        ],
      },
      {
        date: '2024-10',
        title: '印尼禁止Temu运营',
        description: '印尼政府以保护本地中小企业为由禁止Temu，要求Apple和Google从本地应用商店下架',
        sources: [
          { name: 'SCMP', url: 'https://www.scmp.com/week-asia/economics/article/3281503/indonesia-bans-temu-over-fears-chinese-shopping-giant-will-destroy-local-smes' },
        ],
      },
      {
        date: '2024-09',
        title: '美国CPSC呼吁调查Temu产品安全',
        description: '美国消费品安全委员会呼吁调查Temu和Shein的危险婴幼儿产品',
        sources: [
          { name: 'CNBC', url: 'https://www.cnbc.com/2024/09/04/us-regulator-calls-for-probe-of-temu-shein-over-unsafe-products.html' },
        ],
      },
      {
        date: '2025-05',
        title: '美国取消de minimis免税，Temu暂停中国直邮',
        description: '美国取消中国小包裹$800以下免关税政策，关税高达120%。Temu暂停中国直邮，转向美国本地仓发货',
        sources: [
          { name: 'CNBC', url: 'https://www.cnbc.com/2025/05/02/temu-halts-shipments-direct-from-china-as-de-minimis-tariff-rule-ends-.html' },
          { name: 'Bloomberg', url: 'https://www.bloomberg.com/news/articles/2025-04-02/de-minimis-tariff-loophole-that-aided-temu-shein-to-close-may-2' },
        ],
      },
    ],
  },
  {
    category: 'HFCAA / 审计监管',
    events: [
      {
        date: '2022-05',
        title: 'SEC将PDD列入HFCAA认定名单',
        description: 'SEC将PDD列入"委员会认定发行人"名单（PCAOB无法完全检查审计师）',
        sources: [
          { name: 'SEC', url: 'https://www.sec.gov/hfcaa' },
        ],
      },
      {
        date: '2022-12',
        title: 'PCAOB撤销"无法检查"认定',
        description: 'PCAOB撤销此前认定，将中国大陆和香港移出"无法完全检查"名单。PDD退市风险暂时解除',
        sources: [
          { name: 'SEC声明', url: 'https://www.sec.gov/newsroom/speeches-statements/gensler-determination-statement-20221215' },
        ],
      },
    ],
  },
  {
    category: '税务',
    events: [
      {
        date: '2026-01',
        title: '拼多多因涉税信息报送违规被罚',
        description: '上海寻梦（拼多多运营主体）未按时报送涉税信息，被长宁区税务局罚款RMB10万',
        sources: [
          { name: 'SCMP', url: 'https://www.scmp.com/economy/china-economy/article/3340679/china-fines-e-commerce-firm-pdd-tax-violations-amid-probe' },
        ],
      },
    ],
  },
]

// ═══════════════════════════════════════════
// 风险因素
// ═══════════════════════════════════════════
// 风险因素 — 来源：Summary of Risk Factors (年报 p.9-14)
export const riskFactors = [
  {
    category: '业务与行业风险',
    level: 'high' as const,
    page: 'p.9',
    items: [
      '历史业绩不代表未来，无法保证维持现有增长率',
      '若无法预判买家需求或适应行业变化，业务将受重大不利影响',
      '品牌声誉受损可能严重影响业务和运营',
      '依赖第三方物流/仓储/自提点/电子面单，中断将严重损害业务',
      '面临激烈竞争，可能失去市场份额、买家和商家',
      '受多国隐私和数据保护法规约束，合规成本高且法规持续演变',
      '平台可能出现假冒伪劣或侵权商品，承担相应责任',
      '可能面临消费者保护法下的产品责任索赔',
      '营销广告和商业行为可能受到监管审查',
    ],
  },
  {
    category: '公司架构风险',
    level: 'high' as const,
    page: 'p.11',
    items: [
      'PRC政府认定VIE合同安排不合规，ADS可能贬值或变为无价值',
      'PDD Partnership制度可能限制股东任命董事和CEO的权利',
      '依赖VIE合同安排，运营控制力不如直接持股',
      'VIE或其股东未履行合同义务将严重影响业务',
      'VIE股东可能与公司存在潜在利益冲突',
      'VIE合同安排面临税务审查、破产清算和公章安全风险',
    ],
  },
  {
    category: '跨境经营风险',
    level: 'medium' as const,
    page: 'p.12',
    items: [
      '全球扩张进入不熟悉市场，面临地缘政治、法规、竞争、基础设施、汇率等多重风险',
      '受多个司法管辖区大量法律法规约束（贸易、产品责任、数据隐私、知识产权等），合规成本高',
      '国际贸易投资政策变化、国际关系紧张（特别是涉华政策）可能严重影响业务',
    ],
  },
  {
    category: '中国经营风险',
    level: 'medium' as const,
    page: '摘要 p.13 · 详述 p.51',
    items: [
      '大量资产和运营位于中国，受政治经济社会条件重大影响',
      '法律法规体系存在不确定性，互联网行业监管复杂且快速演变',
      'PRC 政府对业务运营拥有重大监督和自由裁量权',
      '优惠税率取消或被认定为居民企业可能带来不利税务后果',
      '依赖中国子公司分红和资金划拨，受外汇管制和法定公积金限制',
      '并购受监管限制，VIE 结构纳入反垄断审查范围',
      '中国居民境外投资登记及员工股权激励计划合规要求',
      '境外上市须向 CSRC 备案，未来融资受制于监管审批',
      '境外诉讼执行与跨境调查取证面临障碍',
      'PCAOB 审计检查与 HFCAA 退市风险',
    ],
  },
  {
    category: 'ADS相关风险',
    level: 'low' as const,
    page: '摘要 p.14 · 详述 p.61',
    items: [
      'ADS 交易价格可能大幅波动，投资者可能遭受重大损失',
      '可转债转换及未来增发可能稀释现有股东权益',
      '大量 ADS 出售或可供出售可能压低市场价格',
      '不预期派发股息，投资回报完全依赖 ADS 价格上涨',
      '反收购条款和开曼群岛法律可能限制股东权利保护',
      'ADS 持有人投票权受限，判决执行和转让面临障碍',
      '可能被认定为 PFIC，美国投资者面临不利税务后果',
    ],
  },
]

// ═══════════════════════════════════════════
// 业务概况
// ═══════════════════════════════════════════

export const pinduoduoPlatform = {
  name: '拼多多',
  founded: 2015,
  description: '拼多多平台为买家提供全面的高性价比商品选择和有趣的互动购物体验，首创"拼团"购物模式。买家基础吸引更多商家入驻平台，而平台的销售规模又促使商家提供更具竞争力的价格和定制化的商品与服务，由此形成良性循环。',
  features: [
    { title: '拼团模式', desc: '买家分享商品信息至社交网络，邀请亲友组团享受更优惠价格，社交分享带来更具吸引力的团购价，内嵌的社交属性培育了高度活跃的用户群体' },
    { title: '品类覆盖', desc: '农产品、服饰、鞋包、母婴、食品饮料、消费电子、家电、家居日用、美妆个护、运动健身、汽车配件等全品类' },
    { title: '农业数字普惠', desc: '聚合需求产生规模经济效应，农户可通过平台直接面向消费者销售、减少对批发商的依赖；提供专项培训帮助农户提升经营能力；与知名农业机构合作投资技术和研究，提升食品生产、质量控制、食品安全和可持续性', page: 'p.5' },
    { title: '电子面单系统', desc: '自研电子面单系统（e-waybill），高效整合商家与第三方物流服务商，买家可实时追踪配送状态' },
    { title: '商家服务', desc: '提供在线营销服务和交易服务，帮助商家推广商品和高效处理交易；提供培训资源和商家支持工具，通过商家后台便捷获取' },
    { title: '退货保障', desc: '商家须严格遵守退货政策，退货期内可退还原状商品；商家先行审核处理退货请求，超时或争议升级后平台介入解决' },
  ],
  keyMetrics: [
    { label: 'VIE收入占比 (2024)', value: '22.5%', trend: 'down', note: '2022年为56.2%，持续下降' },
  ],
}

export const temuPlatform = {
  name: 'Temu',
  founded: '2022年9月（波士顿）',
  description: 'Temu 尚处于早期发展阶段，致力于成为全球在线平台，以有竞争力的价格向消费者提供优质商品。与全球物流供应商和履约合作伙伴网络合作，汇聚全球买家、商家、制造商和品牌，为商家提供增值服务以拓展更广阔的市场。',
  expansion: [
    { date: '2022年9月', region: '北美', detail: '在美国波士顿首次上线' },
    { date: '2023年3月', region: '大洋洲', detail: '扩展至澳大利亚等' },
    { date: '2023年4月', region: '欧洲', detail: '进入欧洲市场' },
    { date: '2024年底', region: '全球', detail: '覆盖美国、日本、德国、英国、法国、加拿大、意大利等主要经济体' },
  ],
  features: [
    { title: '全球商家网络', desc: '汇聚全球买家、商家、制造商和品牌，商家通过 Temu 移动应用或网站提供商品列表供买家浏览和下单' },
    { title: '供应链优化', desc: '帮助商家精简制造和商业运营，实现更低价格和减少浪费' },
    { title: '丰富品类', desc: '服饰、家电、家居用品、运动健身、工具与家居改善、宠物用品等不断扩展的商品品类' },
    { title: '增值服务', desc: '为商家提供增值服务以拓展更广阔的市场覆盖，与全球物流供应商和履约合作伙伴网络合作' },
  ],
  keyMetrics: [
    { label: '交易服务收入增速', value: '108%', note: '2023-2024 YoY，RMB 940.99亿→1,959.02亿，受活跃商家平均收入及商家数量增长驱动' },
  ],
}

export const duoduoGrocery = {
  name: '多多买菜',
  launched: '2020年8月',
  description: '作为拼多多平台的自然延伸，多多买菜是次日达生鲜自提服务，满足消费者对更及时周转和更高性价比商品的需求，无需送货上门。每日将本地农户和分销商与本地消费者直接连接，并为商品配送至消费者提供支持服务。',
  workflow: [
    { step: 1, title: '消费者下单', desc: '每日通过拼多多 App 内的多多买菜频道向商家下单' },
    { step: 2, title: '商家供货', desc: '商家连夜将订单商品送至区域仓库' },
    { step: 3, title: '分拣配送', desc: '商品在区域仓库分拣后送至指定自提点' },
    { step: 4, title: '消费者自提', desc: '次日到指定自提点取货' },
  ],
  features: [
    '每日连接本地农户和分销商与本地消费者',
    '无需送货上门（without home delivery requirements）',
    '整合在拼多多 App 内，共享用户流量',
  ],
}

// ═══════════════════════════════════════════
// 平台运营（跨平台通用，20-F p.69-71）
// ═══════════════════════════════════════════
export const platformOperations = {
  name: '平台运营',
  sections: [
    {
      title: '买家与商家',
      titleEn: 'Buyers and Merchants',
      page: 'p.69-70',
      desc: '买家与商家是平台核心生态伙伴，双方形成良性循环：买家基础吸引更多商家入驻，商家规模又促使其提供更具竞争力的价格和定制化商品与服务，进而吸引更多买家。平台直接流量来自老用户口碑推荐和营销活动。商家受销售规模吸引入驻，许多商家为平台买家专门预留商品供应并提供有竞争力的价格。平台向商家提供多种功能和增值服务，包括在线营销服务和交易服务，并提供培训资源和商家支持工具。',
    },
    {
      title: '信任与安全',
      titleEn: 'Trust and Safety',
      page: 'p.70',
      desc: '实施严格的商品描述准确性管控政策：商家注册须经身份验证；商品上架后通过 AI 筛查系统识别潜在问题并进一步审核；持续监控买家评价并进行语义分析以评估商家合规情况。违规商家须按服务协议赔偿买家，合规记录可能影响其销售量。投入关键词识别、图片/文本/视频识别和黑名单机制等技术能力，鼓励和支持优质商家，形成吸引优质商家、淘汰假冒侵权商品的良性循环。',
    },
    {
      title: '支付',
      titleEn: 'Payment',
      page: 'p.70',
      desc: '为买家提供多种支付方式，包括信用卡、借记卡以及知名第三方支付服务商提供的移动钱包、先买后付等方案。与大多数主流第三方支付服务商合作，不依赖任何单一支付服务提供商。',
    },
    {
      title: '数据安全与隐私保护',
      titleEn: 'Data Security and Protection',
      page: 'p.70',
      desc: '综合安全体系依托网络态势感知和风险管理系统，保护终端用户并确保平台数据和服务安全。后端安全系统可抵御大量网络攻击，保障平台运行和买家、商家隐私。',
    },
    {
      title: '企业社会责任与农业',
      titleEn: 'Corporate Social Responsibility and Our Impact on Agriculture',
      page: 'p.70',
      desc: '将数百万农户连接至数字经济，辅导农户开设线上店铺、对接终端需求、提升家庭收入；支持农村青年成为"新农人"。聚合需求创造规模经济，农户直面消费者、减少对批发商的依赖，提升供应链效率。2021年8月启动"百亿农研"专项，非营利性质，致力于推动农业科技进步、促进数字普惠、激励农业科技人才。',
    },
    {
      title: '营销',
      titleEn: 'Marketing',
      page: 'p.71',
      desc: '通过社交网络口碑传播、线上线下营销及品牌推广活动（如线上广告、电视广告）建立品牌知名度和忠实用户群体。定期向消费者发放优惠券和消费积分，持续大力投入营销活动推广品牌及平台商品和服务。',
    },
    {
      title: '技术',
      titleEn: 'Technology',
      page: 'p.71',
      desc: '运营和增长依托自研技术。截至2024年12月31日，技术团队超过 8,900 名工程师，其中多数拥有研究生学历及头部科技公司工作经验。持续在农业科技、供应链技术和核心研发能力等领域果断投入。',
    },
    {
      title: '竞争格局',
      titleEn: 'Competition',
      page: 'p.71',
      desc: '所处电商行业竞争激烈，在全球范围内与以下竞争对手竞争：(i) 主要电商平台，(ii) 大型传统和实体零售商，(iii) 专注特定品类的零售企业，(iv) 正在启动或可能推出电商业务的大型互联网公司。主要竞争维度包括：吸引和留住买家与商家的能力、互动购物体验、社交网络整合能力、商品价格与质量、品牌声誉、客户服务质量、管理团队经验等。',
    },
    {
      title: '季节性',
      titleEn: 'Seasonality',
      page: 'p.71',
      desc: '业务呈现季节性特征：第一季度买家流量和订单量通常较低；第四季度因电商促销活动（如双十一等）销售普遍高于前三个季度。由于运营历史有限，过往季节性趋势不一定适用于未来。',
    },
    {
      title: '知识产权',
      titleEn: 'Intellectual Property',
      page: 'p.71',
      desc: '截至2024年12月31日，拥有 187 项计算机软件著作权登记；在中国、美国等多个司法管辖区拥有约 2,667 项商标注册和 1,019 项商标申请。注册域名包括 pddholdings.com、pinduoduo.com 和 temu.com 等。',
    },
  ],
}

// ═══════════════════════════════════════════
// 实体分部收入（Selected Condensed Consolidated Statements of Income）
// 来源：20-F, p.14 (PDF p.17)
// ═══════════════════════════════════════════
export const entityRevenue = [
  {
    year: '2022',
    vieAndSubs: 103_631_702,
    otherSubs: 66_770_734,
    hangzhouWeimi: 837_973,
    pddHoldings: 0,
    eliminations: -40_682_820,
    consolidated: 130_557_589,
  },
  {
    year: '2023',
    vieAndSubs: 131_868_973,
    otherSubs: 194_028_064,
    hangzhouWeimi: 892_863,
    pddHoldings: 0,
    eliminations: -79_150_695,
    consolidated: 247_639_205,
  },
  {
    year: '2024',
    vieAndSubs: 121_108_780,
    otherSubs: 343_110_569,
    hangzhouWeimi: 744_852,
    pddHoldings: 0,
    eliminations: -71_128_104,
    consolidated: 393_836_097,
  },
]

export const entityNetIncome = [
  {
    year: '2022',
    vieAndSubs: 33_595_051,
    otherSubs: -1_404_364,
    hangzhouWeimi: 47_567,
    pddHoldings: 31_538_062,
    eliminations: -32_238_254,
    consolidated: 31_538_062,
  },
  {
    year: '2023',
    vieAndSubs: 23_398_906,
    otherSubs: 36_649_892,
    hangzhouWeimi: 64_191,
    pddHoldings: 60_026_544,
    eliminations: -60_112_989,
    consolidated: 60_026_544,
  },
  {
    year: '2024',
    vieAndSubs: 22_921_391,
    otherSubs: 89_405_675,
    hangzhouWeimi: 154_636,
    pddHoldings: 112_434_512,
    eliminations: -112_481_702,
    consolidated: 112_434_512,
  },
]

// ═══════════════════════════════════════════
// 回购计划
// ═══════════════════════════════════════════
// 注：20-F p.132 "Purchases of Equity Securities by the Issuer" 标注 "Not applicable"
// 公司至今未派发现金股息，也未在年报中披露股票回购执行数据
export const dividendPolicy = {
  declared: false,
  note: '公司不预期在可预见未来派发现金股利，计划将大部分可用资金和未来收益用于业务运营和扩张',
  page: '20-F, p.63（风险因素）及 p.14（Cash and Asset Flows）',
}

// ═══════════════════════════════════════════
// VIE 架构
// ═══════════════════════════════════════════
export const vieStructure = {
  page: '20-F, pp.90-93',
  // 严格按照 20-F p.90 架构图
  // group: 'left' = 拼多多侧（HK Walnut→WFOEs→VIE）, 'center' = Radiance Sea侧, 'right' = Temu侧
  rows: [
    // Row 0: 上市主体
    {
      id: 'pdd',
      name: 'PDD Holdings Inc.',
      jurisdiction: '开曼群岛',
      type: 'holding' as const,
    },
    // Row 1: 三家直接子公司
    {
      id: 'hk-walnut',
      name: 'HongKong Walnut Street Limited (3)',
      jurisdiction: '香港',
      type: 'subsidiary' as const,
      ownership: '100%',
      parentId: 'pdd',
      tag: '拼多多',
    },
    {
      id: 'radiance-sea',
      name: 'Radiance Sea Hong Kong Limited',
      jurisdiction: '香港',
      type: 'subsidiary' as const,
      ownership: '100% (2)',
      parentId: 'pdd',
    },
    {
      id: 'elementary',
      name: 'Elementary Innovation Pte. Ltd. (4)',
      jurisdiction: '新加坡',
      type: 'subsidiary' as const,
      ownership: '100% (2)',
      parentId: 'pdd',
      tag: 'Temu',
    },
    // Row 2: 二级子公司
    {
      id: 'shanghai-yucan',
      name: 'Shanghai Yucan Information Technology Co., Ltd',
      jurisdiction: '中国大陆',
      type: 'subsidiary' as const,
      ownership: '100%',
      parentId: 'radiance-sea',
    },
    {
      id: 'whaleco-ie',
      name: 'Whaleco Technology Limited (4)',
      jurisdiction: '爱尔兰',
      type: 'subsidiary' as const,
      ownership: '100%',
      parentId: 'elementary',
      tag: 'Temu',
    },
    // Row 3: WFOEs（由 HK Walnut + Shanghai Yucan 共同持有）+ Whaleco US
    {
      id: 'hangzhou-weimi',
      name: 'Hangzhou Weimi Network Technology Co., Ltd.',
      jurisdiction: '中国大陆',
      type: 'wfoe' as const,
      ownership: '100%',
      parentId: 'hk-walnut',
      note: 'VIE 合同控制方',
    },
    {
      id: 'walnut-shanghai',
      name: 'Walnut Street (Shanghai) Information Technology Co., Ltd.',
      jurisdiction: '中国大陆',
      type: 'wfoe' as const,
      ownership: '100%',
      parentId: 'hk-walnut',
    },
    {
      id: 'xinzhijiang',
      name: 'Shenzhen Qianhai Xinzhijiang Information Technology Co., Ltd.',
      jurisdiction: '中国大陆',
      type: 'wfoe' as const,
      ownership: '100%',
      parentId: 'hk-walnut',
    },
    {
      id: 'whaleco-us',
      name: 'Whaleco Inc. (4)',
      jurisdiction: '美国（特拉华州）',
      type: 'subsidiary' as const,
      ownership: '100%',
      parentId: 'whaleco-ie',
      tag: 'Temu',
    },
    // Row 4: VIE（虚线连接）
    {
      id: 'hangzhou-aimi',
      name: 'Hangzhou Aimi Network Technology Co., Ltd. (1)',
      jurisdiction: '中国大陆',
      type: 'vie' as const,
      parentId: 'hangzhou-weimi',
      connectionType: 'dashed' as const,
      note: '陈磊持股86.6%，赵佳臻持股13.4%',
    },
    // Row 5: VIE 子公司
    {
      id: 'shanghai-xunmeng',
      name: 'Shanghai Xunmeng Information Technology Co., Ltd. (3)',
      jurisdiction: '中国大陆',
      type: 'vie-sub' as const,
      ownership: '100%',
      parentId: 'hangzhou-aimi',
      tag: '拼多多',
    },
  ],
  footnotes: [
    '(1) 陈磊和赵佳臻分别持有杭州埃米86.6%和13.4%的股权，均为公司员工。通过系列合同安排，公司能够(i)指导杭州埃米及其子公司的活动；(ii)获得其几乎全部经济利益；(iii)在中国法律允许时独家购买其全部或部分股权和资产。',
    '(2) 通过中间控股实体持有。',
    '(3) 该等实体为拼多多平台用户提供服务。',
    '(4) 该等实体为Temu平台用户提供服务。',
  ],
  contracts: [
    {
      name: '股东投票权委托协议',
      nameEn: 'Shareholders\' Voting Rights Proxy Agreement',
      date: '2025-01-03（修订重述）',
      parties: 'Hangzhou Weimi ↔ Hangzhou Aimi 股东',
      purpose: '控制权',
      desc: 'VIE 股东不可撤销地授权 WFOE 行使全部股东权利，包括投票、提名董事高管、转让股权等',
    },
    {
      name: '股权质押协议',
      nameEn: 'Equity Pledge Agreement',
      date: '2025-01-03（修订重述）',
      parties: 'Hangzhou Weimi ↔ Hangzhou Aimi 股东',
      purpose: '控制权',
      desc: '股东将 VIE 全部股权质押给 WFOE 以担保合同义务；已在市场监管总局完成质押登记',
    },
    {
      name: '独家咨询与服务协议',
      nameEn: 'Exclusive Consulting and Services Agreement',
      date: '2015-06-05',
      parties: 'Hangzhou Weimi ↔ Hangzhou Aimi',
      purpose: '经济利益',
      desc: 'WFOE 独家提供技术、运营、管理咨询服务；服务费金额由 WFOE 确定；知识产权归 WFOE 所有；十年期自动续期',
    },
    {
      name: '独家期权协议',
      nameEn: 'Exclusive Option Agreement',
      date: '2025-01-03（修订重述）',
      parties: 'Hangzhou Weimi ↔ Hangzhou Aimi 及股东',
      purpose: '购买期权',
      desc: 'WFOE 拥有独家权利以中国法律允许的最低价格购买 VIE 全部股权和资产',
    },
    {
      name: '配偶同意书',
      nameEn: 'Spousal Consent Letters',
      date: '—',
      parties: 'VIE 股东配偶',
      purpose: '控制权',
      desc: '股东配偶不可撤销地同意不对 VIE 股权主张任何权利，并同意受合同安排约束',
    },
  ],
  legalOpinion: {
    firm: '金杜律师事务所（King & Wood Mallesons）',
    conclusion: '合同安排合法、有效、有约束力、可执行',
    caveat: '合同安排整体尚未在任何中国法院经受考验；中国法律的解释和适用存在不确定性',
  },
}

// ═══════════════════════════════════════════
// 税务结构
// ═══════════════════════════════════════════
export const taxStructure = {
  page: '20-F, pp.95-96, F-34~F-35',
  jurisdictions: [
    {
      name: '开曼群岛',
      entity: 'PDD Holdings Inc.',
      taxRate: '0%',
      note: '无所得税、无资本利得税、无遗产税、无预扣税、无外汇管制',
    },
    {
      name: '香港',
      entity: '香港子公司',
      taxRate: '16.5%',
      note: '利得税16.5%；海外收入可豁免；向境外分红无预扣税',
    },
    {
      name: '中国大陆',
      entity: 'WFOE 及 VIE',
      taxRate: '25%（法定）/ 15%（优惠）',
      note: '法定企业所得税率25%；高新技术企业享受15%优惠税率',
    },
  ],
  preferentialRates: [
    { entity: 'Shanghai Xunmeng（VIE 子公司）', rate: '15%', period: '2018-2026', reason: '高新技术企业（HNTE）' },
    { entity: 'Walnut Shanghai（WFOE）', rate: '15%', period: '2021-2026', reason: '高新技术企业（HNTE）' },
    { entity: '深圳前海新智江（Xinzhijiang）', rate: '15%', period: '2014-2025', reason: '前海深港合作区鼓励类产业' },
  ],
  withholdingTax: {
    standard: '10%',
    hkTreaty: '5%',
    note: '中国大陆子公司向非居民企业（含香港母公司）分红适用10%预扣税；满足内地-香港双重征税安排条件可降至5%',
  },
  effectiveTaxRate: [
    { year: 2022, statutory: 25.0, effective: 13.0 },
    { year: 2023, statutory: 25.0, effective: 16.5 },
    { year: 2024, statutory: 25.0, effective: 15.3 },
  ],
  profitByGeo: [
    { year: 2022, prc: 44_165_930, nonPrc: -7_902_201, total: 36_263_729 },
    { year: 2023, prc: 73_371_990, nonPrc: -1_495_542, total: 71_876_448 },
    { year: 2024, prc: 126_326_271, nonPrc: 6_375_022, total: 132_701_293 },
  ],
  incomeTax: [
    { year: 2022, current: 5_754_253, deferred: -1_028_586, total: 4_725_667 },
    { year: 2023, current: 11_048_804, deferred: 801_100, total: 11_849_904 },
    { year: 2024, current: 20_044_605, deferred: 222_176, total: 20_266_781 },
  ],
  cashRestrictions: [
    '中国子公司仅可从按中国会计准则确定的累计利润中分配股利',
    '须将税后利润的至少10%计提法定公积金，直至达到注册资本的50%；法定公积金不可分配',
    '收入主要以人民币产生，人民币不可自由兑换为外币，受外汇管理局限制',
    '跨境交易须经外汇管理局登记或批准',
    '境外母公司对中国子公司贷款须经政府批准或登记，且有规模限制',
    '外商投资企业资本金不得用于经营范围外的用途、证券投资、非关联方贷款或非自用不动产',
  ],
  undistributedEarnings: {
    amount: 102_894_911,
    amountUsd: 14_096_545,
    note: '集团计划将大部分未分配利润无限期再投资于业务',
  },
}

// ═══════════════════════════════════════════
// 员工与股权激励
// ═══════════════════════════════════════════
export const employeeData = {
  page: '20-F, pp.108-109, F-31~F-33',
  headcount: [
    { year: 2022, total: 12_992 },
    { year: 2023, total: 17_403 },
    { year: 2024, total: 23_465 },
  ],
  byFunction: [
    { function: '销售、营销与履约', headcount: 11_206 },
    { function: '产品开发', headcount: 8_980 },
    { function: '平台运营', headcount: 1_278 },
    { function: '管理与行政', headcount: 2_001 },
  ],
  sbcExpense: [
    {
      year: 2022, total: 7_718_365,
      costOfRevenue: 33_788, salesMarketing: 2_158_676, generalAdmin: 3_004_327, researchDev: 2_521_574,
    },
    {
      year: 2023, total: 7_078_794,
      costOfRevenue: 132_470, salesMarketing: 2_354_097, generalAdmin: 2_289_272, researchDev: 2_302_955,
    },
    {
      year: 2024, total: 9_883_564,
      costOfRevenue: 412_721, salesMarketing: 2_216_792, generalAdmin: 4_742_816, researchDev: 2_511_235,
    },
  ],
  plans: [
    {
      name: '2015 Plan',
      type: '期权',
      maxShares: 581_972_860,
      vesting: '4年服务期（每年25%）+ 3年锁定期 = 7年隐含归属期',
      exercisePrice: 'US$0.0065（名义价格）',
      term: '最长20年',
    },
    {
      name: '2018 Plan（2022年11月修订）',
      type: '期权 + RSU',
      maxShares: 363_130_400,
      annualIncrease: '上年末总股本的3.0%（2022年从1.0%上调）',
      vesting: '期权：同2015 Plan；RSU：4年（25%/年或50%+25%+25%）',
      exercisePrice: 'US$0.0065（期权），不适用（RSU）',
      term: '最长20年（期权）',
    },
  ],
  outstandingAwards: {
    options: {
      outstanding: 390_422_524,
      exercisable: 291_135_489,
      weightedAvgFairValue: 11.4851,
      aggregateIntrinsicValue: 9_464_232,
      remainingTerm: 14.93,
    },
    rsus: {
      outstanding: 67_741_348,
      weightedAvgFairValue: 21.173,
    },
    unrecognizedSbc: {
      options: 18_280_958,
      rsus: 4_776_107,
      total: 23_057_065,
      totalUsd: 3_158_805,
      weightedAvgPeriodOptions: 2.39,
      weightedAvgPeriodRsus: 2.11,
    },
  },
}

// ═══════════════════════════════════════════
// 关联方交易
// ═══════════════════════════════════════════
export const relatedPartyTransactions = {
  page: '20-F, pp.115-116, F-36',
  parties: [
    {
      name: '腾讯集团（Tencent Group）',
      relationship: '公司股东',
      nature: '支付处理、广告、云服务',
    },
    {
      name: '宁波合信股权投资合伙企业（Ningbo Hexin）',
      relationship: '由公司高管控制的实体',
      nature: '贷款',
    },
    {
      name: '上海付费通信息服务有限公司及关联方（Fufeitong Group）',
      relationship: '由公司高管控制的实体',
      nature: '支付处理服务',
    },
  ],
  // 向关联方采购的服务（千元RMB）
  servicesReceived: [
    { party: '腾讯集团', y2022: 7_061_132, y2023: 7_182_496, y2024: 6_772_163 },
    { party: '付费通集团', y2022: 653_972, y2023: 839_985, y2024: 902_266 },
  ],
  // 向关联方提供的服务（千元RMB）
  servicesProvided: [
    { party: '付费通集团', y2022: 10_765, y2023: 4_272, y2024: 0 },
  ],
  // 年末应收关联方（千元RMB）
  dueFrom: [
    { party: '腾讯集团', y2023: 3_516_220, y2024: 3_427_778, note: '主要为腾讯支付平台的应收款' },
    { party: '宁波合信', y2023: 710_632, y2024: 710_632, note: '无息贷款，由陈磊和郑振威控制，用于收购付费通80.52%股权' },
    { party: '付费通集团', y2023: 3_201_218, y2024: 3_430_770, note: '主要为付费通支付平台的应收款' },
  ],
  // 年末应付关联方（千元RMB）
  dueTo: [
    { party: '腾讯集团', y2023: 1_112_583, y2024: 669_635 },
    { party: '付费通集团', y2023: 126_193, y2024: 132_224 },
  ],
}
