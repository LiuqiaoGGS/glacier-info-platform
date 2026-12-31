/* 2025 全球冰川灾害事件数据集（2026-11-27 由年度测试检索补录）
 * 说明：与 glacier_hazards_2026.js 同字段格式，按网页端年份选择切换。
 *   同一事件的多家报道已合并，以官方机构 / 通讯社 / 权威百科 / 同行评议论文为准。
 * heat（热度）依据检索中独立报道来源数量分档：
 *   1: 1 条  2: 2-3 条  3: 4-6 条  4: 7-12 条  5: >12 条
 * 坐标为地点近似定位，灾害源区坐标误差可能为数公里。
 */
window.GLACIER_EVENTS_2025 = {
  year: 2025,
  generatedAt: "2026-11-28",
  scope: "2025-01-01 至 2025-12-31 全球冰川/冰岩/冰湖相关灾害事件",
  methodology: "按全球主要冰川作用山区 A–H 八分区独立检索（after:2025-01-01 before:2026-01-01），对命中事件逐条核验权威来源、坐标、伤亡与机制；同一事件多家报道合并，热度按独立来源数分档。与 2026 数据集分库存放，网页端按年份切换。",
  events: [
    {
      id: "PE-VALLUNARAJU-20250428",
      date: "2025-04-28",
      dateText: "2025-04-28 03:30 左右（秘鲁当地时间）",
      name: "秘鲁瓦拉斯 Vallunaraju 冰湖溃决—碎屑流灾害",
      place: "秘鲁安卡什大区瓦拉斯（Huaraz），Vallunaraju 峰（5,680 m）冰川末端小湖，沿 Casca 河下泄至瓦拉斯城区",
      country: "秘鲁",
      lat: -9.450, lng: -77.454,
      coordNote: "Eos/Landslide Blog 标注的源区陡坡位置（-9.44993, -77.45431）；瓦拉斯市区在下游数公里",
      type: "岩体崩落入湖 → 冰湖溃决洪水（GLOF）→ 碎屑流",
      category: "glof",
      process: "2025 年 4 月 28 日凌晨，Vallunaraju 峰冰川末端一座约 5 万 m³ 的小型冰湖上方发生岩体崩落（登山者形容声如货运列车），巨石砸入湖中激起涌浪并冲溃湖岸，形成高速碎屑流沿 Casca 河下泄，直抵瓦拉斯城区边缘。苏黎世大学 Christian Huggel 依据登山者视频与 Planet 卫星影像判断：岩崩发生在距冰川边缘约 300 m 处，湖泊约为 1970 年代 Vallunaraju 冰川退缩后形成；崩塌前一天该坡体已有前兆性失稳。",
      impact: "约 15 栋建筑被毁、100 余栋房屋受损，3 座桥梁与道路垮塌，并造成停电与供水中断；死亡 2–3 人（ECHO 口径 2 死、5 失踪、约 100 伤；COER Áncash 通报 1 名 10 月龄婴儿死亡、1 名 24 岁女性失踪）。该湖距 Palcacocha 湖仅约 10 km——后者是 Lliuya v. RWE 气候诉讼案标的，1941 年曾溃决致约 4,000 人死亡。",
      volumeM3: 50000,
      deaths: 2,
      sourceCount: 6,
      heat: 3,
      authority: "NASA Earth Observatory、Eos/Landslide Blog（Dave Petley）、EClim 与苏黎世大学 Huggel、ReliefWeb/ECHO Daily Flash、COER Áncash、INAIGEM",
      dedupNote: "死亡人数存在 2–3 人的口径差异，取 ECHO 通报的 2 死为 deaths 主值，正文并列保留 3 人上限与婴儿/失踪者通报。与同区 1941 年 Palcacocha 溃决为不同事件；与 2026 年库无重复。",
      sources: [
        {name: "NASA Earth Observatory：A Destructive Glacial Outburst Flood in Peru（2025-05-31）", url: "https://www.naturalhazards.nasa.gov/images/154377/a-destructive-glacial-outburst-flood-in-peru"},
        {name: "Eos Landslide Blog：28 April 2025 GLOF/landslide at Vallunaraju", url: "https://eos.org/thelandslideblog/vallunaraju-1"},
        {name: "EClim：New GLOF Disaster Strikes Near Huaraz, Peru", url: "https://eclim-research.ch/?p=4076"},
        {name: "ReliefWeb/ECHO Daily Flash：Peru Landslide and flood（2025-04-30）", url: "https://reliefweb.int/node/4149708"}
      ]
    },
    {
      id: "CH-BLATTEN-20250528",
      date: "2025-05-28",
      dateText: "2025-05-28 15:24 CEST",
      name: "瑞士布拉滕 Blatten 村 Birch 冰川冰岩崩—堰塞洪水灾害",
      place: "瑞士瓦莱州 Lötschental 谷布拉滕村（Blatten），上方 Kleines Nesthorn（小内斯特峰）与 Birch 冰川；下方 Lonza 河",
      country: "瑞士",
      lat: 46.420, lng: 7.820,
      coordNote: "布拉滕村中心约 46.42028, 7.81972（海拔 1,542 m）；崩塌源区 Kleines Nesthorn 在村上方约 2,600 m",
      type: "高位岩崩 → 冰川整体失稳 → 冰岩碎屑崩塌 → 堵河成湖",
      category: "ice-rock-avalanche",
      process: "2025 年 5 月中旬起，Kleines Nesthorn 山体约 400–600 万 m³ 岩体持续崩落至下方 Birch 冰川，巨大载荷使冰川加速下移并失稳。5 月 28 日 15:24，约 900 万 m³ 冰、泥与岩石从约 2,600 m 高处整体崩落，碎屑锥沿谷地铺开约 2 km 长、200 m 宽、200 m 深，掩埋布拉滕村约 90%，堵塞 Lonza 河形成堰塞湖，剩余房屋随后被湖水淹没。崩塌产生相当于 M3.1 地震的震动信号；由于 5 月 17 日与 19 日先后实施部分及全员疏散，300 名村民幸免于难。",
      impact: "村庄约 90% 面积被毁，全部居民失去家园；1 名未撤离的牧羊人确认遇难。保险公司估算损失约 2.55 亿瑞士法郎（约 2.8 亿欧元）。灾后成立“新布拉滕”工作组，75% 村民选择留在原地重建，首批居民已获准返回旧村边缘完好房屋。",
      volumeM3: 9000000,
      deaths: 1,
      sourceCount: 14,
      heat: 5,
      authority: "Swissinfo/Keystone-SDA、Reuters、AP、德国之声（DW）、维基百科 Blatten (Lötschen)、瑞士瓦莱州政府",
      dedupNote: "现库 CH-RANDA-20261124（Weisshorn 悬挂冰川崩塌）的 dedupNote 曾将本事件作为历史对照提及，但原 2026 库未正式收录；本条为 2025 年独立点位，两者地点、时间、机制均不同。与 2023 年 Brienz/Brinzauls 疏散事件亦不同。",
      sources: [
        {name: "Swissinfo：瑞士历史上最致命的地质滑坡事件（含 Blatten 900 万 m³）", url: "https://www.swissinfo.ch/chi/society/%e7%91%9e%e5%a3%ab%e5%8e%86%e5%8f%b2%e4%b8%8a%e6%9c%80%e8%87%b4%e5%91%bd%e7%9a%84%e5%9c%b0%e8%b4%a8%e6%bb%91%e5%9d%a1%e4%ba%8b%e4%bb%b6/48544964"},
        {name: "DW：冰川崩塌一年后，布拉滕村没有放弃", url: "https://www.dw.com/zh/%E5%86%B0%E5%B7%9D%E5%B4%A9%E5%A1%8C%E4%B8%80%E5%B9%B4%E5%90%8E%E5%B8%83%E6%8B%89%E6%BB%95%E6%9D%91%E6%B2%A1%E6%9C%89%E6%94%BE%E5%BC%83/g-77349659"},
        {name: "Wikipedia：Blatten (Lötschen) — 2025 glacier collapse", url: "https://en.wikipedia.org/wiki/Blatten_(L%C3%B6tschen)"}
      ]
    },
    {
      id: "CN-GYIRONG-20250708",
      date: "2025-07-08",
      dateText: "2025-07-08 05:30 北京时间 / 03:15 尼泊尔时间（Rasuwagadhi 首发洪峰）",
      name: "中国西藏吉隆—尼泊尔 Rasuwagadhi 东林藏布（Purepu）冰湖溃决跨境灾害",
      place: "中国西藏日喀则市吉隆县萨勒乡东林藏布流域 Purepu 冰川冰面湖（海拔约 5,100–5,160 m）；下游吉隆口岸热索桥（中尼友谊桥）及尼泊尔 Rasuwagadhi",
      country: "China",
      countryFull: "China / Nepal", crossBorder: true, crossBorderCountries: ["China", "Nepal"],
      lat: 28.403, lng: 85.647,
      coordNote: "HiRisk RHA 报告给出的溃决冰面湖坐标 28.402561, 85.646705；下游吉隆口岸约 20 km，尼泊尔 Betrawati 水文站约 50 km",
      type: "冰面湖溃决洪水（GLOF）→ 高含沙泥石流 → 跨境灾害链",
      category: "glof",
      process: "Purepu 冰川冰面湖自 2025 年 1 月开始蓄水，4—7 月快速扩张，6 月 28 日面积约 0.525 km²、7 月 7 日合并成约 0.638 km² 的单一湖面；7 月 7—8 日冰面湖急剧排水。中国水科院遥感复盘估算：溃决前库容 800–850 万 m³、下泄 500–600 万 m³、溃口宽约 20 m、洪峰流量 1,100–1,400 m³/s，与尼泊尔 Betrawati 站实测洪峰 1,600 m³/s（扣基流约 1,380 m³/s）高度吻合；长江科学院反演给出 24 h 下泄约 424 万 m³、水位从 5,105.9 m 骤降至 5,080 m。洪水沿东林藏布—吉隆藏布—Bhote Koshi—Trishuli 河系下泄，在峡谷中冲刷裹挟巨石树木转化为高含沙泥石流，摧毁中尼友谊桥并冲毁沿途设施。",
      impact: "中方一侧 11 人失联、尼方一侧 18 人失联（含 6 名中方施工人员），RHA 报告记载 7 人死亡；中尼口岸商贸运输中断，尼方多个水电项目受损、境内多个自动水文监测站被冲毁。遥感复盘指出下游推算洪水总量（1,400–1,900 万 m³）显著大于冰湖可观测下泄量，暗示冰内储水同步释放与固体物质卷入增容。",
      volumeM3: 5500000,
      deaths: 7,
      sourceCount: 8,
      heat: 3,
      authority: "中国水利水电科学研究院（《中国防汛抗旱》遥感复盘）、长江科学院院报、中国地质调查局（CGS 期刊）、HiRisk/RHA 报告、尼泊尔水文与气象局（DHM）",
      dedupNote: "与现库 NP-RASUWA-20260826（2026-08-26 拉苏瓦冰岩崩—碎屑流—山洪灾害链）同处中尼吉隆一带、易被混淆，但年份、地点（东林藏布 vs Lhende Khola）、机制（冰面湖溃决 vs 高位冰岩崩）均不同，务必保持两个独立点位，不得合并。失联人数（中方 11、尼方 18）非确认死亡，deaths 取 RHA 通报的 7 人。",
      sources: [
        {name: "李兴东等：2025 年中—尼吉隆口岸冰湖溃决灾害遥感复盘分析（中国防汛抗旱 35(12)）", url: "https://zgfxkh.xml-journal.net/cn/article/pdf/preview/10.16867/j.issn.1673-9264.2025553.pdf"},
        {name: "HiRisk RHA：Purepu GLOF 事件报告（坐标/死亡/失联）", url: "https://hirisk.org/wp-content/uploads/2025/07/RHA_CN1_PurepuGLOF.pdf"},
        {name: "曲英杰等：基于国产立体卫星影像的高原冰湖三维重建与蓄水量估计（长江科学院院报 2026）", url: "http://mp.weixin.qq.com/s?__biz=MzIyODE1NTI1Nw==&mid=2650582221&idx=3&sn=9b6b4190fd92d43d3579d471168adabe"},
        {name: "郭婷等：吉隆县“7·8”冰湖溃决灾害特征与演化过程（中国地质调查）", url: "https://www.cgsjournals.com/cjyttsdz/en/article/doi/10.19826/j.cnki.1009-3850.2026.08003"}
      ]
    },
    {
      id: "PK-HASSANABAD-20250810",
      date: "2025-08-10",
      dateText: "2025-08-10 GLOF 冲毁公路；08-11 清晨 Danyor 次生泥石流",
      name: "巴基斯坦 Shishper 冰川冰湖溃决—Danyor 泥石流灾害链",
      place: "巴基斯坦吉尔吉特-巴尔蒂斯坦 Hunza 县 Hassanabad Nullah（Shishper 冰川下游），下游吉尔吉特 Danyor 镇；喀喇昆仑公路（中巴公路）穿越段",
      country: "巴基斯坦",
      lat: 36.02, lng: 74.42,
      coordNote: "Hassanabad Nullah 与 Shishper 冰川下游近似位置；Danyor 位于吉尔吉特市区东侧，下游约数十公里",
      type: "冰川排水阻塞溃决 → GLOF → 公路冲毁 → 次生泥石流",
      category: "glof",
      process: "2025 年 8 月 10 日，Shishper 冰川融水排水通道被阻塞约 1 小时后突然溃开，爆发 GLOF 冲过 Hassanabad Nullah， 洪水（GBDMA 称该谷 2018 年以来最大）冲毁喀喇昆仑公路路基，Hunza 河暴涨、农田与灌溉/饮水系统受损，50 余栋房屋濒危；8 月 11 日清晨，Danyor 镇一群正在修复被洪水冲毁排水渠的志愿者遭遇大规模泥石流，7 人被掩埋身亡、另有数人受伤。灾害与当年 6—7 月创纪录高温及季风强降雨导致的加速冰川融化有关。",
      impact: "7 名志愿者遇难（NDMA 口径 7 死 6 伤、AP 口径 7 死 3 伤），喀喇昆仑公路中断使中巴陆路贸易受阻，Hunza 与 Danyor 大面积农田、房屋、饮水与灌溉设施损毁，数百人转移；总理谢里夫据此要求对高风险区提前发布预警。",
      deaths: 7,
      sourceCount: 9,
      heat: 4,
      authority: "AP、SCMP、Arab News、Dawn、巴基斯坦 NDMA、GBDMA（吉尔吉特-巴尔蒂斯坦灾害管理局）、LaPresse、UNB",
      dedupNote: "8 月 10 日 GLOF 与 8 月 11 日 Danyor 泥石流为同一灾害链的连续阶段，合并为 1 个点位；伤亡数字口径差异（6 伤 vs 3 伤）并列保留，deaths 取一致的 7 人。与 2026 库 PK-GHIZER-20260708、PK-HISPAR-20260605 为不同地点与年份事件。",
      sources: [
        {name: "AP/LaPresse：Pakistan 7 volunteers killed by massive landslide（2025-08-11）", url: "https://ae.lapresse.it/world-ae/2025/08/11/pakistan-7-volunteers-killed-by-massive-landslide"},
        {name: "SCMP：Pakistan mudslide kills 7 volunteer heroes", url: "https://www.scmp.com/node/3321462"},
        {name: "Arab News：NDMA 报告 Danyore Nullah 7 死 6 伤", url: "https://www.arabnews.com/node/2611557/amp"},
        {name: "Independent Pakistan：Shishper GLOF 冲毁喀喇昆仑公路", url: "https://independent-pakistan.com/news/gilgit-baltistan-reels-from-glacier-flood-havoc"}
      ]
    },
    {
      id: "US-TRACYARM-20250810",
      date: "2025-08-10",
      dateText: "2025-08-10 05:26 AKDT（13:26 UTC）",
      name: "美国阿拉斯加 Tracy Arm 峡湾冰川退缩促成岩崩—481 米巨型滑坡海啸",
      place: "美国阿拉斯加东南部 Tracy Arm 峡湾深处、South Sawyer Glacier（南索耶冰川）上方山坡；岩体坠入峡湾后涌浪冲上对岸 1.6 km 处山坡，并下传至 Stephens Passage、Endicott Arm，下游 Sawyer Island、Harbor Island",
      country: "美国",
      lat: 57.851, lng: -133.118,
      coordNote: "South Sawyer Glacier 末端公开定位 N57°51.033′/W133°07.061′（≈57.85055, -133.11768）近似代表滑坡入湾处；论文正文未给出精确经纬度，误差可能数公里",
      type: "冰川退缩卸荷 → 楔形体岩崩/岩崩流 → 滑坡海啸（megatsunami）→ 峡湾驻波（seiche）",
      category: "ice-rock-avalanche",
      process: "2025 年 8 月 10 日 05:26 AKDT，阿拉斯加东南部 Tracy Arm 峡湾深处，South Sawyer Glacier 上方一面约 1 km 高、500 m 宽的岩坡在数月内因冰川末端退缩数百米而失去支撑，发生 >6,400 万 m³ 楔形体岩崩并转为高速岩崩流，垂直坠落约 1 km 冲入峡湾。数值模拟显示初始形成约 100 m 高的碎浪、流速 >70 m/s，涌浪在对岸 1.6 km 处爬高 481 m（1,578 ft），为有记录以来第二高海啸爬高，仅次于 1958 年 Lituya Bay 的约 524–530 m。岩崩前数日出现微震（最大 Mw 2.1），震级与频度在失稳前约 1 小时持续升高；滑坡本身产生全球可观测长周期地震波，等效 Mw 5.4，并激发周期约 66 s 的峡湾驻波，被全球地震台网连续记录约 36 小时——这是第二次观测到持续数日的此类信号。约 1 小时后，130 km 外的朱诺验潮站记录到 ≥0.4 m 波高；下游 9 km 的 Sawyer Island 浪高约 30 m、植被被冲刷殆尽，Harbor Island 附近皮划艇营地水位骤涨、皮划艇与装备被冲走；Fords Terror 内的小型游船 David B 水位涨落约 3 m。研究由卡尔加里大学 Dan H. Shugar 团队联合 USGS、UCL、阿拉斯加地震中心等完成，2026-06-11 发表于 Science。",
      impact: "无人员伤亡——事发清晨游轮尚未进入峡湾上段；夏季 Tracy Arm 平均每天约 3 艘游轮（多时 6 艘、数千乘客）及大量皮划艇/小艇活动，属险情近失（near-miss）。Sawyer Island 表土与植被几乎全部被剥蚀，峡湾两侧岸壁沿线上至约 100 m 高程被清除植被；仅损失一艘皮划艇及营地装备。多家游船公司已调整航线避开该区。论文强调冰川退缩使此类岩崩—海啸级联风险上升，呼吁加强峡湾岸坡监测与预警。",
      volumeM3: 64000000,
      deaths: 0,
      sourceCount: 6,
      heat: 3,
      authority: "Science（Shugar 等，2026-06-11，DOI 10.1126/science.aec3187）、USGS、NSF PAR、阿拉斯加地震中心（UAF）、The Watchers、环球科学/科学网",
      dedupNote: "与 1958-07-09 阿拉斯加 Lituya Bay 岩崩海啸（524–530 m，地震触发，非冰川退缩促成）为不同事件——本条为其之后史上第二高爬高，论文明确作历史对照；与 2023-09-16 格陵兰 Dickson Fjord 峡湾驻波事件同属'岩崩—海啸—驻波'链但地点年份不同。与库内 US-JUNEAU-20250813（朱诺 Suicide Basin 冰坝湖溃决洪水）虽同在阿拉斯加东南部且日期相近（8/10 漫顶 vs 8/10 05:26 岩崩），但地点相距约 70 km、机制完全不同（冰坝湖溃决 vs 岩崩海啸），务必保持两个独立点位。2025 年 A–H 分区检索时 E 组仅命中朱诺事件，本条由用户 2026-11-28 提示后补录。",
      sources: [
        {name: "Science：A 481-meter-high landslide-tsunami in a cruise ship–frequented Alaska fjord（Shugar 等，DOI 10.1126/science.aec3187）", url: "https://doi.org/10.1126/science.aec3187"},
        {name: "USGS 出版物页：A 481 m-high landslide-tsunami in a cruise ship-frequented Alaska fjord", url: "https://www.usgs.gov/publications/a-481-m-high-landslide-tsunami-a-cruise-ship-frequented-alaska-fjord"},
        {name: "The Watchers：Alaska megatsunami ranks second highest ever recorded", url: "https://watchers.news/epicenter/alaska-megatsunami-ranks-second-highest-ever-recorded"},
        {name: "环球科学：每天20多艘游船造访的峡湾，突发481米高的海啸，险些酿成悲剧", url: "https://www.huanqiukexue.com/?p=4164"},
        {name: "科学网：游轮频繁往来的阿拉斯加峡湾中一场481米高的滑坡海啸", url: "https://news.sciencenet.cn/htmlpaper/2026/6/202661414222741151561.shtm"}
      ]
    },
    {
      id: "US-JUNEAU-20250813",
      date: "2025-08-13",
      dateText: "2025-08-10 湖面漫顶；08-13 Auke Bay 水位站出现洪峰",
      name: "美国阿拉斯加朱诺 Suicide Basin 破纪录冰川溃决洪水",
      place: "美国阿拉斯加朱诺 Mendenhall 冰川 Suicide Basin 冰坝湖 / Mendenhall 河，Auke Bay 水位站（USGS 15052500）",
      country: "美国",
      lat: 58.42, lng: -134.42,
      coordNote: "Suicide Basin 冰坝湖与 Mendenhall 河近似位置（与 2026 库同一 site）",
      type: "冰坝湖溃决洪水（jökulhlaup）",
      category: "jokulhlaup",
      process: "2025 年 8 月 10 日 Suicide Basin 蓄水达到约 1,363 ft（gage datum）并漫过 Mendenhall 冰川冰坝，融水沿冰下通道加速排出；同期强降雨补充使事件识别复杂化。8 月 13 日，USGS Auke Bay 水位站洪峰达 16.65 ft，超过 2024 年 15.99 ft 的前纪录，成为 1965 年有记录以来水位与流量双纪录（峰值流量 51,000 cfs、释放水量 58,500 ac-ft）。NWS 提前发布预警，美国陆军工程兵团于 2025 年 7 月完成约 2.5 河英里 HESCO 临时防洪墙。",
      impact: "防洪墙有效遏制大范围淹没，仅数条街道与部分住宅进水，损失远小于 2024 年（近 300 户受损）；无人员伤亡。2024 年同类事件曾被宣布为重大灾害。",
      volumeM3: null,
      deaths: 0,
      sourceCount: 7,
      heat: 3,
      authority: "美国国家气象局（NWS Alaska）、USGS、美国国会研究处（CRS IN12606）、阿拉斯加气候研究中心、University of Alaska Southeast / Juneau Flood Dashboard、CBJ",
      dedupNote: "现库 US-JUNEAU-20260811 的 process 与 impact 已多次引用“低于 2025 年 16.65 ft 纪录”，本条即该纪录对应的 2025 年原始事件；与 2026 年事件同地点但不同年份，保持独立点位。volumeM3 原文为 58,500 ac-ft（约 7,200 万 m³），因单位换算口径未在权威源直接给出，留空不臆算。",
      sources: [
        {name: "NWS：Juneau/Mendenhall River Flooding — 2025 事件总结（PDF）", url: "https://www.weather.gov/media/ajk/suicideBasin/08_2025%20-%20NWS%20Summary%20-%20Mendenhall%20River%20Flooding.pdf"},
        {name: "CRS IN12606：Glacial Lake Outburst Floods — Mendenhall Glacier Case Study", url: "https://www.everycrsreport.com/files/2025-09-05_IN12606_39707a51af84463fa58eac8e331da8ea4a6ff598.pdf"},
        {name: "Alaska Climate Research Center：2025 Mendenhall GLOF", url: "https://akclimate.org/2025-mendenhall-glof"},
        {name: "Juneau Glacial Flood Dashboard：历史洪水事件表", url: "https://juneauflood.org/#/flood-events"}
      ]
    },
    {
      id: "CA-BUGABOO-20250817",
      date: "2025-08-17",
      dateText: "2025-08-17 08:00 左右（当地时间）",
      name: "加拿大不列颠哥伦比亚 Bugaboo 省立公园冰川屏障溃决洪水",
      place: "加拿大 BC 省 East Kootenay，Bugaboo 省立公园核心区，Conrad Kain Hut 附近高山湖（tarn）及 Bugaboo Spire / Snowpatch Spire 下方",
      country: "加拿大",
      lat: 50.738, lng: -116.763,
      coordNote: "Conrad Kain Hut 坐标 50.73833, -116.76333；溃决高山湖在其上方冰川边缘",
      type: "高山湖冲破冰川屏障 → 突发洪水 / 冰川溃决洪水",
      category: "glof",
      process: "2025 年 8 月 17 日约 08:00，加拿大高山俱乐部通报 Bugaboo 与 Newcome 尖峰下方一座高山湖（tarn）冲破冰川天然屏障，在冰面上切出一条新通道，泥泞湍急的水流从小径桥下涌过，溪流水位骤升。哥伦比亚谷搜救队联合 Alpine Helicopters 在 7 小时内完成 10 架次直升机运输，将 60 余名徒步者与攀岩者（年龄 10–70 岁）全部安全撤离，并额外一趟接出最偏远营地人员。",
      impact: "无人员伤亡；公园核心区约 250 公顷（含 Bugaboo Spires 步道、Conrad Kain Hut 步道、Applebee Dome 与 Boulder 营地）无限期关闭，BC 公园局评估生态与设施损失。",
      volumeM3: null,
      deaths: 0,
      sourceCount: 6,
      heat: 2,
      authority: "BC Parks、Columbia Valley Search and Rescue、Alpine Club of Canada、CBC、CTIF、加西网/星岛日报",
      dedupNote: "高山湖冲破冰川屏障形成突发洪水，按冰川相关 GLOF 收录。与 2026 库 CA-PLACE-20260701（Place 冰川冰缘湖溃决）为不同地点、不同年份事件。部分中文报道误称“暴雨引发”，官方与搜救队口径为冰川屏障被冲破，以官方为准。",
      sources: [
        {name: "CTIF：冰川突发洪水，60 人被直升机送出省级公园", url: "https://ctif.org/zh-hans/news/bingchuantufahongshui60-renbeizhishengjisongchushengjigongyuan"},
        {name: "BC 公园局 / 加西网：BC 热门公园突发洪水，空运撤离 60 人", url: "https://www.westca.com/pda/news/op=view/sid=1131224/full=1/lang=schinese.html"},
        {name: "星岛日报：卑诗热门省立公园冰川崩塌引发洪水，60 多人搭直升机撤离", url: "https://www.singtao.ca/7246373/2025-08-20/news-%E5%8D%91%E8%AF%97%E7%83%AD%E9%97%A8%E7%9C%81%E7%AB%8B%E5%85%AC%E5%9B%AD%E5%86%B0%E5%B7%9D%E5%B4%A9%E5%A1%8C%E5%BC%95%E5%8F%91%E6%B4%AA%E6%B0%B4/"}
      ]
    },
    {
      id: "NP-HUMLA-20250515",
      date: "2025-05-15",
      dateText: "2025-05-14 约 23:00（当地时间，周四夜）；官方 GLIDE / Sentinel Asia 记为 2025-05-15",
      name: "尼泊尔胡姆拉 Tilgaun 双冰湖溃决—冰碎屑洪水灾害",
      place: "尼泊尔 Karnali 省 Humla 县 Namkha 农村市镇第 6 区（原 Limi）Tilgaun 村，海拔约 3,948 m；溃决冰湖位于村上方 Thakra，海拔约 5,300 m，沿 Tilchung 溪下泄",
      country: "尼泊尔",
      lat: 30.244, lng: 81.542,
      coordNote: "采用 GeoNames Limi（Namkha-6，Humla）区中心近似定位；Tilgaun 村海拔 3,948 m、源湖 Thakra 约 5,300 m 且在村北上方，公开报道未给出精确经纬度，误差可能数公里",
      type: "双冰川湖溃决 → 冰碎屑洪水 → 滑坡/泥石流",
      category: "glof",
      process: "2025 年 5 月 14 日约 23 时，尼泊尔西北部 Humla 县 Namkha-6 Tilgaun 村上方 Thakra（约 5,300 m）的两座小型冰川湖接连溃决，洪水沿 Tilchung 溪谷下泄并触发冰—碎屑崩塌/滑坡，冲毁村内 5 座木桥、道路与一座水电站厂房及渠道。事发时当地无降雨记录，IHRR 依据 5 月 13 日与 19 日 Planet 卫星影像判断洪水路径自高位多年冻土带垂直下切至村庄，初步归因于冻土融化与冰川湖失稳，排除暴雨触发。因地处偏远（距最近公路点 Halji 需步行/驮运），一支 5 人小组步行 8 小时才抵达 Thakra 核实。尼泊尔水文与气象局（DHM）于 5 月 18 日向 Sentinel Asia 提出紧急观测请求（GLIDE FF-2025-000065-NPL），ISRO、TASA 提供卫星数据，EOS 制作 Damage Proxy Map。",
      impact: "50 户中 18 户受损，18–19 户共 32–33 人（21 男、9 女、2 童）转移至临时安置点；5 座木桥、Tilchung 溪道路、水电站建筑与渠道被冲毁，灌溉与饮水系统受损；无人员伤亡报告。",
      volumeM3: null,
      deaths: 0,
      sourceCount: 6,
      heat: 2,
      authority: "尼泊尔水文与气象局（DHM）、Sentinel Asia、GLIDE、Kathmandu Post、Nepal Khabar、The Himalayan Times、IHRR（喜马拉雅风险降低研究所）",
      dedupNote: "与库内其他 2025 事件（吉隆 7·8、秘鲁 4·28、Blatten 5·28、Shishper 8·10、朱诺 8·13、Bugaboo 8·17）在地点、时间、机制上均不同，独立点位。与 2024-08-16 Thame GLOF（Solukhumbu）年份与地点不同——部分 2025 综述（如 GKToday）误将 Thame 列入 2025，已按 ICIMOD/UNESCO 原始通报排除。与 7·8 吉隆跨境事件同属 2025 尼泊尔 GLOF，但相隔近两个月、不同县（Humla vs Rasuwagadhi），不合并。",
      sources: [
        {name: "Nepal Khabar：Humla 双冰湖溃决，18 户受损、5 桥被冲毁（2025-05）", url: "https://en.nepalkhabar.com/news/detail/13863"},
        {name: "Kathmandu Post：Landslide, flood displace eighteen families in Humla（2025-05-19）", url: "https://kathmandupost.com/karnali-province/2025/05/19/landslide-flood-displace-eighteen-families-in-humla"},
        {name: "Sentinel Asia：GLOF in Humla, Nepal on 15 May 2025（GLIDE FF-2025-000065-NPL）", url: "https://sentinel-asia.org/EO/2025/article20250515NP.html"},
        {name: "The Himalayan Times：Relief supplies delivered to disaster-hit Til village in Humla（2025-05-21）", url: "https://thehimalayantimes.com/ampArticle/1032537"},
        {name: "IHRR：2025-05-14 Tilgaun GLOF 的 Planet 影像路径分析", url: "https://www.linkedin.com/posts/ihrrnepal_on-may-14-2025-a-sudden-and-destructive-activity-7330960914982002688-BblQ"}
      ]
    }
  ]
};
