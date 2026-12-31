/* 2022 全球冰川灾害事件数据集（2026-11-29 按 A–H 八分区规则检索补录）
 * 说明：与 glacier_hazards_2020/2021/2023/2024/2025/2026.js 同字段格式，按网页端年份选择切换。
 *   同一事件的多家报道已合并，以官方机构 / 通讯社 / 同行评议论文为准。
 * heat（热度）依据检索中独立报道来源数量分档：
 *   1: 1 条  2: 2-3 条  3: 4-6 条  4: 7-12 条  5: >12 条
 * 坐标为地点近似定位或未在权威源直接给出的区域中心，均已在 coordNote 说明。
 */
window.GLACIER_EVENTS_2022 = {
  year: 2022,
  generatedAt: "2026-11-29",
  scope: "2022-01-01 至 2022-12-31 全球冰川/冰岩/冰湖/雪崩相关灾害事件（2026-12-31 起纳入重大雪崩）",
  methodology: "按全球主要冰川作用山区 A–H 八分区独立检索（after:2022-01-01 before:2023-01-01），每组至少 1 次，通用词仅作补充；对命中事件逐条核验权威来源、坐标、伤亡与机制，同一事件多家报道合并。排除非冰川相关洪水、纯风险评估/诉讼/科普报道（如 Huaraz Palcacocha 气候诉讼）。2026-12-31 按统一放宽口径回溯补录重大雪崩（死亡 ≥3 人，或死亡 ≥1 且涉及集体营地/军事单位/标志性高山事故、重大设施损毁），按「地点+日期+机制」与冰川型事件统一去重；同轮多村/多峰按独立点位与伤亡分别计数，伤亡取权威最终口径并保留早期确认数演进；不穷举散发的单人滑雪/徒步事故。与 2020/2021/2023/2024/2025/2026 数据集分库存放，网页端按年份切换。",
  events: [
    {
      id: "CH-GRANDCOMBIN-20220527",
      date: "2022-05-27",
      dateText: "2022-05-27 约 06:20（瑞士瓦莱州大孔班山，海拔约 3,400 m）",
      name: "瑞士大孔班山冰塔（serac）崩塌事故",
      place: "瑞士瓦莱州（Valais）大孔班山（Grand Combin）Plateau de Dejeuner 段 Voie du Gardien 攀登路线，海拔约 3,400 m",
      country: "瑞士",
      lat: 45.941, lng: 7.284,
      coordNote: "取大孔班山主峰 Combin de Grafeneire（4,314 m）区域中心近似坐标（约 45.94, 7.28）；事故点位于其攀登路线",
      type: "冰塔/冰川冰体崩落（serac fall）",
      category: "ice-rock-avalanche",
      process: "2022 年 5 月 27 日清晨约 6:20，大孔班山海拔约 3,400 m 处冰塔崩落，17 名分属不同小组的登山者被冰块击中。瓦莱州警方出动 7 架救援直升机，2 人当场死亡、9 人受伤（其中 2 人重伤）送医，其余人员空运撤离。警方指出事发时 0°C 等温线接近 4,000 m，冰体极不稳定。",
      impact: "2 人死亡（一名 40 岁法国女性、一名 65 岁西班牙男性）、9 人受伤；检察机关就事故 circumstances 立案调查。被作为高山冰体失稳对登山活动威胁的典型案例。",
      volumeM3: null,
      deaths: 2,
      sourceCount: 4,
      heat: 3,
      authority: "美联社（AP）、瓦莱州警方、法新社/AFP、新华社、瑞士高山救援",
      dedupNote: "与 2023-04-09 法国 Armancette 冰川崩塌（FR-ARMANCETTE-20230409）、2022-07-03 意大利 Marmolada 冰崩均为不同地点与日期的独立事故；属冰川/冰冻圈相关登山事故，非冰湖溃决。",
      sources: [
        {name: "AP：2 killed, 9 injured in ice fall in southern Swiss Alps（2022-05-27）", url: "https://apnews.com/article/switzerland-accidents-6b76feaab6b70865db0a057e4f9d0f79"},
        {name: "AFP/UrduPoint：Two Mountaineers Killed In Swiss Alps Ice Fall", url: "https://www.urdupoint.com/en/world/two-mountaineers-killed-in-swiss-alps-ice-fal-1517101.html"},
        {name: "环球网：瑞士西部大孔班山发生冰崩 致一登山队2死9伤", url: "https://m.huanqiu.com/gallery/48Biz1F2r34"}
      ]
    },
    {
      id: "IT-MARMOLADA-20220703",
      date: "2022-07-03",
      dateText: "2022-07-03 约 14:00（意大利多洛米蒂山区马尔莫拉达山 Punta Rocca 附近）；7-09 找到最后一名遇难者",
      name: "意大利马尔莫拉达冰川崩塌（多洛米蒂山区最大冰川）",
      place: "意大利北部特伦托自治省与威尼托大区交界马尔莫拉达山（Marmolada，3,343 m），Punta Rocca 附近常规登山通道",
      country: "意大利",
      lat: 46.428, lng: 11.859,
      coordNote: "取马尔莫拉达山 Punta Rocca 区域中心近似坐标（约 46.43, 11.86）",
      type: "冰川冰体（含岩石碎屑）崩塌 → 冰雪崩",
      category: "ice-rock-avalanche",
      process: "2022 年 7 月 3 日，意大利多洛米蒂山区最高峰马尔莫拉达山的一处冰川冰体整体崩落，约 80 m 高、200 m 长、60 m 宽的冰块夹杂岩石冰雪以约 300 km/h 速度沿陡坡冲下，击中 Punta Rocca 常规登顶通道上数个登山团队。事发前一天山顶测得创纪录的 10°C 高温，2022 年冬季降雪极少、意大利北部遭遇罕见高温干旱，被认为是冰川失稳的关键诱因。特伦托检察机关就灾害原因立案。",
      impact: "11 人死亡（意大利 9 人、捷克 2 人）、8 人受伤；搜救动用直升机、搜救犬与无人机，至 7 月 9 日找到全部遇难者。意大利总理与学界就冰川保护发出警示，专家预计该冰川可能在 25–30 年内消失。",
      volumeM3: null,
      deaths: 11,
      sourceCount: 8,
      heat: 4,
      authority: "意大利民防部门、特伦托自治省、安莎社（ANSA）、法新社（AFP）、路透社、DW、新华社、美联社",
      dedupNote: "与 2022-05-27 瑞士大孔班山冰塔崩塌、2023-04-09 法国 Armancette 冰崩均为不同地点与日期的独立事件；属冰川崩塌致登山伤亡，非冰湖溃决。",
      sources: [
        {name: "DW：Italy — rescuers find last body after Marmolada glacier collapse（2022-07-09）", url: "https://dw.de/en/italy-rescuers-find-last-body-after-glacier-collapse/a-62419644"},
        {name: "新华社：意大利东北部冰川崩塌 至少6人死亡（2022-07-04）", url: "https://www.toutiao.com/article/7116410384689005089/"},
        {name: "人民日报英文：Death toll climbs to 11 in Italy glacier collapse", url: "https://peoplesdaily.pdnews.cn/world/er/30001379285"},
        {name: "swissinfo/AFP：意大利最大冰川崩塌 罹难人数增至11人", url: "https://www.swissinfo.ch/chi/afp/47740776"}
      ]
    },
    {
      id: "PK-BREP-20220819",
      date: "2022-08-19",
      dateText: "2022-08-19（巴基斯坦上奇特拉尔 Brep 村 Chikan Gol 沟冰川溃决）；2022 年 7–8 月巴基斯坦北部共报告约 30 起 GLOF",
      name: "巴基斯坦上奇特拉尔 Brep 村冰川溃决洪水（GLOF）",
      place: "巴基斯坦开伯尔-普什图省上奇特拉尔县 Brep 村上方 Chikan Gol 沟冰川，Yarkhun 河谷一带",
      country: "巴基斯坦",
      lat: 36.18, lng: 71.85,
      coordNote: "取上奇特拉尔 Brep 村及 Yarkhun 河谷区域中心近似坐标（约 36.18, 71.85）；报道未给出精确经纬度",
      type: "冰川溃决 → 山洪（GLOF，与异常高温融冰相关）",
      category: "glof",
      process: "2022 年 8 月 19 日，Brep 村上方山丘冰川溃决引发灾难性洪水，约 60 栋房屋完全损毁，数百英亩苹果园、庄稼与耕地被毁，唯一的商店、清真寺与三座集会堂被冲走，学校等公共建筑受损。当地村民多次抗议要求加固 Chikan Gol 沟渠。2022 年夏季巴基斯坦北部遭遇创纪录高温（奇特拉尔与吉尔吉特-巴尔蒂斯坦最高气温达 43°C），巴基斯坦气象局（PMD）统计 7 月至 8 月中旬在吉尔吉特-巴尔蒂斯坦与奇特拉尔共发生约 30 起 GLOF，本事件为其中记录在案、损失明确的一起。",
      impact: "约 60 栋房屋完全损毁，大量果园农田与公共设施损毁，数百人无家可归；奇特拉尔政府宣布 5 亿卢比救助方案（上奇特拉尔 2.5 亿卢比）。无确认死亡报告。",
      volumeM3: null,
      deaths: 0,
      sourceCount: 3,
      heat: 2,
      authority: "巴基斯坦气象局（PMD）、UNDP 巴基斯坦 GLOF-II 项目、Chitral Today、The News International、阿迦汗人居署（AKAH）",
      dedupNote: "与 2020-05-29、2023-10-01、2025-08-10 巴基斯坦 Shishper/Hassanabad 事件、2022 年巴基斯坦季风洪水（非冰川成因）均为不同事件；2022 年北巴约 30 起 GLOF 多为零散报道，本库仅收录损失明确、可定位的 Brep 事件。",
      sources: [
        {name: "Chitral Today：Flood-hit villagers seek steps against further devastation（Brep，2022-08-19 GLOF）", url: "https://chitraltoday.net/2023/04/13/flood-hit-villagers-seek-steps-against-further-devastation/"},
        {name: "UNDP：Visits Chitral to identify flood recovery and reconstruction needs（2022-09-23）", url: "https://www.undp.org/node/354491"},
        {name: "The News International：Over 30 GLOF incidents reported in northern Pakistan", url: "https://www.thenews.com.pk/latest/984708"}
      ]
    },
    {
      id: "IS-GRIMSVOTN-20221004",
      date: "2022-10-04",
      dateText: "2022-10-04 至 10-22（Grímsvötn 冰下湖缓慢型 jökulhlaup）",
      name: "冰岛 Grímsvötn 冰下湖 jökulhlaup（2022 年 10 月）",
      place: "冰岛东南部 Vatnajökull 冰帽下 Grímsvötn 火山冰下湖，洪水沿冰下通道从 Gígjukvísl 河口排出",
      country: "冰岛",
      lat: 64.42, lng: -17.33,
      coordNote: "取 Grímsvötn 火山口/冰下湖区域中心近似坐标（约 64.42, -17.33）",
      type: "火山冰下湖溃决 → 冰川洪水（jökulhlaup，缓慢上升型）",
      category: "jokulhlaup",
      process: "2022 年 10 月 4 日至 22 日，Grímsvötn 冰下湖再次发生缓慢上升型溃决洪水，释放水量约 0.16 km³、峰值流量约 500 m³/s，规模显著小于 2021 年 11–12 月的事件。ICEYE 雷达与冰面 GNSS 观测为两次事件提供了对比研究，揭示洪水波沿约 50 km 冰下通道的传播与冰盖沉降/回弹过程。",
      impact: "规模较小，冰岛气象局正常监测，未见人员伤亡与重大财产损失报告；作为冰下湖洪水年际差异研究的重要对照案例。",
      volumeM3: 160000000,
      deaths: 0,
      sourceCount: 2,
      heat: 2,
      authority: "冰岛气象局（IMO）、冰岛大学地球科学研究所、ICEYE SAR 研究团队、EGU/AGU 2024 论文",
      dedupNote: "与 2021-11 至 12 月同湖较大规模洪水（IS-GRIMSVOTN-20211124）为不同年份的独立事件，分库记录不合并。",
      sources: [
        {name: "EGU/AGU：New insights into slowly rising jökulhlaups from Grímsvötn（2021 & 2022 events，2024）", url: "https://ui.adsabs.harvard.edu/link_gateway/2024EGUGA..2618204M/PUB_HTML"},
        {name: "Icelandic Met Office：Glacial outburst flood advisories", url: "https://en.vedur.is/"}
      ]
    },
    {
      id: "GL-ISORTUARSUUP-20220913",
      date: "2022-09-13",
      dateText: "2022-09-13 13:44 UTC 卫星见北湖仍满，09-14 09:54 UTC 基本排空（主排水约 20 小时）",
      name: "格陵兰西南 Isortuarsuup Sermia 北湖冰坝溃决（2022 年 9 月）",
      place: "格陵兰西南部 Isortuarsuup Sermia 出口冰川北侧冰坝湖（论文称 North Lake），位于冰川末端冰前湖上游约 10 km",
      country: "格陵兰",
      lat: 63.8738, lng: -49.7784,
      coordNote: "采用 GlaHaz 融合库 GlaHaz-04518（2002-09 同湖溃决）坐标近似定位；论文未直接给出精确经纬度，按北湖中心近似，误差约数公里。",
      type: "冰坝湖溃决洪水（GLOF / jökulhlaup）→ 冰下通道排水 → 冰川动力学负反馈",
      category: "glof",
      process: "2026-11-24 发表于 Nature Communications 的同行评议研究通过 1987—2024 年卫星记录重建：Isortuarsuup Sermia 北侧由冰体阻挡的 North Lake（流域约 30 km²，约 8–10 年回蓄一次）在 2022 年 9 月 13—14 日发生大规模溃决，湖水在水压浮起冰坝后从冰下快速排出，约 24 小时内释放约 1.5 km³ 融水、平均流量约 17,000 m³/s（论文称高于此前任何格陵兰 GLOF 报道值）。洪水在冰下切蚀出约 1.5 km 宽的高效排水通道，使冰下水压大范围下降、冰—床摩擦增大：近末端冰速在洪水中由约 200 m/yr 短暂升至约 1,000 m/yr，随后数年降至约 50 m/yr，形成多年加速—突然复位的“锯齿”旋回。作者对冰坝漂浮触发与冰下通道机制给出透明同行评议记录，但床底条件无直接测量。",
      impact: "无人员伤亡或基础设施损毁报道，洪水主要通过冰下通道排泄；科学影响为证实 GLOF 可对冰川运动产生持续数年的负反馈（冰盖边缘“制动器”），对预测冰湖溃决频发背景下的冰盖动力学具有重要意义。论文同时记录北湖 1993、2002、2012、2022 年四次溃决，南湖 2016 年排水后局部冰速下降约 40%。",
      volumeM3: 1500000000,
      deaths: 0,
      sourceCount: 1,
      heat: 1,
      authority: "Nature Communications 同行评议论文（Wang, Nienow, Otero & Goldberg, 2026-11-24，DOI 10.1038/s41467-026-79659-3）；含 Transparent Peer Review 文件与 Zenodo 开放湖水位数据集",
      dedupNote: "Google Scholar 检索触发补录。论文记录北湖 1993/2002/2012/2022 四次溃决：GlaHaz 融合库已有 GlaHaz-04518（Lake North, 2002-09）与 GlaHaz-04519/04520（Lake South, 2003/2007），但无 2022 年事件，七个年份库亦无；本条仅补 2022-09 北湖事件，不拆分同湖历史溃决。1993/2012 属 2020 年前事件，当前七年库不覆盖，留待人工决定是否扩展年份范围。与冰岛 Grímsvötn jökulhlaup（IS-GRIMSVOTN-20211124/20221004）机制不同（冰坝湖而非火山冰下湖），不合并。",
      sources: [
        {name: "Nature Communications：Cyclical high-magnitude lake drainage slows Greenland ice sheet motion（Wang et al., 2026-11-24，DOI 10.1038/s41467-026-79659-3）", url: "https://doi.org/10.1038/s41467-026-79659-3"}
      ]
    },
    {
      id: "CN-ZANGNAN-20220206",
      date: "2022-02-06",
      dateText: "2022-02-06 上午（中国藏南地区，海拔约 4,420 m）",
      name: "中国藏南地区西卡门一带印度巡逻队雪崩",
      place: "中国藏南地区（印方所谓「阿鲁纳恰尔邦」西卡门地区），海拔约 4,200–4,420 m 高海拔巡逻线",
      country: "中国",
      lat: 28.6,
      lng: 94.6,
      coordNote: "中国藏南西卡门地区近似坐标；公开报道未给出精确点位，误差可能数公里",
      type: "持续大风雪触发高海拔巡逻队雪崩",
      category: "snow_avalanche",
      process: "2022 年 2 月 6 日上午，7 名印度陆军巡逻队员在中国藏南地区海拔 4,200 m 以上区域执勤时遭遇雪崩失踪。印军出动专业搜救队空运现场，2 月 8 日确认找到全部 7 具遗体，无一生还。",
      impact: "7 名印度士兵全部遇难；当地政府向每名遇难者家属发放 40 万卢比抚恤金。",
      volumeM3: null,
      deaths: 7,
      sourceCount: 3,
      heat: 2,
      authority: "印度陆军声明、人民日报客户端/《印度快报》、文汇报",
      dedupNote: "与 2016 年锡亚琴冰川印军基地雪崩、2019 年锡亚琴巡逻队雪崩均为不同年份与点位；名称按中国官方地理表述。",
      sources: [
        {name: "人民日报客户端：印媒·6日在巡逻时遭遇雪崩的7名士兵已被确认全部死亡（2022-02-08）", url: "https://www.peopleapp.com/rmharticle/30026346361"},
        {name: "文汇报/网易：印媒·7名在藏南地区遭遇雪崩的印度士兵已被确认全部死亡", url: "https://www.163.com/dy/article/GVQ5OE1P05506BEH.html"}
      ]
    },
    {
      id: "AT-TYROL-20220204",
      date: "2022-02-04",
      dateText: "2022-02-04 至 02-06（奥地利蒂罗尔州及福拉尔贝格州）",
      name: "奥地利蒂罗尔/福拉尔贝格 2·4 系列雪崩",
      place: "奥地利蒂罗尔州 Ischgl/Spiss（近瑞士边境）、Auffach、Schmirn 及福拉尔贝格州多地",
      country: "奥地利",
      lat: 47.0,
      lng: 10.3,
      coordNote: "蒂罗尔州西部近似中心；同轮覆盖多山谷，误差可能数十公里",
      type: "强降雪后回暖 → 野雪区多起雪板雪崩",
      category: "snow_avalanche",
      process: "2022 年 2 月 4—6 日，奥地利西部遭遇异常降雪，随后回暖触发逾 100 起雪崩（蒂罗尔州称需 70 次救援干预，态势「史无前例」）。2 月 4 日 Spiss/Ischgl 一带 1 名奥地利高山向导与 4 名瑞典滑雪者被埋遇难（仅 1 人幸存报警），同日 Auffach 一对 60/61 岁奥地利夫妇在越野滑雪时遇难；2 月 5 日 Schmirn 一名 58 岁当地人遇难、4 伤；同日福拉尔贝格另 1 名 43 岁滑雪者遇难。",
      impact: "2 月 4—6 日累计 9 人死亡（路透 2-5 报两天 8 死，France 24 2-6 报三天 9 死）、多人受伤；瑞士同期亦有多起致命雪崩。",
      volumeM3: null,
      deaths: 9,
      sourceCount: 3,
      heat: 3,
      authority: "蒂罗尔州救援控制中心、奥地利警方、路透社、France 24/AP",
      dedupNote: "与 2023-02-03 奥地利/意大利阿尔卑斯系列雪崩、2021 年 Lackenspitze 雪崩均不同年份与日期。",
      sources: [
        {name: "Reuters：Eight killed in two days after third deadly avalanche hits Austria（2022-02-05）", url: "https://www.reuters.com/world/europe/two-skiers-killed-second-deadly-avalanche-austria-2022-02-05/"},
        {name: "France 24 / AP：Nine killed in three days as a hundred avalanches hit Austria（2022-02-06）", url: "http://iphone.france24.com/en/europe/20220207-nine-killed-in-three-days-as-a-hundred-avalanches-hit-austria"}
      ]
    },
    {
      id: "NP-MANASLU-20220926",
      date: "2022-09-26",
      dateText: "2022-09-26 11:30 左右（尼泊尔当地时间）",
      name: "尼泊尔马纳斯鲁峰 9·26 登山雪崩",
      place: "尼泊尔廓尔喀县马纳斯鲁峰（8,163 m）第 3 营地（约 6,700 m）与第 4 营地（约 7,360 m）之间及大本营一带",
      country: "尼泊尔",
      lat: 28.55,
      lng: 84.56,
      coordNote: "马纳斯鲁峰近似坐标 28°33′N, 84°33′E",
      type: "高海拔营地间雪崩",
      category: "snow_avalanche",
      process: "2022 年 9 月 26 日上午约 11:30，马纳斯鲁峰 C3 与 C4 之间发生雪崩，并波及大本营一带；9 月 23 日该峰已有小规模雪崩。事发时 38 支登山队共 404 人持秋季许可，Simrik Air、Kailash Air、Heli Everest 等直升机参与救援但受恶劣天气阻碍。",
      impact: "2 人死亡（含尼泊尔向导 Anup Rai，34 岁；早期 1 死），12–15 人受伤（5 人重伤），另有十余人一度失联，后 12 名失踪者全部获救。",
      volumeM3: null,
      deaths: 2,
      sourceCount: 4,
      heat: 3,
      authority: "廓尔喀县警方、尼泊尔旅游局、The Himalayan Times、中国报/加德满都邮报、央视新闻",
      dedupNote: "与 2024-04-21 同峰 Birendra Tal 冰崩涌浪漫顶（已入库，非溃坝型）为不同年份、位置与机制；不入 2024 库。",
      sources: [
        {name: "The Himalayan Times：Manaslu Avalanche Update（Anup Rai 死亡、12 伤）", url: "https://thehimalayantimes.com/nepal/manaslu-avalanche-update-one-of-five-critically-injured-dead-another-evacuated-from-camp-iii"},
        {name: "The Himalayan Times：Avalanche victim's body airlifted to Kathmandu（2022-09-27）", url: "https://thehimalayantimes.com/ampArticle/1015484"},
        {name: "中国报：世界第八高峰大雪崩 2死 数十人活埋（2022-09-26）", url: "https://www.chinapress.com.my/20220926/%E4%B8%96%E7%95%8C%E7%AC%AC%E5%85%AB%E9%AB%98%E5%B3%B0%E5%A4%A7%E9%9B%AA%E5%B4%A9-2%E6%AD%BB%E6%95%B0%E5%8D%81%E4%BA%BA%E6%B4%BB%E5%9F%8B/"}
      ]
    },
    {
      id: "IN-DRAUPADI-20221004",
      date: "2022-10-04",
      dateText: "2022-10-04 08:45（印度当地时间）",
      name: "印度北阿肯德邦 Draupadi ka Danda II 峰登山训练队雪崩",
      place: "印度北阿肯德邦 Uttarkashi 县加瓦尔喜马拉雅甘哥特利山脉 Draupadi ka Danda II 峰（5,670 m）近顶区",
      country: "印度",
      lat: 30.9,
      lng: 79.1,
      coordNote: "Draupadi ka Danda II 峰近似位置，公开报道未给出精确经纬度，误差可能数公里",
      type: "登山训练队遭大规模板雪崩并坠入冰裂缝",
      category: "snow_avalanche",
      process: "2022 年 10 月 4 日 8:45，尼赫鲁登山研究所（NIM）34 名学员与 7 名教官共 41 人从 5,670 m 峰顶下撤途中，在距峰顶 50–100 m 处遭遇雪崩并被绳索拖入冰裂缝。印度空军、国家灾难响应部队与陆军持续搜救 4 天，恶劣天气一度中断搜索。",
      impact: "最终确认 26 人死亡（24 名学员、2 名教官，VOA/AFP 10-7；早期 10 死、3 失踪，百度百科记 16 死约 15 失踪），32 人获救；为印度登山训练史上最严重雪崩事故。",
      volumeM3: null,
      deaths: 26,
      sourceCount: 5,
      heat: 3,
      authority: "尼赫鲁登山研究所、北阿肯德邦灾害管理局、AFP/VOA、CNN、百度百科",
      dedupNote: "Wikipedia 死亡数列表记为「2022 Uttarakhand avalanche 27 死」，与 AFP 26 死 3 失踪口径存在 1 人差异；主值采用可逐项拆分的 26 具遗体口径并保留其他来源演进。与 2021-04-23 尼蒂河谷雪崩、2025-02-28 BRO 营地雪崩均为不同年份与点位。",
      sources: [
        {name: "VOA / AFP：Death Toll in Indian Himalayas Avalanche Rises to 26（2022-10-07）", url: "https://voa.gov/a/death-toll-in-indian-himalayas-avalanche-rises-to-26/6781383.html"},
        {name: "CNN：Avalanche kills at least 4 mountaineers in Indian Himalayas（2022-10-05）", url: "https://us.cnn.com/2022/10/05/asia/india-himalayas-avalanche-uttarakhand-intl-hnk/index.html"},
        {name: "百度百科：10·4印度北阿肯德邦雪崩事故", url: "https://baike.baidu.com/item/10%C2%B74%E5%8D%B0%E5%BA%A6%E5%8C%97%E9%98%BF%E8%82%AF%E5%BE%B7%E9%82%A6%E9%9B%AA%E5%B4%A9%E4%BA%8B%E6%95%85/62050549"}
      ]
    }
  ]
};
