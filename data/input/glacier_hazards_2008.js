/* 2008 全球冰川灾害事件数据集（2000—2019 历史补录，2026-12-25 生成）
 * 说明：字段格式与 glacier_hazards_2020—2026.js 完全一致，统一由 HAZARD_DATASETS 按年份切换。
 * 数据来源：网络新闻报道、政府/应急部门通报、同行评议论文与百科；同日多源报道已合并。
 * heat（热度）按本文库收录的代表性来源数分档：1: 1 条  2: 2 条  3: 3 条  4: 4-5 条  5: >5 条
 * 坐标为地点近似定位，均已在 coordNote 说明误差。
 */
window.GLACIER_EVENTS_2008 = {
  "year": 2008,
  "generatedAt": "2026-12-25",
  "scope": "2008-01-01 至 2008-12-31 全球网络报道的冰川/冰岩/雪崩/冰湖相关灾害事件（2000—2019 历史补录）",
  "methodology": "针对 2000—2019 年历史灾害，以中英文多轮网络检索（新闻报道、政府与应急部门通报、同行评议论文、百科）逐条回溯并交叉核验；同一事件多家报道合并，伤亡与损失优先采用权威机构或论文最终口径；坐标为地点近似定位，误差可能数公里，已在 coordNote 说明；热度按本文库收录的代表性来源数分档（1: 1 条，2: 2 条，3: 3 条，4: 4—5 条，5: >5 条）。",
  "events": [
    {
      "id": "CN-GUOZIGOU-20080313",
      "date": "2008-03-13",
      "dateText": "2008-03-13 上午约10时",
      "name": "中国新疆霍城县天山果子沟特大雪崩（西气东输二线隧道工地）",
      "place": "伊犁哈萨克自治州霍城县 果子沟 塔里萨依沟 西气东输二线1号隧道进口",
      "country": "中国",
      "lat": 44.4,
      "lng": 81.05,
      "coordNote": "果子沟1号隧道工地（海拔约2,500 m）近似位置",
      "type": "春季湿雪雪崩",
      "category": "snow_avalanche",
      "process": "3月9—12日果子沟连续暴雪并伴9—10级大风，隧道上方陡沟积雪大量堆积；3月13日上午气温回升叠加隧道机械震动，触发雪崩，雪量约100万m³、最深处近50 m，掩埋施工营地。",
      "impact": "22人遇险，16人遇难（6人获救）；为2008年新疆最严重雪崩事故。次年3月9日同一工地附近再次雪崩致1死3伤。",
      "deaths": 16,
      "sourceCount": 3,
      "heat": 3,
      "authority": "新华社/光明网（2008-03-17）；中国气象报（2008-03-18）；新浪（2009-03-16 回顾）",
      "dedupNote": "",
      "sources": [
        {
          "name": "光明网/新华网：新疆天山再次发生雪崩 救援被迫暂停",
          "url": "https://www.gmw.cn/content/2008-03/17/content_749430.htm"
        },
        {
          "name": "新浪：西气东输二线果子沟段发生雪崩1死3伤（回顾 2008 年“3·13”事故）",
          "url": "https://news.sina.com.cn/c/2009-03-16/100217416054.shtml"
        },
        {
          "name": "中国气象报：雪崩何以频繁光顾“人间仙境”?",
          "url": "https://www.cma.gov.cn/kppd/kppdqxwq/kppdjckp/201212/t20121218_198314.html"
        }
      ]
    },
    {
      "id": "KG-ZYNDAN-20080724",
      "date": "2008-07-24",
      "dateText": "2008-07-24 约16:00",
      "name": "吉尔吉斯斯坦西 Zyndan 冰川湖溃决洪水",
      "place": "伊塞克湖州 Tong 区 西夏恩丹（w-Zyndan）冰川湖 / Teskey Ala-Too 山",
      "country": "吉尔吉斯斯坦",
      "lat": 41.944,
      "lng": 77.022,
      "coordNote": "论文坐标 41°56′38″N, 77°01′20″E（湖面海拔 3,761 m）",
      "type": "短暂性冰川湖 → 冰内通道排水 → 洪水",
      "category": "glof",
      "process": "西夏恩丹冰川湖于2008年5—7月快速形成（湖面0.0422 km²），7月24日约16时经冰内通道突然排水，释放水量约43.7万m³，湖面降至0.0083 km²。",
      "impact": "3人死亡、大量牲畜死亡，冲毁桥梁、道路、2座房屋、作物及一座重要鱼苗场；洪水主体被分流至 Tong 河，Tuurasuu 村和下游水库幸免重创。",
      "volumeM3": 437000,
      "deaths": 3,
      "sourceCount": 2,
      "heat": 2,
      "authority": "Narama et al.（2010, NHESS）；NHESS（2018）Teskey Range 研究",
      "dedupNote": "",
      "sources": [
        {
          "name": "Narama et al.：The 24 July 2008 outburst flood at the western Zyndan glacier lake（NHESS, 2010）",
          "url": "https://nhess.copernicus.org/articles/10/647/2010/nhess-10-647-2010.pdf"
        },
        {
          "name": "NHESS（2018）：Large drainages from short-lived glacial lakes in the Teskey Range",
          "url": "https://nhess.copernicus.org/articles/18/983/2018/"
        }
      ]
    }
  ]
};
