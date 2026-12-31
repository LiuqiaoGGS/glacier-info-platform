/* 2015 全球冰川灾害事件数据集（2000—2019 历史补录，2026-12-25 生成）
 * 说明：字段格式与 glacier_hazards_2020—2026.js 完全一致，统一由 HAZARD_DATASETS 按年份切换。
 * 数据来源：网络新闻报道、政府/应急部门通报、同行评议论文与百科；同日多源报道已合并。
 * heat（热度）按本文库收录的代表性来源数分档：1: 1 条  2: 2 条  3: 3 条  4: 4-5 条  5: >5 条
 * 坐标为地点近似定位，均已在 coordNote 说明误差。
 */
window.GLACIER_EVENTS_2015 = {
  "year": 2015,
  "generatedAt": "2026-12-25",
  "scope": "2015-01-01 至 2015-12-31 全球网络报道的冰川/冰岩/雪崩/冰湖相关灾害事件（2000—2019 历史补录）",
  "methodology": "针对 2000—2019 年历史灾害，以中英文多轮网络检索（新闻报道、政府与应急部门通报、同行评议论文、百科）逐条回溯并交叉核验；同一事件多家报道合并，伤亡与损失优先采用权威机构或论文最终口径；坐标为地点近似定位，误差可能数公里，已在 coordNote 说明；热度按本文库收录的代表性来源数分档（1: 1 条，2: 2 条，3: 3 条，4: 4—5 条，5: >5 条）。",
  "events": [
    {
      "id": "NP-EVEREST-20150425",
      "date": "2015-04-25",
      "dateText": "2015-04-25 下午（尼泊尔 Mw 7.8 地震后）",
      "name": "尼泊尔地震引发珠峰大本营雪崩",
      "place": "珠峰南坡大本营（Pumori 北壁下方，海拔约5,364 m）",
      "country": "尼泊尔",
      "lat": 28.0,
      "lng": 86.86,
      "coordNote": "珠峰南坡大本营近似坐标",
      "type": "地震触发冰崩 → 雪崩冲击大本营",
      "category": "snow_avalanche",
      "process": "2015年4月25日尼泊尔 Gorkha Mw 7.8 地震震动，Pumori 北壁冰崩形成巨大雪崩气流冲入珠峰南坡大本营，掩埋大量帐篷。",
      "impact": "至少22—24人死亡、数百人受伤；Wikipedia 统计至少24人遇难，超过2014年昆布冰瀑事故。",
      "deaths": 24,
      "sourceCount": 1,
      "heat": 1,
      "authority": "Wikipedia：2015 Mount Everest avalanches；Reuters/AFP",
      "dedupNote": "",
      "sources": [
        {
          "name": "Wikipedia：2015 Mount Everest avalanches",
          "url": "https://en.wikipedia.org/wiki/2015_Mount_Everest_avalanches"
        }
      ]
    },
    {
      "id": "CN-KONGUR-20150501",
      "date": "2015-05-01",
      "dateText": "2015年5月（具体日期未详）",
      "name": "中国新疆阿克陶县公格尔九别峰冰川跃动—冰崩",
      "place": "克孜勒苏柯尔克孜自治州阿克陶县 公格尔九别峰北坡 / 盖孜河谷（中巴公路）",
      "country": "中国",
      "lat": 38.6,
      "lng": 75.25,
      "coordNote": "公格尔九别峰（约 7,532 m）北坡近似坐标",
      "type": "冰川跃动 → 冰崩",
      "category": "ice_avalanche",
      "process": "2015年5月，公格尔九别峰北坡冰川发生跃动，冰体快速失稳后大规模崩塌，冰崩量约5亿m³。",
      "impact": "冰崩体堵塞沟谷，威胁盖孜河谷中巴公路沿线路段与下游居民点；未报告人员死亡。",
      "volumeM3": 500000000,
      "deaths": 0,
      "sourceCount": 1,
      "heat": 1,
      "authority": "央视新闻（2016-07-26 报道，引中科院专家）；人民日报科普（冰崩灾害表）",
      "dedupNote": "日期仅精确到月，date 字段用当月 1 日占位。",
      "sources": [
        {
          "name": "央视新闻：中科院专家认为冰川跃动导致西藏阿里日土县罕见冰崩（提及 2015 年公格尔九别峰冰崩）",
          "url": "https://m.news.cctv.com/2016/07/26/ARTInizZIIsmAYnKNCoHb4kZ160726.shtml"
        }
      ]
    },
    {
      "id": "CN-TULA-20150703",
      "date": "2015-07-03",
      "dateText": "2015-07-03",
      "name": "中国西藏边坝县土拉沟冰湖溃决泥石流",
      "place": "昌都边坝县金岭乡结玉村江卡自然村 土拉沟（海拔约5,039 m）",
      "country": "中国",
      "lat": 30.737,
      "lng": 94.253,
      "coordNote": "湖盆坐标 30°44′13″N, 94°15′12″E",
      "type": "冰崩入湖 → 终碛坝管涌溃决 → 泥石流",
      "category": "glof",
      "process": "7月3日，一块约1.5万m³的冰块坠入土拉沟上游约5 km的冰湖（湖面约2,500 m²、总库容约11万m³），涌浪与管涌导致终碛坝溃决。",
      "impact": "无人员死亡；结玉村40户128人受灾，12户房屋成危房、21户不同程度损毁，冲毁乡村道路1 km、农田24公顷、人畜饮水工程1处、乡村桥梁3座，直接经济损失841.3万元。",
      "volumeM3": 110000,
      "deaths": 0,
      "sourceCount": 2,
      "heat": 2,
      "authority": "中国天气网（2015-07）；水利部《2015中国水旱灾害公报》；张太刚等（2021）",
      "dedupNote": "",
      "sources": [
        {
          "name": "中国天气网：西藏边坝县冰湖溃决引发泥石流",
          "url": "https://p.weather.com.cn/2015/07/tqxc/2355987_list.shtml"
        },
        {
          "name": "水利部：2015中国水旱灾害公报（西藏自治区部分）",
          "url": "http://www.mwr.gov.cn/zzsc/tjgb/zgshzhgb/2015/files/basic-html/page80.html"
        }
      ]
    },
    {
      "id": "AF-PANJSHIR-20150224",
      "date": "2015-02-24",
      "dateText": "2015-02-24 夜间至 02-28（阿富汗潘杰希尔省）",
      "name": "阿富汗潘杰希尔省连续雪崩",
      "place": "阿富汗东部潘杰希尔省（Panjshir）山区村落",
      "country": "阿富汗",
      "lat": 35.25,
      "lng": 69.5,
      "coordNote": "潘杰希尔河谷近似坐标 35.25, 69.50；多村连续雪崩，误差可能数十公里",
      "type": "暴风雪触发多村连续雪崩",
      "category": "snow_avalanche",
      "process": "2015 年 2 月 24 日夜间起，强暴风雪导致潘杰希尔省近 1 m 积雪并引发连续雪崩，掩埋山区房屋；阿富汗政府调派约千名军人救援，但厚重积雪阻断道路。GLIDE 编号 AV-2015-000016-AFG。",
      "impact": "政府最终口径 308 人死亡、187 人受伤、4,776 栋房屋完全损毁（ADRC/ECHO 2015-03-06；Wikipedia/中文百科记 ≥310 死、129 伤）；为阿富汗近 30 年最严重雪崩灾害。",
      "deaths": 308,
      "sourceCount": 4,
      "heat": 3,
      "authority": "阿富汗政府、ECHO、ADRC（GLIDE AV-2015-000016-AFG）、新华社、Wikipedia",
      "dedupNote": "与 2010 年萨朗山口雪崩、2012 年努里斯坦雪崩、2017 年阿巴边境系列雪崩均为不同年份与点位；与 2015 年珠峰地震雪崩（已入库）国家与机制不同。",
      "sources": [
        {
          "name": "ADRC / ECHO：Afghanistan Snow Avalanche 2015/02/25（308 死、187 伤、4,776 房全毁）",
          "url": "https://www.adrc.asia/view_disaster_en.php?NationCode=&Lang=en&Key=1949"
        },
        {
          "name": "新华网专题：阿富汗雪崩（2015-02 系列报道）",
          "url": "https://www.xinhuanet.com/topicnews/201702/0053.htm"
        },
        {
          "name": "百度百科：2015年阿富汗雪崩",
          "url": "https://baike.baidu.com/item/2015%E5%B9%B4%E9%98%BF%E5%AF%8C%E6%B1%97%E9%9B%AA%E5%B4%A9/17012802"
        }
      ]
    }
  ]
};
