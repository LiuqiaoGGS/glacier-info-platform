/* 2001 全球冰川灾害事件数据集（2000—2019 历史补录，2026-12-25 生成）
 * 说明：字段格式与 glacier_hazards_2020—2026.js 完全一致，统一由 HAZARD_DATASETS 按年份切换。
 * 数据来源：网络新闻报道、政府/应急部门通报、同行评议论文与百科；同日多源报道已合并。
 * heat（热度）按本文库收录的代表性来源数分档：1: 1 条  2: 2 条  3: 3 条  4: 4-5 条  5: >5 条
 * 坐标为地点近似定位，均已在 coordNote 说明误差。
 */
window.GLACIER_EVENTS_2001 = {
  "year": 2001,
  "generatedAt": "2026-12-25",
  "scope": "2001-01-01 至 2001-12-31 全球网络报道的冰川/冰岩/雪崩/冰湖相关灾害事件（2000—2019 历史补录）",
  "methodology": "针对 2000—2019 年历史灾害，以中英文多轮网络检索（新闻报道、政府与应急部门通报、同行评议论文、百科）逐条回溯并交叉核验；同一事件多家报道合并，伤亡与损失优先采用权威机构或论文最终口径；坐标为地点近似定位，误差可能数公里，已在 coordNote 说明；热度按本文库收录的代表性来源数分档（1: 1 条，2: 2 条，3: 3 条，4: 4—5 条，5: >5 条）。",
  "events": [
    {
      "id": "CN-CHONGBAXIA-20010806",
      "date": "2001-08-06",
      "dateText": "2001-08-06（2021年卫星影像重建修正；早期文献多记为 2000-08-06）",
      "name": "中国西藏康马县冲巴峡错（Chongbaxia Tsho）冰湖溃决洪水",
      "place": "日喀则康马县 冲巴峡错 / 下游崇巴芒错、崇巴雍错",
      "country": "中国",
      "lat": 28.211,
      "lng": 89.745,
      "coordNote": "论文给出的湖盆坐标（89.745°E, 28.211°N）",
      "type": "冰崩入湖 → 冰碛坝溃决 → 级联溃决洪水",
      "category": "glof",
      "process": "母冰川退缩使冲巴峡错在1987—2001年间快速扩张。2021年《Geomorphology》重建研究依据多期卫星影像将溃决日期修正为2001年8月6日（此前多记作2000年8月6日）：冰崩入湖激起涌浪并漫顶冲刷冰碛坝，释放水量约2,710万m³，溃口洪峰流量超过6,600 m³/s。洪水依次进入下游崇巴芒错与崇巴雍错，最后一级湖泊拦蓄约96%洪量。",
      "impact": "下游崇巴芒错、崇巴雍错发挥显著缓冲作用，大幅削减洪峰；沟口道路、草场及简易水利设施受损。未见权威人员死亡通报。",
      "volumeM3": 27100000,
      "deaths": null,
      "sourceCount": 2,
      "heat": 2,
      "authority": "Geomorphology（2021）Chongbaxia Tsho GLOF 重建研究；《冰川冻土》2021年张太刚等",
      "dedupNote": "2000-08-06 与 2001-08-06 为同一事件的旧、新定年，按修正后的 2001-08-06 入库，不另设 2000 年点位。",
      "sources": [
        {
          "name": "Reconstructing the Chongbaxia Tsho glacial lake outburst flood in the Eastern Himalaya（Geomorphology, 2021）",
          "url": "https://www.prophy.science/article/113838567-Reconstructing-the-Chongbaxia-Tsho-glacial-lake-outburst-flo/"
        },
        {
          "name": "张太刚等：亚洲高山区冰湖溃决洪水事件回顾（附表1）",
          "url": "http://www.bcdt.ac.cn/CN/abstract/abstract4724.shtml"
        }
      ]
    }
  ]
};
