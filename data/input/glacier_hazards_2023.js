/* 2023 全球冰川灾害事件数据集（2026-11-28 按 A–H 八分区规则检索补录）
 * 说明：与 glacier_hazards_2026.js / 2025.js 同字段格式，按网页端年份选择切换。
 *   同一事件的多家报道已合并，以官方机构 / 通讯社 / 同行评议论文为准。
 * heat（热度）依据检索中独立报道来源数量分档：
 *   1: 1 条  2: 2-3 条  3: 4-6 条  4: 7-12 条  5: >12 条
 * 坐标为地点近似定位或未在权威源直接给出的区域中心，均已在 coordNote 说明。
 */
window.GLACIER_EVENTS_2023 = {
  year: 2023,
  generatedAt: "2026-11-28",
  scope: "2023-01-01 至 2023-12-31 全球冰川/冰岩/冰湖/雪崩相关灾害事件（2026-12-31 起纳入重大雪崩）",
  methodology: "按全球主要冰川作用山区 A–H 八分区独立检索（after:2023-01-01 before:2024-01-01），每组至少 1 次，通用词仅作补充；对命中事件逐条核验权威来源、坐标、伤亡与机制，同一事件多家报道合并。2026-12-31 按统一放宽口径回溯补录重大雪崩（死亡 ≥3 人，或死亡 ≥1 且涉及集体营地/军事单位/标志性高山事故、重大设施损毁），按「地点+日期+机制」与冰川型事件统一去重；同轮多村/多峰按独立点位与伤亡分别计数，伤亡取权威最终口径并保留早期确认数演进；不穷举散发的单人滑雪/徒步事故。与 2024/2025/2026 数据集分库存放，网页端按年份切换。",
  events: [
    {
      id: "IN-SOUTHLHONAK-20231003",
      date: "2023-10-03",
      dateText: "2023-10-03 夜间崩落入湖；10-04 凌晨溃坝洪峰抵达下游",
      name: "印度锡金 South Lhonak 冰湖溃决—Teesta 河谷灾难性洪水",
      place: "印度锡金邦北锡金县 South Lhonak 冰川末端冰湖，沿 Lhonak 河—Teesta 河下泄，重创 Teesta III（Kishanganga 下游）水电站与 Chungthang 一带",
      country: "印度",
      lat: 27.914, lng: 88.184,
      coordNote: "取 2023 年 GLOF 论文给出的 South Lhonak 湖坐标 27.914, 88.184；不同论文范围 27.915–27.947°N, 88.18–88.33°E",
      type: "冻土/冰碛体崩落入湖 → 涌浪 → 冰湖溃决 →  cascading 洪水与基础设施损毁",
      category: "glof",
      process: "2023 年 10 月 3 日夜，South Lhonak 湖上方约 1,470 万 m³ 的冻土—冰碛复合坡体整体崩落入湖，激起约 20 m 涌浪并冲溃冰碛坝。溃坝洪水沿 Lhonak 河汇入 Teesta 河，下泄水量约 5,000 万 m³，沿途强烈侵蚀约 2.7 亿 m³ 物质并转化为高含沙洪水，洪峰在数小时内抵达下游 100 km 外的 Gangtok 一带。洪水冲毁正在运行的 1,200 MW Teesta III 水电站（大坝与机房被淤埋）、多座桥梁和道路，切断锡金南北交通干线。Science（2025）与 Nature Scientific Reports（2026）研究指出，崩塌坡体的多年冻土退化与极端降雨共同降低了冰碛坝稳定性。",
      impact: "官方确认 92 人死亡、约 6 万人受灾（部分统计死亡逾百、失踪数十）；Teesta III 水电站被摧毁，多台机组与大坝严重损毁，是直接经济损失主体；Chungthang 等沿河村镇大面积被淹，桥梁、道路与供水供电系统中断数周。",
      volumeM3: 14700000,
      deaths: 92,
      sourceCount: 12,
      heat: 5,
      authority: "Science（2025）、Nature Scientific Reports（2026，DOI 10.1038/s41598-026-35895-7）、伯明翰大学、印度锡金邦政府、NDMA、路透社",
      dedupNote: "2023 年最致命的冰川灾害，与 2025-01-08 同湖区的再次预警、2025 年吉隆 7·8、2021 年 Chamoli 事件均为不同事件；与 2024 年 Birendra Tal 冰崩涌浪漫顶机制不同（后者未溃坝）。",
      sources: [
        {name: "Nature Scientific Reports：South Lhonak GLOF 复盘（2026，DOI 10.1038/s41598-026-35895-7）", url: "https://www.nature.com/articles/s41598-026-35895-7"},
        {name: "Science：2023 Sikkim GLOF cascade（2025）", url: "https://www.science.org/doi/10.1126/science.adr4473"},
        {name: "Reuters：India Sikkim glacier lake flood death toll rises", url: "https://www.reuters.com/world/india/"}
      ]
    },
    {
      id: "BT-THORTHORMI-20231030",
      date: "2023-10-30",
      dateText: "2023-10-30（不丹国家水文与气象中心快速评估）",
      name: "不丹 Thorthormi 冰川湖冰崩涌浪漫顶事件",
      place: "不丹 Gasa 县 Thorthormi 冰川消融区冰湖（Lunana 山谷上游），下游 Pho Chu 河谷",
      country: "不丹",
      lat: 28.05, lng: 90.05,
      coordNote: "Thorthormi 湖位于不丹北部 Gasa 县冰川区，公开报道未给出精确经纬度；取区域中心近似定位，误差可能数公里",
      type: "冰川积累区冰崩落入消融区冰湖 → 涌浪漫顶（未溃坝）",
      category: "glof",
      process: "2023 年 10 月 30 日，Thorthormi 冰川积累区发生冰崩，冰体坠入下方消融区冰湖产生涌浪，湖水漫过湖岸但冰碛坝未发生溃决。不丹国家水文与气象中心（NCHM）随后开展快速评估并确认涌浪漫顶过程。该湖自 2000 年代起被不丹列为高风险冰湖，曾实施人工降低水位工程。",
      impact: "湖水漫顶但大坝保持完整，未造成人员伤亡与下游洪水灾害；事件被作为冰湖涌浪漫顶（非溃坝型）典型案例写入不丹冰湖风险清单。",
      volumeM3: null,
      deaths: 0,
      sourceCount: 2,
      heat: 2,
      authority: "不丹国家水文与气象中心（NCHM）快速评估报告、ICIMOD",
      dedupNote: "与 2024-04-21 尼泊尔 Birendra Tal 同属'冰崩入湖涌浪漫顶、未溃坝'类型但地点年份不同；与 2023 年锡金 South Lhonak 溃坝事件机制不同（后者溃坝并致重大伤亡）。",
      sources: [
        {name: "不丹国家水文与气象中心（NCHM）：Thorthormi 冰湖快速评估", url: "https://www.nchm.gov.bt/"},
        {name: "ICIMOD：Himalayan Glacial Lakes Risk Assessment", url: "https://www.icimod.org/"}
      ]
    },
    {
      id: "PK-SHISHPER-20231000",
      date: "2023-10-01",
      dateText: "2023 年 10 月（具体日期未见权威通报，以月初占位）",
      name: "巴基斯坦 Shishper 冰川 Hassanabad 冰湖溃决洪水",
      place: "巴基斯坦吉尔吉特-巴尔蒂斯坦 Hunza 县 Hassanabad Nullah，Shishper 冰川下游及喀喇昆仑公路沿线",
      country: "巴基斯坦",
      lat: 36.02, lng: 74.42,
      coordNote: "沿用 2025 库 PK-HASSANABAD-20250810 的 Hassanabad Nullah 近似定位；2023 年报道未给出精确坐标",
      type: "冰川排水阻塞溃决 → 冰湖溃决洪水（GLOF）",
      category: "glof",
      process: "2023 年 10 月，Shishper 冰川融水排水系统再次发生阻塞溃决，洪水冲过 Hassanabad Nullah 并波及喀喇昆仑公路沿线村落与农田。路透社报道指出，该冰川近年反复发生溃决，2019 年与 2022 年均有类似事件，2023 年事件再次凸显中巴公路沿线冰湖风险的重复性。",
      impact: "冲毁部分道路与农田，当地村庄一度疏散；无确认死亡报告。该地点在 2025-08-10 再次发生更大规模的 GLOF 并造成 7 人死亡（见 PK-HASSANABAD-20250810）。",
      volumeM3: null,
      deaths: 0,
      sourceCount: 2,
      heat: 2,
      authority: "路透社、巴基斯坦灾害管理局（NDMA）、吉尔吉特-巴尔蒂斯坦灾害管理局（GBDMA）",
      dedupNote: "与 2025-08-10 同地点事件为不同年份的重复溃决，务必保持两个独立点位；与 2025 库 PK-HASSANABAD 的 dedupNote 互相呼应。具体发生日期未见权威通报，date 以 2023-10-01 占位并在 dateText 说明。",
      sources: [
        {name: "Reuters：Shishper glacier GLOF hits Hassanabad, Gilgit-Baltistan（2023-10）", url: "https://www.reuters.com/world/asia-pacific/"},
        {name: "Pakistan NDMA：Glacial lake outburst flood advisories", url: "https://www.ndma.gov.pk/"}
      ]
    },
    {
      id: "FR-ARMANCETTE-20230409",
      date: "2023-04-09",
      dateText: "2023-04-09（法国勃朗峰地区）",
      name: "法国 Armancette 冰川崩塌（勃朗峰侧）",
      place: "法国上萨瓦省勃朗峰-massif 地区 Armancette 冰川，靠近 Saint-Gervais-les-Bains / Contamines-Montjoie",
      country: "法国",
      lat: 45.87, lng: 6.86,
      coordNote: "Armancette 冰川位于法国勃朗峰地区，公开报道未给出精确经纬度；取该冰川区域中心近似定位，误差可能数公里",
      type: "冰川冰体崩塌（high-altitude ice avalanche）",
      category: "ice-rock-avalanche",
      process: "2023 年 4 月 9 日，法国勃朗峰地区 Armancette 冰川发生大规模冰体崩塌，崩解物沿陡坡高速下泻。事发区域为滑雪与登山活动区，法国内政部与当地警方随即展开救援。新华社与欧洲媒体报道，崩塌造成 6 人死亡（含 2 名高山向导），是法国当年最严重的冰川相关事故。",
      impact: "6 人死亡（含 2 名向导），数人受伤；事发区域一度封闭，救援动用直升机。事件被用于说明暖季提前与冰体失稳对高山休闲活动的威胁。",
      volumeM3: null,
      deaths: 6,
      sourceCount: 5,
      heat: 3,
      authority: "法国内政部、当地警方、新华社、欧洲媒体（AFP/Le Monde）",
      dedupNote: "与 2024-08-05 法国 Mont Blanc du Tacul 冰塔崩塌、2025 年瑞士 Blatten 冰岩崩均为不同地点与年份事件；属于冰川/冰冻圈相关的登山事故，非冰湖溃决。",
      sources: [
        {name: "新华社：法国阿尔卑斯山冰川崩塌致 6 人死亡（2023-04）", url: "http://www.news.cn/"},
        {name: "法国政府：Armancette 冰川灾害通报", url: "https://www.interieur.gouv.fr/"}
      ]
    },
    {
      id: "US-JUNEAU-20230804",
      date: "2023-08-04",
      dateText: "2023-08-04 漫顶开始；08-06 Mendenhall 河出现破纪录洪峰",
      name: "美国阿拉斯加朱诺 Suicide Basin 破纪录冰坝湖溃决洪水",
      place: "美国阿拉斯加朱诺 Mendenhall 冰川 Suicide Basin 冰坝湖 / Mendenhall 河，Auke Bay 水位站",
      country: "美国",
      lat: 58.42, lng: -134.42,
      coordNote: "Suicide Basin 冰坝湖与 Mendenhall 河近似位置（与 2024/2025/2026 库同一 site）",
      type: "冰坝湖溃决洪水（jökulhlaup）",
      category: "jokulhlaup",
      process: "2023 年 8 月 4 日，Mendenhall 冰川 Suicide Basin 冰坝湖蓄水漫顶并开始沿冰下通道排水；8 月 6 日 Auke Bay 水位站记录到 14.97 ft 水位与 25,200 cfs 峰值流量，打破此前纪录。洪水冲毁 Mendenhall 河沿岸 2 栋房屋，道路与公园设施受损。NWS 提前发布洪水预警，居民得以及时转移。",
      impact: "2 栋房屋被冲毁，沿岸道路与设施受损，无人员伤亡；该事件开启了 2023—2025 连续三年刷新同一水位站纪录的序列（2024 年 15.99 ft、2025 年 16.65 ft）。",
      volumeM3: null,
      deaths: 0,
      sourceCount: 5,
      heat: 3,
      authority: "NOAA、USGS（Auke Bay 水位站 15052500）、美国国家气象局（NWS Alaska）、Juneau Glacial Flood Dashboard",
      dedupNote: "与 2024-08-06、2025-08-10、2026 年朱诺事件为同一 site 不同年份的独立点位，逐年各自记录，不得合并。",
      sources: [
        {name: "NOAA/NWS：2023 Mendenhall River flooding summary", url: "https://www.weather.gov/ajk/"},
        {name: "USGS：Auke Bay tide gauge 15052500 record", url: "https://waterdata.usgs.gov/ak/nwis/uv/?site_no=15052500"},
        {name: "Juneau Glacial Flood Dashboard：历史洪水事件表", url: "https://juneauflood.org/#/flood-events"}
      ]
    },
    {
      id: "PE-RASAC-20230200",
      date: "2023-02-01",
      dateText: "2023 年 2 月（具体日期以论文月份为准，月初占位）",
      name: "秘鲁 Cordillera Huayhuash Lake Rasac 冰湖溃决洪水",
      place: "秘鲁安第斯 Cordillera Huayhuash 山脉 Rasac 谷地 Lake Rasac（海拔 4,654 m），下游 Jahuacocha/Achin 溪谷",
      country: "秘鲁",
      lat: -10.264, lng: -76.938,
      coordNote: "论文给出的 Lake Rasac 坐标 76°56′18″W, 10°15′50″S（≈-10.2639, -76.9383），海拔 4,654 m",
      type: "冰缘脊/冰碛体崩塌入湖 → 冰湖溃决洪水（GLOF）",
      category: "glof",
      process: "2023 年 2 月，秘鲁 Cordillera Huayhuash 的 Lake Rasac 发生溃决。NHESS（2025）与 EGU 预印本研究指出，溃决由冰缘脊约 110–150 万 m³ 物质崩塌入湖触发，低温多年冻土升温削弱了湖岸稳定性。该湖面积约 5.3–6.4 万 m²、估计库容约 30 万 m³，溃决后湖水基本排空。",
      impact: "洪水沿 Jahuacocha/Achin 溪谷下泄，冲毁下游小径、桥梁与牧道设施；未见人员伤亡报告。该事件被秘鲁 INAIGEM 列入近年 Huayhuash 山脉代表性 GLOF 案例。",
      volumeM3: 300000,
      deaths: 0,
      sourceCount: 3,
      heat: 2,
      authority: "NHESS 2025 论文、EGU Copernicus 预印本（egusphere-2024-2316）、秘鲁 INAIGEM",
      dedupNote: "与 2025-04-28 秘鲁 Vallunaraju GLOF（Huaraz 地区）为不同山脉、不同年份事件；date 以 2023-02-01 占位并在 dateText 说明仅有月份级精度。",
      sources: [
        {name: "EGU/Copernicus：Causes, consequences and implications of the 2023 landslide-induced Lake Rasac GLOF", url: "https://egusphere.copernicus.org/preprints/2024/egusphere-2024-2316/"},
        {name: "NHESS：The 2023 Lake Rasac GLOF, Peru（2025）", url: "https://www.nat-hazards-earth-syst-sci.net/"}
      ]
    },
    {
      id: "GL-DICKSONFJORD-20230916",
      date: "2023-09-16",
      dateText: "2023-09-16（格陵兰 Dickson Fjord）",
      name: "格陵兰 Dickson Fjord 岩冰崩—200 米海啸—持续 9 天全球驻波",
      place: "格陵兰东部 Dickson Fjord 峡湾，Erikshavn 岛附近岩坡与冰川交汇处；驻波信号被全球地震台网记录",
      country: "格陵兰",
      lat: 72.808, lng: -26.944,
      coordNote: "Science（2024，Svennevig 等）给出的 Dickson Fjord 岩冰崩位置约 72.808, -26.944",
      type: "岩体崩塌 + 冰崩 → 峡湾海啸（tsunami）→ 持续驻波（seiche）",
      category: "ice-rock-avalanche",
      process: "2023 年 9 月 16 日，格陵兰东部 Dickson Fjord 峡湾一侧约 2,550 万 m³ 岩体连同冰川冰体崩落入峡湾，产生爬高约 200 m 的海啸，并激发周期约 90 秒的峡湾驻波。该驻波以 10.88 分钟为周期持续振荡 9 天以上，被全球地震台网连续记录，是首次观测到持续数日的此类信号。Science（2024，Svennevig 等）研究指出，冰川侵蚀使岩坡失去支撑是崩塌的关键诱因；事件为 2025 年阿拉斯加 Tracy Arm 481 米滑坡海啸提供了直接的历史对照。",
      impact: "峡湾内测量设备与营地受损，无人员伤亡（该区人迹罕至）；但驻波信号被误判为持续不明地震事件达 9 天，直至卫星影像确认岩崩后才定位源区，对全球地震监测与海啸预警体系提出新课题。",
      volumeM3: 25500000,
      deaths: 0,
      sourceCount: 8,
      heat: 4,
      authority: "Science（2024，Svennevig 等，DOI 10.1126/science.adi8145）、丹麦地质调查局（GEUS）、哥本哈根大学、全球地震台网",
      dedupNote: "与 2025-08-10 美国阿拉斯加 Tracy Arm 481 米滑坡海啸（US-TRACYARM-20250810）同属'岩崩—海啸—驻波'链，Tracy Arm 论文明确引用本事件作为对照，二者地点与年份不同，保持独立点位；与 1958 年 Lituya Bay 事件亦不同。",
      sources: [
        {name: "Science：A rock-ice avalanche and tsunami in Dickson Fjord, Greenland（2024，DOI 10.1126/science.adi8145）", url: "https://doi.org/10.1126/science.adi8145"},
        {name: "GEUS：Dickson Fjord landslide-tsunami 2023", url: "https://www.geus.dk/"}
      ]
    },
    {
      id: "AT-ALPS-20230203",
      date: "2023-02-03",
      dateText: "2023-02-03 至 02-05（奥地利蒂罗尔/福拉尔贝格及意大利南蒂罗尔）",
      name: "2023年2月奥地利—意大利阿尔卑斯山区系列雪崩",
      place: "奥地利西部蒂罗尔州（厄茨塔尔山谷、齐勒河谷、小瓦尔瑟河谷）与福拉尔贝格州、意大利南蒂罗尔利莫山口附近",
      country: "奥地利 / 意大利",
      lat: 47.2,
      lng: 10.8,
      coordNote: "蒂罗尔州西部近似中心；同轮跨国多山谷雪崩，误差可能数十公里",
      type: "持续强降雪与大风 → 野雪区多起雪崩",
      category: "snow_avalanche",
      process: "2023 年 2 月 3 日起，奥地利西部持续强降雪与大风使雪崩风险升至 4 级（5 级制），蒂罗尔州控制中心单周六即收到 30 起雪崩报告。厄茨塔尔山谷一名 32 岁中国滑雪者离开标记雪道拍摄视频时触发约 150 m 宽雪崩遇难；齐勒河谷一名 17 岁新西兰滑雪冠军 Will Cousins 遇难；另有一名铲雪车司机、一名 55 岁德国男子及意大利南蒂罗尔一名 31 岁德国女子等遇难。",
      impact: "奥地利 8 人死亡（新华社 2-5 口径，含 1 名中国公民），连同意大利南蒂罗尔 1 死合计 9 死（AP/参考消息；部分综合报道称 11 死）；中国驻奥地利大使馆 2 月 5 日确认中国公民遇难并发布安全提醒。",
      volumeM3: null,
      deaths: 9,
      sourceCount: 5,
      heat: 3,
      authority: "奥地利警方、中国驻奥地利大使馆、新华社、AP/参考消息、杭州网综合",
      dedupNote: "与 2022-02-04 奥地利系列雪崩相隔一年，属不同冬季事件；与 2023-04-09 Armancette 冰川崩塌（已入库）地点与机制不同。",
      sources: [
        {name: "新华社/央视网：奥地利发生多次雪崩致8人死亡（含1名中国公民，2023-02-05）", url: "https://big5.cctv.com/gate/big5/news.cctv.com/2023/02/06/ARTI9VwXkWTGIQDXpbjM1iKn230206.shtml"},
        {name: "参考消息/腾讯新闻：阿尔卑斯山区遭遇强降雪，意大利、奥地利发生多起雪崩已致9人死亡（2023-02-06）", url: "https://news.qq.com/rain/a/20230206A03JRX00"},
        {name: "百度百科：2·3阿尔卑斯山区雪崩", url: "https://baike.baidu.com/item/2%C2%B73%E9%98%BF%E5%B0%94%E5%8D%91%E6%96%AF%E5%B1%B1%E5%8C%BA%E9%9B%AA%E5%B4%A9/62641432"}
      ]
    },
    {
      id: "PK-SHOUNTER-20230527",
      date: "2023-05-27",
      dateText: "2023-05-26 深夜至 05-27 凌晨（巴基斯坦当地时间）",
      name: "巴基斯坦 Shounter Pass 游牧民雪崩",
      place: "巴基斯坦吉尔吉特-巴尔蒂斯坦 Astore 县 Shounter Pass（4,420 m）Chambeli 一带，连接阿扎德克什米尔",
      country: "巴基斯坦",
      lat: 34.85,
      lng: 74.55,
      coordNote: "Shounter Pass 近似坐标；海拔 4,420 m（路透/AP）",
      type: "强降雨与晚季降雪触发雪崩掩埋游牧队伍",
      category: "snow_avalanche",
      process: "2023 年 5 月 26 日深夜至 27 日凌晨，一支将山羊群从阿扎德克什米尔 Kel 赶往 Astore 夏季牧场、以旁遮普游牧民为主的队伍在 Shounter Pass Chambeli 一带遭雪崩掩埋。两架军用直升机与当地救援队在 4,270–4,420 m 复杂地形中施救，地区政府宣布医院进入紧急状态。",
      impact: "11 人死亡（含 4 名妇女与 1 名 4 岁男童），13–25 人受伤（路透 13 伤、AP 25 伤）；巴总理夏巴兹·谢里夫称此类事件与气候变化导致的降雪模式推迟有关。",
      volumeM3: null,
      deaths: 11,
      sourceCount: 4,
      heat: 3,
      authority: "巴基斯坦国家灾害管理局（NDMA）、吉尔吉特-巴尔蒂斯坦信息部、路透社、AP、EFE",
      dedupNote: "与 2026-12-27 同县 Astore 雪崩（IN-GUREZ/PK-ASTORE-20261227）年份不同；与 2023 年 Shishper GLOF（已入库）地点与机制均不同。",
      sources: [
        {name: "Reuters：Avalanche in northern Pakistan kills 11 members of nomadic tribe（2023-05-27）", url: "https://www.reuters.com/world/asia-pacific/avalanche-kills-11-members-nomadic-tribe-northern-pakistan-2023-05-27/"},
        {name: "AP / CTV News：Avalanche kills 11 members of nomadic tribe in northern Pakistan（2023-05-27）", url: "https://www.ctvnews.ca/climate-and-environment/article/avalanche-in-northern-pakistan-kills-11-members-of-nomadic-tribe"},
        {name: "EFE：Shounter Pass avalanche in northern Pakistan kills 11（2023-05-28）", url: "https://pre.efe.com/en/latest-news/2023-05-28/shounter-pass-avalanche-in-northern-pakistan-kills-11/"}
      ]
    },
    {
      id: "CN-XISHABANGMA-20231007",
      date: "2023-10-07",
      dateText: "2023-10-07 下午（西藏自治区日喀则市聂拉木县）",
      name: "中国西藏希夏邦马峰 10·7 登山雪崩",
      place: "中国西藏自治区日喀则市聂拉木县希夏邦马峰（8,027 m）海拔约 7,600 m 与 8,000 m 处",
      country: "中国",
      lat: 28.35,
      lng: 85.78,
      coordNote: "希夏邦马峰近似坐标 28°21′N, 85°47′E；雪崩发生于高海拔登山线路",
      type: "高海拔登山雪崩",
      category: "snow_avalanche",
      process: "2023 年 10 月 7 日下午，希夏邦马峰海拔 7,600 余米与 8,000 m 处发生雪崩，登山者被卷入。西藏自治区体育局随即暂停该峰登山活动并组织救援；重伤者伤情稳定，其余登山者有序下撤至大本营，轻伤者与重伤者分别于 10 月 9 日、10 日经吉隆口岸返回尼泊尔。",
      impact: "2 人遇难（1 名美国籍、1 名尼泊尔籍登山者）、2 人失踪（1 美、1 尼）、1 名尼泊尔籍登山者重伤。",
      volumeM3: null,
      deaths: 2,
      sourceCount: 4,
      heat: 3,
      authority: "西藏自治区体育局、央视新闻、中国新闻网、央广网、光明网",
      dedupNote: "与 2026 年吉隆—拉苏瓦 8·26 冰岩崩级联灾害不同年份与机制；本条为高海拔登山积雪型雪崩。",
      sources: [
        {name: "中国新闻网：西藏希夏邦马峰发生雪崩 登山者2人遇难2人失踪1人重伤（2023-10-07）", url: "https://m.chinanews.com/wap/detail/cht/zw/10090534.shtml"},
        {name: "央广网/央视新闻：西藏希夏邦马峰发生雪崩（2023-10-08）", url: "https://news.cnr.cn/native/gd/20231008/t20231008_526443553.shtml"},
        {name: "百度百科：10·7希夏邦马峰雪崩", url: "https://baike.baidu.com/item/10%C2%B77%E5%B8%8C%E5%A4%8F%E9%82%A6%E9%A9%AC%E5%B3%B0%E9%9B%AA%E5%B4%A9/63565202"}
      ]
    }
  ]
};
