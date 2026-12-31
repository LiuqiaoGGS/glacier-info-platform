/* 2013 全球冰川灾害事件数据集（2000—2019 历史补录，2026-12-25 生成）
 * 说明：字段格式与 glacier_hazards_2020—2026.js 完全一致，统一由 HAZARD_DATASETS 按年份切换。
 * 数据来源：网络新闻报道、政府/应急部门通报、同行评议论文与百科；同日多源报道已合并。
 * heat（热度）按本文库收录的代表性来源数分档：1: 1 条  2: 2 条  3: 3 条  4: 4-5 条  5: >5 条
 * 坐标为地点近似定位，均已在 coordNote 说明误差。
 */
window.GLACIER_EVENTS_2013 = {
  "year": 2013,
  "generatedAt": "2026-12-25",
  "scope": "2013-01-01 至 2013-12-31 全球网络报道的冰川/冰岩/雪崩/冰湖相关灾害事件（2000—2019 历史补录）",
  "methodology": "针对 2000—2019 年历史灾害，以中英文多轮网络检索（新闻报道、政府与应急部门通报、同行评议论文、百科）逐条回溯并交叉核验；同一事件多家报道合并，伤亡与损失优先采用权威机构或论文最终口径；坐标为地点近似定位，误差可能数公里，已在 coordNote 说明；热度按本文库收录的代表性来源数分档（1: 1 条，2: 2 条，3: 3 条，4: 4—5 条，5: >5 条）。",
  "events": [
    {
      "id": "IN-KEDARNATH-20130616",
      "date": "2013-06-16",
      "dateText": "2013-06-16 至 06-17（主灾日为 06-16）",
      "name": "印度北阿坎德邦 Kedarnath 冰川融水—冰碛湖溃决型山洪",
      "place": "北阿坎德邦 鲁德拉普拉亚格县 Kedarnath / Mandakini 河谷（Chorabari 冰川与 Chorabari 湖）",
      "country": "印度",
      "lat": 30.735,
      "lng": 79.067,
      "coordNote": "Kedarnath 镇与 Chorabari 湖一带近似坐标",
      "type": "冰川快速消融 + 破纪录暴雨 → Chorabari 冰碛湖漫顶溃决 → 洪水/泥石流",
      "category": "glof",
      "process": "2013年6月16—17日北阿坎德邦遭遇破纪录季风暴雨；Kedarnath 峰（Chorabari 冰川）快速融冰与 Chorabari 冰碛湖溃决叠加，洪水裹挟巨石冲毁 Kedarnath 镇并沿 Mandakini 河下泄。",
      "impact": "官方最终核定6,054人死亡（此前5,748人推定死亡），4,550余个村庄受灾；冰川/冰湖溃决对灾害的贡献度在科学界仍有争议，但 Chorabari 湖溃决对 Kedarnath 镇的毁灭性破坏获多份研究确认。",
      "deaths": 6054,
      "sourceCount": 1,
      "heat": 1,
      "authority": "Wikipedia：2013 North India floods（引 UNDRR/CRED 与官方数据）；Uttarakhand 政府通报",
      "dedupNote": "灾害由暴雨、滑坡与冰川/冰湖过程复合造成，仅将冰川相关部分作为冰川灾害入库，伤亡为全灾情口径。",
      "sources": [
        {
          "name": "Wikipedia：2013 North India floods",
          "url": "https://en.wikipedia.org/wiki/2013_North_India_floods"
        }
      ]
    },
    {
      "id": "CN-RANZERIA-20130705",
      "date": "2013-07-05",
      "dateText": "2013-07-05",
      "name": "中国西藏嘉黎县然则日阿错冰湖溃决洪水",
      "place": "那曲嘉黎县忠玉乡 然则日阿错 / 尼都藏布（易贡藏布上游）",
      "country": "中国",
      "lat": 30.4667,
      "lng": 93.5333,
      "coordNote": "论文坐标 30°28′N, 93°32′E",
      "type": "雪崩/冰崩入湖 → 冰碛坝溃决 → 洪水/泥石流",
      "category": "glof",
      "process": "持续降水与气温快速回升诱发雪崩、冰崩共同作用，涌浪冲垮然则日阿错冰碛坝；溃决水量约1,250万m³，溃口洪峰流量约5,655 m³/s，洪水转化为泥石流沿尼都藏布下泄，并堵塞罗琼沟、衣布沟形成2处堰塞湖。",
      "impact": "忠玉乡238户1,160人受灾，49座房屋被毁，大量农田、桥梁、道路损毁，直接经济损失2.7亿元；有村民失踪报告，未见权威遇难人数统计。",
      "volumeM3": 12500000,
      "deaths": null,
      "sourceCount": 3,
      "heat": 3,
      "authority": "孙美平等（2014，冰川冻土）；万佳威等（2021）；中科院物理所/人民日报科普转载",
      "dedupNote": "",
      "sources": [
        {
          "name": "万佳威等：西藏嘉黎断裂带沿线高位链式地质灾害发育特征分析（2021）",
          "url": "https://www.zgdzzhyfzxb.com/cn/article/pdf/preview/10.16031/j.cnki.issn.1003-8035.2021.03-07.pdf"
        },
        {
          "name": "中科院物理所科普：气候变暖，会导致哪些地质灾害?",
          "url": "https://www.peopleapp.com/rmharticle/30043434290"
        },
        {
          "name": "中国网：“亚洲水塔”变化与影响",
          "url": "https://cn.chinagate.cn/news/2019-12/09/content_75427839_3.htm"
        }
      ]
    },
    {
      "id": "KG-KARATEKE-20130806",
      "date": "2013-08-06",
      "dateText": "2013-08-06",
      "name": "吉尔吉斯斯坦天山 Karateke 冰川湖溃决洪水",
      "place": "伊塞克湖州 Teskey Ala-Too 山 Karateke 冰川湖",
      "country": "吉尔吉斯斯坦",
      "lat": 41.967,
      "lng": 76.817,
      "coordNote": "论文坐标 41°58′N, 76°49′E",
      "type": "短暂性冰川湖 → 冰内通道快速排水",
      "category": "glof",
      "process": "Karateke 冰川湖于2013年夏季快速形成后突然排水，释放水量约12万m³。",
      "impact": "洪水冲断2座桥梁并破坏草场；属2013年 Teskey 山4次短暂性冰川湖溃决之一。",
      "volumeM3": 120000,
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
