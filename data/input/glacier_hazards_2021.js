/* 2021 全球冰川灾害事件数据集（2026-11-29 按 A–H 八分区规则检索补录）
 * 说明：与 glacier_hazards_2020/2023/2024/2025/2026.js 同字段格式，按网页端年份选择切换。
 *   同一事件的多家报道已合并，以官方机构 / 通讯社 / 同行评议论文为准。
 * heat（热度）依据检索中独立报道来源数量分档：
 *   1: 1 条  2: 2-3 条  3: 4-6 条  4: 7-12 条  5: >12 条
 * 坐标为地点近似定位或未在权威源直接给出的区域中心，均已在 coordNote 说明。
 */
window.GLACIER_EVENTS_2021 = {
  year: 2021,
  generatedAt: "2026-11-29",
  scope: "2021-01-01 至 2021-12-31 全球冰川/冰岩/冰湖相关灾害事件",
  methodology: "按全球主要冰川作用山区 A–H 八分区独立检索（after:2021-01-01 before:2022-01-01），每组至少 1 次，通用词仅作补充；对命中事件逐条核验权威来源、坐标、伤亡与机制，同一事件多家报道合并。排除普通雪崩与非冰川相关洪水、仅预警未成灾事件。与 2020/2023/2024/2025/2026 数据集分库存放，网页端按年份切换。",
  events: [
    {
      id: "IN-CHAMOLI-20210207",
      date: "2021-02-07",
      dateText: "2021-02-07 上午约 10:08（印度北阿坎德邦查莫利县）",
      name: "印度查莫利 Ronti 峰冰岩崩—长程碎屑流—堵江溃决灾害链",
      place: "印度北阿坎德邦查莫利县 Ronti Gad 谷地 Ronti 峰西坡（Nanda Devi 山群），沿 Rishiganga—Dhauliganga 河谷下泄，摧毁 Rishi Ganga 与 Tapovan Vishnugad 两座水电站",
      country: "印度",
      lat: 30.434, lng: 79.873,
      coordNote: "取 Science（Shugar 等 2021）与中科院/地质调查论文给出的 Ronti 峰崩塌源区坐标约 30.43, 79.87",
      type: "高位岩冰崩（约 80% 岩 + 20% 冰）→ 碎屑流 → 堵江 → 溃决洪水灾害链",
      category: "ice-rock-avalanche",
      process: "2021 年 2 月 7 日，查莫利县 Ronti 峰海拔约 5,500–5,600 m 处一块约 2,700 万 m³ 的岩体连同约 550 万 m³ 悬挂冰川整体崩落（80% 岩石、20% 冰），沿 Ronti Gad 谷地高速运动并铲刮放大，转化为碎屑流后冲入 Rishiganga 与 Dhauliganga 河谷。崩塌体在狭窄谷地形成堰塞坝并溃决，形成长程洪水灾害链（水平距离 >17.6 km、高差约 4,300 m，历时约 1,247 s，前缘速度约 23 m/s）。Science（2021，53 位科学家联合研究，DOI 10.1126/science.abh4455）证实源区并无足以致灾的大型冰湖，排除了初期的 GLOF 猜测；冰川冰在 3,200 m 高差内几乎全部转化为水，是灾害急剧放大的关键。滑坡前数日异常升温导致冰雪融水沿裂隙渗入被认为是诱发因素之一。",
      impact: "超过 200 人死亡或失踪（多数为水电站外来务工人员）；两座在建/运行水电站（Rishi Ganga、Tapovan Vishnugad）被彻底摧毁，多座桥梁与道路损毁，冲击波推平约 20 公顷森林。事件引发喜马拉雅脆弱生态区水电开发的广泛争论。",
      volumeM3: 27000000,
      deaths: 200,
      sourceCount: 12,
      heat: 5,
      authority: "Science（Shugar 等 2021，DOI 10.1126/science.abh4455）、印度 NDMA、苏黎世大学/WSL/ETH、加拿大卡尔加里大学、 gapHAZ 研究组、中科院、中国地质调查局、UNESCAP/ICIMOD",
      dedupNote: "本平台 2023 库 dedupNote 已明确与本事件区分；与 2013 年 Kedarnath 洪水、2026 年吉隆 8·26 事件（成因类似但地点年份不同）均为独立事件。普通雪崩（如 2022 年 Gangotri 登山雪崩）不属此类。",
      sources: [
        {name: "Science：A massive rock and ice avalanche caused the 2021 disaster at Chamoli（DOI 10.1126/science.abh4455）", url: "https://doi.org/10.1126/science.abh4455"},
        {name: "苏黎世大学：Chamoli Disaster Could Happen Again（UZH/WSL/ETH 联合分析）", url: "https://www.geo.uzh.ch/en/news/2021/chamoli-disaster.html"},
        {name: "波茨坦大学：Anatomy of a catastrophe — February 2021 Uttarakhand disaster", url: "https://www.uni-potsdam.de/en/pressreleases/detail/2021-06-11-anatomy-of-a-catastrophe-international-study-to-february-2021-uttarakhand-disaster"},
        {name: "中国地质调查局期刊：印度查莫利“2·7”冰岩山崩堵江溃决洪水灾害链研究", url: "http://en.cgsjournals.com/cn/article/id/612e0b0bed73f864dcc970cd"}
      ]
    },
    {
      id: "CN-SEDONGPU-20210322",
      date: "2021-03-22",
      dateText: "2021-03-22 约 23:00（西藏林芝加拉村色东普沟，雅鲁藏布江大拐弯）",
      name: "中国西藏色东普沟冰岩崩—碎屑流堵江事件（3·22）",
      place: "中国西藏自治区林芝市米林/加拉村色东普沟，雅鲁藏布江下游大拐弯段左岸，堵江点位于加拉村下游",
      country: "中国",
      lat: 29.748, lng: 94.938,
      coordNote: "沿用本平台 2024 库色东普沟同一堵江点坐标（中科院 N29°44′54″/E94°56′17″ ≈ 29.748, 94.938）",
      type: "高位冰岩崩（约 5,000 万 m³）→ 高速碎屑流 → 堵江 → 水位暴涨",
      category: "ice-rock-avalanche",
      process: "2021 年 3 月 22 日 23 时前后，色东普沟海拔约 6,500 m 山脊处发生约 5,000 万 m³ 的冰岩崩塌，崩塌体转化为高度流动的碎屑流并在约 5 分钟内冲出沟口、撞击对岸堆积成坝，导致雅鲁藏布江下游水位瞬时上涨 2 m 余、总计上涨约 11 m。中科院青藏高原所通过在堵江点架设宽频带地震台站反演（Landslides 论文）将过程分为整体崩塌、铲刮侵蚀、沟口堵江三阶段，估算碎屑流体积约 5,000 万 m³；第二次青藏科考建立的色东普沟冰崩堵江监测预警平台第一时间捕获异常水位并通报林芝市。崩塌发生在正气温异常期间，事件后 4–9 月沟谷内超强侵蚀约 2.7 亿 m³ 物质持续汇入雅江。",
      impact: "未造成人员伤亡，但雅江水位暴涨十余米对沿岸居民与交通线路构成重大威胁；堵江规模小于 2018 年 10 月事件，监测预警体系发挥了关键作用。",
      volumeM3: 50000000,
      deaths: 0,
      sourceCount: 4,
      heat: 3,
      authority: "中国科学院青藏高原研究所（Landslides 论文）、第二次青藏高原综合科学考察研究、中科院院士团队、林芝市人民政府",
      dedupNote: "与 2018 年 10 月同沟两次冰崩堵江、2024 年 4·15/5·14 两次堵江（CN-SEDONGPU-20240514，本平台 2024 库）为同地点不同年份的独立事件，务必保持独立点位、不得合并。",
      sources: [
        {name: "中科院青藏高原所：地震波分析揭示 2021 雅鲁藏布江大拐弯冰崩堵江事件过程（Landslides）", url: "https://itpcas.cas.cn/new_kycg/new_kyjz/202212/t20221222_6587768.html"},
        {name: "第二次青藏科考：雅江冰崩堵江灾害监测预警体系发挥重要作用", url: "http://step.ac.cn/info/14912"},
        {name: "The Cryosphere：A ~50 Mm3 ice-rock avalanche on 22 March 2021 in the Sedongpu valley", url: "https://tc.copernicus.org/preprints/tc-2021-306/"}
      ]
    },
    {
      id: "NP-MELAMCHI-20210615",
      date: "2021-06-15",
      dateText: "2021-06-15 夜间（尼泊尔辛杜帕尔乔克县 Melamchi 镇）",
      name: "尼泊尔 Melamchi 级联洪水灾害（冰川环境溃决—滑坡堵江—溃决）",
      place: "尼泊尔辛杜帕尔乔克县 Melamchi 河与 Indrawati 河流域，Pemdang Khola 支沟至 Melamchi Bazaar，下游 Dolalghat",
      country: "尼泊尔",
      lat: 27.96, lng: 85.53,
      coordNote: "取 Melamchi Bazaar 区域中心近似坐标（约 27.96, 85.53）；源区位于上游冰川环境支沟",
      type: "冰川融雪/小型冰湖溃决 → 滑坡堵江 → 溃决洪水 → 泥石流级联灾害",
      category: "debris_flow",
      process: "2021 年 6 月 15 日夜间，Melamchi 河爆发特大规模泥石流洪水。ICIMOD 灾害特别工作组评估指出，灾害不能归因于单一因素：前期降水偏多 129%、冰川退缩区冰碛物与雪融水在 Pemdang Khola 上游平台蓄积，小型冰湖溃决提供额外水量，水流漫过 Bremthang 老滑坡堆积体强烈侵蚀，最终在 Melamchigaon 触发大规模滑坡堵江，DHM 水位数据先降 45 分钟再骤升证明堵江溃决过程。洪水裹挟巨量泥沙石块下泄 54 km 至 Dolalghat，paraglacial（冰缘）地形使灾害级联放大。初期曾被广泛猜测为 GLOF，ICIMOD 与后续研究明确其为多因素级联灾害。",
      impact: "官方确认 5 人死亡、20 人失踪、6 人受伤（后续统计死亡上升至约 21–25 人）；337 栋房屋完全损毁、525 户家庭流离失所，13 座悬索桥、7 座车行桥与大量道路被毁，Melamchi 饮用水工程取水设施被淤埋，259 家企业受损，直接损失逾 10 亿卢比。",
      volumeM3: null,
      deaths: 21,
      sourceCount: 6,
      heat: 4,
      authority: "ICIMOD 灾害特别工作组、尼泊尔 DHM、NDRRMA、路透社、The Landslide Blog、成都理工大学地灾国重实验室",
      dedupNote: "灾害链上游含小型冰湖溃决与冰缘过程，按冰冻圈相关级联灾害收录；与 2016 年 Bhote Koshi GLOF、2021 年 Manang 洪水、2022 年 Tamakoshi 洪水均为不同事件。死亡数字随时间口径变化，本库取后续主流统计约 21 人并在 impact 说明初报。",
      sources: [
        {name: "ICIMOD：The Melamchi flood disaster — Cascading hazard and multihazard risk management", url: "https://www.icimod.org/?p=34677"},
        {name: "ICIMOD：Melamchi flood disaster full assessment（2021-07）", url: "https://www.icimod.org/article/the-melamchi-flood-disaster/"},
        {name: "Wikipedia：2021 Melamchi flood", url: "https://en.wikipedia.org/wiki/2021_Melamchi_flood"}
      ]
    },
    {
      id: "GL-ASSAPAAT-20210613",
      date: "2021-06-13",
      dateText: "2021-06-13 当地时间 04:04（西格陵兰 Nuussuaq 半岛南岸 Vaigat 海峡）",
      name: "格陵兰 Assapaat 冻土碎屑崩（多年冻土冰胶结崩塌）",
      place: "西格陵兰 Nuussuaq 半岛南岸 Assapaat，面向 Vaigat 海峡（70°19′09″N, 52°59′48″W）",
      country: "格陵兰",
      lat: 70.319, lng: -52.997,
      coordNote: "Landslides 论文直接给出坐标 70°19′09″N, 52°59′48″W（≈70.319, -52.997）",
      type: "多年冻土胶结碎屑坡失稳 → 冻土碎屑崩（frozen debris avalanche）→ 入海",
      category: "ice-rock-avalanche",
      process: "2021 年 6 月 13 日凌晨，Assapaat 一处海拔 600–880 m 的多年冻土胶结岩屑坡（约 690 万 m³）失稳，沿 2.4 km 路径经两阶段铲刮裹挟，总体积增至约 1,830–2,590 万 m³，约 390 万 m³ 物质进入 Vaigat 海峡。Landslides（2022，DOI 10.1007/s10346-022-01922-7）指出，冰胶结基质升温至临界导致抗剪强度下降是失稳主因，是本区冻土接近临界状态的信号。与附近 1952/2000 年事件不同，本次未观测到海啸（第二阶段铲刮与坡度变缓降低了流动性）。",
      impact: "未报告海啸与人员伤亡；作为北极升温背景下多年冻土坡体失稳的典型案例，被 GEUS 与国际冰冻圈界广泛引用，凸显北极关键坡体监测数据（降水、融雪、地温）的缺失。",
      volumeM3: 18300000,
      deaths: 0,
      sourceCount: 3,
      heat: 2,
      authority: "Landslides（Springer，2022，DOI 10.1007/s10346-022-01922-7）、丹麦地质调查局（GEUS）、哥本哈根大学、国际冰冻圈学会（ICCI）",
      dedupNote: "与 2017 年 Karrat 岩崩海啸（致 4 人死亡，Nuugaatsiaq）、2020-11 同区 9,000 万 m³ 滑坡、2023-09 格陵兰 Dickson Fjord 岩冰崩海啸（本平台 2023 库）均为不同事件；本次虽入海但未产生海啸，机制说明中已注明。",
      sources: [
        {name: "Landslides：The June 2021 Assapaat landslide, West Greenland（DOI 10.1007/s10346-022-01922-7）", url: "https://doi.org/10.1007/s10346-022-01922-7"},
        {name: "GEUS：A large frozen debris avalanche entraining warming permafrost ground", url: "https://pub.geus.dk/en/publications/a-large-frozen-debris-avalanche-entraining-warming-permafrost-gro"},
        {name: "ICCI：Warming Permafrost Increases Frequency of Devastating Landslides in Greenland", url: "https://iccinet.org/?p=3371"}
      ]
    },
    {
      id: "IS-GRIMSVOTN-20211124",
      date: "2021-11-24",
      dateText: "2021-11-14 至 12-10（冰下湖排水，12-04 达排泄峰值；火山口冰面沉降 15 m）",
      name: "冰岛 Grímsvötn 冰下湖 jökulhlaup（冰川溃决洪水）",
      place: "冰岛东南部 Vatnajökull 冰帽下 Grímsvötn 火山冰下湖，洪水沿约 50 km 冰下通道从 Gígjukvísl 河口排出",
      country: "冰岛",
      lat: 64.42, lng: -17.33,
      coordNote: "取 Grímsvötn 火山口/冰下湖区域中心近似坐标（约 64.42, -17.33）",
      category: "jokulhlaup",
      type: "火山冰下湖溃决 → 冰川洪水（jökulhlaup）→ 冰面沉降与火山活动扰动",
      process: "2021 年 11 月 24 日起，Vatnajökull 冰帽下 Grímsvötn 冰下湖开始排水，持续至 12 月 10 日，释放水量约 0.92 km³，12 月 4 日排泄流量峰值约 3,500 m³/s。ICEYE X 波段雷达每日重复影像与 GNSS 观测显示，洪水波以约 7 km/天沿冰下通道传播，最大水平冰流速约 3 m/天（约为冬季正常的 5 倍），冰面沉降速率峰值达 1.0 m/天，火山口上方冰盖累计沉降约 15–17 m（12 月 5–6 日测得最大 77 m），一度引发火山喷发风险担忧，航空色码短暂升至橙色后回落。",
      impact: "洪水经 Gígjukvísl 下泄，冰岛气象局（IMO）发布民防警戒；未见人员伤亡与重大财产损失报告，但冰面沉降与冰下水量重新分布对冰盖动力学与火山监测具有重要意义。",
      volumeM3: 920000000,
      deaths: 0,
      sourceCount: 3,
      heat: 2,
      authority: "冰岛气象局（IMO）、冰岛大学地球科学研究所、ICEYE SAR 研究团队、史密森尼全球火山活动计划（GVP）、AGU/EGU 2024 会议论文",
      dedupNote: "冰岛 jökulhlaup 为周期性事件，本次（2021-11 至 12）与 2022-10 的较小规模排水、以及 Skaftá 锅穴洪水（2021-09 西/东锅）为独立事件；本库按年份分列，不与 2022 库合并。",
      sources: [
        {name: "EGU/AGU：New insights into slowly rising jökulhlaups from Grímsvötn deduced from ICEYE SAR（2024）", url: "https://ui.adsabs.harvard.edu/link_gateway/2024EGUGA..2618204M/PUB_HTML"},
        {name: "Smithsonian GVP：Volcanic Activity Report on Grímsvötn — March 2022", url: "https://a.cf11.si.edu/showreport.cfm?doi=10.5479/si.GVP.BGVN202203-373010"},
        {name: "VolcanoDiscovery：Grímsvötn subglacial meltwater flood — ice subsides 15 m（2021-11-29）", url: "https://www.volcanodiscovery.com/it/grimsvoetn/news/149341/"}
      ]
    },
    {
      id: "IS-SKAFTA-20210905",
      date: "2021-09-05",
      dateText: "2021-09-01 西 Skaftárketill 锅穴溃决；09-05 东锅穴溃决，09-06 洪水抵达环岛公路",
      name: "冰岛 Skaftá 河双锅穴冰川溃决洪水（2021 年 9 月）",
      place: "冰岛 Vatnajökull 冰帽 Skaftárketill 东、西地热锅穴，洪水沿冰下约 40 km 与 Skaftá 河床约 28 km 下泄至 Ásar 附近环岛公路",
      country: "冰岛",
      lat: 64.05, lng: -18.6,
      coordNote: "取 Skaftárketill 锅穴区域中心近似坐标（约 64.05, -18.6）",
      type: "地热锅穴（cauldron）融水溃决 → 冰川洪水（jökulhlaup）",
      category: "jokulhlaup",
      process: "2021 年 9 月 1 日与 9 月 5 日，Vatnajökull 冰帽西部与东部 Skaftárketill 地热锅穴相继发生溃决洪水，两股洪水汇入 Skaftá 河。东锅穴洪水前锅穴冰面在 24 小时内沉降约 1 m，最大流量预估接近 2018 年（约 2,000 m³/s）。冰岛气象局发布民防警戒，洪水携带大量泥沙漫溢 Skaftá 河沿岸道路。",
      impact: "环岛公路部分路段受洪水与淤泥影响一度封闭，沿岸高浓度硫化氢（H₂S）气体与裂缝对游客构成风险；未见人员伤亡报告。",
      volumeM3: null,
      deaths: 0,
      sourceCount: 2,
      heat: 2,
      authority: "冰岛气象局（IMO）、冰岛民防与应急管理司、The Watchers、mbl.is",
      dedupNote: "与 2021-11 至 12 月 Grímsvötn 冰下湖洪水（IS-GRIMSVOTN-20211124）为不同源区、不同时间的独立事件；与 2015/2018 年 Skaftá 洪水亦分开记录。",
      sources: [
        {name: "The Watchers：Another glacial outburst flood at Vatnajökull — Skaftá river（2021-09-06）", url: "https://watchers.news/2021/09/06/glacier-outburst-flood-in-skaft-river-civil-protection-s-alert-phase-in-force-more/"},
        {name: "Icelandic Met Office：Glacial outburst flood advisories（Skaftá/Grímsvötn）", url: "https://en.vedur.is/"}
      ]
    }
  ]
};
