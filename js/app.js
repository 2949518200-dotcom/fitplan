// ===== 深色模式 =====
(function() {
  var saved = localStorage.getItem("fitplan-theme");
  if (saved === "dark") document.body.classList.add("dark");
})();

document.getElementById("theme-toggle").addEventListener("click", function() {
  var isDark = document.body.classList.toggle("dark");
  localStorage.setItem("fitplan-theme", isDark ? "dark" : "light");
});

// ===== 问卷流程控制 =====
var TOTAL_STEPS = 10;

var questions = [
  { id: "height", type: "number", question: "你的身高是多少？", desc: "以厘米为单位，这将用于计算你的 BMI 指数。", placeholder: "例如：175", unit: "cm", key: "height", min: 100, max: 250 },
  { id: "weight", type: "number", question: "你目前的体重是多少？", desc: "如实填写，我们会据此制定合理的热量缺口。", placeholder: "例如：80", unit: "kg", key: "weight", min: 30, max: 300 },
  { id: "target", type: "number", question: "你的目标体重是多少？", desc: "建议每周减 0.5-1kg，目标不宜过于激进。", placeholder: "例如：70", unit: "kg", key: "targetWeight", min: 30, max: 300 },
  { id: "gender", type: "select", question: "你的性别是？", desc: "不同性别的基础代谢率计算公式不同。", key: "gender", options: [{ value: "male", label: "男性" }, { value: "female", label: "女性" }] },
  { id: "age", type: "number", question: "你的年龄是？", desc: "年龄会影响基础代谢率。", placeholder: "例如：25", key: "age", min: 12, max: 100 },
  { id: "activity", type: "select", question: "你每周运动几天？", desc: "包含力量训练和有氧运动。", key: "activity", options: [
    { value: "1.2", label: "几乎不运动" },
    { value: "1.375", label: "每周 1-2 天" },
    { value: "1.55", label: "每周 3-4 天" },
    { value: "1.725", label: "每周 5-6 天" },
    { value: "1.9", label: "每天高强度训练" }
  ]},
  { id: "goal", type: "select", question: "你的主要目标是什么？", desc: "不同目标的营养素分配会有所调整。", key: "goal", options: [
    { value: "cut", label: "减脂塑形" },
    { value: "maintain", label: "维持体重，增肌为主" },
    { value: "bulk", label: "增肌增重" }
  ]},
  { id: "diet", type: "select", question: "你有饮食限制吗？", desc: "我们会据此避开不适合你的食物。", key: "diet", options: [
    { value: "none", label: "没有限制" },
    { value: "nored", label: "不吃红肉" },
    { value: "nomeat", label: "不吃肉（可吃蛋奶鱼）" },
    { value: "vegan", label: "纯素食" },
    { value: "lactose", label: "乳糖不耐受" }
  ]},
  { id: "meals", type: "select", question: "你一天吃几餐？", desc: "帮助合理分配每餐热量。", key: "meals", options: [
    { value: "3", label: "三餐" },
    { value: "4", label: "三餐 + 一次加餐" },
    { value: "5", label: "三餐 + 两次加餐" }
  ]},
  { id: "muscles", type: "multi", question: "你想重点训练哪些部位？", desc: "可多选，我们会给出针对性饮食建议。", key: "muscles", options: [
    { value: "chest", label: "胸部" }, { value: "back", label: "背部" }, { value: "shoulders", label: "肩部" },
    { value: "arms", label: "手臂" }, { value: "abs", label: "腹部" }, { value: "legs", label: "腿部" },
    { value: "glutes", label: "臀部" }, { value: "fullbody", label: "全身" }
  ]}
];

var currentStep = 0;
var answers = {};
var selectedOptions = {};

var quizContainer = document.getElementById("quiz-container");
var progressFill = document.querySelector(".progress-fill");
var stepResult = document.getElementById("step-result");
var btnBack = document.getElementById("btn-back");

function updateProgress() {
  progressFill.style.width = ((currentStep / TOTAL_STEPS) * 100) + "%";
}

function goToStep(index) {
  var oldSlide = document.getElementById("quiz-slide");
  if (oldSlide) oldSlide.classList.add("slide-out");
  setTimeout(function() {
    currentStep = index;
    if (currentStep >= questions.length) { showResult(); return; }
    renderQuestion(currentStep);
  }, 280);
}

function goNext() { goToStep(currentStep + 1); }
function goPrev() { if (currentStep > 0) goToStep(currentStep - 1); }

function renderQuestion(index) {
  var q = questions[index];
  updateProgress();
  selectedOptions[q.key] = selectedOptions[q.key] || [];

  var inputHTML = "";
  if (q.type === "number") {
    inputHTML = '<div class="input-unit">' +
      '<input type="number" class="quiz-input" id="quiz-input" ' +
      'placeholder="' + (q.placeholder || "") + '" ' +
      'min="' + (q.min || "") + '" max="' + (q.max || "") + '" ' +
      'value="' + (answers[q.key] != null ? answers[q.key] : "") + '" autofocus>' +
      (q.unit ? '<span class="unit">' + q.unit + '</span>' : "") + '</div>';
  } else if (q.type === "select") {
    inputHTML = '<div class="option-group">';
    q.options.forEach(function(opt) {
      var sel = answers[q.key] === opt.value;
      inputHTML += '<div class="option-card' + (sel ? " selected" : "") + '" data-value="' + opt.value + '">' +
        '<div class="radio-dot"></div>' + opt.label + '</div>';
    });
    inputHTML += '</div>';
  } else if (q.type === "multi") {
    inputHTML = '<div class="chip-group">';
    q.options.forEach(function(opt) {
      var sel = selectedOptions[q.key].indexOf(opt.value) !== -1;
      inputHTML += '<div class="chip' + (sel ? " selected" : "") + '" data-value="' + opt.value + '">' + opt.label + '</div>';
    });
    inputHTML += '</div>';
  }

  var footerHTML = '<div class="quiz-footer">';
  if (index > 0) {
    footerHTML += '<button type="button" class="btn-back-step" id="btn-back-step">← 上一步</button>';
  } else { footerHTML += '<span></span>'; }
  if (q.type !== "multi") {
    footerHTML += '<span class="hint-text">按 Enter 继续</span>';
  } else {
    footerHTML += '<button class="btn-next-step" id="btn-next" disabled>下一步</button>';
  }
  footerHTML += '</div>';

  var slide = document.createElement("div");
  slide.className = "quiz-slide";
  slide.id = "quiz-slide";
  slide.innerHTML = '<div class="step-number">' + (index + 1) + " / " + TOTAL_STEPS + "</div>" +
    '<div class="quiz-question">' + q.question + "</div>" +
    (q.desc ? '<div class="quiz-desc">' + q.desc + "</div>" : "") +
    inputHTML + footerHTML;

  quizContainer.innerHTML = "";
  quizContainer.appendChild(slide);
  bindEvents(index, q);
}

function bindEvents(index, q) {
  var slideEl = document.getElementById("quiz-slide");
  var btnPrev = document.getElementById("btn-back-step");
  if (btnPrev) { btnPrev.addEventListener("click", function(e) { e.preventDefault(); goPrev(); }); }

  if (q.type === "number") {
    var input = document.getElementById("quiz-input");
    input.addEventListener("keydown", function(e) {
      if (e.key === "Enter" && input.value.trim()) {
        e.preventDefault();
        var val = parseFloat(input.value);
        if (!isNaN(val) && val >= (q.min || 0) && val <= (q.max || 999)) { answers[q.key] = val; goNext(); }
      }
    });
    setTimeout(function() { input.focus(); }, 100);
  }

  if (q.type === "select") {
    slideEl.querySelectorAll(".option-card").forEach(function(card) {
      card.addEventListener("click", function() { answers[q.key] = card.dataset.value; goNext(); });
    });
  }

  if (q.type === "multi") {
    var chips = slideEl.querySelectorAll(".chip");
    var btnNext = document.getElementById("btn-next");
    chips.forEach(function(chip) {
      chip.addEventListener("click", function() {
        var val = chip.dataset.value;
        var idx = selectedOptions[q.key].indexOf(val);
        if (idx !== -1) { selectedOptions[q.key].splice(idx, 1); chip.classList.remove("selected"); }
        else { selectedOptions[q.key].push(val); chip.classList.add("selected"); }
        btnNext.disabled = selectedOptions[q.key].length === 0;
      });
    });
    btnNext.addEventListener("click", function() { answers[q.key] = selectedOptions[q.key].slice(); goNext(); });
  }
}

// ===== 计算结果 =====
function showResult() {
  updateProgress(); progressFill.style.width = "100%";

  var h = answers.height / 100, w = answers.weight, tw = answers.targetWeight;
  var bmi = w / (h * h);
  var goal = answers.goal || "cut";
  var diet = answers.diet || "none";
  var mealCount = parseInt(answers.meals || "4");

  var bmr;
  if (answers.gender === "male") bmr = 10 * w + 6.25 * answers.height - 5 * answers.age + 5;
  else bmr = 10 * w + 6.25 * answers.height - 5 * answers.age - 161;

  var tdee = Math.round(bmr * parseFloat(answers.activity));

  // 根据目标调整热量
  var deficit;
  if (goal === "cut") deficit = 500;
  else if (goal === "bulk") deficit = -300;
  else deficit = 0;

  var targetCal = Math.max(tdee - deficit, goal === "cut" ? 1300 : 1500);

  // 宏量营养素
  var proteinG, fatG;
  if (goal === "cut")       { proteinG = Math.round(w * 2.2); fatG = Math.round(w * 0.8); }
  else if (goal === "bulk") { proteinG = Math.round(w * 1.8); fatG = Math.round(w * 1.0); }
  else                      { proteinG = Math.round(w * 2.0); fatG = Math.round(w * 0.9); }

  var proteinCal = proteinG * 4;
  var fatCal = fatG * 9;
  var carbCal = targetCal - proteinCal - fatCal;
  var carbG = Math.round(carbCal / 4);

  var weightDiff = tw - w;
  var estimatedWeeks = deficit !== 0 ? Math.abs(Math.round((weightDiff * 7700) / (deficit * 7))) : 0;

  var bmiLevel, bmiBadge;
  if (bmi < 18.5) { bmiLevel = "偏瘦"; bmiBadge = "bmi-underweight"; }
  else if (bmi < 24) { bmiLevel = "标准"; bmiBadge = "bmi-normal"; }
  else if (bmi < 28) { bmiLevel = "超重"; bmiBadge = "bmi-overweight"; }
  else { bmiLevel = "肥胖"; bmiBadge = "bmi-obese"; }

  // ===== 构建结果HTML =====
  var goalLabel = goal === "cut" ? "减脂" : (goal === "bulk" ? "增肌" : "维持");
  var goalEmoji = goal === "cut" ? "🔥" : (goal === "bulk" ? "💪" : "⚖️");

  // macro百分比用于进度条
  var totalMacro = proteinCal + fatCal + carbCal;
  var proteinPct = Math.round(proteinCal / totalMacro * 100);
  var fatPct = Math.round(fatCal / totalMacro * 100);
  var carbPct = 100 - proteinPct - fatPct;

  var analysisHTML =
    '<div class="result-hero">' +
      '<div class="cal-big">' + targetCal + '</div>' +
      '<div class="cal-label">每日建议摄入 · ' + goalEmoji + ' ' + goalLabel + '模式</div>' +
    '</div>' +

    '<div class="stat-grid">' +
      '<div class="stat-card"><div class="stat-val"><span class="bmi-badge ' + bmiBadge + '">' + bmiLevel + '</span></div><div class="stat-label">BMI ' + bmi.toFixed(1) + '</div></div>' +
      '<div class="stat-card"><div class="stat-val">' + Math.round(bmr) + '</div><div class="stat-label">BMR kcal</div></div>' +
      '<div class="stat-card"><div class="stat-val">' + tdee + '</div><div class="stat-label">TDEE kcal</div></div>' +
    '</div>' +

    '<div class="macro-section">' +
      '<div class="macro-row"><span class="macro-label">蛋白质</span><div class="macro-bar-wrap"><div class="macro-bar macro-bar-protein" style="width:0%"></div></div><span class="macro-val">' + proteinG + 'g</span></div>' +
      '<div class="macro-row"><span class="macro-label">脂肪</span><div class="macro-bar-wrap"><div class="macro-bar macro-bar-fat" style="width:0%"></div></div><span class="macro-val">' + fatG + 'g</span></div>' +
      '<div class="macro-row"><span class="macro-label">碳水</span><div class="macro-bar-wrap"><div class="macro-bar macro-bar-carb" style="width:0%"></div></div><span class="macro-val">' + carbG + 'g</span></div>' +
    '</div>';

  if (estimatedWeeks > 0) {
    var weekText = goal === "cut" ? "预计 ' + estimatedWeeks + ' 周达到目标体重" : "预计 ' + estimatedWeeks + ' 周后达到目标";
    analysisHTML += '<div class="goal-banner">' +
      (goal === "cut" ? "📉 每日热量缺口 " : (goal === "bulk" ? "📈 每日热量盈余 " : "⚖️ 维持当前体重")) +
      '<strong>' + Math.abs(deficit) + ' kcal</strong> · ' + weekText +
    '</div>';
  }

  document.getElementById("analysis").innerHTML = analysisHTML;

  // 延迟动画宏量条
  setTimeout(function() {
    var bars = document.querySelectorAll(".macro-bar");
    if (bars[0]) bars[0].style.width = proteinPct + "%";
    if (bars[1]) bars[1].style.width = fatPct + "%";
    if (bars[2]) bars[2].style.width = carbPct + "%";
  }, 600);

  // 生成饮食计划
  generateMealPlan(targetCal, proteinG, fatG, carbG, diet, mealCount, answers.muscles || [], goal);
  filterByDiet(diet);

  quizContainer.innerHTML = "";
  progressFill.style.width = "100%";
  document.querySelector(".progress-bar").style.display = "none";
  stepResult.classList.remove("hidden");

  // 滚动到顶部
  stepResult.scrollIntoView({ behavior: "smooth" });
}

// ===== 饮食计划 =====
var mealPlanData = [];

function generateMealPlan(targetCal, proteinG, fatG, carbG, diet, mealCount, muscles, goal) {
  var mealConfigs = [];
  if (mealCount === 3) mealConfigs = [
    { name: "早餐", emoji: "🌅", pct: 0.33 },
    { name: "午餐", emoji: "☀️", pct: 0.37 },
    { name: "晚餐", emoji: "🌙", pct: 0.30 }
  ];
  else if (mealCount === 5) mealConfigs = [
    { name: "早餐", emoji: "🌅", pct: 0.22 },
    { name: "午餐", emoji: "☀️", pct: 0.30 },
    { name: "加餐", emoji: "🍌", pct: 0.10 },
    { name: "晚餐", emoji: "🌙", pct: 0.28 },
    { name: "加餐", emoji: "🥛", pct: 0.10 }
  ];
  else mealConfigs = [
    { name: "早餐", emoji: "🌅", pct: 0.25 },
    { name: "午餐", emoji: "☀️", pct: 0.33 },
    { name: "晚餐", emoji: "🌙", pct: 0.30 },
    { name: "加餐", emoji: "🍎", pct: 0.12 }
  ];

  mealPlanData = mealConfigs.map(function(cfg) {
    var mc = Math.round(targetCal * cfg.pct);
    var mp = Math.round(proteinG * cfg.pct);
    var mf = Math.round(fatG * cfg.pct);
    var mcb = Math.round(carbG * cfg.pct);

    var items = [];

    // 是否加餐
    var isSnack = cfg.name.indexOf("加餐") !== -1;
    // 是否主餐
    var isMain = !isSnack;

    if (isMain) {
      var staple = pickBest(FOOD_DB.staples, mcb * 0.55, "carb");
      items.push({ name: staple.name, serving: staple.serving, cal: staple.cal });
      var protein = pickBest(FOOD_DB.proteins, mp, "protein");
      items.push({ name: protein.name, serving: protein.serving, cal: protein.cal });
      var veg = pickBest(FOOD_DB.vegetables, 20, "carb");
      items.push({ name: veg.name, serving: veg.serving, cal: veg.cal });
      if (mf > 8) {
        var fat = pickBest(FOOD_DB.fats, mf * 0.4, "fat");
        items.push({ name: fat.name, serving: fat.serving, cal: fat.cal });
      }
    } else {
      var fruit = pickBest(FOOD_DB.fruits, 20, "carb");
      items.push({ name: fruit.name, serving: fruit.serving, cal: fruit.cal });
      if (mp > 10) {
        var pro = pickBest([FOOD_DB.proteins[1], FOOD_DB.proteins[2], FOOD_DB.proteins[8]], mp, "protein");
        items.push({ name: pro.name, serving: pro.serving, cal: pro.cal });
      }
    }

    var totalCal = items.reduce(function(s, i) { return s + i.cal; }, 0);
    return { name: cfg.name, emoji: cfg.emoji, items: items, totalCal: totalCal };
  });

  renderMealCards(muscles, goal);
}

function renderMealCards(muscles, goal) {
  var totalPlanCal = mealPlanData.reduce(function(s, m) { return s + m.totalCal; }, 0);
  var html = '<h2>📋 一日饮食计划</h2><div class="meal-cards">';

  mealPlanData.forEach(function(meal, mi) {
    var openClass = mi === 0 ? " open" : "";
    html += '<div class="meal-card' + openClass + '" onclick="toggleMealCard(this)">' +
      '<div class="meal-card-header">' +
        '<span><span class="meal-card-emoji">' + meal.emoji + '</span> <span class="meal-card-name">' + meal.name + '</span></span>' +
        '<span class="meal-card-cal">' + meal.totalCal + ' kcal</span>' +
      '</div>' +
      '<div class="meal-card-items">' +
        meal.items.map(function(item) {
          return '<div class="meal-card-item"><span>' + item.name + '</span><span class="item-kcal">' + item.serving + ' · ' + item.cal + ' kcal</span></div>';
        }).join("") +
      '</div>' +
    '</div>';
  });

  html += '</div>' +
    '<div class="total-bar"><span>全天总计</span><span class="total-val">约 ' + totalPlanCal + ' kcal</span></div>';

  // 训练建议
  var muscleTips = "";
  if (muscles && muscles.length > 0) {
    muscles.forEach(function(m) {
      if (MUSCLE_TIPS[m]) muscleTips += "<p>· " + MUSCLE_TIPS[m] + "</p>";
    });
  }

  // 通用建议
  var genTips = "";
  if (goal === "cut") genTips = "<p>· 训练前1小时补充少量碳水（如一根香蕉），保证训练质量</p><p>· 睡前三小时结束最后一餐，有助于脂肪代谢</p>";
  else if (goal === "bulk") genTips = "<p>· 训练后30分钟内补充蛋白质+碳水，促进肌肉合成</p><p>· 可适当在两餐间加入坚果等高密度加餐</p>";

  if (muscleTips || genTips) {
    html += '<div class="tip-box"><strong>💡 饮食建议</strong>' + muscleTips + genTips + '</div>';
  }

  document.getElementById("diet-plan").innerHTML = html;
}

function toggleMealCard(el) { el.classList.toggle("open"); }

function filterByDiet(diet) {
  // 根据饮食限制调整提示
  if (diet === "nomeat" || diet === "nored" || diet === "vegan") {
    var tipBox = document.querySelector(".tip-box");
    if (tipBox) {
      var note = diet === "vegan" ? "<p>🌱 纯素模式：建议额外补充维生素B12和铁</p>" :
        (diet === "nomeat" ? "<p>🐟 已避开肉类，以鱼/蛋/奶为蛋白质来源</p>" : "<p>🥩 已避开红肉</p>");
      tipBox.innerHTML = tipBox.innerHTML + note;
    }
  }
}

function pickBest(foods, targetNutrient, nutrientKey) {
  var arr = Array.isArray(foods) ? foods : [foods];
  var best = arr[0], bestDiff = Infinity;
  arr.forEach(function(f) {
    var diff = Math.abs(f[nutrientKey] - targetNutrient);
    if (diff < bestDiff) { bestDiff = diff; best = f; }
  });
  var servingG = Math.round((targetNutrient / (best[nutrientKey] || 1)) * 100);
  var clamped = Math.max(40, Math.min(servingG, 250));
  return { name: best.name, serving: clamped + "g", cal: Math.round(best.cal * clamped / 100) };
}

// 重新填写
btnBack.addEventListener("click", function() {
  currentStep = 0;
  answers = {};
  selectedOptions = {};
  stepResult.classList.add("hidden");
  document.querySelector(".progress-bar").style.display = "block";
  progressFill.style.width = "0%";
  stepResult.scrollIntoView({ behavior: "smooth" });
  setTimeout(function() { renderQuestion(0); }, 100);
});

// 启动
renderQuestion(0);
