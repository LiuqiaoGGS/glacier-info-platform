/* 2010 全球冰川灾害事件数据集（2000—2019 历史补录，2026-12-25 生成）
 * 说明：字段格式与 glacier_hazards_2020—2026.js 完全一致，统一由 HAZARD_DATASETS 按年份切换。
 * 数据来源：网络新闻报道、政府/应急部门通报、同行评议论文与百科；同日多源报道已合并。
 * heat（热度）按本文库收录的代表性来源数分档：1: 1 条  2: 2 条  3: 3 条  4: 4-5 条  5: >5 条
 * 坐标为地点近似定位，均已在 coordNote 说明误差。
 */
window.GLACIER_EVENTS_2010 = {
  "year": 2010,
  "generatedAt": "2026-12-25",
  "scope": "2010-01-01 至 2010-12-31 全球网络报道的冰川/冰岩/雪崩/冰湖相关灾害事件（2000—2019 历史补录）",
  "methodology": "针对 2000—2019 年历史灾害，以中英文多轮网络检索（新闻报道、政府与应急部门通报、同行评议论文、百科）逐条回溯并交叉核验；同一事件多家报道合并，伤亡与损失优先采用权威机构或论文最终口径；坐标为地点近似定位，误差可能数公里，已在 coordNote 说明；热度按本文库收录的代表性来源数分档（1: 1 条，2: 2 条，3: 3 条，4: 4—5 条，5: >5 条）。",
  "events": [
    {
      "id": "PE-HUALCAN-20100411",
      "date": "2010-04-11",
      "dateText": "2010-04-11 上午",
      "name": "秘鲁安卡什 Hualcán 冰川冰崩—513号湖湖啸",
      "place": "安卡什大区 Carhuaz 附近 内瓦多·瓦尔坎（Hualcán，6,104 m）南坡 / Laguna 513",
      "country": "秘鲁",
      "lat": -9.2,
      "lng": -77.52,
      "coordNote": "Hualcán 南坡 Laguna 513 一带近似坐标",
      "type": "冰岩崩 → 冰湖涌浪 → 溃坝洪水/泥石流",
      "category": "ice-rock-avalanche",
      "process": "2010年4月11日上午，Hualcán 南坡悬冰川约500 m×200 m的冰岩体崩落，砸入海拔约4,600 m的 Laguna 513，激起约23—25 m高涌浪，越过高约23 m的天然坝并冲毁堤防，洪水裹挟泥石沿坡下泄至 Carhuaz 一带。",
      "impact": "至少1人确认死亡、3人失踪（中方报道称4人失踪），约50人受伤；50所房屋及一座服务6万居民的水处理厂被毁，Carhuaz 等地数千人疏散。",
      "deaths": 3,
      "sourceCount": 4,
      "heat": 4,
      "authority": "The Guardian（2010-04-13）；Reuters/ReliefWeb；Physics Today（EGU 2011 报道）；中国日报",
      "dedupNote": "伤亡口径不一：1人确认死亡、3人失踪；按失踪者推定遇难计3人。",
      "sources": [
        {
          "name": "The Guardian：Peruvian glacier split triggers deadly tsunami",
          "url": "https://www.theguardian.com/world/2010/apr/13/peru-glacier-ice-lake-tsunami"
        },
        {
          "name": "ReliefWeb/Reuters：Glacier breaks in Peru, causing tsunami in Andes",
          "url": "https://reliefweb.int/node/351197"
        },
        {
          "name": "Physics Today：The slippery slope of alpine glaciers, permafrost, and newly formed lakes",
          "url": "https://physicstoday.aip.org/news/egu-2011-the-slippery-slope-of-alpine-glaciers-permafrost-and-newly-formed-lakes"
        },
        {
          "name": "中国日报网：秘鲁冰川崩落掀23米巨浪 最少4人失踪50人受伤",
          "url": "https://global.chinadaily.com.cn/hqgj/2010-04/13/content_9723189.htm"
        }
      ]
    },
    {
      "id": "CN-GEIQU-20100701",
      "date": "2010-07-01",
      "dateText": "2010年7月（具体日期未详）",
      "name": "中国西藏定结县给曲冰湖溃决洪水",
      "place": "日喀则定结县 给曲冰湖",
      "country": "中国",
      "lat": 28.37,
      "lng": 87.8,
      "coordNote": "定结县给曲沟一带近似位置（未见公开精确坐标）",
      "type": "冰碛湖溃决 → 洪水/泥石流",
      "category": "glof",
      "process": "2010年7月，定结县给曲冰湖溃决，洪水沿给曲沟下泄并冲刷沟床松散冰碛物。",
      "impact": "下游草场、乡村道路及简易水利设施受损；被《西藏地区冰崩灾害研究进展》（2023）列为2010年典型冰湖溃决事件。",
      "deaths": null,
      "sourceCount": 2,
      "heat": 2,
      "authority": "张议芳等：《西藏地区冰崩灾害研究进展》（2023，表1）；张太刚等（2021）",
      "dedupNote": "日期仅精确到月，date 字段用当月 1 日占位，dateText 已注明。",
      "sources": [
        {
          "name": "张议芳等：西藏地区冰崩灾害研究进展（中国地质灾害与防治学报，2023）",
          "url": "https://zgdzzhyfzxb.com/cn/article/doi/10.16031/j.cnki.issn.1003-8035.202110022"
        },
        {
          "name": "张太刚等：亚洲高山区冰湖溃决洪水事件回顾（附表1 给曲）",
          "url": "http://www.bcdt.ac.cn/CN/abstract/abstract4724.shtml"
        }
      ]
    },
    {
      "id": "AF-SALANG-20100208",
      "date": "2010-02-08",
      "dateText": "2010-02-08 至 02-11（兴都库什山萨朗山口）",
      "name": "阿富汗萨朗山口萨朗隧道南口系列雪崩",
      "place": "阿富汗帕尔万省（Parwan）萨朗山口（Salang Pass）萨朗隧道南口，海拔约 3,400 m",
      "country": "阿富汗",
      "lat": 35.3,
      "lng": 69.18,
      "coordNote": "萨朗隧道南口近似坐标 35.30, 69.18，位于喀布尔通往阿富汗北部的干线",
      "type": "暴风雪触发至少 36 起雪崩 → 掩埋公路与隧道口车辆",
      "category": "snow_avalanche",
      "process": "2010 年 2 月 8 日起，异常强烈暴风雪挟带强风与降雨袭击兴都库什山萨朗山口，触发至少 36 起雪崩（其中约 17 起集中冲击隧道南引道），掩埋 3.5 km 公路并封堵 2.6 km 长的萨朗隧道，逾 200 辆货车、客车与小汽车及约 2,500 人被困。隧道通风不良还造成一氧化碳中毒风险；阿富汗国民军 500 余名士兵、美军与北约 ISAF 支奴干直升机参与救援，隧道于 2 月 12 日重开。",
      "impact": "死亡 175 人（Wikipedia 最终口径；新华社/央视早期口径 ≥165 死、135 伤，半岛电视台 2-11 报 ≥185 死），逾 2,500 人获救；暴露阿富汗对雪崩预警与山口封闭管理的缺口。",
      "deaths": 175,
      "sourceCount": 4,
      "heat": 3,
      "authority": "阿富汗内政部与萨朗公路管理局、新华社/央视、Al Jazeera、Wikipedia（2010 Salang avalanches）",
      "dedupNote": "与 2015 年潘杰希尔省雪崩、2012 年努里斯坦省雪崩、2017 年阿巴边境系列雪崩为不同年份与地点；分别按独立事件入库。",
      "sources": [
        {
          "name": "Wikipedia：2010 Salang avalanches（含至少 36 起雪崩、175 死、救援细节）",
          "url": "https://en.wikipedia.org/wiki/2010_Salang_avalanches"
        },
        {
          "name": "Al Jazeera：Afghan avalanches death toll soars（2010-02-11）",
          "url": "https://www.aljazeera.com/news/asia/2010/02/201021083946138428.html"
        },
        {
          "name": "新华网/央视网《背景资料：近年来全球主要雪崩灾害》（2012-04-07）",
          "url": "https://news.cntv.cn/20120408/103597.shtml"
        }
      ]
    },
    {
      "id": "PK-KOHISTAN-20100217",
      "date": "2010-02-17",
      "dateText": "2010-02-17 至 02-19（巴基斯坦西北部山区）",
      "name": "巴基斯坦科希斯坦（Kohistan）山区两次雪崩",
      "place": "巴基斯坦开伯尔-普什图省（原西北边境省）科希斯坦地区山区村庄",
      "country": "巴基斯坦",
      "lat": 34.6,
      "lng": 72.5,
      "coordNote": "科希斯坦地区近似中心；公开通报未给出精确雪崩点位，误差可能数十公里",
      "type": "强降雪引发村庄被埋雪崩（两次）",
      "category": "snow_avalanche",
      "process": "2010 年 2 月 17—19 日，巴基斯坦西北部山区连续强降雪引发两次大规模雪崩，掩埋科希斯坦地区村庄。新华社/央视 2 月 17 日早期通报为戈希斯坦一村 19 死、20 失踪；国家气候中心按月汇总口径为两次雪崩至少 102 死、45 失踪；Wikipedia 死亡数列表亦记 2010 Kohistan avalanche 102 死。",
      "impact": "至少 102 人死亡、45 人失踪（最终汇总口径；早期单村口径 19 死 20 失踪），为 2010 年巴基斯坦最严重雪崩灾害之一。",
      "deaths": 102,
      "sourceCount": 3,
      "heat": 2,
      "authority": "国家气候中心《2010年2月国外重大灾害性天气气候事件》、新华社/央视网、Wikipedia（List of avalanches by death toll）",
      "dedupNote": "与 2012 年锡亚琴 Gayari 雪崩、2020 年 Neelum Valley 雪崩、2026 年 Astore 雪崩均为不同年份与地点；按最终汇总口径记 102 死并保留早期 19 死演进。",
      "sources": [
        {
          "name": "国家气候中心：2010年2月国外重大灾害性天气气候事件（2月17—19日两次雪崩，至少102死45失踪）",
          "url": "https://www.ncc-cma.net/channel/news/newsid/4992"
        },
        {
          "name": "新华网/央视网《背景资料：近年来全球主要雪崩灾害》",
          "url": "https://news.cntv.cn/20120408/103597.shtml"
        },
        {
          "name": "Wikipedia：List of avalanches by death toll（2010 Kohistan avalanche, 102）",
          "url": "https://en.wikipedia.org/wiki/List_of_avalanches_by_death_toll"
        }
      ]
    },
    {
      "id": "TJ-DUSHANBE-KHUJAND-20100317",
      "date": "2010-03-17",
      "dateText": "2010-03-17（塔吉克斯坦干线公路）",
      "name": "塔吉克斯坦杜尚别—苦盏公路雪崩",
      "place": "塔吉克斯坦杜尚别至第二大城市苦盏（Khujand）公路山区段",
      "country": "塔吉克斯坦",
      "lat": 39.4,
      "lng": 68.8,
      "coordNote": "杜尚别—苦盏公路穿越吉萨尔/天山山区的中段近似位置，误差可能数十公里",
      "type": "公路雪崩掩埋车辆与道路",
      "category": "snow_avalanche",
      "process": "2010 年 3 月 17 日，塔吉克斯坦首都杜尚别通往苦盏的山区公路发生雪崩，掩埋道路与通行车辆，救援队伍清理积雪并搜救被埋人员。",
      "impact": "至少 8 人死亡；干线公路一度中断。",
      "deaths": 8,
      "sourceCount": 1,
      "heat": 1,
      "authority": "新华社/央视网《背景资料：近年来全球主要雪崩灾害》（2012-04-07）",
      "dedupNote": "与库内既有 2010 年两条事件及帕米尔/天山冰川型事件地点与机制不同；单一权威汇总来源，heat 记 1。",
      "sources": [
        {
          "name": "新华网/央视网：背景资料·近年来全球主要雪崩灾害（2010年3月17日塔吉克斯坦）",
          "url": "https://news.cntv.cn/20120408/103597.shtml"
        }
      ]
    }
  ]
};
