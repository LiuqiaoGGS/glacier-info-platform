/* 2020 全球冰川灾害事件数据集（2026-11-29 按 A–H 八分区规则检索补录）
 * 说明：与 glacier_hazards_2023/2024/2025/2026.js 同字段格式，按网页端年份选择切换。
 *   同一事件的多家报道已合并，以官方机构 / 通讯社 / 同行评议论文为准。
 * heat（热度）依据检索中独立报道来源数量分档：
 *   1: 1 条  2: 2-3 条  3: 4-6 条  4: 7-12 条  5: >12 条
 * 坐标为地点近似定位或未在权威源直接给出的区域中心，均已在 coordNote 说明。
 */
window.GLACIER_EVENTS_2020 = {
  year: 2020,
  generatedAt: "2026-11-29",
  scope: "2020-01-01 至 2020-12-31 全球冰川/冰岩/冰湖/雪崩相关灾害事件（2026-12-31 起纳入重大雪崩）",
  methodology: "按全球主要冰川作用山区 A–H 八分区独立检索（after:2020-01-01 before:2021-01-01），每组至少 1 次，通用词仅作补充；对命中事件逐条核验权威来源、坐标、伤亡与机制，同一事件多家报道合并。排除非冰川相关洪水、仅预警未溃决事件、论文发表于 2020 但事件发生在早年的复盘（如 2014 年 Ladakh Gya GLOF）。2026-12-31 按统一放宽口径回溯补录重大雪崩（死亡 ≥3 人，或死亡 ≥1 且涉及集体营地/军事单位/标志性高山事故、重大设施损毁），按「地点+日期+机制」与冰川型事件统一去重；同轮多村/多峰按独立点位与伤亡分别计数，伤亡取权威最终口径并保留早期确认数演进；不穷举散发的单人滑雪/徒步事故。与 2021/2023/2024/2025/2026 数据集分库存放，网页端按年份切换。",
  events: [
    {
      id: "PE-SALKANTAY-20200223",
      date: "2020-02-23",
      dateText: "2020-02-23（秘鲁 Vilcabamba 山脉，论文复盘确定日期）",
      name: "秘鲁 Salkantaycocha 冰岩崩入湖—冰湖溃决洪水",
      place: "秘鲁库斯科大区 Cordillera Vilcabamba 山脉 Nevado Salkantay 西南坡，冰碛湖 Lake Salkantaycocha（Humantay 河源），下游山谷村庄",
      country: "秘鲁",
      lat: -13.32, lng: -72.53,
      coordNote: "取 Nevado Salkantay 峰与 Salkantaycocha 湖区域近似坐标（峰顶约 -13.32, -72.53）；论文未直接给出湖泊精确经纬度",
      type: "冰岩崩入湖 → 位移涌浪 → 漫顶冲蚀冰碛坝 → 冰湖溃决洪水（GLOF）",
      category: "glof",
      process: "2020 年 2 月 23 日，Nevado Salkantay 西南坡一处约 100–200 万 m³ 的滑坡演化为岩冰崩，前缘坠入冰碛坝湖 Salkantaycocha，激起约 27 m 高的位移涌浪并漫顶、冲蚀坝体下游面，形成远距离溃决洪水。EGU/NHESS 论文用 r.avaflow 两相流模型重建：坝前洪峰流量接近 10,000 m³/s，但因坝体高差约 40 m，实际下泄仅约 5.7 万 m³（不足湖容 10%），入湖崩积物约 130 万 m³ 反而使湖水位抬升 10–15 m。气象数据分析提示降雨与冻融可能是滑坡诱因。",
      impact: "溃决洪水沿下游峡谷传播并造成人员死亡与失踪（论文记载 fatalities and people missing，未见统一权威死亡数字）；该事件被作为气候变暖背景下冰岩崩触发 GLOF 的典型案例反复研究。",
      volumeM3: 57000,
      deaths: null,
      sourceCount: 4,
      heat: 3,
      authority: "EGU General Assembly 2021（Vilca 等，DOI 10.5194/egusphere-egu21-13584）、NHESS/Landslides 论文、秘鲁 INAIGEM、格拉茨大学、苏黎世大学",
      dedupNote: "与 2023-02 秘鲁 Lake Rasac GLOF（PE-RASAC-20230200）、2025-04 Huaraz 事件均为不同山脉与年份；论文发表于 2021–2022 但事件实发于 2020-02-23，按事件日期归入本库。死亡人数论文仅定性记载，未擅自填写具体数字。",
      sources: [
        {name: "EGU：Reconstruction of the 2020 Salkantay GLOF process chain（DOI 10.5194/egusphere-egu21-13584）", url: "https://doi.org/10.5194/egusphere-egu21-13584"},
        {name: "论文：The 2020 glacial lake outburst flood process chain at Lake Salkantaycocha", url: "https://www.bohrium.com/en/paper-details/the-2020-glacial-lake-outburst-flood-process-chain-at-lake-salkantaycocha-cordillera-vilcabamba-peru/812476183747756032-65"}
      ]
    },
    {
      id: "PK-HASSANABAD-20200529",
      date: "2020-05-29",
      dateText: "2020-05-29（巴基斯坦气象局 PMD 记录，Hassanabad 同一溃决点）",
      name: "巴基斯坦 Shishper 冰川 Hassanabad 冰湖溃决洪水",
      place: "巴基斯坦吉尔吉特-巴尔蒂斯坦 Hunza 县 Hassanabad Nullah，Shishper 冰川下游及喀喇昆仑公路沿线",
      country: "巴基斯坦",
      lat: 36.02, lng: 74.42,
      coordNote: "沿用本平台 2023/2025 库 Hassanabad 同一 site 的近似定位（36.02, 74.42）",
      type: "冰川融水排水阻塞溃决 → 冰湖溃决洪水（GLOF）",
      category: "glof",
      process: "2020 年 5 月 29 日，Shishper 冰川融水排水系统再次发生溃决，约 3,000–4,000 cusecs（立方英尺/秒）的洪水冲过 Hassanabad Nullah。巴基斯坦气象局（PMD）官员指出，该冰川自 2019 年 6 月 23 日首次记录溃决（约 5,000 cusecs）以来连年复发，是本区最典型的重复性 GLOF 点位。",
      impact: "洪水影响 Hassanabad 村与喀喇昆仑公路沿线农田、道路；无确认死亡报告。2023 年 10 月与 2025 年 8 月同地点再次溃决（后者致 7 人死亡），逐年各自独立记录。",
      volumeM3: null,
      deaths: 0,
      sourceCount: 2,
      heat: 2,
      authority: "巴基斯坦气象局（PMD）、The News International、吉尔吉特-巴尔蒂斯坦灾害管理局（GBDMA）",
      dedupNote: "与 2019-06-23、2023-10-01（PK-SHISHPER-20231000）、2025-08-10（PK-HASSANABAD-20250810）为同一 site 不同年份的重复溃决，各库保持独立点位、不得合并。",
      sources: [
        {name: "The News International：Over 30 GLOF incidents reported in northern Pakistan（PMD 引用历年 Shishper 数据）", url: "https://www.thenews.com.pk/latest/984708"},
        {name: "Pakistan PMD：Glacial lake outburst flood advisories", url: "https://www.pmd.gov.pk/"}
      ]
    },
    {
      id: "CN-JINWUCUO-20200626",
      date: "2020-06-26",
      dateText: "2020-06-26（西藏自治区水利厅联合调查组现场认定；中科院遥感组记为 6-25 溃决、6-26 洪峰抵尼屋乡）",
      name: "中国西藏嘉黎县金乌措（吉翁措）冰湖溃决—尼都藏布洪水",
      place: "中国西藏自治区那曲市嘉黎县尼屋乡，尼都藏布上游依噶村附近右岸金乌措冰碛湖，洪水沿尼都藏布—易贡藏布—帕隆藏布下泄",
      country: "中国",
      lat: 30.85, lng: 93.33,
      coordNote: "取嘉黎县尼屋乡尼都藏布上游区域中心近似坐标（约 30.85, 93.33）；官方通报未给出冰湖精确经纬度，误差可能数公里",
      type: "冰川冰崩入湖 → 涌浪 → 冰碛湖溃决 → 干流洪水灾害",
      category: "glof",
      process: "受持续升温与强降雨影响，2020 年 6 月 26 日嘉黎县尼屋乡金乌措冰湖上游冰川发生冰崩冲入湖内，激起涌浪致使冰碛湖溃决（中科院遥感判读 6 月 21 日已有大量冰雪岩崩体入湖，6 月 25 日溃决）。溃决洪水沿尼都藏布下泄，27 日洪峰汇入易贡藏布、帕隆藏布。西藏自治区水利厅等部门组成 12 人联合调查组徒步 200 余公里现场核查确认成因；该湖 2013 年曾溃决一次，本次溃决前库容约 170 万 m³（中科院评估溃决库容近 700 万 m³，口径不同），溃决后湖水基本排空。",
      impact: "淹没或冲毁农田 382.43 亩，尼屋乡政府通往 14 村的约 43.9 km 道路基本被冲毁，6 座钢架桥、1 座吊桥、1 座水泥盖板涵及多处简易民房、人畜桥梁被毁，总投资 840 万元的依噶景区在建项目全部被淹；已建防洪堤发挥了重要防御作用，灾害未造成人员伤亡。",
      volumeM3: 1700000,
      deaths: 0,
      sourceCount: 5,
      heat: 3,
      authority: "西藏自治区水利厅联合调查组、中国科学院西北生态环境资源研究院/玉龙雪山站、中国日报、澎湃新闻",
      dedupNote: "与 2025 年吉隆 7·8、2026 年吉隆 8·26 泥石流、2021 年色东普沟冰崩堵江均为不同地点事件；与 2013 年同一湖泊的上一次溃决分开，本库只记 2020 年事件。",
      sources: [
        {name: "西藏自治区水利厅：嘉黎县金乌措冰湖溃决洪水联合调查（2020-07-10）", url: "https://slt.xizang.gov.cn/slxw/slyw/202007/t20200710_224269.html"},
        {name: "中国日报：中科院专家预警青藏高原冰湖溃决风险（2020-09）", url: "https://tech.chinadaily.com.cn/a/202009/01/WS5f4dd8eca3100849784226cd.html"},
        {name: "澎湃新闻：徒步 200 余公里查清金乌措冰湖溃决真相", url: "https://thepaper.cn/newsDetail_forward_8604449"}
      ]
    },
    {
      id: "US-JUNEAU-20200801",
      date: "2020-08-01",
      dateText: "2020-07-30 冰下排水开始；08-01 凌晨 Mendenhall 湖出现 11.53 ft 峰值（历史第三高）",
      name: "美国阿拉斯加朱诺 Suicide Basin 冰坝湖溃决洪水（历史第三高水位）",
      place: "美国阿拉斯加朱诺 Mendenhall 冰川 Suicide Basin 冰坝湖 / Mendenhall 湖与 Mendenhall 河，Auke Bay 水位站",
      country: "美国",
      lat: 58.42, lng: -134.42,
      coordNote: "Suicide Basin 冰坝湖与 Mendenhall 湖近似位置（与本平台 2023/2024/2025/2026 库同一 site）",
      type: "冰坝湖（jökulhlaup）漫顶后冰下排水 → 洪水",
      category: "jokulhlaup",
      process: "2020 年 7 月 30 日，Suicide Basin 冰坝湖在漫顶 5–6 天后开始沿 Mendenhall 冰川冰下通道排水，Mendenhall 湖水位上涨近 6 ft，于 8 月 1 日凌晨达到 11.53 ft 峰值，为有记录以来第三高（仅次于 2016 年的 12 ft）。8 月全月持续排水叠加强降雨又造成数次后续洪水，淹没 Mendenhall 河沿岸道路与居民院落，Mendenhall 湖营地一度关闭。",
      impact: "沿岸道路、住宅院落与营地受淹，无人员伤亡；作为 Suicide Basin 自 2011 年以来连年溃决序列中的高水位年份，被阿拉斯加气候适应科学中心（AK CASC）与 USGS 作为重点研究事件。",
      volumeM3: null,
      deaths: 0,
      sourceCount: 3,
      heat: 2,
      authority: "阿拉斯加气候适应科学中心（AK CASC）、阿拉斯加大学东南分校（UAS）、美国国家气象局（NWS Alaska）、USGS、朱诺市-自治市",
      dedupNote: "与 2023-08-04、2024-08-06、2025-08-13、2026 年朱诺事件为同一 site 不同年份的独立点位，逐年各自记录，不得合并。",
      sources: [
        {name: "AK CASC：2020 Suicide Basin 冰湖溃决研究视频与监测（2020-08-19）", url: "https://akcasc.org/2020/08/19/watch-how-researchers-study-glacial-lake-outburst-floods-in-juneau/"},
        {name: "AK CASC：Hidden Water — Suicide Basin 溃决故事地图（2020-09）", url: "https://akcasc.org/2020/09/03/hidden-waters-view-the-suicide-basin-story-map"},
        {name: "Juneau Glacial Flood Dashboard：历史洪水事件表", url: "https://www.juneauflood.com/#/flood-events"}
      ]
    },
    {
      id: "CL-LAGREVE-20200400",
      date: "2020-04-01",
      dateText: "2020 年 4 月（卫星测高与光学影像确定月份，具体日期未见通报，以月初占位）",
      name: "智利巴塔哥尼亚 Lago Greve 冰川前缘湖快速排水（卫星时代最大规模之一）",
      place: "智利巴塔哥尼亚南部冰原西缘 Lago Greve 冰川前缘湖，邻近圣拉斐尔冰川与冰川湾国家公园",
      country: "智利",
      lat: -50.5, lng: -73.7,
      coordNote: "取智利巴塔哥尼亚南部冰原 Lago Greve 区域中心近似坐标（约 -50.5, -73.7）；论文以卫星测高为主，未给出项目所需精确点位",
      type: "冰川前缘湖快速排水（proglacial lake drainage）",
      category: "glof",
      process: "2020 年 4 月，智利巴塔哥尼亚的大型冰川前缘湖 Lago Greve 发生快速排水。Hata、Sugiyama、Heki 在 Nature《Communications Earth & Environment》（2022）用卫星测高与光学影像重建：本次排水释放水量约 3.7 ± 0.2 km³，是卫星观测时代规模最大的冰湖排水事件之一。事件位于人迹罕至的冰原边缘，主要通过卫星手段发现与研究。",
      impact: "地处偏远无人区，未见人员伤亡与基础设施损失报告；科学意义重大，为评估冰湖排水对冰原物质平衡与下游冰川湾水文的影响提供了关键案例。",
      volumeM3: 3700000000,
      deaths: 0,
      sourceCount: 2,
      heat: 2,
      authority: "Communications Earth & Environment（Nature Portfolio，Hata 等 2022，DOI 10.1038/s43247-022-00531-5）、北海道大学",
      dedupNote: "属冰川前缘湖排水（非典型冰碛坝溃决），与秘鲁/喜马拉雅冰碛湖 GLOF 机制不同，保留在本库以覆盖南美巴塔哥尼亚分区；论文发表于 2022 年但事件实发于 2020-04，按事件日期归入本库。",
      sources: [
        {name: "Communications Earth & Environment：Abrupt drainage of Lago Greve observed by satellite in 2020（DOI 10.1038/s43247-022-00531-5）", url: "https://doi.org/10.1038/s43247-022-00531-5"},
        {name: "AGRI064：Lago Greve 2020 排水论文著录", url: "https://agris.fao.org/search/en/providers/122436/records/6970df7fbd789e57df2d9bf0"}
      ]
    },
    {
      id: "PK-NEELUM-20200114",
      date: "2020-01-14",
      dateText: "2020-01-14 至 01-16（巴控克什米尔，持续救援至 01-17）",
      name: "巴控克什米尔 Neelum Valley 1·14 系列雪崩",
      place: "巴基斯坦控制的克什米尔 Neelum Valley（尼勒姆谷）多个村庄，及邻近 Gilgit-Baltistan 路段",
      country: "巴基斯坦",
      lat: 34.65,
      lng: 74.65,
      coordNote: "Neelum Valley 近似中心（Muzaffarabad 东北），多村连续雪崩，误差可能数十公里",
      type: "持续降雨与强降雪致积雪失稳 → 多村连续雪崩",
      category: "snow_avalanche",
      process: "2020 年 1 月 13—14 日，巴控克什米尔经历持续降雨与暴雪，雨水下渗削弱雪层强度，在 Neelum Valley 触发多起雪崩掩埋民房；巴军连续三天出动直升机搜救，Rescue 1122 与 NDMA 协同。1 月 15 日另在 Gilgit-Baltistan 有 5 名陆军工程兵在执行清障救援时遭雪崩殉职。",
      impact: "Neelum Valley 死亡 73 人、全区雪崩死亡 76 死 53 伤（新华社 1-15/17 最终口径；Wikipedia ≥74 死、路透 1-16 报 77 死、ABC 引 NDMA 全国雨雪滑坡 100 死）；84 栋房屋全毁、94 栋部分损毁、17 间商铺被毁，约 19 名同一家族成员遇难。",
      volumeM3: null,
      deaths: 76,
      sourceCount: 6,
      heat: 4,
      authority: "巴控克什米尔灾害管理局、巴基斯坦 NDMA、新华社、路透社、Wikipedia（2020 Neelum Valley avalanche）",
      dedupNote: "与同轮 1-14 印控克什米尔北部雪崩（另立 IN-KASHMIR-20200114）为不同行政区域与独立伤亡统计，按 2026 年同轮多村分别计点原则分列；与 2017 Gurez 雪崩相隔三年。",
      sources: [
        {name: "新华网英文：Death toll in Pakistan-controlled Kashmir's avalanches rises to 76（2020-01-15）", url: "https://www.xinhuanet.com/english/2020-01/15/c_138707614.htm"},
        {name: "新华网英文：76 killed, 53 injured as avalanches hit Pakistan-controlled Kashmir（2020-01-17）", url: "https://www.xinhuanet.com/english/2020-01/17/c_138712307.htm"},
        {name: "Reuters：Rescuers hunt for survivors as Pakistan landslide death toll rises（2020-01-16）", url: "https://www.reuters.com/article/uk-pakistan-disaster-idUKKBN1ZF22E"},
        {name: "Wikipedia：2020 Neelum Valley avalanche（≥74 死、84 房全毁）", url: "https://en.wikipedia.org/wiki/2020_Neelum_Valley_avalanche"}
      ]
    },
    {
      id: "IN-KASHMIR-20200114",
      date: "2020-01-14",
      dateText: "2020-01-13 至 01-14（印控克什米尔北部）",
      name: "印控克什米尔北部 1·14 系列雪崩",
      place: "印度控制的克什米尔北部高海拔山区（近印巴控制线）",
      country: "印度",
      lat: 34.55,
      lng: 74.35,
      coordNote: "印控克什米尔北部山区近似中心，公开报道未给出精确雪崩点位",
      type: "强降雪触发多点雪崩",
      category: "snow_avalanche",
      process: "2020 年 1 月 13—14 日，与巴控克什米尔 Neelum Valley 同一轮雨雪天气系统亦在印控克什米尔北部触发多次雪崩，造成军民伤亡。",
      impact: "至少 10 人死亡（其中 5 名士兵；百度百科/路透/Dunya News 口径）。",
      volumeM3: null,
      deaths: 10,
      sourceCount: 2,
      heat: 2,
      authority: "路透社、百度百科「1·14克什米尔雪崩」、抖音百科",
      dedupNote: "与同日 PK-NEELUM-20200114 为控制线两侧的独立事件与独立统计，分别计点；不合并入巴控侧伤亡。",
      sources: [
        {name: "百度百科：1·14克什米尔雪崩（印控克什米尔至少10人遇难，含5名士兵）", url: "https://baike.baidu.com/item/1%E2%97%B614%E5%85%8B%E4%BB%80%E7%B1%B3%E5%B0%94%E9%9B%AA%E5%B4%A9/24269490"},
        {name: "China Daily：61 killed, scores trapped as avalanches hit Pakistan-controlled Kashmir（2020-01-14，含印控侧 10 死）", url: "https://www.chinadaily.com.cn/a/202001/14/WS5e1d8a1aa310128217270faf.html"}
      ]
    },
    {
      id: "TR-VAN-20200204",
      date: "2020-02-04",
      dateText: "2020-02-04 傍晚至 02-05 正午（土耳其东部凡省）",
      name: "土耳其凡省 Bahçesaray 两次雪崩（第二次掩埋救援队）",
      place: "土耳其东部凡省 Bahçesaray 区山口（İhtiyar Şahap 山脉），38°07′43″N, 42°48′27″E",
      country: "土耳其",
      lat: 38.129,
      lng: 42.808,
      coordNote: "Wikipedia 给出的 Bahçesaray 雪崩坐标 38.12861, 42.80750",
      type: "强降雪山口雪崩 → 二次雪崩掩埋救援队伍",
      category: "snow_avalanche",
      process: "2020 年 2 月 4 日傍晚，凡省 Bahçesaray 山口雪崩掩埋除雪车与小型客车（5 死）；AFAD/UMKE 与宪兵共约 425 人展开救援期间，2 月 5 日正午第二次雪崩冲击现场并掀翻救援车辆，导致大量救援人员殉职。此后以受控爆破降低再次雪崩风险。",
      impact: "两次雪崩合计 41 人死亡（2-4 为 5 死、2-5 为 36 死）、84 人受伤（6 人重伤），含 23 名宪兵、9 名村卫队与 2 名消防员；为土耳其现代最致命雪崩之一。",
      volumeM3: null,
      deaths: 41,
      sourceCount: 2,
      heat: 2,
      authority: "土耳其灾害与应急管理署（AFAD）、凡省省政府、Wikipedia（2020 Van avalanches）",
      dedupNote: "非冰川机制但属重大积雪型雪崩，按统一放宽口径纳入；与 2020 年其他雪崩事件地点不同。",
      sources: [
        {name: "Wikipedia：2020 Van avalanches（4–5 Feb，41 死、84 伤，含二次雪崩掩埋救援队）", url: "https://en.wikipedia.org/wiki/2020_Van_avalanches"},
        {name: "中文维基百科：2020年2月（2月4日土耳其东部凡省雪崩41死）", url: "https://zh.wikipedia.org/wiki/2020%E5%B9%B42%E6%9C%88"}
      ]
    },
    {
      id: "AT-DACHSTEIN-20200308",
      date: "2020-03-08",
      dateText: "2020-03-08 09:15—09:30（奥地利当地时间）",
      name: "奥地利 Dachstein 山捷克雪鞋徒步团雪崩",
      place: "奥地利上奥地利州 Dachstein 山 Seethalerhütte 附近（近 Hallstatt），海拔约 2,800 m",
      country: "奥地利",
      lat: 47.475,
      lng: 13.9,
      coordNote: "Dachstein / Seethalerhütte 近似坐标 47°28′N, 13°54′E",
      type: "雪板雪崩掩埋雪鞋徒步团",
      category: "snow_avalanche",
      process: "2020 年 3 月 8 日上午，一支 5 人捷克雪鞋徒步团在 Dachstein 山约 2,800 m 处遭遇整片坡面下滑的雪崩。目击者用雪崩信标定位，山地救援出动了 6 架直升机与 2 只搜救犬，约两小时后定位全部 5 人，但复苏无效。同日大格洛克纳山另有 1 名奥地利警察在 alpine 培训中遭雪崩身亡。",
      impact: "5 名捷克公民（3 女 2 男，27–46 岁）全部遇难；同日奥地利全国雪崩死亡 6 人。",
      volumeM3: null,
      deaths: 5,
      sourceCount: 4,
      heat: 3,
      authority: "上奥地利州警方、新华社、AFP/Daily Sabah、Volksstimme（dpa）",
      dedupNote: "与 2020 年其他入库事件地点不同；同日 Großglockner 单独 1 死事故不另列点位，在 impact 中说明。",
      sources: [
        {name: "新华网英文：Five killed in avalanche in Austria（2020-03-08）", url: "https://www.xinhuanet.com/english/2020-03/08/c_138855785.htm"},
        {name: "Daily Sabah / AFP：Avalanche kills 5 in Austria: police（2020-03-08）", url: "https://www.dailysabah.com/world/europe/avalanche-kills-5-in-austria-police"},
        {name: "Volksstimme / dpa：Sechs Menschen sterben nach Lawinenabgängen in Österreich（2020-03-08）", url: "https://www.volksstimme.de/panorama/sechs-menschen-sterben-nach-lawinenabgangen-in-osterreich-1038046"}
      ]
    }
  ]
};
