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
    }
  ]
};
