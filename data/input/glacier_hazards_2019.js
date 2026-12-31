/* 2019 全球冰川灾害事件数据集（2000—2019 历史补录，2026-12-25 生成）
 * 说明：字段格式与 glacier_hazards_2020—2026.js 完全一致，统一由 HAZARD_DATASETS 按年份切换。
 * 数据来源：网络新闻报道、政府/应急部门通报、同行评议论文与百科；同日多源报道已合并。
 * heat（热度）按本文库收录的代表性来源数分档：1: 1 条  2: 2 条  3: 3 条  4: 4-5 条  5: >5 条
 * 坐标为地点近似定位，均已在 coordNote 说明误差。
 */
window.GLACIER_EVENTS_2019 = {
  "year": 2019,
  "generatedAt": "2026-12-25",
  "scope": "2019-01-01 至 2019-12-31 全球网络报道的冰川/冰岩/雪崩/冰湖相关灾害事件（2000—2019 历史补录）",
  "methodology": "针对 2000—2019 年历史灾害，以中英文多轮网络检索（新闻报道、政府与应急部门通报、同行评议论文、百科）逐条回溯并交叉核验；同一事件多家报道合并，伤亡与损失优先采用权威机构或论文最终口径；坐标为地点近似定位，误差可能数公里，已在 coordNote 说明；热度按本文库收录的代表性来源数分档（1: 1 条，2: 2 条，3: 3 条，4: 4—5 条，5: >5 条）。",
  "events": [
    {
      "id": "NP-ANNAPURNA-20190117",
      "date": "2019-01-17",
      "dateText": "2019-01-17 约10:30—11:00",
      "name": "尼泊尔安纳普尔纳峰大本营附近雪崩",
      "place": "安纳普尔纳保护区 Deurali—安纳普尔纳大本营一带（海拔约3,230 m）",
      "country": "尼泊尔",
      "lat": 28.48,
      "lng": 83.9,
      "coordNote": "Deurali—安纳普尔纳大本营徒步线一带近似坐标",
      "type": "暴雪后雪崩",
      "category": "snow_avalanche",
      "process": "2019年1月中旬连日暴雪后，安纳普尔纳峰大本营附近海拔约3,230 m处发生雪崩，掩埋正在前往大本营的徒步队伍。",
      "impact": "4名韩国教师和3名尼泊尔向导失踪，后被推定遇难；约200名各国游客由直升机疏散，2020年4月融雪后找到1具尼泊尔向导遗体。",
      "deaths": 7,
      "sourceCount": 2,
      "heat": 2,
      "authority": "新华社（2019-01-19）；中央社；环球网",
      "dedupNote": "",
      "sources": [
        {
          "name": "新华社：尼泊尔雪崩致7人失踪",
          "url": "https://xhpfmapi.zhongguowangshi.com/vh512/share/8813730"
        },
        {
          "name": "环球网：喜马拉雅山脉雪崩4名韩国游客失踪，4名中国登山客已脱险",
          "url": "https://world.huanqiu.com/article/9CaKrnKoYki"
        }
      ]
    },
    {
      "id": "US-MENDENHALL-20190713",
      "date": "2019-07-13",
      "dateText": "2019-07-07 起溢流；07-13 冰下排水；07-14 晚洪峰",
      "name": "美国阿拉斯加朱诺 Mendenhall 冰川 Suicide Basin 冰坝湖溃决洪水",
      "place": "阿拉斯加朱诺 门登霍尔冰川 / Suicide Basin / Mendenhall Lake—Mendenhall River",
      "country": "美国",
      "lat": 58.42,
      "lng": -134.55,
      "coordNote": "Mendenhall 冰川—Suicide Basin 一带近似坐标",
      "type": "冰川坝湖溃决洪水（jökulhlaup）",
      "category": "jokulhlaup",
      "process": "Suicide Basin 冰坝湖自7月7日起溢流，7月13日转为冰下排水，溃决洪水进入门登霍尔湖与门登霍尔河；7月14日晚湖面水位升至8.62英尺（小洪水位为9.0英尺），呈罕见“双峰”排水过程。",
      "impact": "Nugget Falls 步道、露营地与部分道路被淹，无重大财产损失和人员伤亡。该流域自2011年起每年发生冰坝湖溃决，2016年洪峰最大。",
      "deaths": 0,
      "sourceCount": 3,
      "heat": 3,
      "authority": "KTOO（2019-07-12、07-15）；Alaska Climate Adaptation Science Center（2019-07-17）；NOAA/NWS 洪水预警",
      "dedupNote": "",
      "sources": [
        {
          "name": "KTOO：Flood warning cancelled after Saturday's jökulhlaup releases water into Mendenhall Lake and River",
          "url": "https://www.ktoo.org/2019/07/15/flood-warning-cancelled-after-saturdays-jokhlaup-releases-water-into-mendenhall-lake-and-river/"
        },
        {
          "name": "Alaska CASC：Unique drainage event at Suicide Basin causes minor flooding in Juneau",
          "url": "https://akcasc.org/2019/07/17/unique-drainage-event-at-suicide-basin-causes-minor-flooding-in-juneau"
        },
        {
          "name": "KTOO：Jökulhlaup watch — Scientists, Juneau officials waiting for Suicide Basin's glacial dam release",
          "url": "https://www.ktoo.org/2019/07/12/jokulhlaup-watch-scientists-juneau-officials-waiting-for-suicide-basins-glacial-dam-release"
        }
      ]
    },
    {
      "id": "CN-KYAGAR-20190730",
      "date": "2019-07-30",
      "dateText": "2019-07-30 11:30 越警；12:00 洪峰到达塔吐鲁沟",
      "name": "中国新疆喀喇昆仑山克亚吉尔冰川堰塞湖溃决洪水（2019）",
      "place": "叶尔羌河上游克勒青河 克亚吉尔冰川堰塞湖",
      "country": "中国",
      "lat": 35.676,
      "lng": 77.179,
      "coordNote": "克亚吉尔冰川堰塞湖坐标（77°10′44″E, 35°40′33″N）",
      "type": "冰川堰塞湖溃决 → 溃坝型洪水",
      "category": "jokulhlaup",
      "process": "7月30日11:30，叶尔羌河上游塔吐鲁沟汇合口水位越过警戒线，克亚吉尔冰川堰塞湖溃决；12时洪峰流量约1,430 m³/s，14时回落至1,350 m³/s；31日6时库鲁克栏干水文站洪峰1,160 m³/s（警戒流量1,200 m³/s）。",
      "impact": "新疆水利厅提前发布预警，喀什地区、克州转移沿河农牧民、施工人员与游客，并调度阿尔塔什水利枢纽、下坂地水库削峰，无人员伤亡。",
      "deaths": 0,
      "sourceCount": 1,
      "heat": 1,
      "authority": "新疆维吾尔自治区水利厅（2019-07-31 通报）；新疆塔里木河流域管理局",
      "dedupNote": "部分网络资料记作 7 月 31 日溃决，以水利厅通报的 7 月 30 日为准。",
      "sources": [
        {
          "name": "新疆水利厅：喀什克州两地全力防御叶尔羌河上游冰川湖溃坝型洪水",
          "url": "https://slt.xinjiang.gov.cn/xjslt/c114444/201907/c9387333bf2047159ae2297b17428ea8.shtml"
        }
      ]
    },
    {
      "id": "IN-SIACHEN-20191118",
      "date": "2019-11-18",
      "dateText": "2019-11-18",
      "name": "锡亚琴冰川印军巡逻队雪崩",
      "place": "锡亚琴冰川北部 印军北方防区（海拔约5,800 m）",
      "country": "印度",
      "lat": 35.42,
      "lng": 77.1,
      "coordNote": "锡亚琴冰川北部近似坐标",
      "type": "雪崩",
      "category": "snow_avalanche",
      "process": "2019年11月18日，8人巡逻队在海拔约5,800 m处遭雪崩掩埋；救援队将8人全部挖出，7名重伤员由直升机送医。",
      "impact": "4名军人和2名平民搬运工因严重低温症死亡，共6人遇难。",
      "deaths": 6,
      "sourceCount": 2,
      "heat": 2,
      "authority": "BBC（2019-11-19）；UPI；India Today NE",
      "dedupNote": "",
      "sources": [
        {
          "name": "BBC：Avalanche kills six on Siachen glacier in Kashmir",
          "url": "http://news.bbc.co.uk/news/world-asia-india-50464270"
        },
        {
          "name": "UPI：Avalanche on Siachen Glacier kills 6, including Indian troops",
          "url": "https://www.upi.com/Top_News/World-News/2019/11/19/Avalanche-on-Siachen-Glacier-kills-6-including-Indian-troops/8471574188641/"
        }
      ]
    },
    {
      "id": "IN-NANDADEVI-20190526",
      "date": "2019-05-26",
      "dateText": "2019-05-26 后失联（06 月发现遗体）",
      "name": "印度楠达德维峰东北未名峰登山队雪崩",
      "place": "北阿坎德邦 楠达德维国家公园 未名峰（Peak 6477 m）",
      "country": "印度",
      "lat": 30.37,
      "lng": 79.97,
      "coordNote": "楠达德维山东侧未名峰一带近似坐标",
      "type": "高海拔雪崩",
      "category": "snow_avalanche",
      "process": "由英国向导 Martin Moran 带领的8人登山队尝试攀登未名峰（Peak 6477 m），5月26日后失去联系，推测遭雪崩掩埋；6月搜救在5,000 m以上发现7具遗体并找到GoPro影像。",
      "impact": "8名登山者（4名英国人、2名美国人、1名澳大利亚人、1名印度联络官）遇难，另4名队员获救；引发印度对高海拔登山许可与救援制度的检讨。",
      "deaths": 8,
      "sourceCount": 2,
      "heat": 2,
      "authority": "The Guardian（2019-06-24、07-09）",
      "dedupNote": "",
      "sources": [
        {
          "name": "The Guardian：Indian Himalayas — seven bodies found in search for missing climbers",
          "url": "https://www.theguardian.com/world/2019/jun/24/seven-bodies-found-in-search-for-climbers-in-indian-himalayas"
        },
        {
          "name": "The Guardian：Recovered GoPro footage shows missing climbers scaling Himalayan mountain",
          "url": "https://www.theguardian.com/world/2019/jul/09/recovered-gopro-footage-shows-missing-climbers-scaling-himalayan-mountain"
        }
      ]
    }
  ]
};
