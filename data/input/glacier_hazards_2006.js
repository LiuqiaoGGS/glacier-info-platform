/* 2006 全球冰川灾害事件数据集（2000—2019 历史补录，2026-12-25 生成）
 * 说明：字段格式与 glacier_hazards_2020—2026.js 完全一致，统一由 HAZARD_DATASETS 按年份切换。
 * 数据来源：网络新闻报道、政府/应急部门通报、同行评议论文与百科；同日多源报道已合并。
 * heat（热度）按本文库收录的代表性来源数分档：1: 1 条  2: 2 条  3: 3 条  4: 4-5 条  5: >5 条
 * 坐标为地点近似定位，均已在 coordNote 说明误差。
 */
window.GLACIER_EVENTS_2006 = {
  "year": 2006,
  "generatedAt": "2026-12-25",
  "scope": "2006-01-01 至 2006-12-31 全球网络报道的冰川/冰岩/雪崩/冰湖相关灾害事件（2000—2019 历史补录）",
  "methodology": "针对 2000—2019 年历史灾害，以中英文多轮网络检索（新闻报道、政府与应急部门通报、同行评议论文、百科）逐条回溯并交叉核验；同一事件多家报道合并，伤亡与损失优先采用权威机构或论文最终口径；坐标为地点近似定位，误差可能数公里，已在 coordNote 说明；热度按本文库收录的代表性来源数分档（1: 1 条，2: 2 条，3: 3 条，4: 4—5 条，5: >5 条）。",
  "events": [
    {
      "id": "KG-KASHKASUU-20060831",
      "date": "2006-08-31",
      "dateText": "2006-08-31",
      "name": "吉尔吉斯斯坦天山 Kashka-Suu 冰川湖溃决洪水",
      "place": "伊塞克湖州 Teskey Ala-Too 山 Kashka-Suu 冰川湖",
      "country": "吉尔吉斯斯坦",
      "lat": 41.85,
      "lng": 76.983,
      "coordNote": "论文坐标 41°51′N, 76°59′E",
      "type": "冰川前缘短暂性湖泊 → 冰内通道快速排水",
      "category": "glof",
      "process": "冰川末端碎屑垄洼地内的短暂性冰川湖在约两个月内积水后突然排水，释放水量约19万m³。",
      "impact": "洪水沿 Kashka-Suu 河谷下泄，冲毁草场、乡间道路与牲畜圈舍；因缺乏系统观测，伤亡未见权威通报。",
      "volumeM3": 190000,
      "deaths": null,
      "sourceCount": 2,
      "heat": 2,
      "authority": "张太刚等（2021）Table 2；Narama et al.（2018, NHESS）",
      "dedupNote": "",
      "sources": [
        {
          "name": "张太刚等：1980年以来亚洲高山区冰碛湖溃决事件表（Table 2）",
          "url": "http://www.bcdt.ac.cn/article/2021/1000-0240/1000-0240-2021-43-6-1673/T2.html"
        },
        {
          "name": "Narama et al.：Large drainages from short-lived glacial lakes in the Teskey Range（NHESS, 2018）",
          "url": "https://nhess.copernicus.org/articles/18/983/2018/"
        }
      ]
    }
  ]
};
