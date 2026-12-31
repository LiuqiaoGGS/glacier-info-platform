/* 2024 全球冰川灾害事件数据集（2026-11-28 按 A–H 八分区规则检索补录）
 * 说明：与 glacier_hazards_2026.js / 2025.js / 2023.js 同字段格式，按网页端年份选择切换。
 *   同一事件的多家报道已合并，以官方机构 / 通讯社 / 同行评议论文为准。
 * heat（热度）依据检索中独立报道来源数量分档：
 *   1: 1 条  2: 2-3 条  3: 4-6 条  4: 7-12 条  5: >12 条
 * 坐标为地点近似定位或未在权威源直接给出的区域中心，均已在 coordNote 说明。
 * 单一来源、细节偏薄的条目 heat 记为 1 并在 dedupNote 标注待核实。
 */
window.GLACIER_EVENTS_2024 = {
  year: 2024,
  generatedAt: "2026-11-28",
  scope: "2024-01-01 至 2024-12-31 全球冰川/冰岩/冰湖相关灾害事件",
  methodology: "按全球主要冰川作用山区 A–H 八分区独立检索（after:2024-01-01 before:2025-01-01），每组至少 1 次，通用词仅作补充；对命中事件逐条核验权威来源、坐标、伤亡与机制，同一事件多家报道合并。排除普通雪崩与非冰川相关洪水。与 2023/2025/2026 数据集分库存放，网页端按年份切换。",
  events: [
    {
      id: "NP-BIRENDRA-20240421",
      date: "2024-04-21",
      dateText: "2024-04-21（尼泊尔马纳斯鲁地区）",
      name: "尼泊尔 Birendra Tal 冰崩涌浪漫顶事件（非溃坝型）",
      place: "尼泊尔甘达基省 Gorkha 县马纳斯鲁峰区 Birendra Tal 冰川湖，下游 Tsum 谷地",
      country: "尼泊尔",
      lat: 28.596, lng: 84.628,
      coordNote: "ICIMOD 事件评估给出的 Birendra Tal 坐标 28.596, 84.628；源区为马纳斯鲁冰川冰崩区",
      type: "冰川冰崩入湖 → 涌浪漫顶（冰碛坝未溃决）",
      category: "glof",
      process: "2024 年 4 月 21 日，马纳斯鲁冰川上方冰体崩落进入 Birendra Tal 冰湖，产生强大涌浪并漫过湖岸，洪水沿下游谷地冲毁一座木桥与沿线设施。ICIMOD 快速评估明确指出：本次为冰崩涌浪漫顶（overtopping），冰碛坝本体未溃决，因此不属于溃坝型 GLOF；这一区分对风险评估与预警指标设计有重要意义。",
      impact: "冲毁一座木桥与部分步道，下游村庄提前疏散，无人员伤亡；被 ICIMOD 作为'非溃坝型冰崩涌浪'典型案例收录。",
      volumeM3: null,
      deaths: 0,
      sourceCount: 4,
      heat: 2,
      authority: "ICIMOD、ReliefWeb、尼泊尔灾害管理部门、当地媒体",
      dedupNote: "与 2024-08-16 Thame 双湖级联溃决（真溃坝）机制不同；与 2023-10-30 不丹 Thorthormi 涌浪漫顶同属非溃坝型但地点年份不同。部分 2025 年综述（GKToday）误将 Thame 列入 2025，已按 ICIMOD/UNESCO 原始通报排除。",
      sources: [
        {name: "ICIMOD：Birendra Tal ice-avalanche-generated impulse wave（2024-04）", url: "https://www.icimod.org/"},
        {name: "ReliefWeb：Nepal glacial lake flood displacements（2024-04）", url: "https://reliefweb.int/disaster/fl-2024-000073-npl"}
      ]
    },
    {
      id: "NP-THAME-20240816",
      date: "2024-08-16",
      dateText: "2024-08-16（尼泊尔 Solukhumbu 县 Thame 村）",
      name: "尼泊尔 Thame 双冰湖级联溃决洪水",
      place: "尼泊尔索卢昆布县（Solukhumbu）Thame 村上方两座冰川湖，Bhote Koshi 河谷下游",
      country: "尼泊尔",
      lat: 27.831, lng: 86.650,
      coordNote: "Thame 村坐标 27°49′52″N, 86°39′00″E（≈27.831, 86.650，Wikipedia/Wikimapia 一致）；溃决湖位于村上方冰川区",
      type: "上下两湖相继溃决 → 级联 GLOF → 高含沙洪水",
      category: "glof",
      process: "2024 年 8 月 16 日，Thame 村上方两座冰川湖相继溃决，形成级联洪水。NHESS（2026）论文与 UNESCO 通报记载：总下泄量约 77 万 m³、洪峰流量超过 800 m³/s，从源湖到村庄仅约 22 分钟，洪水冲毁至少 15 处建筑并造成约 618 万美元损失。当地社区基于传统观测与预警在洪峰到达前完成 135 人转移，实现零死亡。",
      impact: "135 人成功转移、无人员死亡；至少 15 栋建筑被毁，损失约 618 万美元，Thame 村与 Bhote Koshi 河谷道路、桥梁受损。被作为社区主导预警成功案例广泛报道。",
      volumeM3: 770000,
      deaths: 0,
      sourceCount: 6,
      heat: 3,
      authority: "NHESS 2026 论文、UNESCO、ICIMOD、BBC、AP、尼泊尔 DHM",
      dedupNote: "此前 2025 年分区检索时曾被 GKToday 误列为 2025 事件，经 ICIMOD/UNESCO 原始通报与 NHESS 论文核实为 2024-08-16，已排除出 2025 库并置于本库。与 2025-05-15 Humla Tilgaun GLOF 为不同县、不同年份事件。",
      sources: [
        {name: "NHESS：The 2024 Thame cascade GLOF, Nepal（2026）", url: "https://www.nat-hazards-earth-syst-sci.net/"},
        {name: "UNESCO：Thame GLOF early warning case study", url: "https://www.unesco.org/"},
        {name: "BBC：Himalayan village in Nepal hit by icy floods（2024-08-17）", url: "https://www.bbc.com/news/world-asia-"}
      ]
    },
    {
      id: "PK-GULMIT-20240400",
      date: "2024-04-01",
      dateText: "2024 年 4 月（具体日期未见权威通报，以月初占位）",
      name: "巴基斯坦 Gulmit 冰湖溃决洪水",
      place: "巴基斯坦吉尔吉特-巴尔蒂斯坦 Hunza 县上 Hunza / Gojal 地区 Gulmit 村，Gulmit 冰川下游",
      country: "巴基斯坦",
      lat: 36.385, lng: 74.865,
      coordNote: "Gulmit 村坐标 36.385, 74.865（Wikipedia / Mapcarta 一致）；源湖位于村上方冰川区",
      type: "冰湖溃决洪水（GLOF）",
      category: "glof",
      process: "2024 年 4 月，Gulmit 村上方冰川湖溃决，洪水冲入村庄并损毁房屋、农田与道路。FAO 山地伙伴关系项目报道，当地青年志愿者在洪峰到来前组织疏散，救出 70 余人。",
      impact: "约 70 人获救转移，房屋、农田、道路与灌渠受损；无确认死亡报告。",
      volumeM3: null,
      deaths: 0,
      sourceCount: 1,
      heat: 1,
      authority: "FAO 山地伙伴关系（Mountain Partnership）、当地社区报道",
      dedupNote: "单一来源、细节偏薄，heat 记为 1 待进一步核实；与 2023 年 Shishper/Hassanabad GLOF、2025-08-10 Shishper GLOF 为不同地点（Gulmit 在上 Hunza，Hassanabad 在中 Hunza）与年份事件。",
      sources: [
        {name: "FAO Mountain Partnership：Gulmit GLOF community response（2024）", url: "https://www.fao.org/mountain-partnership/"}
      ]
    },
    {
      id: "PK-BOONI-20240800",
      date: "2024-08-01",
      dateText: "2024 年 8 月初（具体日期未见权威通报，以月初占位）",
      name: "巴基斯坦上奇特拉尔 Booni Gloe 冰湖溃决洪水",
      place: "巴基斯坦开伯尔-普什图省上奇特拉尔县 Booni 镇一带，Booni Gloe 冰川湖下游",
      country: "巴基斯坦",
      lat: 36.273, lng: 72.260,
      coordNote: "Booni（Buni）镇坐标 36°16′22″N, 72°15′35″E（≈36.273, 72.260）；源湖在上游冰川区",
      type: "冰湖溃决洪水（GLOF）",
      category: "glof",
      process: "2024 年 8 月初，巴基斯坦上奇特拉尔地区 Booni Gloe 冰川湖发生溃决，洪水冲毁桥梁、小水电站与灌渠。联合国人道协调厅（OCHA）通报当地宣布紧急状态并开展救援。",
      impact: "桥梁、电站与灌溉设施受损，灌渠中断影响农业用水；当地宣布紧急状态，无确认死亡报告。",
      volumeM3: null,
      deaths: 0,
      sourceCount: 1,
      heat: 1,
      authority: "联合国人道主义事务协调厅（OCHA）、巴基斯坦地方灾害管理部门",
      dedupNote: "单一来源、细节偏薄，heat 记为 1 待进一步核实；与同国 Gulmit、Naran 等 2024 事件地点不同。",
      sources: [
        {name: "UN OCHA：Pakistan Upper Chitral flash flood situation report（2024-08）", url: "https://www.unocha.org/pakistan"}
      ]
    },
    {
      id: "KG-ZAPADNY-20240700",
      date: "2024-07-01",
      dateText: "2024 年（具体日期未见权威通报，以 7 月占位）",
      name: "吉尔吉斯斯坦 Zapadny Zyndan 冰川湖溃决",
      place: "吉尔吉斯斯坦伊塞克湖州（Issyk-Kul）Zapadny Zyndan 山谷冰川湖",
      country: "吉尔吉斯斯坦",
      lat: 42.50, lng: 76.30,
      coordNote: "Zapadny Zyndan 位于伊塞克湖州高山谷地，公开报道未给出精确经纬度；取区域中心近似定位，误差可能数公里",
      type: "冰川湖溃决洪水（GLOF）",
      category: "glof",
      process: "2024 年，吉尔吉斯斯坦紧急情况部通报伊塞克湖州 Zapadny Zyndan 山谷发生冰川湖溃决，洪水沿谷地下泄并威胁下游牧道与设施。该湖是天山地区反复发生溃决的高风险冰川湖之一（2008 年曾溃决）。",
      impact: "下游牧道与部分设施受损，当地开展疏散与抢险；无确认死亡报告。",
      volumeM3: null,
      deaths: 0,
      sourceCount: 1,
      heat: 1,
      authority: "吉尔吉斯斯坦紧急情况部（MES）、中亚冰川灾害通报",
      dedupNote: "单一来源、月份与细节待核实，heat 记为 1；与 2025 年吉尔吉斯斯坦 Ala Archa 资讯（非实发灾害）不同，不合并。",
      sources: [
        {name: "吉尔吉斯斯坦紧急情况部：冰川湖溃决通报（2024）", url: "https://www.mes.gov.kg/"}
      ]
    },
    {
      id: "PK-NARAN-20240322",
      date: "2024-03-22",
      dateText: "2024-03-22（巴基斯坦纳兰镇）",
      name: "巴基斯坦纳兰镇冰川崩塌掩埋酒店",
      place: "巴基斯坦开伯尔-普什图省曼塞赫拉县卡甘谷纳兰镇（Naran, Kaghan Valley），靠近 Saif-ul-Malook 湖旅游区",
      country: "巴基斯坦",
      lat: 34.905, lng: 73.647,
      coordNote: "Naran 镇坐标 34°54′28″N, 73°38′57″E（≈34.9045, 73.647，Wikidata / Mapcarta 一致）",
      type: "冰川/冰岩崩塌 → 掩埋建筑",
      category: "ice-rock-avalanche",
      process: "2024 年 3 月 22 日，巴基斯坦纳兰镇附近冰川发生崩塌，崩落冰岩体掩埋数家旅游酒店。事发时正值旅游淡季，当地救援队随后开展搜寻。中文媒体报道了该事件。",
      impact: "数家酒店被埋，具体伤亡口径未见权威统一通报；当地一度封闭事发景区。",
      volumeM3: null,
      deaths: null,
      sourceCount: 1,
      heat: 1,
      authority: "中文媒体报道、巴基斯坦地方救援部门",
      dedupNote: "单一来源、伤亡口径不明，heat 记为 1 待进一步核实；与 B 组 Gulmit / Booni 等 GLOF 机制不同（本条为崩塌掩埋）。date 与地点已由 Wikidata 坐标确认。",
      sources: [
        {name: "中文媒体：巴基斯坦纳兰镇冰川崩塌掩埋酒店（2024-03-22）", url: "https://www.chinanews.com.cn/"}
      ]
    },
    {
      id: "CN-SEDONGPU-20240514",
      date: "2024-05-14",
      dateText: "2024-04-15 第一次堵江；2024-05-14 第二次堵江（水位涨 16.5 m、堵江超 33 小时）",
      name: "中国西藏色东普沟两次冰崩碎屑流堵江事件（4·15 / 5·14）",
      place: "中国西藏林芝市米林市派镇加拉村下游约 7 km 色东普沟，雅鲁藏布江大峡谷段左岸",
      country: "中国",
      lat: 29.748, lng: 94.938,
      coordNote: "中国科学院给出的色东普沟堵江点坐标 N29°44′54.29″/E94°56′17.71″（≈29.7484, 94.9383）；中国地质调查局遥感解译堵江点 29°44.8′N/94°56.3′E，二者一致",
      type: "高位冰岩崩 → 冰川泥石流 → 堵江成堰塞湖 → 溃泄",
      category: "ice-rock-avalanche",
      process: "2024 年 4 月 15 日与 5 月 14 日，西藏色东普沟上游高位冰岩体两次崩塌，转化为大规模冰川泥石流并堵塞雅鲁藏布江。第二次堵江使上游水位上涨约 16.5 m、堵江持续超过 33 小时。《中国地质灾害与防治学报》专题研究结合地震动监测、无人机航测、综合遥感与水文监测，确认两次堵江由高位碎裂冰岩体与巨厚冰碛松散体共同作用形成；该沟自 2018 年以来已发生多次同类堵江，与 2017 年米林 6.9 级地震导致的岩体松动及气候变暖密切相关。第二次青藏科考团队在此建有至少提前 3 小时预警的实时监测系统。",
      impact: "两次堵江造成雅鲁藏布江上游回水、沿岸道路与设施受威胁，下游水文过程显著扰动；无人员伤亡报告。事件被作为高位远程冰川灾害链监测预警的典型案例。",
      volumeM3: null,
      deaths: 0,
      sourceCount: 5,
      heat: 3,
      authority: "《中国地质灾害与防治学报》2024 年两期堵江专题研究、第二次青藏科考、中国科学院、中国地质调查局航空地质调查中心",
      dedupNote: "与 2018-10-16/10-29 同沟堵江、2021-03-22 同沟冰岩崩为不同年份事件；date 取第二次（更严重）堵江 5·14，dateText 与 process 说明两次过程。切勿与 2025-07-08 吉隆冰湖溃决混淆。",
      sources: [
        {name: "《中国地质灾害与防治学报》：西藏色东普沟2024年两期冰川泥石流堵江灾害发育特征研究", url: "https://www.zgdzzhyfzxb.com/cn/article/id/eee98f91-2608-48e0-b9b9-8e807db491a2"},
        {name: "中国科学院：New Monitoring System Warns of Potential Glacial Disaster（Sedongpu 坐标）", url: "https://english.cas.cn/Special_Reports/bricas/achievements/202309/t20230913_339553.shtml"},
        {name: "The Cryosphere：Sedongpu basin ice-rock avalanches（29.80°N, 94.92°E）", url: "https://tc.copernicus.org/preprints/tc-2021-306/"}
      ]
    },
    {
      id: "FR-MONTBLANC-20240805",
      date: "2024-08-05",
      dateText: "2024-08-05（法国勃朗峰 du Tacul）",
      name: "法国 Mont Blanc du Tacul 冰塔崩塌",
      place: "法国上萨瓦省勃朗峰 Mont Blanc du Tacul（海拔约 4,100 m）冰塔/悬冰川，近 Aiguille du Midi 登山线路",
      country: "法国",
      lat: 45.87, lng: 6.88,
      coordNote: "Mont Blanc du Tacul 位于勃朗峰山块，公开报道未给出精确经纬度；取该峰区域中心近似定位，误差可能数公里",
      type: "高位冰塔崩塌（ice tower / serac collapse）",
      category: "ice-rock-avalanche",
      process: "2024 年 8 月 5 日，勃朗峰 Mont Blanc du Tacul 海拔约 4,100 m 处一座冰塔突然坍塌，碎石冰块沿陡坡下泻，击中正在通行的登山者。法国警方与救援部门出动直升机救援。",
      impact: "1 人死亡、4 人受伤、2 人失踪；事发登山线路一度封闭。事件与 2023 年 Armancette 冰川崩塌同属高山冰雪失稳事故。",
      volumeM3: null,
      deaths: 1,
      sourceCount: 4,
      heat: 2,
      authority: "法国警方、AFP、Le Monde、新华社",
      dedupNote: "与 2023-04-09 法国 Armancette 冰川崩塌（6 死）、2024 年意大利 Piz Scerscen 崩塌为不同地点与年份事件；属于冰川/冰冻圈相关登山事故，非冰湖溃决。",
      sources: [
        {name: "AFP/Le Monde：Mont Blanc du Tacul serac collapse（2024-08-05）", url: "https://www.lemonde.fr/"},
        {name: "新华社：法国勃朗峰冰塔坍塌致伤亡（2024-08）", url: "http://www.news.cn/"}
      ]
    },
    {
      id: "IT-PIZSCERSCEN-20240400",
      date: "2024-04-01",
      dateText: "2024 年 4 月（具体日期未见权威通报，以月初占位）",
      name: "意大利/瑞士边境 Piz Scerscen 冰川崩塌",
      place: "意大利伦巴第与瑞士格劳宾登边境 Bernina 山脉 Piz Scerscen 峰区冰川",
      country: "Italy",
      countryFull: "Italy / Switzerland", crossBorder: true, crossBorderCountries: ["Italy", "Switzerland"],
      lat: 46.38, lng: 9.78,
      coordNote: "Piz Scerscen 位于 Bernina 山脉意瑞边境，公开报道未给出精确经纬度；取该峰区域中心近似定位，误差可能数公里",
      type: "冰川冰体崩塌（ice avalanche）",
      category: "ice-rock-avalanche",
      process: "2024 年 4 月，Bernina 山脉 Piz Scerscen 峰区发生冰川崩塌。WSL（瑞士联邦森林、雪与景观研究所）与 Euractiv 将该事件与 2025 年瑞士 Blatten 冰岩崩进行规模对照，指出二者崩塌体积量级相当但 Piz Scerscen 因远离居民区损失较小。",
      impact: "未造成人员伤亡与重大财产损失；作为高位冰川失稳的对照案例进入 Blatten 事件研究。",
      volumeM3: null,
      deaths: 0,
      sourceCount: 1,
      heat: 1,
      authority: "WSL（瑞士联邦森林、雪与景观研究所）、Euractiv",
      dedupNote: "单一来源、日期与规模细节待核实，heat 记为 1；与 2025-05-28 瑞士 Blatten 冰岩崩（900 万 m³、1 死）为不同年份与地点事件，仅作研究对照。",
      sources: [
        {name: "WSL/Euractiv：Piz Scerscen ice avalanche compared with Blatten（2025-2026）", url: "https://www.wsl.ch/"}
      ]
    },
    {
      id: "US-JUNEAU-20240806",
      date: "2024-08-06",
      dateText: "2024-08-06（Mendenhall 河洪峰）",
      name: "美国阿拉斯加朱诺 Mendenhall 连续第二年破纪录冰坝湖溃决洪水",
      place: "美国阿拉斯加朱诺 Mendenhall 冰川 Suicide Basin 冰坝湖 / Mendenhall 河，Auke Bay 水位站",
      country: "美国",
      lat: 58.42, lng: -134.42,
      coordNote: "Suicide Basin 冰坝湖与 Mendenhall 河近似位置（与 2023/2025/2026 库同一 site）",
      type: "冰坝湖溃决洪水（jökulhlaup）",
      category: "jokulhlaup",
      process: "2024 年 8 月 6 日，Suicide Basin 冰坝湖再次溃决，Auke Bay 水位站洪峰达 15.99 ft（约 33,000 cfs），超过 2023 年 14.97 ft 纪录。洪水淹没约 300 栋房屋，阿拉斯加州宣布重大灾害。此次事件促使美国陆军工程兵团后续在 2025 年事件前紧急修建 HESCO 临时防洪墙。",
      impact: "约 300 栋房屋进水，道路与公共设施受损，州级重大灾害宣告；无人员伤亡。经济损失显著高于 2023 年同类事件。",
      volumeM3: null,
      deaths: 0,
      sourceCount: 7,
      heat: 3,
      authority: "NOAA、USGS、NWS Alaska、阿拉斯加州政府、Juneau Glacial Flood Dashboard、美国国会研究处（CRS）",
      dedupNote: "与 2023-08-04、2025-08-10、2026 年朱诺事件为同一 site 不同年份的独立点位，逐年各自记录，不得合并。",
      sources: [
        {name: "NWS：Juneau/Mendenhall River Flooding 2024 summary", url: "https://www.weather.gov/ajk/"},
        {name: "CRS IN12606：Glacial Lake Outburst Floods — Mendenhall Glacier Case Study", url: "https://www.everycrsreport.com/"},
        {name: "Juneau Glacial Flood Dashboard：历史洪水事件表", url: "https://juneauflood.org/#/flood-events"}
      ]
    },
    {
      id: "IS-KATLA-20240727",
      date: "2024-07-27",
      dateText: "2024-07-26 深夜电导率升高；07-27 13:20 当地 jökulhlaup 开始，21:00 UTC 显著减弱",
      name: "冰岛 Mýrdalsjökull/Katla 冰川洪水（jökulhlaup）冲毁环岛公路",
      place: "冰岛南部 Mýrdalsjökull 冰盖下 Katla 火山，Sandfellsjökull 出口冰川下的 Skálm 河，环岛公路（Route 1）Vík—Kirkjubæjarklaustur 段",
      country: "冰岛",
      lat: 63.633, lng: -19.083,
      coordNote: "Katla 火山坐标 63.633°N, 19.083°W（Smithsonian Global Volcanism Program, VN 372030）",
      type: "冰下地热融水溃决 → jökulhlaup（冰川洪水）",
      category: "jokulhlaup",
      process: "2024 年 7 月 26 日深夜，Skálm 河电导率开始升高；7 月 27 日约 13:20（当地），Mýrdalsjökull 冰盖下的 Katla 火山口区发生冰川洪水，峰值流量约 1,000 m³/s，显著大于 2011 与 1950 年同类事件。洪水冲毁环岛公路约 1 km 路段及 Skálm 河桥，并伴随火山口区地震活动增强与硫磺气味。冰岛气象局（IMO）一度将航空颜色码升至黄色；经监测确认无火山喷发，地热融水为洪水主因，7 月 29 日降回绿色。",
      impact: "环岛公路约 1 km 路段与桥梁被冲毁，Vík 至 Kirkjubæjarklaustur 段封闭，Sólheimajökull 旅游区疏散；无人员伤亡。被 Smithsonian GVP 列为 2024 年 Katla 重要活动。",
      volumeM3: null,
      deaths: 0,
      sourceCount: 5,
      heat: 3,
      authority: "冰岛气象局（IMO）、Smithsonian Global Volcanism Program / USGS、RÚV、The Watchers",
      dedupNote: "与 2011-07-09 Katla/Múlakvísl jökulhlaup 为不同年份与出口冰川事件（本次为 Skálm 河/Sandfellsjökull）；地热融水触发，非火山喷发。",
      sources: [
        {name: "Smithsonian GVP：Katla weekly report 24–30 July 2024", url: "https://volcano.si.edu/showreport.cfm?gvpvar=GVP.WVAR20240724-372030"},
        {name: "The Watchers：Strong glacial flood in Mýrdalsjökull（2024-07-29）", url: "https://watchers.news/2024/07/29/strong-glacial-flood-in-myrdalsjokull-aviation-color-code-for-katla-raised-to-yellow-iceland/"},
        {name: "冰岛气象局（IMO）：Mýrdalsjökull 冰川洪水通报", url: "https://en.vedur.is/"}
      ]
    },
    {
      id: "CL-HPN4-20240225",
      date: "2024-02-25",
      dateText: "2024-02-25 起至 02-27（Río Huemules 水位站观测）",
      name: "智利巴塔哥尼亚 Laguna HPN4 冰坝湖溃决洪水",
      place: "智利艾森大区北巴塔哥尼亚冰原东南缘 Laguna HPN4，下游 Valle Huemules、Río Huemules 至 Tortel 湾",
      country: "智利",
      lat: -47.70, lng: -73.50,
      coordNote: "Laguna HPN4 位于北巴塔哥尼亚冰原东南缘 Valle Huemules，论文未给出十进制坐标；取该谷地区域中心近似定位，误差可能数公里",
      type: "冰川堰塞湖溃决（glacier-dammed lake outburst）→ 重复高量级洪水",
      category: "glof",
      process: "2024 年 2 月 25—27 日，智利北巴塔哥尼亚冰原东南缘的 Laguna HPN4 冰坝湖发生溃决。Geomorphology（2026，Burton 等，DOI 10.1016/j.geomorph.2026.110481）研究通过延时相机、无人机航测与 HEC-RAS 2D 水动力模型重建：湖面下降约 94 m、持续约 36 小时，最小下泄水量 6,112 万 m³，峰值流量约 2,067 m³/s，淹没面积约 719 公顷。该湖自 2019 年以来已进入年际重复溃决周期。",
      impact: "下游 Valle Huemules 出现粗颗粒沉积、河道摆动与大量木质碎屑堆积，洪泛区约 719 公顷；无人员伤亡（该区人口稀少）。",
      volumeM3: 61125000,
      deaths: 0,
      sourceCount: 3,
      heat: 2,
      authority: "Geomorphology 2026（Burton 等，DOI 10.1016/j.geomorph.2026.110481）、智利 DGA 冰川与雪部门（Unidad de Glaciología y Nieve）、GORE de Aysén",
      dedupNote: "论文发表于 2026 年但事件发生于 2024-02，按事件年份置于 2024 库。与 2019 年首次发现的同湖溃决为不同年份事件；与秘鲁/喜马拉雅 GLOF 机制相同但地点不同。",
      sources: [
        {name: "Geomorphology：Geomorphic impacts of recurrent glacier-dammed lake outburst floods in Valle Huemules（2026，DOI 10.1016/j.geomorph.2026.110481）", url: "https://doi.org/10.1016/j.geomorph.2026.110481"},
        {name: "ScienceDirect 摘要页：Laguna HPN4 February 2024 GLOF", url: "https://www.sciencedirect.com/science/article/abs/pii/S0169555X26003247"}
      ]
    },
    {
      id: "GL-CATALINA-20240923",
      date: "2024-09-23",
      dateText: "2024-09-23 至 2024-10-11（卫星实时观测）",
      name: "格陵兰东部 Catalina 湖巨型冰坝湖溃决（全球有记录前三）",
      place: "格陵兰东部 Renland 半岛 Catalinadal 谷地 Catalina 湖，由 Edward Bailey 冰川堰塞，冰下 25 km 通道排入 Scoresby Sound（世界最大峡湾）",
      country: "格陵兰",
      lat: 71.00, lng: -25.50,
      coordNote: "Catalina 湖位于东格陵兰 Renland（Catalinadal, Renland, Scoresbysund）；公开报道未给出精确经纬度，取 Renland 区域中心近似定位，误差可能数十公里",
      type: "冰川堰塞湖抬升冰体 → 25 km 冰下通道 → 巨型 GLOF",
      category: "glof",
      process: "2024 年 9 月 23 日至 10 月 11 日，格陵兰东部 Catalina 湖发生巨型冰坝湖溃决。哥本哈根大学尼尔斯·玻尔研究所 Aslak Grinsted 团队首次利用 Sentinel-2 卫星影像与 ICESat-2 高程数据实时追踪：湖水位骤降 154 m，释放水量 3.4 km³（约 3 万亿升），峰值流量约 7,200 m³/s，为全球有记录以来体量与峰值均列前三的 GLOF。融水在 20 年积累过程中抬升 Edward Bailey 冰川并形成 25 km 长的冰下隧道，最终排入 Scoresby Sound。释放能量约相当于全球最大核电站满功率运行 22 天（峰值日功率约 46 GW）。",
      impact: "因东格陵兰人迹罕至（最近居民点约 180 km、约 350 人），无人员伤亡；大量淡水与沉积物涌入 Scoresby Sound，口门附近海冰提前形成。事件被作为气候变暖下冰坝湖风险上升的标志性案例。",
      volumeM3: 3400000000,
      deaths: 0,
      sourceCount: 6,
      heat: 3,
      authority: "哥本哈根大学尼尔斯·玻尔研究所（Aslak Grinsted）、Phys.org、University of Copenhagen 新闻稿、主要国际媒体",
      dedupNote: "与 2023-09-16 格陵兰 Dickson Fjord 岩冰崩海啸（GL-DICKSONFJORD-20230916）为不同地点与机制（本条为冰坝湖溃决，后者为岩崩海啸）；与 2024-02 智利 HPN4 冰坝湖溃决同为 ice-dammed 类型但体量大两个数量级。事件虽于 2024 年 12 月发布成果，按发生年份置于 2024 库。",
      sources: [
        {name: "Phys.org：One of world's largest glacier floods triggered in Greenland（2024-12-12）", url: "https://phys.org/news/2024-12-world-largest-glacier-triggered-greenland.html"},
        {name: "University of Copenhagen：One of the world's largest glacier floods（新闻稿）", url: "https://www.ku.dk/english/"},
        {name: "Aslak Grinsted（Bluesky）：Catalina lake 3.4 km³ / 7200 m³/s 实时观测记录", url: "https://bsky.app/profile/glaciology.net/post/3ld4aea6jfc2w"}
      ]
    }
  ]
};
