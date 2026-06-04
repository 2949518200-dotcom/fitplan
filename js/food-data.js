// 健身食物热量数据库（每100g/100ml，中式为主）
var FOOD_DB = {
  staples: [
    { name: "白米饭", cal: 116, protein: 2.6, carb: 25.9, fat: 0.3, unit: "100g" },
    { name: "糙米饭", cal: 123, protein: 2.7, carb: 26.0, fat: 0.9, unit: "100g" },
    { name: "小米粥", cal: 46, protein: 1.4, carb: 8.4, fat: 0.7, unit: "100g" },
    { name: "全麦馒头", cal: 220, protein: 8.0, carb: 44.0, fat: 2.0, unit: "100g" },
    { name: "燕麦片", cal: 377, protein: 13.5, carb: 66.3, fat: 6.7, unit: "100g" },
    { name: "蒸红薯", cal: 86, protein: 1.6, carb: 20.1, fat: 0.1, unit: "100g" },
    { name: "蒸玉米", cal: 112, protein: 4.0, carb: 22.8, fat: 1.2, unit: "100g" },
    { name: "紫薯", cal: 82, protein: 1.4, carb: 17.6, fat: 0.1, unit: "100g" },
    { name: "荞麦面", cal: 132, protein: 5.0, carb: 27.0, fat: 0.8, unit: "100g" },
    { name: "杂粮饭", cal: 118, protein: 3.5, carb: 24.0, fat: 0.8, unit: "100g" },
    { name: "山药", cal: 57, protein: 1.5, carb: 12.4, fat: 0.1, unit: "100g" },
    { name: "南瓜", cal: 26, protein: 1.0, carb: 5.3, fat: 0.1, unit: "100g" }
  ],

  proteins: [
    { name: "鸡胸肉（水煮）", cal: 133, protein: 31.0, carb: 0, fat: 1.2, unit: "100g" },
    { name: "鸡腿肉（去皮）", cal: 119, protein: 20.0, carb: 0, fat: 3.8, unit: "100g" },
    { name: "水煮鸡蛋", cal: 144, protein: 13.3, carb: 1.5, fat: 8.8, unit: "100g" },
    { name: "鸡蛋白", cal: 48, protein: 11.0, carb: 0.7, fat: 0, unit: "100g" },
    { name: "酱牛肉（瘦）", cal: 125, protein: 22.3, carb: 1.0, fat: 4.0, unit: "100g" },
    { name: "牛肉末炒蛋", cal: 165, protein: 18.0, carb: 2.0, fat: 9.5, unit: "100g" },
    { name: "清蒸鲈鱼", cal: 105, protein: 18.6, carb: 0, fat: 3.4, unit: "100g" },
    { name: "清炒虾仁", cal: 99, protein: 20.0, carb: 0.2, fat: 1.0, unit: "100g" },
    { name: "白灼虾", cal: 93, protein: 19.0, carb: 0.5, fat: 0.8, unit: "100g" },
    { name: "嫩豆腐", cal: 76, protein: 8.1, carb: 1.9, fat: 3.7, unit: "100g" },
    { name: "老豆腐", cal: 106, protein: 12.0, carb: 3.0, fat: 5.0, unit: "100g" },
    { name: "卤水豆腐干", cal: 140, protein: 16.0, carb: 4.0, fat: 7.0, unit: "100g" },
    { name: "水浸金枪鱼", cal: 116, protein: 25.5, carb: 0, fat: 0.8, unit: "100g" },
    { name: "脱脂牛奶", cal: 35, protein: 3.5, carb: 5.0, fat: 0.1, unit: "100ml" },
    { name: "无糖豆浆", cal: 31, protein: 3.0, carb: 1.2, fat: 1.6, unit: "100ml" },
    { name: "纯酸奶（无糖）", cal: 62, protein: 4.0, carb: 5.0, fat: 2.5, unit: "100g" },
    { name: "皮蛋", cal: 171, protein: 14.2, carb: 0.2, fat: 12.0, unit: "100g" },
    { name: "鸭血", cal: 58, protein: 13.0, carb: 0.9, fat: 0.3, unit: "100g" },
    { name: "瘦猪肉丝", cal: 143, protein: 20.3, carb: 1.5, fat: 6.2, unit: "100g" }
  ],

  vegetables: [
    { name: "白灼西兰花", cal: 34, protein: 2.8, carb: 6.6, fat: 0.4, unit: "100g" },
    { name: "清炒菠菜", cal: 35, protein: 2.9, carb: 4.0, fat: 1.0, unit: "100g" },
    { name: "凉拌黄瓜", cal: 16, protein: 0.6, carb: 2.9, fat: 0.1, unit: "100g" },
    { name: "番茄炒蛋", cal: 85, protein: 5.0, carb: 4.0, fat: 5.0, unit: "100g" },
    { name: "番茄（生吃）", cal: 18, protein: 0.9, carb: 3.9, fat: 0.2, unit: "100g" },
    { name: "清炒生菜", cal: 30, protein: 1.4, carb: 2.5, fat: 1.5, unit: "100g" },
    { name: "蒜蓉娃娃菜", cal: 25, protein: 1.5, carb: 3.0, fat: 0.8, unit: "100g" },
    { name: "清炒油麦菜", cal: 28, protein: 1.5, carb: 3.5, fat: 0.8, unit: "100g" },
    { name: "蚝油生菜", cal: 35, protein: 1.5, carb: 3.0, fat: 1.8, unit: "100g" },
    { name: "凉拌木耳", cal: 27, protein: 1.5, carb: 3.8, fat: 0.3, unit: "100g" },
    { name: "香菇油菜", cal: 32, protein: 2.0, carb: 4.0, fat: 0.8, unit: "100g" },
    { name: "清炒芦笋", cal: 30, protein: 2.5, carb: 4.0, fat: 0.5, unit: "100g" },
    { name: "素炒圆白菜", cal: 32, protein: 1.5, carb: 4.5, fat: 1.0, unit: "100g" },
    { name: "蒜蓉空心菜", cal: 28, protein: 2.0, carb: 3.2, fat: 0.6, unit: "100g" },
    { name: "白灼秋葵", cal: 31, protein: 2.0, carb: 4.0, fat: 0.5, unit: "100g" }
  ],

  soups: [
    { name: "紫菜蛋花汤", cal: 18, protein: 1.5, carb: 1.0, fat: 0.8, unit: "100ml" },
    { name: "番茄蛋汤", cal: 22, protein: 1.5, carb: 2.0, fat: 1.0, unit: "100ml" },
    { name: "冬瓜汤", cal: 10, protein: 0.3, carb: 1.5, fat: 0.1, unit: "100ml" },
    { name: "白菜豆腐汤", cal: 25, protein: 2.0, carb: 2.0, fat: 1.0, unit: "100ml" },
    { name: "海带汤", cal: 12, protein: 0.8, carb: 1.5, fat: 0.2, unit: "100ml" }
  ],

  fruits: [
    { name: "苹果", cal: 52, protein: 0.3, carb: 14.0, fat: 0.2, unit: "100g" },
    { name: "香蕉", cal: 89, protein: 1.1, carb: 22.8, fat: 0.3, unit: "100g" },
    { name: "蓝莓", cal: 57, protein: 0.7, carb: 14.5, fat: 0.3, unit: "100g" },
    { name: "橙子", cal: 47, protein: 0.9, carb: 11.8, fat: 0.1, unit: "100g" },
    { name: "猕猴桃", cal: 61, protein: 1.1, carb: 14.7, fat: 0.5, unit: "100g" },
    { name: "圣女果", cal: 22, protein: 1.0, carb: 4.0, fat: 0.2, unit: "100g" },
    { name: "火龙果", cal: 55, protein: 1.1, carb: 13.0, fat: 0.4, unit: "100g" },
    { name: "草莓", cal: 32, protein: 0.7, carb: 7.7, fat: 0.3, unit: "100g" }
  ],

  fats: [
    { name: "牛油果", cal: 160, protein: 2.0, carb: 8.5, fat: 14.7, unit: "100g" },
    { name: "核桃", cal: 654, protein: 15.2, carb: 13.7, fat: 65.2, unit: "100g" },
    { name: "杏仁", cal: 579, protein: 21.2, carb: 21.6, fat: 49.9, unit: "100g" },
    { name: "橄榄油", cal: 884, protein: 0, carb: 0, fat: 100, unit: "100ml" },
    { name: "花生酱", cal: 588, protein: 25.0, carb: 20.0, fat: 50.0, unit: "100g" },
    { name: "腰果", cal: 553, protein: 18.2, carb: 30.2, fat: 43.9, unit: "100g" },
    { name: "芝麻酱", cal: 618, protein: 19.2, carb: 10.0, fat: 55.0, unit: "100g" }
  ]
};

var MUSCLE_TIPS = {
  chest: "胸部训练日建议额外补充优质蛋白，鸡胸肉、蛋清是很好的选择。",
  back: "背部大肌群训练消耗大，训练后适当增加碳水（如红薯、杂粮饭）帮助恢复。",
  shoulders: "肩部训练注意补充足量蛋白质，配合健康脂肪（牛油果、坚果）促进关节健康。",
  arms: "手臂训练日蛋白质需求较高，建议每餐保证20-30g优质蛋白。",
  abs: "腹肌显现关键在于低体脂，控制总热量，少油少盐，减少精制碳水。",
  legs: "腿部大肌群训练消耗极高，训练后务必补充碳水和蛋白质，推荐牛肉+米饭组合。",
  glutes: "臀部增肌需要蛋白质盈余，配合复合碳水（燕麦、红薯），避免空腹训练。",
  fullbody: "全身训练日热量消耗大，三餐均匀分配蛋白质，训练后加一餐蛋白粉或鸡蛋。"
};
