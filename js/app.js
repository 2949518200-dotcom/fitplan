// ===== 深色模式 =====
(function() {
  var s = localStorage.getItem("fitplan-theme");
  if (s === "dark") document.body.classList.add("dark");
})();

document.getElementById("theme-toggle").addEventListener("click", function() {
  var isDark = document.body.classList.toggle("dark");
  localStorage.setItem("fitplan-theme", isDark ? "dark" : "light");
});

// ===== 问卷 =====
var TOTAL_STEPS = 12;

var questions = [
  { id:"height", type:"number", question:"你的身高是多少？", desc:"以厘米为单位，用于计算 BMI。", placeholder:"例如：175", unit:"cm", key:"height", min:100, max:250 },
  { id:"weight", type:"number", question:"你目前的体重是多少？", desc:"如实填写，据此制定热量缺口。", placeholder:"例如：80", unit:"kg", key:"weight", min:30, max:300 },
  { id:"target", type:"number", question:"你的目标体重是多少？", desc:"建议每周减0.5-1kg，不宜激进。", placeholder:"例如：70", unit:"kg", key:"targetWeight", min:30, max:300 },
  { id:"gender", type:"select", question:"你的性别是？", desc:"不同性别基础代谢公式不同。", key:"gender", options:[
    {value:"male",label:"男性"},{value:"female",label:"女性"}
  ]},
  { id:"age", type:"number", question:"你的年龄是？", desc:"年龄影响基础代谢率。", placeholder:"例如：25", key:"age", min:12, max:100 },
  { id:"activity", type:"select", question:"你每周运动几天？", desc:"包含力量训练和有氧运动。", key:"activity", options:[
    {value:"1.2",label:"几乎不运动"},
    {value:"1.375",label:"每周1-2天"},
    {value:"1.55",label:"每周3-4天"},
    {value:"1.725",label:"每周5-6天"},
    {value:"1.9",label:"每天高强度训练"}
  ]},
  { id:"goal", type:"select", question:"你的主要目标是什么？", desc:"不同目标营养素分配不同。", key:"goal", options:[
    {value:"cut",label:"减脂塑形"},
    {value:"maintain",label:"维持体重、增肌为主"},
    {value:"bulk",label:"增肌增重"}
  ]},
  { id:"diet", type:"select", question:"你有饮食偏好吗？", desc:"我们尽量安排你喜欢的食物类型。", key:"diet", options:[
    {value:"none",label:"没有偏好，都可以"},
    {value:"chinese",label:"偏好中式家常菜"},
    {value:"light",label:"偏好清淡口味"},
    {value:"nomeat",label:"不吃红肉"},
    {value:"vegan",label:"纯素食"}
  ]},
  { id:"meals", type:"select", question:"你一天吃几顿正餐？", desc:"不包含加餐，只算早中晚正餐。", key:"meals", options:[
    {value:"2",label:"两顿（如不吃早餐）"},
    {value:"3",label:"标准三餐"}
  ]},
  { id:"snacks", type:"select", question:"正餐之间需要加餐吗？", desc:"加餐有助于稳定血糖、控制饥饿感。", key:"snacks", options:[
    {value:"0",label:"不需要加餐"},
    {value:"1",label:"下午加一餐"},
    {value:"2",label:"上午和下午各加一餐"}
  ]},
  { id:"cooking", type:"select", question:"你平时怎么做饭？", desc:"影响食谱推荐的实际可行性。", key:"cooking", options:[
    {value:"home",label:"自己在家做饭"},
    {value:"simple",label:"简单烹饪（水煮/蒸/微波）"},
    {value:"canteen",label:"吃食堂或外卖居多"}
  ]},
  { id:"muscles", type:"multi", question:"你想重点训练哪些部位？", desc:"可多选，我们会针对性调整饮食建议。", key:"muscles", options:[
    {value:"chest",label:"胸部"},{value:"back",label:"背部"},{value:"shoulders",label:"肩部"},
    {value:"arms",label:"手臂"},{value:"abs",label:"腹部"},{value:"legs",label:"腿部"},
    {value:"glutes",label:"臀部"},{value:"fullbody",label:"全身"}
  ]}
];

var currentStep = 0, answers = {}, selectedOptions = {};
var quizContainer = document.getElementById("quiz-container");
var progressFill = document.querySelector(".progress-fill");
var stepResult = document.getElementById("step-result");
var btnBack = document.getElementById("btn-back");

function updateProgress() {
  progressFill.style.width = (currentStep / TOTAL_STEPS * 100) + "%";
}

function goToStep(idx) {
  var old = document.getElementById("quiz-slide");
  if (old) old.classList.add("slide-out");
  setTimeout(function() {
    currentStep = idx;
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

  var ih = "";
  if (q.type === "number") {
    ih = '<div class="input-unit"><input type="number" class="quiz-input" id="quiz-input" placeholder="'+(q.placeholder||"")+'" min="'+(q.min||"")+'" max="'+(q.max||"")+'" value="'+(answers[q.key]!=null?answers[q.key]:"")+'" autofocus>'+(q.unit?'<span class="unit">'+q.unit+'</span>':"")+'</div>';
  } else if (q.type === "select") {
    ih = '<div class="option-group">';
    q.options.forEach(function(o) {
      ih += '<div class="option-card'+(answers[q.key]===o.value?" selected":"")+'" data-value="'+o.value+'"><div class="radio-dot"></div>'+o.label+'</div>';
    });
    ih += '</div>';
  } else if (q.type === "multi") {
    ih = '<div class="chip-group">';
    q.options.forEach(function(o) {
      ih += '<div class="chip'+(selectedOptions[q.key].indexOf(o.value)!==-1?" selected":"")+'" data-value="'+o.value+'">'+o.label+'</div>';
    });
    ih += '</div>';
  }

  var footer = '<div class="quiz-footer">';
  footer += index > 0 ? '<button type="button" class="btn-back-step" id="btn-back-step">← 上一步</button>' : '<span></span>';
  footer += q.type !== "multi" ? '<span class="hint-text">按 Enter 继续</span>' : '<button class="btn-next-step" id="btn-next" disabled>下一步</button>';
  footer += '</div>';

  var slide = document.createElement("div");
  slide.className = "quiz-slide";
  slide.id = "quiz-slide";
  slide.innerHTML = '<div class="step-number">'+(index+1)+' / '+TOTAL_STEPS+'</div><div class="quiz-question">'+q.question+'</div>'+(q.desc?'<div class="quiz-desc">'+q.desc+'</div>':"")+ih+footer;
  quizContainer.innerHTML = "";
  quizContainer.appendChild(slide);
  bindEvents(index, q);
}

function bindEvents(index, q) {
  var s = document.getElementById("quiz-slide");
  var bp = document.getElementById("btn-back-step");
  if (bp) bp.addEventListener("click", function(e) { e.preventDefault(); goPrev(); });

  if (q.type === "number") {
    var inp = document.getElementById("quiz-input");
    inp.addEventListener("keydown", function(e) {
      if (e.key === "Enter" && inp.value.trim()) {
        e.preventDefault();
        var v = parseFloat(inp.value);
        if (!isNaN(v) && v >= (q.min||0) && v <= (q.max||999)) { answers[q.key] = v; goNext(); }
      }
    });
    setTimeout(function() { inp.focus(); }, 100);
  }
  if (q.type === "select") {
    s.querySelectorAll(".option-card").forEach(function(c) {
      c.addEventListener("click", function() { answers[q.key] = c.dataset.value; goNext(); });
    });
  }
  if (q.type === "multi") {
    var chips = s.querySelectorAll(".chip");
    var bn = document.getElementById("btn-next");
    chips.forEach(function(ch) {
      ch.addEventListener("click", function() {
        var v = ch.dataset.value;
        var idx = selectedOptions[q.key].indexOf(v);
        if (idx !== -1) { selectedOptions[q.key].splice(idx,1); ch.classList.remove("selected"); }
        else { selectedOptions[q.key].push(v); ch.classList.add("selected"); }
        bn.disabled = selectedOptions[q.key].length === 0;
      });
    });
    bn.addEventListener("click", function() { answers[q.key] = selectedOptions[q.key].slice(); goNext(); });
  }
}

// ===== 结果计算 =====
function showResult() {
  updateProgress(); progressFill.style.width = "100%";
  var h = answers.height/100, w = answers.weight, tw = answers.targetWeight;
  var bmi = w/(h*h), goal = answers.goal||"cut";
  var bmr = answers.gender==="male" ? (10*w+6.25*answers.height-5*answers.age+5) : (10*w+6.25*answers.height-5*answers.age-161);
  var tdee = Math.round(bmr * parseFloat(answers.activity));
  var deficit = goal==="cut"?500:(goal==="bulk"?-300:0);
  var targetCal = Math.max(tdee - deficit, goal==="cut"?1300:1500);
  var proteinG = goal==="cut"?Math.round(w*2.2):(goal==="bulk"?Math.round(w*1.8):Math.round(w*2.0));
  var fatG = goal==="cut"?Math.round(w*0.8):(goal==="bulk"?Math.round(w*1.0):Math.round(w*0.9));
  var proteinCal=proteinG*4, fatCal=fatG*9, carbCal=targetCal-proteinCal-fatCal, carbG=Math.round(carbCal/4);
  var weightDiff=tw-w, estWeeks=deficit!==0?Math.abs(Math.round(weightDiff*7700/(deficit*7))):0;
  var bmiLevel,bmiBadge;
  if(bmi<18.5){bmiLevel="偏瘦";bmiBadge="bmi-underweight"}else if(bmi<24){bmiLevel="标准";bmiBadge="bmi-normal"}else if(bmi<28){bmiLevel="超重";bmiBadge="bmi-overweight"}else{bmiLevel="肥胖";bmiBadge="bmi-obese"}

  var totalMacro=proteinCal+fatCal+carbCal;
  var proteinPct=Math.round(proteinCal/totalMacro*100), fatPct=Math.round(fatCal/totalMacro*100), carbPct=100-proteinPct-fatPct;

  var goalLabel=goal==="cut"?"减脂":(goal==="bulk"?"增肌":"维持");
  var goalEmoji=goal==="cut"?"🔥":(goal==="bulk"?"💪":"⚖️");

  document.getElementById("analysis").innerHTML =
    '<div class="result-hero"><div class="cal-big">'+targetCal+'</div><div class="cal-label">每日建议摄入 · '+goalEmoji+' '+goalLabel+'模式</div></div>'+
    '<div class="stat-grid">'+
      '<div class="stat-card"><div class="stat-val"><span class="bmi-badge '+bmiBadge+'">'+bmiLevel+'</span></div><div class="stat-label">BMI '+bmi.toFixed(1)+'</div></div>'+
      '<div class="stat-card"><div class="stat-val">'+Math.round(bmr)+'</div><div class="stat-label">BMR kcal</div></div>'+
      '<div class="stat-card"><div class="stat-val">'+tdee+'</div><div class="stat-label">TDEE kcal</div></div>'+
    '</div>'+
    '<div class="macro-section">'+
      '<div class="macro-row"><span class="macro-label">蛋白质</span><div class="macro-bar-wrap"><div class="macro-bar macro-bar-protein" style="width:0%"></div></div><span class="macro-val">'+proteinG+'g</span></div>'+
      '<div class="macro-row"><span class="macro-label">脂肪</span><div class="macro-bar-wrap"><div class="macro-bar macro-bar-fat" style="width:0%"></div></div><span class="macro-val">'+fatG+'g</span></div>'+
      '<div class="macro-row"><span class="macro-label">碳水</span><div class="macro-bar-wrap"><div class="macro-bar macro-bar-carb" style="width:0%"></div></div><span class="macro-val">'+carbG+'g</span></div>'+
    '</div>';

  if (estWeeks>0) {
    var wTxt = goal==="cut"?"预计 "+estWeeks+" 周达到目标体重":"预计 "+estWeeks+" 周后达到目标";
    document.getElementById("analysis").innerHTML += '<div class="goal-banner">'+(goal==="cut"?"📉 每日热量缺口 ":(goal==="bulk"?"📈 每日热量盈余 ":"⚖️ 维持当前体重"))+'<strong>'+Math.abs(deficit)+' kcal</strong> · '+wTxt+'</div>';
  }

  setTimeout(function() {
    var bs = document.querySelectorAll(".macro-bar");
    if(bs[0])bs[0].style.width=proteinPct+"%";
    if(bs[1])bs[1].style.width=fatPct+"%";
    if(bs[2])bs[2].style.width=carbPct+"%";
  }, 600);

  generateMealPlan(targetCal, proteinG, fatG, carbG);
  quizContainer.innerHTML = "";
  document.querySelector(".progress-bar").style.display = "none";
  stepResult.classList.remove("hidden");
  stepResult.scrollIntoView({behavior:"smooth"});
}

// ===== 随机打乱数组 =====
function shuffle(arr) {
  var a = arr.slice();
  for (var i = a.length - 1; i > 0; i--) {
    var j = Math.floor(Math.random() * (i + 1));
    var t = a[i]; a[i] = a[j]; a[j] = t;
  }
  return a;
}

// 已使用的食物名集合（避免同一餐内重复）
var usedFoods = [];

function pickBestRandom(foods, targetNutrient, nutrientKey, exclude) {
  var arr = shuffle(foods);
  var best = arr[0], bestDiff = Infinity;

  for (var i = 0; i < arr.length; i++) {
    var f = arr[i];
    if (exclude && exclude.indexOf(f.name) !== -1) continue;
    var diff = Math.abs(f[nutrientKey] - targetNutrient);
    if (diff < bestDiff) { bestDiff = diff; best = f; }
  }

  if (exclude) exclude.push(best.name);
  var sg = Math.round((targetNutrient / (best[nutrientKey] || 1)) * 100);
  var clamped = Math.max(30, Math.min(sg, 250));
  return { name: best.name, serving: clamped + "g", cal: Math.round(best.cal * clamped / 100) };
}

// ===== 饮食计划 =====
function generateMealPlan(targetCal, proteinG, fatG, carbG) {
  var mealCount = parseInt(answers.meals || "3");
  var snackCount = parseInt(answers.snacks || "1");
  var dietPref = answers.diet || "none";
  var cooking = answers.cooking || "home";
  var muscles = answers.muscles || [];
  var goal = answers.goal || "cut";

  // 构建餐次列表
  var allMeals = [];
  if (mealCount === 2) {
    allMeals.push({ name: "午餐", emoji: "☀️", type: "main" });
    allMeals.push({ name: "晚餐", emoji: "🌙", type: "main" });
  } else {
    allMeals.push({ name: "早餐", emoji: "🌅", type: "main" });
    allMeals.push({ name: "午餐", emoji: "☀️", type: "main" });
    allMeals.push({ name: "晚餐", emoji: "🌙", type: "main" });
  }

  // 插入加餐
  if (snackCount >= 1) {
    // 下午加餐（在午餐后）
    var lunchIdx = allMeals.findIndex(function(m) { return m.name === "午餐"; });
    allMeals.splice(lunchIdx + 1, 0, { name: "下午加餐", emoji: "🍌", type: "snack" });
  }
  if (snackCount >= 2) {
    var breakfastIdx = allMeals.findIndex(function(m) { return m.name === "早餐"; });
    allMeals.splice(breakfastIdx + 1, 0, { name: "上午加餐", emoji: "🍎", type: "snack" });
  }

  // 分配热量比例
  var mainCount = allMeals.filter(function(m) { return m.type === "main"; }).length;
  var snackCountActual = allMeals.filter(function(m) { return m.type === "snack"; }).length;
  var snackPctTotal = snackCountActual * 0.08;
  var mainPctTotal = 1 - snackPctTotal;
  var mainPctEach = mainPctTotal / mainCount;
  var snackPctEach = 0.08;

  usedFoods = [];

  var mealPlanData = allMeals.map(function(meal) {
    var pct = meal.type === "main" ? mainPctEach : snackPctEach;
    var mc = Math.round(targetCal * pct);
    var mp = Math.round(proteinG * pct);
    var mf = Math.round(fatG * pct);
    var mcb = Math.round(carbG * pct);

    var items = [];

    if (meal.type === "main") {
      // 每餐搭配：主食 + 蛋白质 + 蔬菜 + 可选汤/脂肪，使用随机避免重复
      var staple = pickBestRandom(FOOD_DB.staples, mcb * 0.5, "carb", usedFoods);
      items.push(staple);

      var protein = pickBestRandom(FOOD_DB.proteins, mp, "protein", usedFoods);
      items.push(protein);

      var veg = pickBestRandom(FOOD_DB.vegetables, 15, "carb", usedFoods);
      items.push(veg);

      // 午餐/晚餐加脂肪来源或汤
      if (meal.name !== "早餐") {
        if (Math.random() > 0.4) {
          var fat = pickBestRandom(FOOD_DB.fats, mf * 0.3, "fat", usedFoods);
          items.push(fat);
        }
        if (Math.random() > 0.5) {
          var soup = pickBestRandom(FOOD_DB.soups, 5, "carb", usedFoods);
          items.push(soup);
        }
      }
    } else {
      // 加餐：水果 + 蛋白质零食
      var fruit = pickBestRandom(FOOD_DB.fruits, 15, "carb", usedFoods);
      items.push(fruit);
      if (mp > 8) {
        var pro = pickBestRandom([FOOD_DB.proteins[2], FOOD_DB.proteins[3], FOOD_DB.proteins[13], FOOD_DB.proteins[14]], mp, "protein", usedFoods);
        items.push(pro);
      }
    }

    var totalCal = items.reduce(function(s, i) { return s + i.cal; }, 0);
    return { name: meal.name, emoji: meal.emoji, items: items, totalCal: totalCal, type: meal.type };
  });

  renderMealCards(mealPlanData, muscles, goal, dietPref, cooking);
}

function renderMealCards(plan, muscles, goal, dietPref, cooking) {
  var totalCal = plan.reduce(function(s, m) { return s + m.totalCal; }, 0);
  var html = '<h2>📋 一日饮食计划</h2><div class="meal-cards">';

  plan.forEach(function(meal, mi) {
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

  html += '</div><div class="total-bar"><span>全天总计</span><span class="total-val">约 ' + totalCal + ' kcal</span></div>';

  // 建议
  var tips = "";
  if (muscles && muscles.length > 0) {
    muscles.forEach(function(m) { if (MUSCLE_TIPS[m]) tips += "<p>· " + MUSCLE_TIPS[m] + "</p>"; });
  }

  if (goal === "cut") tips += "<p>· 烹饪时少油少盐，多用蒸、煮、白灼的方式</p><p>· 睡前三小时结束进食，有助于脂肪代谢</p>";
  else if (goal === "bulk") tips += "<p>· 训练后30分钟内补充蛋白质+碳水，促进肌肉合成</p><p>· 可在两餐间增加一把坚果作为额外热量来源</p>";

  if (dietPref === "chinese") tips += "<p>· 🥢 推荐中式烹饪：白灼、清蒸、凉拌为主，少红烧和油炸</p>";
  if (cooking === "canteen") tips += "<p>· 🍱 食堂/外卖建议：优先选清蒸鱼、白切鸡、凉拌菜，米饭可换成杂粮饭</p>";
  if (cooking === "simple") tips += "<p>· 🍳 简单烹饪：水煮蛋、即食鸡胸肉、微波蔬菜都是高效选择</p>";

  if (tips) html += '<div class="tip-box"><strong>💡 个性化建议</strong>' + tips + '</div>';

  document.getElementById("diet-plan").innerHTML = html;
}

function toggleMealCard(el) { el.classList.toggle("open"); }

btnBack.addEventListener("click", function() {
  currentStep = 0; answers = {}; selectedOptions = {};
  stepResult.classList.add("hidden");
  document.querySelector(".progress-bar").style.display = "block";
  progressFill.style.width = "0%";
  stepResult.scrollIntoView({behavior:"smooth"});
  setTimeout(function() { renderQuestion(0); }, 100);
});

renderQuestion(0);
