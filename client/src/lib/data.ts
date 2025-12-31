export interface ItineraryItem {
  time: string;
  title: string;
  description: string;
  location?: string;
  type: 'transport' | 'activity' | 'food' | 'hotel';
  cost?: string;
  image?: string;
  tips?: string; // 新增字段：时间/避坑提示
}

export interface DayPlan {
  day: number;
  title: string;
  date: string;
  pace: 'relaxed' | 'moderate' | 'tight'; // 新增字段：节奏
  paceDescription: string; // 新增字段：节奏描述
  items: ItineraryItem[];
}

export interface TicketItem {
  name: string;
  type: 'required' | 'optional';
  price: string;
  platform: string;
  timing: string;
}

export const itineraryData: DayPlan[] = [
  {
    day: 1,
    title: "珠海浪漫海滨之旅",
    date: "2026-01-01",
    pace: 'relaxed',
    paceDescription: "非常宽松。景点集中在情侣路沿线，适合慢节奏散步或骑行，没有赶路压力。",
    items: [
      {
        time: "08:00 - 10:00",
        title: "深圳出发前往珠海",
        description: "推荐乘坐城际大巴直达珠海，经济实惠且班次多。也可选择高铁经广州南转车。",
        location: "深圳机场客运站 / 福田汽车站",
        type: "transport",
        cost: "¥60-100/人",
        image: "/images/hero-bg.jpg",
        tips: "元旦出行建议提前3-5天买票，避开早高峰。"
      },
      {
        time: "10:00 - 11:30",
        title: "抵达珠海 & 酒店入住",
        description: "抵达珠海后，前往拱北口岸附近的酒店办理入住或寄存行李，方便第二天过关。",
        location: "拱北口岸附近",
        type: "hotel",
        cost: "¥300-500/晚"
      },
      {
        time: "11:30 - 13:00",
        title: "午餐：地道珠海风味",
        description: "推荐金悦轩海鲜酒家品尝早茶，或去猪肉婆私房菜体验顺德菜。",
        location: "拱北迎宾南路",
        type: "food",
        cost: "¥80-120/人"
      },
      {
        time: "13:30 - 15:30",
        title: "情侣路漫步：渔女 & 香炉湾",
        description: "漫步情侣路，打卡珠海地标'珠海渔女'，在香炉湾沙滩吹海风。",
        location: "情侣中路",
        type: "activity",
        image: "/images/lovers-road.jpg",
        tips: "建议租共享单车骑行，体验更佳。"
      },
      {
        time: "15:45 - 17:30",
        title: "日月贝大剧院 & 野狸岛",
        description: "参观中国唯一建在海岛上的歌剧院——日月贝，造型独特，是拍照圣地。",
        location: "野狸岛",
        type: "activity",
        image: "/images/zhuhai-opera.jpg",
        tips: "傍晚时分光线最美，适合拍日落和夜景。"
      },
      {
        time: "19:00 - 20:30",
        title: "晚餐：夏湾夜市或海鲜大餐",
        description: "感受珠海的夜生活，在夏湾夜市品尝各种特色小吃。",
        location: "夏湾夜市",
        type: "food",
        cost: "¥50-100/人"
      }
    ]
  },
  {
    day: 2,
    title: "澳门中西文化探索",
    date: "2026-01-02",
    pace: 'moderate',
    paceDescription: "节奏适中，但需注意通关时间。元旦口岸人多，建议早起排队，预留充足通关时间。",
    items: [
      {
        time: "08:00 - 09:30",
        title: "过关前往澳门",
        description: "经拱北口岸过关，乘坐免费发财车或公交前往市区。",
        location: "拱北口岸",
        type: "transport",
        tips: "⚠️ 关键节点：建议8:00前到达口岸，预留1-1.5小时通关。"
      },
      {
        time: "09:30 - 12:30",
        title: "历史城区漫步",
        description: "游览议事亭前地、玫瑰圣母堂，打卡大三巴牌坊和恋爱巷。",
        location: "大三巴牌坊",
        type: "activity",
        image: "/images/macau-ruins.jpg",
        tips: "大三巴人多，建议走侧面小路拍照避开人群。"
      },
      {
        time: "12:30 - 14:00",
        title: "午餐：葡国菜或特色小吃",
        description: "品尝正宗葡国鸡、猪扒包、水蟹粥等澳门美食。",
        location: "大三巴附近 / 官也街",
        type: "food",
        cost: "¥100-200/人"
      },
      {
        time: "14:00 - 17:30",
        title: "路氹城豪华体验",
        description: "参观威尼斯人度假村，体验贡多拉船，打卡巴黎铁塔。",
        location: "路氹金光大道",
        type: "activity",
        image: "/images/macau-venetian.jpg",
        tips: "威尼斯人内部很大，容易迷路，建议下载室内地图。"
      },
      {
        time: "18:30 - 20:00",
        title: "返程回珠海",
        description: "从口岸过关返回珠海。",
        location: "拱北口岸",
        type: "transport",
        tips: "建议19:00前开始返程，避免太晚没车。"
      },
      {
        time: "20:00 - 22:30",
        title: "返回深圳",
        description: "乘坐大巴或高铁返回深圳，结束愉快旅程。",
        location: "深圳",
        type: "transport",
        cost: "¥60-100/人"
      }
    ]
  }
];

export const attractions = [
  {
    name: "珠海渔女",
    description: "珠海城市的象征，位于风景秀丽的香炉湾畔，雕像高8.7米，重10吨，由花岗岩石雕刻而成。",
    image: "/images/hero-bg.jpg",
    location: "珠海市香洲区情侣中路63号",
    tags: ["地标", "海滨", "免费"]
  },
  {
    name: "大三巴牌坊",
    description: "澳门最具代表性的名胜古迹，为1580年竣工的圣保禄大教堂的前壁，融合了欧洲文艺复兴时期与东方建筑的风格。",
    image: "/images/macau-ruins.jpg",
    location: "澳门半岛大三巴斜港",
    tags: ["世界遗产", "历史", "必去"]
  },
  {
    name: "威尼斯人度假村",
    description: "亚洲最大的单幢式酒店及全球第二大的建筑物，以意大利威尼斯水乡为蓝本，充满异国风情。",
    image: "/images/macau-venetian.jpg",
    location: "澳门路氹金光大道",
    tags: ["购物", "娱乐", "室内"]
  },
  {
    name: "日月贝大剧院",
    description: "中国唯一建设在海岛上的歌剧院，由一大一小两组'贝壳'组成，白天呈现半通透效果，夜晚则流光溢彩。",
    image: "/images/zhuhai-opera.jpg",
    location: "珠海市香洲区野狸岛",
    tags: ["建筑", "夜景", "文化"]
  }
];

export const ticketList: TicketItem[] = [
  {
    name: "深圳 ↔ 珠海 往返车票",
    type: "required",
    price: "¥120-200/人",
    platform: "珠海公交旅运 / 铁路12306",
    timing: "提前3-5天"
  },
  {
    name: "澳门威尼斯人贡多拉船票",
    type: "optional",
    price: "约 MOP 135",
    platform: "现场 / 飞猪 / 携程",
    timing: "随买随用"
  },
  {
    name: "澳门巴黎铁塔观景台",
    type: "optional",
    price: "约 MOP 75",
    platform: "现场 / 飞猪 / 携程",
    timing: "随买随用"
  },
  {
    name: "珠海日月贝剧院演出票",
    type: "optional",
    price: "视剧目而定",
    platform: "珠海大剧院公众号",
    timing: "提前1-2周"
  }
];
