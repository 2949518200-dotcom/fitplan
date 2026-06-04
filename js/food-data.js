// 常见健身食物热量数据库（每100g/100ml）
const FOOD_DB = {
  // 主食类
  staples: [
    { name: "白米饭", cal: 116, protein: 2.6, carb: 25.9, fat: 0.3, unit: "100g" },
    { name: "糙米饭", cal: 123, protein: 2.7, carb: 26.0, fat: 0.9, unit: "100g" },
    { name: "全麦面包", cal: 246, protein: 10.0, carb: 46.0, fat: 3.0, unit: "100g" },
    { name: "燕麦片", cal: 377, protein: 13.5, carb: 66.3, fat: 6.7, unit: "100g" },
    { name: "红薯", cal: 86, protein: 1.6, carb: 20.1, fat: 0.1, unit: "100g" },
    { name: "玉米", cal: 112, protein: 4.0, carb: 22.8, fat: 1.2, unit: "100g" },
    { name: "荞麦面", cal: 132, protein: 5.0, carb: 27.0, fat: 0.8, unit: "100g" },
    { name: "紫薯", cal: 82, protein: 1.4, carb: 17.6, fat: 0.1, unit: "100g" }
  ],

  // 蛋白质类
  proteins: [
    { name: "鸡胸肉", cal: 133, protein: 31.0, carb: 0, fat: 1.2, unit: "100g" },
    { name: "鸡蛋（水煮）", cal: 144, protein: 13.3, carb: 1.5, fat: 8.8, unit: "100g" },
    { name: "鸡蛋白", cal: 48, protein: 11.0, carb: 0.7, fat: 0, unit: "100g" },
    { name: "牛肉（瘦）", cal: 125, protein: 22.3, carb: 1.0, fat: 4.0, unit: "100g" },
    { name: "三文鱼", cal: 208, protein: 20.4, carb: 0, fat: 13.4, unit: "100g" },
    { name: "虾仁", cal: 99, protein: 20.0, carb: 0.2, fat: 1.0, unit: "100g" },
    { name: "豆腐", cal: 76, protein: 8.1, carb: 1.9, fat: 3.7, unit: "100g" },
    { name: "金枪鱼（水浸）", cal: 116, protein: 25.5, carb: 0, fat: 0.8, unit: "100g" },
    { name: "牛奶（脱脂）", cal: 35, protein: 3.5, carb: 5.0, fat: 0.1, unit: "100ml" },
    { name: "希腊酸奶", cal: 97, protein: 10.0, carb: 4.0, fat: 4.0, unit: "100g" },
    { name: "蛋白粉（乳清）", cal: 400, protein: 80.0, carb: 5.0, fat: 5.0, unit: "100g" }
  ],

  // 蔬菜类
  vegetables: [
    { name: "西兰花", cal: 34, protein: 2.8, carb: 6.6, fat: 0.4, unit: "100g" },
    { name: "菠菜", cal: 23, protein: 2.9, carb: 3.6, fat: 0.4, unit: "100g" },
    { name: "番茄", cal: 18, protein: 0.9, carb: 3.9, fat: 0.2, unit: "100g" },
    { name: "黄瓜", cal: 16, protein: 0.6, carb: 2.9, fat: 0.1, unit: "100g" },
    { name: "胡萝卜", cal: 41, protein: 0.9, carb: 10.0, fat: 0.2, unit: "100g" },
    { name: "生菜", cal: 15, protein: 1.4, carb: 2.0, fat: 0.2, unit: "100g" },
    { name: "芹菜", cal: 16, protein: 0.8, carb: 3.0, fat: 0.1, unit: "100g" },
    { name: "芦笋", cal: 20, protein: 2.2, carb: 3.9, fat: 0.1, unit: "100g" }
  ],

  // 水果类
  fruits: [
    { name: "苹果", cal: 52, protein: 0.3, carb: 14.0, fat: 0.2, unit: "100g" },
    { name: "香蕉", cal: 89, protein: 1.1, carb: 22.8, fat: 0.3, unit: "100g" },
    { name: "蓝莓", cal: 57, protein: 0.7, carb: 14.5, fat: 0.3, unit: "100g" },
    { name: "橙子", cal: 47, protein: 0.9, carb: 11.8, fat: 0.1, unit: "100g" },
    { name: "猕猴桃", cal: 61, protein: 1.1, carb: 14.7, fat: 0.5, unit: "100g" }
  ],

  // 健康脂肪
  fats: [
    { name: "牛油果", cal: 160, protein: 2.0, carb: 8.5, fat: 14.7, unit: "100g" },
    { name: "杏仁", cal: 579, protein: 21.2, carb: 21.6, fat: 49.9, unit: "100g" },
    { name: "核桃", cal: 654, protein: 15.2, carb: 13.7, fat: 65.2, unit: "100g" },
    { name: "橄榄油", cal: 884, protein: 0, carb: 0, fat: 100, unit: "100ml" },
    { name: "花生酱", cal: 588, protein: 25.0, carb: 20.0, fat: 50.0, unit: "100g" }
  ]
};

// 各部位增肌建议（蛋白质克数/kg体重）
const MUSCLE_TIPS = {
  chest: "胸部训练日建议额外补充优质蛋白，鸡胸肉、蛋白粉是很好的选择。",
  back: "背部大肌群训练消耗大，训练后可适当增加碳水摄入帮助恢复。",
  shoulders: "肩部训练注意补充足量蛋白质，配合健康脂肪促进关节健康。",
  arms: "手臂训练日蛋白质需求较高，建议每餐保证20-30g优质蛋白。",
  abs: "腹肌显现关键在于低体脂，控制总热量摄入，减少精制碳水。",
  legs: "腿部大肌群训练消耗极高，训练后务必补充碳水和蛋白质。",
  glutes: "臀部增肌需要蛋白质盈余，配合复合碳水，避免空腹训练。",
  fullbody: "全身训练日热量消耗大，三餐均匀分配蛋白质，训练后加餐。"
};
