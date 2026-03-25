// AI Health Analyzer - Main App Logic
// Handles UI interactions, form validation, and result rendering

// Navigation
function goNext(step) {
  document.getElementById("s" + step).classList.remove("active");
  document.getElementById("s" + (step + 1)).classList.add("active");
}

function goBack(step) {
  document.getElementById("s" + step).classList.remove("active");
  document.getElementById("s" + (step - 1)).classList.add("active");
}

// Option select
function so(el, group) {
  document.querySelectorAll(`#${group} .opt`).forEach(e => e.classList.remove("sel"));
  el.classList.add("sel");
}

// Toggle tags
function tt(el) {
  el.classList.toggle("on");
}

// Range value
function rv(id, display, suffix) {
  document.getElementById(display).innerText =
    document.getElementById(id).value + suffix;
}

// BMI calculation
function calcBMI() {
  let h = document.getElementById("height").value / 100;
  let w = document.getElementById("weight").value;

  if (h && w) {
    let bmi = (w / (h * h)).toFixed(1);
    document.getElementById("bmiVal").innerText = bmi;
    document.getElementById("bmiBox").style.display = "flex";

    // Update BMI bar
    let percent = Math.min(100, ((bmi - 15) / (40 - 15)) * 100);
    document.getElementById("bmiBar").style.width = percent + "%";

    // BMI category
    let cat = "Underweight";
    if (bmi >= 18.5) cat = "Normal";
    if (bmi >= 25) cat = "Overweight";
    if (bmi >= 30) cat = "Obese";
    document.getElementById("bmiCat").innerText = cat;
  }
}

// Hide error messages
function hideErr(step) {
  const el = document.getElementById("e" + step);
  if (el) el.style.display = "none";
}

// Toggle other disease input
function toggleOther(show) {
  const el = document.getElementById("otherBox");
  if (el) el.style.display = show ? "block" : "none";
}

// Form validation
function validate(step) {
  let valid = true;
  let err = "";

  if (step === 1) {
    let age = document.getElementById("age").value;
    let sex = document.querySelector("#sex").value;
    let height = document.getElementById("height").value;
    let weight = document.getElementById("weight").value;

    if (!age || age < 5 || age > 100) { valid = false; err = "Please enter a valid age (5-100)"; }
    else if (!sex) { valid = false; err = "Please select your biological sex"; }
    else if (!height || height < 50 || height > 250) { valid = false; err = "Please enter a valid height (50-250 cm)"; }
    else if (!weight || weight < 10 || weight > 300) { valid = false; err = "Please enter a valid weight (10-300 kg)"; }
  }

  if (step === 2) {
    let sleep = document.getElementById("sleep").value;
    let workType = document.querySelector("#workType .sel");
    let sitting = document.getElementById("sitting").value;
    let exercise = document.querySelector("#exercise .sel");
    let water = document.querySelector("#water .sel");
    let stress = document.getElementById("stress").value;

    if (!workType) { valid = false; err = "Please select your work type"; }
    else if (!exercise) { valid = false; err = "Please select your exercise frequency"; }
    else if (!water) { valid = false; err = "Please select your daily water intake"; }
  }

  if (step === 3) {
    let smoking = document.querySelector("#smoking .sel");
    let alcohol = document.querySelector("#alcohol .sel");
    let junkfood = document.querySelector("#junkfood .sel");
    let meds = document.querySelector("#meds .sel");

    if (!smoking) { valid = false; err = "Please select your smoking habits"; }
    else if (!alcohol) { valid = false; err = "Please select your alcohol consumption"; }
    else if (!junkfood) { valid = false; err = "Please select your junk food frequency"; }
    else if (!meds) { valid = false; err = "Please indicate if you take regular medications"; }
  }

  if (step === 4) {
    let meals = document.querySelector("#meals .sel");
    let dietType = document.querySelector("#dietType .sel");
    let fruitveg = document.querySelector("#fruitveg .sel");
    let breakfast = document.querySelector("#breakfast .sel");
    let lateeat = document.querySelector("#lateeat .sel");

    if (!meals) { valid = false; err = "Please select your meals per day"; }
    else if (!dietType) { valid = false; err = "Please select your diet type"; }
    else if (!fruitveg) { valid = false; err = "Please select your fruit/vegetable frequency"; }
    else if (!breakfast) { valid = false; err = "Please indicate if you skip breakfast"; }
    else if (!lateeat) { valid = false; err = "Please indicate if you eat after 10pm"; }
  }

  if (step === 5) {
    let doctorVisit = document.querySelector("#doctorVisit .sel");
    let hasOther = document.querySelector("#hasOther .sel");

    if (!doctorVisit) { valid = false; err = "Please select your doctor visit frequency"; }
    else if (!hasOther) { valid = false; err = "Please indicate if you have other diseases"; }
    else if (hasOther && hasOther.querySelector(".ol").innerText === "Yes, I do") {
      let otherName = document.getElementById("otherName").value;
      let otherTreatment = document.querySelector("#otherTreatment .sel");

      if (!otherName.trim()) { valid = false; err = "Please enter the name of your other disease"; }
      else if (!otherTreatment) { valid = false; err = "Please indicate if you're on treatment for your other disease"; }
    }
  }

  if (!valid) {
    showError(step, err);
  }

  return valid;
}

// Show error
function showError(step, msg) {
  let errEl = document.getElementById("e" + step);
  if (!errEl) {
    errEl = document.createElement("div");
    errEl.id = "e" + step;
    errEl.className = "error";
    document.getElementById("s" + step).appendChild(errEl);
  }
  errEl.innerHTML = "⚠ " + msg;
  errEl.style.display = "block";
}

// Main analysis function
function analyze() {
  if (!validate(5)) return;

  // Show loading screen
  document.getElementById("loadScr").style.display = "flex";
  document.querySelector(".wrap").style.display = "none";

  // Animate loading steps
  let steps = document.querySelectorAll(".lstep");
  steps.forEach((step, i) => {
    setTimeout(() => {
      step.style.opacity = "1";
    }, i * 300);
  });

  // Collect user data
  let userData = collectUserData();

  // Run inference after delay
  setTimeout(() => {
    let results = inferAll(userData);
    buildResults(results, userData);
    showResults();
  }, 2500);
}

// Collect all user input data
function collectUserData() {
  return {
    age: parseInt(document.getElementById("age").value),
    sex: document.getElementById("sex").value,
    height: parseInt(document.getElementById("height").value),
    weight: parseInt(document.getElementById("weight").value),
    bmi: parseFloat(document.getElementById("bmiVal").innerText),

    sleep: parseInt(document.getElementById("sleep").value),
    workType: document.querySelector("#workType .sel .ol").innerText,
    sitting: parseInt(document.getElementById("sitting").value),
    exercise: document.querySelector("#exercise .sel .ol").innerText,
    water: document.querySelector("#water .sel .ol").innerText,
    stress: parseInt(document.getElementById("stress").value),
    screentime: parseInt(document.getElementById("screentime").value),

    smoking: document.querySelector("#smoking .sel .ol").innerText,
    alcohol: document.querySelector("#alcohol .sel .ol").innerText,
    junkfood: document.querySelector("#junkfood .sel .ol").innerText,
    meds: document.querySelector("#meds .sel .ol").innerText,

    meals: document.querySelector("#meals .sel .ol").innerText,
    dietType: document.querySelector("#dietType .sel .ol").innerText,
    fruitveg: document.querySelector("#fruitveg .sel .ol").innerText,
    breakfast: document.querySelector("#breakfast .sel .ol").innerText,
    lateeating: document.querySelector("#lateeat .sel .ol").innerText,

    familyHistory: Array.from(document.querySelectorAll("#familyHistory .on")).map(el => el.innerText.replace(/^[^\s]+\s/, '')),
    currentConditions: Array.from(document.querySelectorAll("#currentConditions .on")).map(el => el.innerText.replace(/^[^\s]+\s/, '')),
    doctorVisit: document.querySelector("#doctorVisit .sel .ol").innerText,

    hasOther: document.querySelector("#hasOther .sel .ol").innerText === "Yes, I do",
    otherName: document.getElementById("otherName").value,
    otherDesc: document.getElementById("otherDesc").value,
    otherTreatment: document.querySelector("#otherTreatment .sel") ? document.querySelector("#otherTreatment .sel .ol").innerText : "",

    extraNotes: document.getElementById("extraNotes").value
  };
}

// Build results display
function buildResults(results, userData) {
  // Overall risk score
  let totalScore = Object.values(results).reduce((sum, r) => sum + r.riskPercent, 0);
  let avgRisk = Math.round(totalScore / Object.keys(results).length);

  document.getElementById("ovNum").innerText = avgRisk + "%";
  document.getElementById("rCirc").style.strokeDashoffset = 289 - (289 * avgRisk / 100);

  // Risk badge and title
  let badge = "🟢 LOW RISK";
  let title = "Your health profile looks good!";
  let desc = "Continue maintaining your healthy lifestyle. Regular checkups recommended.";

  if (avgRisk >= 30) {
    badge = "🟡 MODERATE RISK";
    title = "Some areas need attention";
    desc = "Focus on the highlighted risk factors. Consider lifestyle changes.";
  }
  if (avgRisk >= 60) {
    badge = "🟠 HIGH RISK";
    title = "Significant health concerns detected";
    desc = "Multiple risk factors identified. Professional medical consultation strongly recommended.";
  }
  if (avgRisk >= 80) {
    badge = "🔴 VERY HIGH RISK";
    title = "Urgent medical attention needed";
    desc = "Critical risk levels detected. Please consult a healthcare professional immediately.";
  }

  document.getElementById("rBadge").innerText = badge;
  document.getElementById("rTitle").innerText = title;
  document.getElementById("rDesc").innerText = desc;

  // Date
  document.getElementById("rDateTag").innerText = new Date().toLocaleDateString();
  document.getElementById("rSub").innerText = `Analysis for ${userData.age} year old ${userData.sex}`;

  // BMI card
  let bmiHtml = `<div class="bmi-res">
    <div class="bmi-num">${userData.bmi}</div>
    <div class="bmi-cat">${document.getElementById("bmiCat").innerText}</div>
    <div class="bmi-desc">Your BMI indicates ${document.getElementById("bmiCat").innerText.toLowerCase()} weight category.</div>
  </div>`;
  document.getElementById("bmiCard").innerHTML = bmiHtml;

  // Disease list
  let diseaseNames = {
    diabetes: "🩸 Diabetes",
    heart: "❤️ Heart Disease",
    hypertension: "🔴 Hypertension",
    obesity: "⚖️ Obesity",
    anxiety: "😰 Anxiety/Depression",
    liver: "🫀 Liver Disease"
  };

  let dHtml = "";
  for (const [key, res] of Object.entries(results)) {
    let color = res.riskLevel === "Low" ? "var(--teal)" :
      res.riskLevel === "Moderate" ? "var(--yellow)" :
        res.riskLevel === "High" ? "var(--orange)" : "var(--red)";

    dHtml += `<div class="ditem">
      <div class="dhead">
        <span class="dname">${diseaseNames[key]}</span>
        <span class="dscore" style="color:${color}">${res.riskPercent}%</span>
      </div>
      <div class="dbar"><div class="dbar-fill" style="width:${res.riskPercent}%;background:${color}"></div></div>
      <div class="dlevel" style="color:${color}">${res.riskLevel} Risk</div>
    </div>`;
  }
  document.getElementById("dList").innerHTML = dHtml;

  // Other disease section
  if (userData.hasOther) {
    let otherHtml = `<div class="sh">Other Health Condition</div>
    <div class="bcard">
      <div class="other-res">
        <h4>${userData.otherName}</h4>
        <p>${userData.otherDesc}</p>
        <div class="otreat">Treatment: ${userData.otherTreatment}</div>
      </div>
    </div>`;
    document.getElementById("otherResSection").innerHTML = otherHtml;
  }

  // Behaviors to change
  let badHabits = [];
  if (userData.smoking === "Daily Smoker") badHabits.push("Quit smoking immediately");
  if (userData.alcohol === "Daily") badHabits.push("Reduce alcohol consumption");
  if (userData.junkfood === "Daily") badHabits.push("Cut down on junk/fast food");
  if (userData.exercise === "Rarely/Never") badHabits.push("Start regular exercise");
  if (userData.fruitveg === "Almost Never") badHabits.push("Increase fruit/vegetable intake");
  if (userData.sleep < 6) badHabits.push("Improve sleep quality (aim for 7-8 hours)");
  if (userData.stress >= 7) badHabits.push("Manage stress levels");
  if (userData.sitting >= 10) badHabits.push("Reduce sedentary time");
  if (userData.breakfast === "Often") badHabits.push("Don't skip breakfast");
  if (userData.lateeating === "Regularly") badHabits.push("Avoid late-night eating");

  let behHtml = badHabits.length > 0 ?
    badHabits.map(h => `<div class="bitem">⚠ ${h}</div>`).join('') :
    `<div class="bitem" style="color:var(--teal)">✅ No major bad habits detected</div>`;

  document.getElementById("behCard").innerHTML = behHtml;

  // Things to start doing
  let goodHabits = [];
  if (userData.exercise === "Rarely/Never" || userData.exercise === "1–2x/week") goodHabits.push("Exercise 3-5 times per week");
  if (userData.fruitveg !== "Every day") goodHabits.push("Eat fruits/vegetables daily");
  if (userData.water === "Under 1L") goodHabits.push("Drink at least 2-3 liters of water daily");
  if (userData.sleep < 7) goodHabits.push("Maintain 7-8 hours of sleep");
  if (userData.stress >= 6) goodHabits.push("Practice stress management techniques");
  if (userData.meals === "1 meal" || userData.meals === "2 meals") goodHabits.push("Eat 3 balanced meals daily");
  if (userData.breakfast === "Often") goodHabits.push("Have breakfast every day");
  if (userData.lateeating === "Regularly") goodHabits.push("Stop eating after 10pm");
  if (userData.screentime >= 4) goodHabits.push("Reduce screen time, take breaks");
  goodHabits.push("Schedule regular health checkups");

  let doHtml = goodHabits.map(h => `<div class="doitem">✅ ${h}</div>`).join('');
  document.getElementById("doList").innerHTML = doHtml;

  // Current suffering section
  if (userData.currentConditions.length > 0) {
    let sufferHtml = `<div class="sh">Current Symptoms</div>
    <div class="bcard">
      ${userData.currentConditions.map(s => `<div class="sitem">🤕 ${s}</div>`).join('')}
    </div>`;
    document.getElementById("sufferSection").innerHTML = sufferHtml;
  }

  // Clinic finder
  if (avgRisk >= 60) {
    document.getElementById("clinicSec").innerHTML = `
      <div class="sh">Find Healthcare Providers</div>
      <div class="bcard">
        <button class="ebtn" onclick="findClinics()">🔍 Locate Nearby Clinics</button>
        <div id="clinicResults"></div>
      </div>
    `;
  }

  // History section
  document.getElementById("histSec").innerHTML = `
    <div class="sh">Analysis History</div>
    <div class="bcard">
      <button class="ebtn" onclick="saveHistory(results, userData)">💾 Save This Analysis</button>
      <button class="ebtn" onclick="loadHistory()">📂 Load Previous Analysis</button>
      <div id="histList"></div>
    </div>
  `;
}

// Show results screen
function showResults() {
  document.getElementById("loadScr").style.display = "none";
  document.getElementById("resScr").style.display = "block";
}

// Reset everything
function resetAll() {
  // Reset form
  document.querySelectorAll("input").forEach(el => {
    if (el.type === "number") el.value = "";
    if (el.type === "range") el.value = el.defaultValue;
    if (el.type === "text" || el.type === "textarea") el.value = "";
  });

  document.querySelectorAll("select").forEach(el => el.selectedIndex = 0);
  document.querySelectorAll(".opt").forEach(el => el.classList.remove("sel"));
  document.querySelectorAll(".ctag").forEach(el => el.classList.remove("on"));
  document.querySelectorAll(".rval").forEach(el => el.innerText = el.id.replace("V", "") + (el.id.includes("sleep") ? "h" : ""));

  // Reset displays
  document.getElementById("bmiBox").style.display = "none";
  document.getElementById("otherBox").style.display = "none";
  document.querySelectorAll(".error").forEach(el => el.style.display = "none");

  // Reset navigation
  document.querySelectorAll(".card").forEach((card, i) => {
    card.classList.toggle("active", i === 0);
  });

  // Hide results, show form
  document.getElementById("resScr").style.display = "none";
  document.querySelector(".wrap").style.display = "block";

  // Scroll to top
  window.scrollTo(0, 0);
}

// PDF Generation
function genPDF() {
  const { jsPDF } = window.jspdf;
  const doc = new jsPDF();

  // Title
  doc.setFontSize(20);
  doc.text("AI Health Analyzer Report", 20, 30);

  // Date
  doc.setFontSize(12);
  doc.text("Generated: " + new Date().toLocaleString(), 20, 45);

  // Overall score
  doc.setFontSize(16);
  doc.text("Overall Risk Score: " + document.getElementById("ovNum").innerText, 20, 65);

  // BMI
  doc.text("BMI: " + document.getElementById("bmiVal").innerText + " (" + document.getElementById("bmiCat").innerText + ")", 20, 85);

  // Disease risks
  let y = 105;
  doc.setFontSize(14);
  doc.text("Disease Risk Breakdown:", 20, y);
  y += 15;

  document.querySelectorAll(".ditem").forEach(item => {
    const name = item.querySelector(".dname").innerText;
    const score = item.querySelector(".dscore").innerText;
    doc.setFontSize(12);
    doc.text(name + ": " + score, 30, y);
    y += 10;
  });

  // Recommendations
  y += 10;
  doc.setFontSize(14);
  doc.text("Key Recommendations:", 20, y);
  y += 15;

  doc.setFontSize(12);
  document.querySelectorAll("#behCard .bitem").forEach(item => {
    doc.text("• " + item.innerText.replace(/^⚠\s*/, ''), 30, y);
    y += 10;
  });

  document.querySelectorAll("#doList .doitem").forEach(item => {
    doc.text("• " + item.innerText.replace(/^✅\s*/, ''), 30, y);
    y += 10;
  });

  // Disclaimer
  y += 20;
  doc.setFontSize(10);
  doc.text("⚠ EDUCATIONAL AI EXPERT SYSTEM — NOT MEDICAL ADVICE", 20, y);
  y += 10;
  doc.text("ALWAYS CONSULT A QUALIFIED PHYSICIAN", 20, y);

  // Save
  doc.save("health-analysis-report.pdf");
}

// CSV Export
function genCSV() {
  let csv = "Category,Value\n";

  // Basic info
  csv += "Age," + document.getElementById("age").value + "\n";
  csv += "Sex," + document.getElementById("sex").value + "\n";
  csv += "BMI," + document.getElementById("bmiVal").innerText + "\n";
  csv += "Overall Risk Score," + document.getElementById("ovNum").innerText + "\n\n";

  // Disease risks
  csv += "Disease,Risk Score,Risk Level\n";
  document.querySelectorAll(".ditem").forEach(item => {
    const name = item.querySelector(".dname").innerText;
    const score = item.querySelector(".dscore").innerText;
    const level = item.querySelector(".dlevel").innerText;
    csv += name + "," + score + "," + level + "\n";
  });

  csv += "\nBad Habits to Change:\n";
  document.querySelectorAll("#behCard .bitem").forEach(item => {
    csv += item.innerText.replace(/^⚠\s*/, '') + "\n";
  });

  csv += "\nGood Habits to Start:\n";
  document.querySelectorAll("#doList .doitem").forEach(item => {
    csv += item.innerText.replace(/^✅\s*/, '') + "\n";
  });

  // Download
  const blob = new Blob([csv], { type: "text/csv" });
  const url = window.URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = "health-analysis-data.csv";
  a.click();
  window.URL.revokeObjectURL(url);
}

// Clinic finder (mock)
function findClinics() {
  if (navigator.geolocation) {
    navigator.geolocation.getCurrentPosition(position => {
      const lat = position.coords.latitude;
      const lon = position.coords.longitude;

      // Mock clinic data
      const clinics = [
        { name: "City General Hospital", distance: "2.3 km", phone: "(555) 123-4567" },
        { name: "Wellness Medical Center", distance: "3.1 km", phone: "(555) 234-5678" },
        { name: "Family Health Clinic", distance: "4.2 km", phone: "(555) 345-6789" }
      ];

      let html = "<div class='clinic-list'>";
      clinics.forEach(clinic => {
        html += `<div class='clinic-item'>
          <div class='clinic-name'>🏥 ${clinic.name}</div>
          <div class='clinic-info'>📍 ${clinic.distance} • 📞 ${clinic.phone}</div>
        </div>`;
      });
      html += "</div>";

      document.getElementById("clinicResults").innerHTML = html;
    });
  } else {
    document.getElementById("clinicResults").innerHTML = "<p>Geolocation not supported</p>";
  }
}

// History management
function saveHistory(results, userData) {
  const history = JSON.parse(localStorage.getItem("healthHistory") || "[]");
  const entry = {
    date: new Date().toISOString(),
    userData: userData,
    results: results
  };
  history.push(entry);
  localStorage.setItem("healthHistory", JSON.stringify(history));
  alert("Analysis saved!");
}

function loadHistory() {
  const history = JSON.parse(localStorage.getItem("healthHistory") || "[]");
  if (history.length === 0) {
    document.getElementById("histList").innerHTML = "<p>No saved analyses found</p>";
    return;
  }

  let html = "";
  history.forEach((entry, i) => {
    const date = new Date(entry.date).toLocaleDateString();
    const risk = Math.round(Object.values(entry.results).reduce((sum, r) => sum + r.riskPercent, 0) / Object.keys(entry.results).length);
    html += `<div class='hist-item' onclick='loadAnalysis(${i})'>
      <div class='hist-date'>📅 ${date}</div>
      <div class='hist-risk'>Risk: ${risk}%</div>
    </div>`;
  });
  document.getElementById("histList").innerHTML = html;
}

function loadAnalysis(index) {
  const history = JSON.parse(localStorage.getItem("healthHistory"));
  const entry = history[index];

  // Restore user data to form (simplified)
  document.getElementById("age").value = entry.userData.age;
  document.getElementById("sex").value = entry.userData.sex;
  document.getElementById("height").value = entry.userData.height;
  document.getElementById("weight").value = entry.userData.weight;

  // Show saved badge
  document.getElementById("savedBadge").style.display = "block";

  // Scroll to top
  window.scrollTo(0, 0);
}

// Initialize on load
window.onload = function () {
  // Load any saved data if results screen exists
  const histList = document.getElementById("histList");
  if (histList) {
    loadHistory();
  }

  // Initialize BMI calculation (safe - handles empty values)
  calcBMI();
};


/* ──────────────────────────────────────────
   VALIDATION
   ────────────────────────────────────────── */
function validate(s) {
  if (s === 1) {
    const age = document.getElementById('age').value.trim();
    const height = document.getElementById('height').value.trim();
    const weight = document.getElementById('weight').value.trim();
    const sex = document.getElementById('sex').value;
    const missing = [];
    if (!age || isNaN(age) || Number(age) < 5 || Number(age) > 100) missing.push('Age');
    if (!height || isNaN(height) || Number(height) < 50 || Number(height) > 250) missing.push('Height');
    if (!weight || isNaN(weight) || Number(weight) < 10 || Number(weight) > 300) missing.push('Weight');
    if (!sex) missing.push('Biological Sex');
    if (missing.length) { showErr('s1', 'Please fill in: ' + missing.join(', ')); return false; }
    hideErr('s1'); return true;
  }
  if (s === 2) {
    const missing = [];
    if (!go('workType')) missing.push('Work / Occupation type');
    if (!go('exercise')) missing.push('Exercise frequency');
    if (!go('water')) missing.push('Daily water intake');
    if (missing.length) { showErr('s2', 'Please select: ' + missing.join(', ')); return false; }
    hideErr('s2'); return true;
  }
  if (s === 3) {
    const missing = [];
    if (!go('smoking')) missing.push('Smoking habit');
    if (!go('alcohol')) missing.push('Alcohol consumption');
    if (!go('junkfood')) missing.push('Junk food frequency');
    if (!go('meds')) missing.push('Medications');
    if (missing.length) { showErr('s3', 'Please select: ' + missing.join(', ')); return false; }
    hideErr('s3'); return true;
  }
  if (s === 4) {
    const missing = [];
    if (!go('meals')) missing.push('Meals per day');
    if (!go('dietType')) missing.push('Diet type');
    if (!go('fruitveg')) missing.push('Fruit & veg frequency');
    if (!go('breakfast')) missing.push('Breakfast habit');
    if (!go('lateeat')) missing.push('Late-night eating');
    if (missing.length) { showErr('s4', 'Please select: ' + missing.join(', ')); return false; }
    hideErr('s4'); return true;
  }
  if (s === 5) {
    const missing = [];
    if (!go('doctorVisit')) missing.push('Doctor visit frequency');
    if (!go('hasOther')) missing.push('"Do you have any other condition?"');
    if (go('hasOther') === 'Yes, I do' && !document.getElementById('otherName').value.trim())
      missing.push('Name of your other condition');
    if (missing.length) { showErr('s5', 'Please fill in: ' + missing.join(', ')); return false; }
    hideErr('s5'); return true;
  }
  return true;
}


/* ──────────────────────────────────────────
   NAVIGATION
   ────────────────────────────────────────── */
function goNext(s) {
  if (!validate(s)) return;
  document.getElementById('s' + s).classList.remove('active');
  CS = s + 1;
  document.getElementById('s' + CS).classList.add('active');
  upProg(CS);
  window.scrollTo({ top: 0, behavior: 'smooth' });
}

function goBack(s) {
  document.getElementById('s' + s).classList.remove('active');
  CS = s - 1;
  document.getElementById('s' + CS).classList.add('active');
  upProg(CS);
  window.scrollTo({ top: 0, behavior: 'smooth' });
}

function upProg(s) {
  for (let i = 1; i <= 5; i++) {
    const d = document.getElementById('d' + i);
    d.className = 'sdot';
    if (i < s) d.classList.add('done');
    else if (i === s) d.classList.add('active');
  }
  for (let i = 1; i <= 4; i++) {
    const l = document.getElementById('l' + i);
    l.className = 'sline';
    if (i < s) l.classList.add('done');
  }
}


/* ──────────────────────────────────────────
   FORM HELPERS
   ────────────────────────────────────────── */
// Select one option in a group
function so(el, g) {
  document.querySelectorAll('#' + g + ' .opt').forEach(b => b.classList.remove('sel'));
  el.classList.add('sel');
}

// Get selected option label
function go(g) {
  const s = document.querySelector('#' + g + ' .opt.sel');
  return s ? s.querySelector('.ol').textContent.trim() : null;
}

// Toggle tag
function tt(el) { el.classList.toggle('on'); }

// Get all toggled tags
function gt(id) {
  return [...document.querySelectorAll('#' + id + ' .ctag.on')].map(t => t.textContent.trim());
}

// Update range display value
function rv(id, vid, sfx) {
  document.getElementById(vid).textContent = document.getElementById(id).value + sfx;
}

// Toggle other-disease box visibility
function toggleOther(show) {
  document.getElementById('otherBox').classList.toggle('show', show);
}


/* ──────────────────────────────────────────
   BMI CALCULATOR
   ────────────────────────────────────────── */
function calcBMI() {
  const h = parseFloat(document.getElementById('height').value);
  const w = parseFloat(document.getElementById('weight').value);
  if (!h || !w) return;
  const bmi = w / ((h / 100) ** 2);
  document.getElementById('bmiBox').style.display = 'flex';
  document.getElementById('bmiVal').textContent = bmi.toFixed(1);
  let cat, col, pct;
  if (bmi < 18.5) { cat = 'Underweight'; col = 'var(--blue)'; pct = 12; }
  else if (bmi < 25) { cat = 'Normal'; col = 'var(--green)'; pct = 38; }
  else if (bmi < 30) { cat = 'Overweight'; col = 'var(--amber)'; pct = 62; }
  else { cat = 'Obese'; col = 'var(--red)'; pct = 85; }
  document.getElementById('bmiCat').textContent = cat;
  document.getElementById('bmiCat').style.color = col;
  const bf = document.getElementById('bmiBar');
  bf.style.width = pct + '%';
  bf.style.background = col;
  document.getElementById('bmiVal').style.color = col;
}


/* ──────────────────────────────────────────
   ANALYZE — collect data & run models
   ────────────────────────────────────────── */
function analyze() {
  if (!validate(5)) return;

  const h = parseFloat(document.getElementById('height').value) || 170;
  const w = parseFloat(document.getElementById('weight').value) || 65;

  _data = {
    age: parseInt(document.getElementById('age').value) || 25,
    sex: document.getElementById('sex').value || 'other',
    height: h,
    weight: w,
    bmi: parseFloat((w / ((h / 100) ** 2)).toFixed(1)),
    sleep: parseInt(document.getElementById('sleep').value) || 7,
    sitting: parseInt(document.getElementById('sitting').value) || 8,
    stress: parseInt(document.getElementById('stress').value) || 5,
    screentime: parseInt(document.getElementById('screentime').value) || 4,
    workType: go('workType') || 'Student',
    exercise: go('exercise') || '1–2x/week',
    water: go('water') || '1–2 Litres',
    smoking: go('smoking') || 'Never Smoked',
    alcohol: go('alcohol') || 'None',
    junkfood: go('junkfood') || '1–2x/week',
    meds: go('meds') || 'No',
    meals: go('meals') || '3 meals',
    dietType: go('dietType') || 'Mixed',
    fruitveg: go('fruitveg') || '3–5x/week',
    breakfast: go('breakfast') || 'Never',
    lateeat: go('lateeat') || 'Sometimes',
    doctorVisit: go('doctorVisit') || 'Only when sick',
    fh: gt('familyHistory'),
    cc: gt('currentConditions'),
    hasOther: go('hasOther') || 'No',
    otherName: document.getElementById('otherName').value.trim(),
    otherDesc: document.getElementById('otherDesc').value.trim(),
    otherTreatment: go('otherTreatment') || 'Not Sure',
    extra: document.getElementById('extraNotes').value,
  };

  // Hide all steps → show loader
  for (let i = 1; i <= 5; i++) document.getElementById('s' + i).classList.remove('active');
  document.getElementById('loadScr').style.display = 'block';
  window.scrollTo({ top: 0, behavior: 'smooth' });

  // Animate loading steps
  const loadIds = ['ls1', 'ls2', 'ls3', 'ls4', 'ls5', 'ls6', 'ls7'];
  loadIds.forEach((id, i) => {
    setTimeout(() => {
      const el = document.getElementById(id);
      el.classList.add('show');
      setTimeout(() => el.classList.add('done'), 280);
    }, i * 360);
  });

  // Delay then show results (gives ML time to visually "work")
  setTimeout(() => {
    document.getElementById('loadScr').style.display = 'none';
    buildResults();
  }, 3100);
}


/* ──────────────────────────────────────────
   BUILD RESULTS
   ────────────────────────────────────────── */
function buildResults() {
  saveData(_data);

  // ── Run ensemble ML inference ──
  _results = inferAll(_data);  // defined in ml-engine.js

  const scores = Object.values(_results).map(r => r.score);
  _overall = Math.round(scores.reduce((a, b) => a + b, 0) / scores.length);
  const rk = rlevel(_overall);
  const isEx = _overall >= 65;

  document.getElementById('resScr').style.display = 'block';
  window.scrollTo({ top: 0, behavior: 'smooth' });

  // Date tag
  document.getElementById('rDateTag').textContent =
    new Date().toLocaleDateString('en-GB', { day: '2-digit', month: 'short', year: 'numeric' }).toUpperCase();

  // Sub-title
  document.getElementById('rSub').textContent =
    `${_data.age}yr ${_data.sex} · ${_data.height}cm · ${_data.weight}kg · BMI ${_data.bmi}`;

  // Animated score circle
  setTimeout(() => {
    const c = document.getElementById('rCirc');
    const strokeCol = _overall < 25 ? '#39ff6e' : _overall < 50 ? '#c9a84c' : _overall < 75 ? '#ff3b3b' : '#ff0000';
    c.style.strokeDashoffset = 289 - (289 * _overall / 100);
    c.style.stroke = strokeCol;
    const n = document.getElementById('ovNum');
    n.textContent = _overall + '%';
    n.style.color = strokeCol;
  }, 100);

  // Badge
  const b = document.getElementById('rBadge');
  b.textContent = rk.l;
  b.style.color = rk.c;
  b.style.background = `rgba(${h2r(sc2h(_overall))},0.1)`;
  b.style.border = `1px solid rgba(${h2r(sc2h(_overall))},0.25)`;
  b.style.fontFamily = 'JetBrains Mono, monospace';
  b.style.letterSpacing = '.08em';

  document.getElementById('rTitle').textContent =
    isEx ? '⚠️ Immediate Attention Required' :
      _overall < 25 ? '✅ You\'re in Good Shape!' :
        '📋 Areas for Improvement Found';

  document.getElementById('rDesc').textContent = overallDesc(_data, _overall);

  buildBMICard();
  buildDiseases();
  buildOtherResult();
  buildBehaviour();
  buildToDo();
  buildSuffering();
  if (isEx) buildClinic();
  saveHistory(_overall);
  buildHistory();
}


/* ──────────────────────────────────────────
   OVERALL DESCRIPTION
   ────────────────────────────────────────── */
function overallDesc(d, s) {
  if (s < 25) return 'Your lifestyle and health profile show low disease risk overall. Keep up your good habits consistently.';
  if (s < 50) return `Your profile has several improvement areas — especially around ${d.exercise === 'Rarely/Never' ? 'exercise, ' : ''}diet and daily habits. Small changes now prevent big problems later.`;
  if (s < 75) return 'Multiple high-risk factors detected. Your current habits are significantly increasing disease risk. Immediate lifestyle changes and a doctor visit are strongly recommended.';
  return 'CRITICAL: Your risk profile shows alarming levels across multiple disease categories. Please consult a physician as soon as possible.';
}


/* ──────────────────────────────────────────
   BMI CARD
   ────────────────────────────────────────── */
function buildBMICard() {
  const b = _data.bmi;
  let cat, col, msg;
  if (b < 18.5) { cat = 'Underweight'; col = 'var(--blue)'; msg = `BMI ${b} is below healthy range. You risk nutritional deficiencies and weak immunity. Eat calorie-dense nutritious foods.`; }
  else if (b < 25) { cat = 'Normal Weight'; col = 'var(--green)'; msg = `BMI ${b} is in the healthy range (18.5–24.9). Maintain this through regular exercise and a balanced diet.`; }
  else if (b < 30) { cat = 'Overweight'; col = 'var(--amber)'; msg = `BMI ${b} puts you in the overweight category. This significantly raises diabetes and heart disease risk. Aim to lose 5–10% body weight over 3–6 months.`; }
  else { cat = 'Obese'; col = 'var(--red)'; msg = `BMI ${b} is in the obese range — a critical risk factor for 5 of the 6 conditions analyzed. Start a supervised weight management program immediately.`; }

  document.getElementById('bmiCard').innerHTML = `
    <div class="bitem">
      <div class="bico" style="background:rgba(${h2r(sc2h(b > 30 ? 80 : b > 25 ? 45 : 20))},0.1)">📏</div>
      <div>
        <div class="btitle" style="color:${col}">BMI ${b} — ${cat}</div>
        <div class="bdesc">${msg}</div>
        <div style="display:inline-flex;align-items:center;gap:.3rem;background:rgba(59,158,255,0.09);border:1px solid rgba(59,158,255,0.2);color:#7cb9ff;padding:.15rem .5rem;border-radius:5px;font-size:.67rem;margin-top:.3rem">
          Healthy BMI: 18.5 – 24.9
        </div>
      </div>
    </div>`;
}


/* ──────────────────────────────────────────
   DISEASE RISK BARS
   Shows KB score, ML confidence badge
   ────────────────────────────────────────── */
function buildDiseases() {
  const el = document.getElementById('dList');
  el.innerHTML = '';

  Object.values(_results).sort((a, b) => b.score - a.score).forEach((r, i) => {
    const d = document.createElement('div');
    d.className = 'drow';
    d.style.animationDelay = i * 0.07 + 's';

    const col = r.col.startsWith('#') ? r.col : '#39ff6e';
    const mlBadge = r.mlConfidence !== undefined
      ? `<div class="ml-tag">🤖 ML ${r.mlConfidence}% confidence</div>`
      : '';

    d.innerHTML = `
      <div class="dhdr">
        <div class="dname"><span>${r.icon}</span>${r.name}</div>
        <div class="dpct" style="color:${col}">${r.score}%</div>
      </div>
      <div class="dbar-bg">
        <div class="dbar-fill" style="background:${col};width:0" id="db${i}"></div>
      </div>
      <div class="dfact">${r.factors.length ? r.factors.slice(0, 3).join(' · ') : 'No major risk factors'}</div>
      ${mlBadge}`;

    el.appendChild(d);
    setTimeout(() => {
      document.getElementById('db' + i).style.width = r.score + '%';
    }, 200 + i * 80);
  });
}


/* ──────────────────────────────────────────
   OTHER DISEASE AI RECOMMENDATIONS
   ────────────────────────────────────────── */
function buildOtherResult() {
  const sec = document.getElementById('otherResSection');
  if (_data.hasOther !== 'Yes, I do' || !_data.otherName) { sec.innerHTML = ''; return; }

  const recs = getOtherRecs(_data.otherName, _data.otherDesc, _data.otherTreatment, _data);
  sec.innerHTML = `
    <div class="sh">🔬 AI Recommendations for ${_data.otherName}</div>
    <div class="other-result">
      <h3>Based on your condition: ${_data.otherName}</h3>
      ${recs.map(r => `
        <div class="other-item">
          <div class="bico" style="background:rgba(139,92,246,0.12);flex-shrink:0;width:32px;height:32px;border-radius:8px;display:flex;align-items:center;justify-content:center">${r.icon}</div>
          <div>
            <div class="btitle" style="color:#a78bfa">${r.title}</div>
            <div class="bdesc">${r.desc}</div>
          </div>
        </div>`).join('')}
    </div>`;
}

function getOtherRecs(name, desc, treat, d) {
  const n = name.toLowerCase();
  const recs = [];

  recs.push({
    icon: '🩺', title: 'See a Specialist',
    desc: `For ${name}, consult a specialist (not just a general physician) who focuses on this condition. Bring all your current reports and medication list.`
  });

  if (treat === 'No' || treat === 'Not Sure')
    recs.push({
      icon: '💊', title: 'Start Proper Treatment',
      desc: `You mentioned you're not currently on treatment for ${name}. Untreated conditions often worsen silently. Get a proper diagnosis and treatment plan from a doctor as soon as possible.`
    });
  else
    recs.push({
      icon: '📋', title: 'Continue & Monitor Treatment',
      desc: `Keep taking your prescribed medication consistently — never skip doses. Get regular follow-up tests to track how your ${name} is responding to treatment.`
    });

  if (n.includes('thyroid')) {
    recs.push({
      icon: '🧂', title: 'Watch Iodine & Goitrogen Intake',
      desc: 'Avoid excessive raw cabbage, broccoli, and soy if hypothyroid. Ensure adequate iodine through iodized salt. Get TSH levels checked every 6 months.'
    });
    recs.push({
      icon: '😴', title: 'Prioritize Sleep & Stress Control',
      desc: 'Thyroid conditions worsen significantly with poor sleep and high stress. Your stress score is ' + d.stress + '/10 — work on reducing it through meditation or yoga.'
    });
  } else if (n.includes('pcos') || n.includes('pcod')) {
    recs.push({
      icon: '🏃', title: 'Exercise is Essential for PCOS',
      desc: 'Regular exercise (30 min/day) reduces insulin resistance which is the root cause of PCOS. Even brisk walking helps regulate hormones significantly.'
    });
    recs.push({
      icon: '🥦', title: 'Low-GI Diet Recommended',
      desc: 'Avoid white rice, sugar, and refined carbs. Switch to whole grains, vegetables, and lean proteins. This reduces androgen levels and regulates periods.'
    });
  } else if (n.includes('asthma') || n.includes('lung') || n.includes('breathing')) {
    recs.push({
      icon: '🚭', title: 'Avoid ALL Smoke & Pollution',
      desc: 'Smoking and secondhand smoke are the worst triggers for your condition. Avoid dusty, polluted, or smoky environments. Use an air purifier if possible.'
    });
    recs.push({
      icon: '💨', title: 'Keep Inhaler Accessible',
      desc: 'Always carry your rescue inhaler. Know your triggers (dust, cold air, exercise). Do breathing exercises like diaphragmatic breathing daily to strengthen lung capacity.'
    });
  } else if (n.includes('kidney') || n.includes('renal')) {
    recs.push({
      icon: '💧', title: 'Hydration is Critical',
      desc: 'Drink 2.5–3L of water daily to prevent kidney stones and support kidney function. Your current water intake is: ' + d.water + '. Increase this immediately.'
    });
    recs.push({
      icon: '🧂', title: 'Reduce Salt & Protein',
      desc: 'Excess sodium and protein overwork damaged kidneys. Limit salt to under 5g/day and consult your doctor about protein limits specific to your kidney function.'
    });
  } else if (n.includes('diabetes') || n.includes('sugar')) {
    recs.push({
      icon: '📊', title: 'Monitor Blood Sugar Daily',
      desc: 'Test fasting glucose every morning and post-meal glucose 2 hours after eating. Keep a log — share it with your doctor at every visit.'
    });
    recs.push({
      icon: '🚶', title: 'Walk After Every Meal',
      desc: 'A 15-minute walk after each main meal reduces post-meal blood sugar by up to 20%. This is one of the most effective and free interventions for diabetes management.'
    });
  } else if (n.includes('arthritis') || n.includes('joint')) {
    recs.push({
      icon: '🏊', title: 'Low-Impact Exercise Only',
      desc: 'Switch to swimming, cycling, or water aerobics — these strengthen muscles without stressing joints. Avoid high-impact activities like running or jumping.'
    });
    recs.push({
      icon: '🌡️', title: 'Hot & Cold Therapy',
      desc: 'Apply warm compress for chronic stiffness (mornings). Use cold pack for acute flare-ups and swelling. Never apply ice directly — use a cloth barrier.'
    });
  } else if (n.includes('bp') || n.includes('blood pressure') || n.includes('hyper')) {
    recs.push({
      icon: '📉', title: 'Monitor BP at Home Daily',
      desc: 'Buy a home BP monitor and check every morning and evening. Keep a log. Target: below 130/80 mmHg. Report any readings above 160/100 to your doctor immediately.'
    });
    recs.push({
      icon: '🧘', title: 'Stress & Salt are Your Enemies',
      desc: 'Your stress level is ' + d.stress + '/10 — this directly raises blood pressure. Cut sodium to under 5g/day and practice 10 min of deep breathing daily.'
    });
  } else {
    recs.push({
      icon: '📅', title: 'Regular Monitoring',
      desc: `For ${name}, regular checkups and lab tests are essential to track disease progression. Don't wait for symptoms to worsen — schedule a follow-up every 3–6 months.`
    });
    recs.push({
      icon: '🥗', title: 'Anti-Inflammatory Diet Helps Most Conditions',
      desc: 'Reduce processed food, sugar, and trans fats. Add omega-3 rich foods (walnuts, flaxseeds, fish), turmeric, and green vegetables — these help reduce inflammation linked to most chronic conditions.'
    });
    if (d.exercise === 'Rarely/Never')
      recs.push({
        icon: '🏃', title: 'Start Moving — It Helps Everything',
        desc: 'Regular light exercise reduces inflammation, boosts immunity, and improves quality of life for almost every chronic condition. Start with 20-min daily walks.'
      });
  }

  return recs.slice(0, 5);
}


/* ──────────────────────────────────────────
   BEHAVIOUR CARD
   ────────────────────────────────────────── */
function buildBehaviour() {
  const changes = [];
  if (_data.smoking === 'Daily Smoker' || _data.smoking === 'Occasional')
    changes.push({
      e: '🚭', c: '#ff5252', t: 'Stop Smoking Now',
      d: 'Every cigarette shortens life by 11 minutes and worsens nearly every disease. Set a quit date today — nicotine patches or gum can help.'
    });
  if (_data.exercise === 'Rarely/Never' || _data.exercise === '1–2x/week')
    changes.push({
      e: '🏃', c: '#22d3a0', t: 'Exercise Every Day',
      d: 'Start with 20-min walks daily — this alone reduces heart disease risk by 30%. Build up to 150 min/week of moderate activity.'
    });
  if (_data.sitting > 8)
    changes.push({
      e: '🧍', c: '#f5a623', t: 'Break Your Sitting Habit',
      d: `Sitting ${_data.sitting}h/day is as dangerous as smoking. Set a 45-min timer — stand and walk for 5 minutes every session.`
    });
  if (_data.junkfood === 'Daily' || _data.junkfood === '3–5x/week')
    changes.push({
      e: '🥗', c: '#84cc16', t: 'Cut Junk Food',
      d: 'Replace 1 junk meal per day with home-cooked food. Reduce sodium, refined sugar, and trans fat intake.'
    });
  if (_data.sleep < 6)
    changes.push({
      e: '😴', c: '#8b5cf6', t: 'Fix Your Sleep Schedule',
      d: `${_data.sleep}h of sleep is too low. Set a fixed sleep/wake time — even on weekends. Avoid screens 1h before bed.`
    });
  if (_data.stress > 7)
    changes.push({
      e: '🧘', c: '#3b9eff', t: 'Manage Stress Urgently',
      d: 'Chronic high stress damages your heart, brain, and immune system. Start 10 min of deep breathing daily.'
    });
  if (_data.water === 'Under 1L')
    changes.push({
      e: '💧', c: '#06b6d4', t: 'Drink More Water',
      d: 'Under 1L/day causes kidney strain and headaches. Set alarms — drink 8 glasses daily, starting now.'
    });
  if (_data.alcohol === 'Daily' || _data.alcohol === 'Weekly')
    changes.push({
      e: '🍷', c: '#f97316', t: 'Reduce Alcohol',
      d: 'Daily alcohol damages liver, heart, and sleep quality. Max: 1–2 drinks occasionally.'
    });
  if (_data.lateeat === 'Regularly')
    changes.push({
      e: '🌙', c: '#a78bfa', t: 'No Late-Night Eating',
      d: 'Finish your last meal by 8–9pm. Late eating raises blood sugar, causes weight gain, and disrupts sleep.'
    });

  const card = document.getElementById('behCard');
  if (!changes.length) {
    card.innerHTML = '<div class="bitem"><div class="bico" style="background:rgba(34,211,160,0.1)">✅</div><div><div class="btitle" style="color:var(--green)">No major red flags!</div><div class="bdesc">Your habits are mostly healthy. Stay consistent.</div></div></div>';
    return;
  }
  card.innerHTML = changes.map(c =>
    `<div class="bitem">
      <div class="bico" style="background:rgba(${h2r(c.c.replace('#', ''))},0.1)">${c.e}</div>
      <div>
        <div class="btitle">${c.t}</div>
        <div class="bdesc">${c.d}</div>
      </div>
    </div>`).join('');
}


/* ──────────────────────────────────────────
   TO-DO LIST
   ────────────────────────────────────────── */
function buildToDo() {
  const top = Object.values(_results).sort((a, b) => b.score - a.score);
  const todos = [
    {
      e: '🩺', c: '#3b9eff', t: 'Book a Full Health Checkup',
      d: `Get blood tests for glucose, HbA1c, cholesterol, BP, thyroid, and Vitamin D. ${_data.doctorVisit === 'Rarely/Never' ? 'You\'ve been avoiding the doctor — this is urgent.' : 'Make annual checkups non-negotiable.'}`
    },
  ];
  if (_data.bmi > 25)
    todos.push({
      e: '⚖️', c: '#22d3a0', t: 'Start a Weight Management Plan',
      d: 'Target 0.5–1 kg/week loss through calorie deficit + exercise. Track food with a phone app.'
    });
  if (_data.fruitveg === 'Almost Never' || _data.fruitveg === 'Rarely')
    todos.push({
      e: '🥦', c: '#84cc16', t: 'Add Vegetables to Every Meal',
      d: 'Aim for 5 fruit/veg servings daily. Start by adding spinach or cucumber to one meal.'
    });
  todos.push({
    e: '🌅', c: '#a78bfa', t: 'Build a Morning Routine',
    d: 'Wake at a fixed time → 1 glass water → 10 min stretch → nutritious breakfast. This one habit reshapes your metabolism.'
  });
  if (top[0].score > 40)
    todos.push({
      e: '📊', c: '#f5a623', t: `Monitor ${top[0].name}`,
      d: `With ${top[0].score}% risk, track: ${top[0].factors.slice(0, 2).join(', ')}. Self-monitor and discuss at your next doctor visit.`
    });
  todos.push({
    e: '🫁', c: '#06b6d4', t: 'Breathe Deeply Every Day',
    d: '5 min of deep breathing reduces cortisol and lowers BP. Try 4-7-8: inhale 4s, hold 7s, exhale 8s. Do this every morning.'
  });

  document.getElementById('doList').innerHTML = todos.map((t, i) =>
    `<div class="pcard good" style="animation:fin .4s ease ${i * 0.07}s both">
      <div class="pico">${t.e}</div>
      <div>
        <div class="ptitle">${t.t}</div>
        <div class="pdesc">${t.d}</div>
      </div>
    </div>`).join('');
}


/* ──────────────────────────────────────────
   ACTIVE SYMPTOMS PRECAUTIONS
   ────────────────────────────────────────── */
function buildSuffering() {
  const sec = document.getElementById('sufferSection');
  if (!_data.cc.length) { sec.innerHTML = ''; return; }

  const map = {
    'Shortness': ['Stop strenuous activity until evaluated by a doctor', 'Sleep with head elevated', 'Avoid dusty or polluted environments', 'Track when it occurs — note time and activity beforehand'],
    'Fatigue': ['Test for iron, B12, Vitamin D, and thyroid (common causes)', 'Ensure 7–9h uninterrupted sleep — use white noise', 'Eat iron-rich foods: lentils, spinach, eggs', 'Avoid caffeine after 2pm'],
    'Headaches': ['Track triggers: dehydration, screen time, skipped meals', 'Drink minimum 2.5L water daily', 'Take regular neck and shoulder stretch breaks hourly', 'Ensure 7–9h sleep — most chronic headaches are sleep-related'],
    'Blood Pressure': ['Check BP at home morning and evening', 'Reduce salt to under 5g/day total', 'Never skip prescribed BP medication', 'Eliminate alcohol and reduce caffeine'],
    'Blood Sugar': ['Test fasting and post-meal glucose twice weekly', 'Cut all sugar-sweetened drinks immediately', 'Walk 15 minutes after every main meal', 'Eat smaller, more frequent meals'],
    'Joint': ['Lose weight if overweight — every kg removes 4kg of joint pressure', 'Do low-impact exercise: swimming, cycling, yoga', 'Warm compress for chronic pain; cold pack for sudden flare-ups', 'Never stay in one position for more than 45 minutes'],
    'Anxiety': ['10 min mindfulness meditation daily (free apps: Insight Timer)', 'Reduce social media — it directly worsens anxiety', 'Walk outdoors 20 min/day', 'Consider CBT therapy — 80%+ success rate'],
    'Weight Gain': ['Keep a food diary for 7 days — identify problem habits', 'Weigh yourself once weekly, same time and conditions', 'Replace all liquid calories with water', 'Start with 20-min daily walks before any gym plan'],
  };

  let html = '<div class="sh">Active Symptoms — Precautions</div>';
  _data.cc.forEach(cond => {
    const key = Object.keys(map).find(k => cond.includes(k));
    const steps = key ? map[key] : ['See a doctor for proper evaluation', 'Keep a symptom diary', 'Do not self-medicate'];
    html += `<div class="salert"><h4>⚠️ ${cond}</h4><ul>${steps.map(s => `<li>${s}</li>`).join('')}</ul></div>`;
  });
  sec.innerHTML = html;
}


/* ──────────────────────────────────────────
   CLINIC FINDER
   ────────────────────────────────────────── */
function buildClinic() {
  document.getElementById('clinicSec').innerHTML = `
    <div class="clinic-sec">
      <h3>Find Nearest Clinic / Hospital</h3>
      <p style="font-size:.78rem;color:var(--mu2);margin-bottom:.8rem;line-height:1.6">Your risk score is high. The AI strongly recommends seeing a physician soon. Tap below to locate hospitals near you.</p>
      <button class="cbtn" onclick="findClinics()">📍 Find Nearest Clinics</button>
      <div id="clinicRes" style="margin-top:.8rem"></div>
      <p id="clinicNote" style="font-size:.68rem;color:var(--mu);text-align:center;margin-top:.5rem;line-height:1.5"></p>
    </div>`;
}

function findClinics() {
  const r = document.getElementById('clinicRes');
  r.innerHTML = '<p style="color:var(--mu2);font-size:.78rem;text-align:center;padding:.7rem">📍 Getting your location…</p>';
  if (!navigator.geolocation) { showFallback(r); return; }
  navigator.geolocation.getCurrentPosition(pos => {
    const { latitude: lat, longitude: lng } = pos.coords;
    r.innerHTML = `
      <div style="background:rgba(0,212,180,0.06);border:1px solid rgba(0,212,180,0.18);border-radius:10px;padding:1rem">
        <p style="font-size:.8rem;color:var(--tx);margin-bottom:.65rem">✅ Location: <strong style="color:var(--teal)">${lat.toFixed(4)}, ${lng.toFixed(4)}</strong></p>
        <a href="https://www.google.com/maps/search/hospital+near+me/@${lat},${lng},14z" target="_blank" class="cbtn" style="margin-bottom:.5rem;display:flex">Hospitals Near Me</a>
        <a href="https://www.google.com/maps/search/general+physician+near+me/@${lat},${lng},15z" target="_blank" class="cbtn" style="margin-bottom:.5rem;display:flex">General Physicians Near Me</a>
        <a href="https://www.google.com/maps/search/clinic+near+me/@${lat},${lng},15z" target="_blank" class="cbtn" style="display:flex">Clinics Near Me</a>
      </div>`;
    document.getElementById('clinicNote').textContent = 'Google Maps will show real-time ratings, distance, and directions.';
  }, () => showFallback(r));
}

function showFallback(r) {
  r.innerHTML = `
    <div style="background:rgba(59,158,255,0.06);border:1px solid rgba(59,158,255,0.18);border-radius:10px;padding:.9rem">
      <p style="font-size:.78rem;color:var(--mu2);margin-bottom:.65rem">Location access denied. Search manually:</p>
      <a href="https://www.google.com/maps/search/hospital+near+me" target="_blank" class="cbtn" style="margin-bottom:.45rem;display:flex">Search Hospitals</a>
      <a href="https://www.google.com/maps/search/general+physician+near+me" target="_blank" class="cbtn" style="margin-bottom:.45rem;display:flex">Find Physicians</a>
      <a href="https://www.practo.com" target="_blank" class="cbtn" style="display:flex">Book on Practo</a>
    </div>`;
}


/* ──────────────────────────────────────────
   HISTORY
   ────────────────────────────────────────── */
function saveHistory(overall) {
  try {
    const h = JSON.parse(localStorage.getItem('hh') || '[]');
    h.unshift({
      date: new Date().toLocaleString(),
      age: _data.age,
      bmi: _data.bmi,
      overall,
      diseases: Object.values(_results).map(r => ({ n: r.name, s: r.score }))
    });
    localStorage.setItem('hh', JSON.stringify(h.slice(0, 10)));
  } catch (e) { }
}

function buildHistory() {
  try {
    const h = JSON.parse(localStorage.getItem('hh') || '[]');
    if (h.length < 2) { document.getElementById('histSec').innerHTML = ''; return; }
    let html = `<div class="sh">📈 Your Analysis History</div><div class="hist-sec">`;
    h.slice(0, 5).forEach((e, i) => {
      const col = e.overall < 25 ? 'var(--green)' : e.overall < 50 ? 'var(--amber)' : e.overall < 75 ? 'var(--red)' : '#ff0000';
      const rl = e.overall < 25 ? 'Low' : e.overall < 50 ? 'Moderate' : e.overall < 75 ? 'High' : 'Critical';
      html += `
        <div class="hrow">
          <div>
            <div style="font-size:.8rem;font-weight:600;color:var(--bone)">${i === 0 ? '✅ Current' : 'Analysis #' + (i + 1)}</div>
            <div style="font-size:.7rem;color:var(--mu2)">${e.date} · BMI ${e.bmi} · Age ${e.age}</div>
          </div>
          <div style="text-align:right">
            <div style="font-family:'Bebas Neue',sans-serif;font-size:1rem;font-weight:800;color:${col}">${e.overall}%</div>
            <div style="font-size:.68rem;color:${col}">${rl}</div>
          </div>
        </div>`;
    });
    html += `<button onclick="(()=>{try{localStorage.removeItem('hh');}catch(e){}document.getElementById('histSec').innerHTML=''})()"
      style="width:100%;margin-top:.55rem;background:transparent;border:1px solid var(--bdr);color:var(--mu2);border-radius:7px;padding:.38rem;font-size:.72rem;cursor:pointer;font-family:'JetBrains Mono',monospace;">
      🗑️ Clear History</button></div>`;
    document.getElementById('histSec').innerHTML = html;
  } catch (e) { }
}


/* ──────────────────────────────────────────
   LOCAL STORAGE — SAVE & LOAD
   ────────────────────────────────────────── */
function saveData(d) {
  try { localStorage.setItem('hfd', JSON.stringify(d)); } catch (e) { }
}

function loadData() {
  try {
    const saved = localStorage.getItem('hfd');
    if (!saved) return;
    const d = JSON.parse(saved);

    ['age', 'height', 'weight'].forEach(id => {
      if (d[id] && document.getElementById(id)) document.getElementById(id).value = d[id];
    });
    if (d.sex) document.getElementById('sex').value = d.sex;

    [{ id: 'sleep', s: 'h' }, { id: 'sitting', s: 'h' }, { id: 'stress', s: '' }, { id: 'screentime', s: 'h' }]
      .forEach(({ id, s }) => {
        if (d[id] !== undefined) {
          document.getElementById(id).value = d[id];
          document.getElementById(id + 'V').textContent = d[id] + s;
        }
      });

    const opts = {
      workType: d.workType, exercise: d.exercise, water: d.water, smoking: d.smoking,
      alcohol: d.alcohol, junkfood: d.junkfood, meds: d.meds, meals: d.meals,
      dietType: d.dietType, fruitveg: d.fruitveg, breakfast: d.breakfast,
      lateeat: d.lateeat, doctorVisit: d.doctorVisit
    };
    Object.entries(opts).forEach(([g, val]) => {
      if (!val) return;
      document.querySelectorAll('#' + g + ' .opt').forEach(b => {
        if (b.querySelector('.ol').textContent.trim() === val) b.classList.add('sel');
      });
    });

    if (d.fh) document.querySelectorAll('#familyHistory .ctag').forEach(t => {
      if (d.fh.some(f => t.textContent.trim() === f)) t.classList.add('on');
    });
    if (d.cc) document.querySelectorAll('#currentConditions .ctag').forEach(t => {
      if (d.cc.some(f => t.textContent.trim() === f)) t.classList.add('on');
    });

    if (d.extra) document.getElementById('extraNotes').value = d.extra;
    if (d.otherName) document.getElementById('otherName').value = d.otherName;
    if (d.otherDesc) document.getElementById('otherDesc').value = d.otherDesc;

    if (d.hasOther === 'Yes, I do') {
      document.querySelectorAll('#hasOther .opt').forEach(b => {
        if (b.querySelector('.ol').textContent.trim() === 'Yes, I do') b.classList.add('sel');
      });
      toggleOther(true);
    }

    calcBMI();
    document.getElementById('savedBadge').style.display = 'flex';
  } catch (e) { }
}


/* ──────────────────────────────────────────
   PDF REPORT
   ────────────────────────────────────────── */
function genPDF() {
  try {
    const { jsPDF } = window.jspdf;
    const doc = new jsPDF({ orientation: 'portrait', unit: 'mm', format: 'a4' });
    const W = 210, M = 20, CW = W - M * 2;
    let y = 0, pageNum = 1;

    const CLR = {
      bg: '#ffffff', dark: '#0a0f1e', mid: '#1e2d4a',
      cyan: '#0077cc', magenta: '#cc0077', purple: '#5500bb',
      muted: '#6b7a99', light: '#f4f6fa', border: '#dde3f0',
      red: '#cc0033', green: '#006633', amber: '#8a6500',
      rowA: '#f8faff', rowB: '#ffffff'
    };

    const setFont = (sz, bold, color) => {
      doc.setFontSize(sz);
      doc.setFont('helvetica', bold ? 'bold' : 'normal');
      doc.setTextColor(color || CLR.dark);
    };
    const fillRect = (x, yy, w, h, color) => {
      doc.setFillColor(color); doc.rect(x, yy, w, h, 'F');
    };
    const drawLine = (yy, color, lw = 0.25) => {
      doc.setDrawColor(color || CLR.border); doc.setLineWidth(lw); doc.line(M, yy, W - M, yy);
    };
    const drawRect = (x, yy, w, h, color, lw = 0.3) => {
      doc.setDrawColor(color); doc.setLineWidth(lw); doc.rect(x, yy, w, h, 'S');
    };
    const checkPage = (needed = 20) => {
      if (y + needed > 278) { drawPageFooter(); doc.addPage(); pageNum++; drawPageHeader(); y = 36; }
    };
    const drawPageHeader = () => {
      fillRect(0, 0, W, 12, CLR.cyan);
      setFont(7, true, '#ffffff');
      doc.text('AI HEALTH ANALYZER', M, 8);
      doc.text('CONFIDENTIAL HEALTH REPORT', W - M, 8, { align: 'right' });
    };
    const drawPageFooter = () => {
      drawLine(285, CLR.border);
      setFont(7, false, CLR.muted);
      doc.text('AI Health Analyzer — For educational purposes only. Not a substitute for professional medical advice.', M, 289);
      doc.text(`Page ${pageNum}`, W - M, 289, { align: 'right' });
    };
    const sectionTitle = (text, yy) => {
      setFont(9, true, CLR.cyan);
      doc.text(text.toUpperCase(), M, yy);
      doc.setDrawColor(CLR.cyan); doc.setLineWidth(0.4);
      doc.line(M, yy + 1.5, W - M, yy + 1.5);
    };

    // Cover
    fillRect(0, 0, W, 2, CLR.cyan);
    fillRect(0, 2, W, 1, CLR.magenta);
    fillRect(0, 3, W, 52, '#f8faff');
    fillRect(0, 55, W, 1, CLR.border);
    setFont(28, true, CLR.dark);
    doc.text('AI HEALTH ANALYZER', W / 2, 24, { align: 'center' });
    setFont(11, false, CLR.muted);
    doc.text('Genetic Risk & Lifestyle Predictor', W / 2, 32, { align: 'center' });
    setFont(8, false, CLR.muted);
    doc.text(`Generated: ${new Date().toLocaleString()}`, W / 2, 43, { align: 'center' });
    doc.text(`Patient: ${_data.age} yrs  |  ${_data.sex}  |  ${_data.height} cm  |  ${_data.weight} kg  |  BMI ${_data.bmi}`, W / 2, 49, { align: 'center' });

    y = 68;
    const rk = rlevel(_overall);
    const rCol = _overall < 25 ? CLR.green : _overall < 50 ? CLR.amber : _overall < 75 ? CLR.red : '#990022';

    fillRect(M, y, CW, 32, rCol === '#990022' ? '#fff0f2' : _overall < 25 ? '#f0fff8' : _overall < 50 ? '#fffbf0' : '#fff0f2');
    drawRect(M, y, CW, 32, rCol);
    setFont(36, true, rCol);
    doc.text(`${_overall}%`, M + 8, y + 22);
    doc.setDrawColor(rCol); doc.setLineWidth(0.3);
    doc.line(M + 32, y + 5, M + 32, y + 27);
    setFont(13, true, rCol);
    doc.text(rk.l.toUpperCase(), M + 37, y + 13);
    setFont(8, false, '#444455');
    const descLines = doc.splitTextToSize(overallDesc(_data, _overall), CW - 40);
    doc.text(descLines.slice(0, 2), M + 37, y + 20);
    y += 40;

    // BMI
    checkPage(30); sectionTitle('BMI Analysis', y); y += 8;
    const bmiCol = _data.bmi < 18.5 ? CLR.cyan : _data.bmi < 25 ? CLR.green : _data.bmi < 30 ? CLR.amber : CLR.red;
    const bmiCat = _data.bmi < 18.5 ? 'Underweight' : _data.bmi < 25 ? 'Normal Weight' : _data.bmi < 30 ? 'Overweight' : 'Obese';
    fillRect(M, y, CW, 14, CLR.rowA); drawRect(M, y, CW, 14, CLR.border);
    fillRect(M, y, 28, 14, bmiCol);
    setFont(16, true, '#ffffff'); doc.text(String(_data.bmi), M + 14, y + 10, { align: 'center' });
    setFont(10, true, bmiCol); doc.text(bmiCat, M + 33, y + 7);
    setFont(8, false, CLR.muted);
    const bmiMsg = _data.bmi < 18.5 ? 'Below healthy range. Focus on calorie-dense nutritious foods.' :
      _data.bmi < 25 ? 'Within the healthy range (18.5-24.9).' :
        _data.bmi < 30 ? 'Above healthy range. Aim to lose 5-10% gradually.' :
          'Obese range. Start supervised weight management immediately.';
    doc.text(bmiMsg, M + 33, y + 12, { maxWidth: CW - 38 }); y += 22;

    // Disease Risk Breakdown
    checkPage(15); sectionTitle('Disease Risk Breakdown', y); y += 8;
    fillRect(M, y, CW, 8, CLR.dark);
    setFont(8, true, '#ffffff');
    doc.text('CONDITION', M + 4, y + 5.5);
    doc.text('RISK SCORE', M + 90, y + 5.5);
    doc.text('LEVEL', M + 118, y + 5.5);
    doc.text('KEY RISK FACTORS', M + 140, y + 5.5);
    doc.text('ML CONF.', M + 175, y + 5.5);
    y += 8;

    Object.values(_results).sort((a, b) => b.score - a.score).forEach((r, i) => {
      checkPage(12);
      const rowBg = i % 2 === 0 ? CLR.rowA : CLR.rowB;
      const dc = r.col.startsWith('#') ? r.col : CLR.cyan;
      const rl_ = r.score < 25 ? 'Low' : r.score < 50 ? 'Moderate' : r.score < 75 ? 'High' : 'Critical';
      const rlCol = r.score < 25 ? CLR.green : r.score < 50 ? CLR.amber : r.score < 75 ? CLR.red : '#990022';
      fillRect(M, y, CW, 10, rowBg); drawRect(M, y, CW, 10, CLR.border, 0.2);
      fillRect(M, y, 3, 10, dc);
      setFont(8, true, CLR.dark); doc.text(r.name, M + 6, y + 6.5);
      const barW = 40; const filled = (r.score / 100) * barW;
      fillRect(M + 88, y + 3, barW, 4, '#e8ecf4'); fillRect(M + 88, y + 3, filled, 4, dc);
      setFont(9, true, dc); doc.text(`${r.score}%`, M + 88 + barW + 3, y + 6.5);
      fillRect(M + 116, y + 2, 20, 6, rlCol);
      setFont(6, true, '#ffffff'); doc.text(rl_.toUpperCase(), M + 126, y + 6.5, { align: 'center' });
      setFont(6.5, false, CLR.muted);
      doc.text((r.factors.slice(0, 2).join(', ') || 'No major factors'), M + 140, y + 6.5, { maxWidth: 32 });
      if (r.mlConfidence !== undefined) {
        setFont(6.5, false, CLR.purple);
        doc.text(`${r.mlConfidence}%`, M + 178, y + 6.5);
      }
      y += 11;
    });
    y += 4;

    // Lifestyle data
    checkPage(15); sectionTitle('Lifestyle Data Summary', y); y += 8;
    fillRect(M, y, CW, 7, CLR.dark);
    setFont(7, true, '#ffffff');
    doc.text('METRIC', M + 4, y + 5); doc.text('YOUR DATA', M + 60, y + 5);
    doc.text('STATUS', M + 110, y + 5); doc.text('RECOMMENDATION', M + 140, y + 5);
    y += 7;

    const statusRec = [
      ['Sleep Duration', `${_data.sleep}h / night`, _data.sleep >= 7 ? 'GOOD' : _data.sleep >= 6 ? 'LOW' : 'POOR', _data.sleep >= 7 ? 'Within recommended range' : 'Adults need 7-9 hours nightly'],
      ['Physical Activity', _data.exercise, _data.exercise === 'Daily' || _data.exercise.includes('3') ? 'GOOD' : _data.exercise.includes('1') ? 'LOW' : 'POOR', _data.exercise === 'Rarely/Never' ? 'Start with 20-min daily walks' : 'Aim for 150 min/week'],
      ['Water Intake', _data.water, _data.water.includes('3') || _data.water.includes('2–3') ? 'GOOD' : _data.water.includes('1–2') ? 'LOW' : 'POOR', _data.water === 'Under 1L' ? 'Drink minimum 2L daily' : 'Maintain hydration'],
      ['Smoking', _data.smoking, _data.smoking === 'Never Smoked' ? 'GOOD' : _data.smoking === 'Ex-Smoker' ? 'LOW' : _data.smoking === 'Occasional' ? 'RISK' : 'HIGH RISK', _data.smoking === 'Daily Smoker' ? 'Quit immediately' : 'No action required'],
      ['Alcohol', _data.alcohol, _data.alcohol === 'None' ? 'GOOD' : _data.alcohol === 'Occasionally' ? 'LOW' : _data.alcohol === 'Weekly' ? 'RISK' : 'HIGH RISK', _data.alcohol === 'Daily' ? 'Reduce immediately' : 'No action required'],
      ['Junk Food', _data.junkfood, _data.junkfood === 'Rarely' ? 'GOOD' : _data.junkfood.includes('1') ? 'LOW' : _data.junkfood.includes('3') ? 'RISK' : 'HIGH RISK', _data.junkfood === 'Daily' ? 'Replace 1 junk meal daily' : 'Reduce processed food'],
      ['Stress Level', `${_data.stress} / 10`, _data.stress <= 4 ? 'GOOD' : _data.stress <= 6 ? 'MODERATE' : _data.stress <= 8 ? 'HIGH' : 'CRITICAL', _data.stress > 7 ? 'Practice 10 min deep breathing daily' : 'Maintain practices'],
      ['Daily Sitting', `${_data.sitting}h / day`, _data.sitting <= 5 ? 'GOOD' : _data.sitting <= 7 ? 'MODERATE' : _data.sitting <= 9 ? 'HIGH' : 'CRITICAL', _data.sitting > 8 ? 'Set a 45-min timer to stand' : 'Try movement breaks'],
    ];

    const statusColors = { 'GOOD': CLR.green, 'LOW': CLR.amber, 'MODERATE': CLR.amber, 'RISK': CLR.red, 'HIGH': CLR.red, 'POOR': CLR.red, 'HIGH RISK': '#990022', 'CRITICAL': '#990022' };
    statusRec.forEach(([metric, val, status, rec], i) => {
      checkPage(10);
      fillRect(M, y, CW, 9, i % 2 === 0 ? CLR.rowA : CLR.rowB); drawRect(M, y, CW, 9, CLR.border, 0.2);
      setFont(7.5, true, CLR.dark); doc.text(metric, M + 4, y + 6);
      setFont(7.5, false, CLR.dark); doc.text(val, M + 60, y + 6);
      const sc = statusColors[status] || CLR.muted;
      fillRect(M + 108, y + 2, 24, 5, sc);
      setFont(6, true, '#ffffff'); doc.text(status, M + 120, y + 6, { align: 'center' });
      setFont(6.5, false, CLR.muted); doc.text(rec, M + 136, y + 6, { maxWidth: CW - 118 });
      y += 10;
    });
    y += 4;

    // Medical History
    checkPage(25); sectionTitle('Medical History', y); y += 8;
    [[true, 'Family History', _data.fh.length > 0 ? _data.fh.join(', ') : 'None reported'],
    [false, 'Current Symptoms', _data.cc.length > 0 ? _data.cc.join(', ') : 'None reported'],
    [true, 'Doctor Visits', _data.doctorVisit]].forEach(([isA, label, val]) => {
      fillRect(M, y, CW, 10, isA ? CLR.rowA : CLR.rowB); drawRect(M, y, CW, 10, CLR.border, 0.2);
      setFont(7.5, true, CLR.dark); doc.text(label, M + 4, y + 4.5);
      setFont(7.5, false, CLR.dark); doc.text(val, M + 50, y + 4.5, { maxWidth: CW - 55 });
      y += 11;
    });

    if (_data.hasOther === 'Yes, I do' && _data.otherName) {
      checkPage(20); y += 3; sectionTitle('Additional Condition', y); y += 8;
      fillRect(M, y, CW, 10, CLR.rowA); drawRect(M, y, CW, 10, CLR.border, 0.2);
      setFont(7.5, true, CLR.dark); doc.text('Condition', M + 4, y + 4.5);
      setFont(7.5, true, CLR.purple); doc.text(_data.otherName, M + 50, y + 4.5);
      setFont(7.5, false, CLR.muted); doc.text(`Treatment: ${_data.otherTreatment}`, M + 120, y + 4.5);
      y += 11;
    }

    // Disclaimer
    checkPage(22); y += 5;
    fillRect(M, y, CW, 18, '#fff8f0'); drawRect(M, y, CW, 18, CLR.amber, 0.4);
    fillRect(M, y, 3, 18, CLR.amber);
    setFont(7.5, true, CLR.amber); doc.text('DISCLAIMER', M + 7, y + 6);
    setFont(7, false, '#4a3800');
    doc.text('This report is generated by an AI Expert System for educational and informational purposes only.', M + 7, y + 11, { maxWidth: CW - 12 });
    doc.text('It is NOT a substitute for professional medical advice. Always consult a qualified physician.', M + 7, y + 16, { maxWidth: CW - 12 });

    drawPageFooter();
    doc.save(`AI-Health-Report-${new Date().toISOString().slice(0, 10)}.pdf`);
    showToast('📄 PDF report downloaded');
  } catch (e) {
    showToast('⚠ PDF error — try again');
    console.error(e);
  }
}


/* ──────────────────────────────────────────
   CSV EXPORT
   ────────────────────────────────────────── */
function genCSV() {
  const rk = rlevel(_overall);
  let csv = `AI HEALTH ANALYZER — Personal Report\nGenerated:,${new Date().toLocaleString()}\n\n`;
  csv += `PERSONAL INFORMATION\nAge,${_data.age}\nSex,${_data.sex}\nHeight (cm),${_data.height}\nWeight (kg),${_data.weight}\nBMI,${_data.bmi}\nOverall Risk Score,${_overall}%\nRisk Level,${rk.l}\n\n`;
  csv += `LIFESTYLE DATA\nSleep Hours,${_data.sleep}h\nSitting,${_data.sitting}h\nStress,${_data.stress}/10\nScreen Time,${_data.screentime}h\nWork Type,${_data.workType}\nExercise,${_data.exercise}\nWater,${_data.water}\nSmoking,${_data.smoking}\nAlcohol,${_data.alcohol}\nJunk Food,${_data.junkfood}\nDiet,${_data.dietType}\nMeals/Day,${_data.meals}\nFruits & Veg,${_data.fruitveg}\nSkips Breakfast,${_data.breakfast}\nLate Eating,${_data.lateeat}\n\n`;
  csv += `DISEASE RISK SCORES\nDisease,Expert Score,ML Confidence,Final Score,Risk Level,Top Factors\n`;
  Object.values(_results).sort((a, b) => b.score - a.score).forEach(r => {
    const rl = r.score < 25 ? 'Low' : r.score < 50 ? 'Moderate' : r.score < 75 ? 'High' : 'Critical';
    csv += `${r.name},${r.kbScore || r.score}%,${r.mlConfidence || 'N/A'}%,${r.score}%,${rl},"${r.factors.slice(0, 3).join(' | ')}"\n`;
  });
  csv += `\nOVERALL,${_overall}%,${rk.l}\n\n`;
  csv += `MEDICAL HISTORY\nFamily History,"${_data.fh.join(', ') || 'None'}"\nCurrent Symptoms,"${_data.cc.join(', ') || 'None'}"\nDoctor Visits,${_data.doctorVisit}\n`;
  if (_data.hasOther === 'Yes, I do' && _data.otherName) {
    csv += `\nOTHER CONDITION\nCondition Name,${_data.otherName}\nTreatment,${_data.otherTreatment}\nDescription,"${_data.otherDesc}"\n`;
  }
  try {
    const h = JSON.parse(localStorage.getItem('hh') || '[]');
    if (h.length > 1) {
      csv += `\nANALYSIS HISTORY\nDate,Age,BMI,Overall Risk\n`;
      h.forEach(e => csv += `${e.date},${e.age},${e.bmi},${e.overall}%\n`);
    }
  } catch (e) { }

  const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = `AI-Health-Report-${new Date().toISOString().slice(0, 10)}.csv`;
  a.click();
  URL.revokeObjectURL(url);
  showToast('📊 Excel/CSV report downloaded');
}


/* ──────────────────────────────────────────
   TOAST
   ────────────────────────────────────────── */
function showToast(msg) {
  const t = document.createElement('div');
  t.className = 'toast';
  t.textContent = msg;
  document.body.appendChild(t);
  setTimeout(() => t.remove(), 3000);
}


/* ──────────────────────────────────────────
   RESET
   ────────────────────────────────────────── */
function resetAll() {
  document.getElementById('resScr').style.display = 'none';
  for (let i = 1; i <= 5; i++) document.getElementById('s' + i).classList.remove('active');
  document.querySelectorAll('.lstep').forEach(s => s.classList.remove('show', 'done'));
  document.getElementById('s1').classList.add('active');
  CS = 1; upProg(1);

  ['age', 'height', 'weight'].forEach(id => {
    const e = document.getElementById(id); if (e) e.value = '';
  });
  document.getElementById('sex').value = '';
  document.getElementById('bmiBox').style.display = 'none';

  [{ id: 'sleep', v: 7, s: 'h' }, { id: 'sitting', v: 8, s: 'h' }, { id: 'stress', v: 5, s: '' }, { id: 'screentime', v: 4, s: 'h' }]
    .forEach(({ id, v, s }) => {
      document.getElementById(id).value = v;
      document.getElementById(id + 'V').textContent = v + s;
    });

  document.querySelectorAll('.opt').forEach(b => b.classList.remove('sel'));
  document.querySelectorAll('.ctag').forEach(t => t.classList.remove('on'));
  document.getElementById('extraNotes').value = '';
  document.getElementById('otherName').value = '';
  document.getElementById('otherDesc').value = '';
  document.getElementById('otherBox').classList.remove('show');
  ['clinicSec', 'sufferSection', 'otherResSection', 'histSec'].forEach(id => {
    document.getElementById(id).innerHTML = '';
  });
  document.getElementById('savedBadge').style.display = 'none';
  window.scrollTo({ top: 0, behavior: 'smooth' });
}


/* ──────────────────────────────────────────
   INIT
   ────────────────────────────────────────── */
document.addEventListener('DOMContentLoaded', () => {
  document.getElementById('sleepV').textContent = '7h';
  document.getElementById('sittingV').textContent = '8h';
  document.getElementById('stressV').textContent = '5';
  document.getElementById('screentimeV').textContent = '4h';
  loadData();
});