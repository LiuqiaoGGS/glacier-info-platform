/* 2012 全球冰川灾害事件数据集（2000—2019 历史补录，2026-12-25 生成）
 * 说明：字段格式与 glacier_hazards_2020—2026.js 完全一致，统一由 HAZARD_DATASETS 按年份切换。
 * 数据来源：网络新闻报道、政府/应急部门通报、同行评议论文与百科；同日多源报道已合并。
 * heat（热度）按本文库收录的代表性来源数分档：1: 1 条  2: 2 条  3: 3 条  4: 4-5 条  5: >5 条
 * 坐标为地点近似定位，均已在 coordNote 说明误差。
 */
window.GLACIER_EVENTS_2012 = {
  "year": 2012,
  "generatedAt": "2026-12-25",
  "scope": "2012-01-01 至 2012-12-31 全球网络报道的冰川/冰岩/雪崩/冰湖相关灾害事件（2000—2019 历史补录）",
  "methodology": "针对 2000—2019 年历史灾害，以中英文多轮网络检索（新闻报道、政府与应急部门通报、同行评议论文、百科）逐条回溯并交叉核验；同一事件多家报道合并，伤亡与损失优先采用权威机构或论文最终口径；坐标为地点近似定位，误差可能数公里，已在 coordNote 说明；热度按本文库收录的代表性来源数分档（1: 1 条，2: 2 条，3: 3 条，4: 4—5 条，5: >5 条）。",
  "events": [
    {
      "id": "PK-GAYARI-20120407",
      "date": "2012-04-07",
      "dateText": "2012-04-07",
      "name": "巴基斯坦锡亚琴 Gayari 军事基地雪崩",
      "place": "吉尔吉特—巴尔蒂斯坦 加亚里（Gayari）区，锡亚琴冰川西侧（海拔约4,000 m）",
      "country": "巴基斯坦",
      "lat": 35.22,
      "lng": 77.0,
      "coordNote": "Gayari 基地一带近似坐标（斯卡杜东北约300 km）",
      "type": "大规模雪崩",
      "category": "snow_avalanche",
      "process": "2012年4月7日，Gayari 区巴基斯坦陆军基地遭大规模雪崩袭击，140名军人与平民合同工被数十米厚积雪深埋。",
      "impact": "巴军方5月29日宣布129名士兵和11名平民全部遇难，共140人死亡；为巴基斯坦军队史上最严重雪崩灾难。",
      "deaths": 140,
      "sourceCount": 1,
      "heat": 1,
      "authority": "Wikipedia：2012 Gayari Sector avalanche；巴基斯坦军方通报",
      "dedupNote": "",
      "sources": [
        {
          "name": "Wikipedia：2012 Gayari Sector avalanche",
          "url": "https://en.wikipedia.org/wiki/2012_Gayari_Sector_avalanche"
        }
      ]
    },
    {
      "id": "NP-SETI-20120505",
      "date": "2012-05-05",
      "dateText": "2012-05-05 约09:30",
      "name": "尼泊尔安纳普尔纳 Seti Khola（塞蒂河）突发洪水",
      "place": "卡斯基地（Kaski） 安纳普尔纳 IV 峰—塞蒂河谷 Kharapani 等村",
      "country": "尼泊尔",
      "lat": 28.52,
      "lng": 84.0,
      "coordNote": "源区安纳普尔纳 IV 峰（7,525 m）一带近似坐标；洪水影响带延伸逾40 km",
      "type": "雪崩冲击滑坡坝 → 坝体溃决 → 洪水",
      "category": "glacier-flood",
      "process": "安纳普尔纳 IV 峰一侧发生大雪崩/冰岩崩，坠入此前（2003—2008年间）滑坡堵江形成的临时水库，涌浪使松散滑坡坝溃决，洪水沿塞蒂河迅猛下泄，冲毁 Kharapani 等村庄。",
      "impact": "官方最终认定71—72人死亡（23具遗体找到，其余按推定死亡处理），包括3名乌克兰游客；卡斯基县至博卡拉下游逾40 km河谷受灾，为喜马拉雅地区滑坡坝—冰川级联洪水典型案例。",
      "deaths": 72,
      "sourceCount": 3,
      "heat": 3,
      "authority": "China Dialogue（2012-06 现场报道）；AFP/phys.org；央视/新华社（2012-06-07）",
      "dedupNote": "早期报道多称约70死/71死，最终以72人为准。",
      "sources": [
        {
          "name": "China Dialogue：塞提河洪水之谜",
          "url": "https://www.chinadialogue.net/blog/4935-Mystery-of-the-Seti-river-flood/ch"
        },
        {
          "name": "AFP/phys.org：Deadly Nepal flood due to 'small rockslide'",
          "url": "https://phys.org/pdf272001657.pdf"
        },
        {
          "name": "央视网：洪水泛滥72人遇难",
          "url": "https://news.cntv.cn/20120607/101226.shtml"
        }
      ]
    },
    {
      "id": "KG-TEZHOR-20120731",
      "date": "2012-07-31",
      "dateText": "2012-07-31",
      "name": "吉尔吉斯斯坦天山 Teztor-2 冰川湖溃决洪水",
      "place": "伊塞克湖州 Teskey Ala-Too 山 Teztor-2 冰川湖",
      "country": "吉尔吉斯斯坦",
      "lat": 42.533,
      "lng": 74.417,
      "coordNote": "论文坐标 42°32′N, 74°25′E",
      "type": "短暂性冰川湖 → 冰内通道快速排水",
      "category": "glof",
      "process": "Teztor-2 冰川湖快速积水后经冰内通道突然排水，释放水量约20万m³；属2012年 Teskey 山4次同类溃决之一。",
      "impact": "洪水沿 Teztor 河谷下泄，冲毁草场、乡间道路和牲畜圈舍。",
      "volumeM3": 200000,
      "deaths": null,
      "sourceCount": 1,
      "heat": 1,
      "authority": "张太刚等（2021）Table 2；Narama et al.（2018, NHESS）",
      "dedupNote": "",
      "sources": [
        {
          "name": "张太刚等：1980年以来亚洲高山区冰碛湖溃决事件表（Table 2）",
          "url": "http://www.bcdt.ac.cn/article/2021/1000-0240/1000-0240-2021-43-6-1673/T2.html"
        }
      ]
    }
  ]
};
