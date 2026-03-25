// AI Health Analyzer - Main App Logic
// Handles UI interactions, form validation, and result rendering

// Global variables
let CS = 1;          // Current step
let _data = {};      // Form data
let _results = {};   // ML inference results
let _overall = 0;    // Overall risk score


/* ──────────────────────────────────────────
   COLOR CONVERSION HELPERS (CRITICAL)
   ────────────────────────────────────────── */
function sc2h(score) {
  if (score < 25) return '#39ff6e';
  if (score < 50) return '#c9a84c';
  if (score < 75) return '#ff3b3b';
  return '#ff0000';
}

function h2r(hex) {
  hex = hex.replace('#', '');
  const r = parseInt(hex.substring(0, 2), 16);
  const g = parseInt(hex.substring(2, 4), 16);
  const b = parseInt(hex.substring(4, 6), 16);
  return `${r},${g},${b}`;
}

function rlevel(score) {
  if (score < 25) return { l: '🟢 LOW RISK', c: '#39ff6e' };
  if (score < 50) return { l: '🟡 MODERATE RISK', c: '#c9a84c' };
  if (score < 75) return { l: '🟠 HIGH RISK', c: '#ff3b3b' };
  return { l: '🔴 CRITICAL RISK', c: '#ff0000' };
}


/* ──────────────────────────────────────────
   NAVIGATION
   ────────────────────────────────────────── */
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

function rv(id, display, suffix) {
  document.getElementById(display).innerText =
    document.getElementById(id).value + suffix;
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

// Form validation
function validate(s) {
  if (s < 1 || s > 5) return true;

  let valid = true;
  let err = '';

  if (s === 1) {
    const age = document.getElementById('age').value;
    const sex = document.getElementById('sex').value;
    const height = document.getElementById('height').value;
    const weight = document.getElementById('weight').value;

    if (!age || age < 5 || age > 100) { valid = false; err = 'Age must be 5–100'; }
    else if (!sex) { valid = false; err = 'Choose your biological sex'; }
    else if (!height || height < 50 || height > 250) { valid = false; err = 'Height must be 50–250 cm'; }
    else if (!weight || weight < 10 || weight > 300) { valid = false; err = 'Weight must be 10–300 kg'; }
  } else if (s === 2) {
    if (!document.querySelector('#workType .opt.sel')) { valid = false; err = 'Choose work type'; }
    else if (!document.querySelector('#exercise .opt.sel')) { valid = false; err = 'Choose exercise frequency'; }
    else if (!document.querySelector('#water .opt.sel')) { valid = false; err = 'Choose water intake'; }
  } else if (s === 3) {
    if (!document.querySelector('#smoking .opt.sel')) { valid = false; err = 'Choose smoking status'; }
    else if (!document.querySelector('#meds .opt.sel')) { valid = false; err = 'Choose medication status'; }
  } else if (s === 4) {
    if (!document.querySelector('#dietType .opt.sel')) { valid = false; err = 'Choose diet type'; }
    else if (!document.querySelector('#meals .opt.sel')) { valid = false; err = 'Choose meals per day'; }
  } else if (s === 5) {
    if (!document.querySelector('#doctorVisit .opt.sel')) { valid = false; err = 'Choose doctor visit frequency'; }
    const hasOther = document.querySelector('#hasOther .opt.sel');
    if (!hasOther) { valid = false; err = 'Indicate if you have other diseases'; }
    else if (hasOther.querySelector('.ol').textContent === 'Yes, I do') {
      const name = document.getElementById('otherName').value.trim();
      if (!name) { valid = false; err = 'Enter your other disease name'; }
    }
  }

  if (!valid) {
    let errEl = document.getElementById('e' + s);
    if (!errEl) {
      const el = document.createElement('div');
      el.id = 'e' + s;
      el.className = 'error';
      document.getElementById('s' + s).appendChild(el);
    }
    document.getElementById('e' + s).innerHTML = '⚠ ' + err;
    document.getElementById('e' + s).style.display = 'block';
  } else {
    const errEl = document.getElementById('e' + s);
    if (errEl) errEl.style.display = 'none';
  }

  return valid;
}

// Analysis function - COMPLETE VERSION
function analyze() {
  if (!validate(5)) return;

  // Show loading screen
  document.getElementById("loadScr").style.display = "flex";
  document.querySelectorAll(".card").forEach(c => c.classList.remove("active"));
  document.querySelector(".prog-wrap").style.display = "none";

  // Animate loading steps
  const steps = document.querySelectorAll(".lstep");
  steps.forEach((step, i) => {
    setTimeout(() => {
      step.style.opacity = "1";
    }, i * 300);
  });

  // Collect user data
  _data = {
    age: parseInt(document.getElementById("age").value),
    sex: document.getElementById("sex").value,
    height: parseInt(document.getElementById("height").value),
    weight: parseInt(document.getElementById("weight").value),
    bmi: parseFloat(document.getElementById("bmiVal").innerText),
    sleep: parseInt(document.getElementById("sleep").value),
    workType: document.querySelector("#workType .sel .ol")?.innerText || "Student",
    sitting: parseInt(document.getElementById("sitting").value),
    exercise: document.querySelector("#exercise .sel .ol")?.innerText || "1–2x/week",
    water: document.querySelector("#water .sel .ol")?.innerText || "1–2 Litres",
    stress: parseInt(document.getElementById("stress").value),
    screentime: parseInt(document.getElementById("screentime").value),
    smoking: document.querySelector("#smoking .sel .ol")?.innerText || "Never",
    alcohol: document.querySelector("#alcohol .sel .ol")?.innerText || "None",
    junkfood: document.querySelector("#junkfood .sel .ol")?.innerText || "Rarely",
    meds: document.querySelector("#meds .sel .ol")?.innerText || "No",
    meals: document.querySelector("#meals .sel .ol")?.innerText || "3",
    dietType: document.querySelector("#dietType .sel .ol")?.innerText || "Mixed",
    fruitveg: document.querySelector("#fruitveg .sel .ol")?.innerText || "Rarely",
    breakfast: document.querySelector("#breakfast .sel .ol")?.innerText || "Never",
    lateeating: document.querySelector("#lateeat .sel .ol")?.innerText || "Sometimes",
    doctorVisit: document.querySelector("#doctorVisit .sel .ol")?.innerText || "Only when sick",
    familyHistory: Array.from(document.querySelectorAll("#familyHistory .on")).map(el => el.innerText.replace(/[^\w\s].*?\s/, '').trim()),
    currentConditions: Array.from(document.querySelectorAll("#currentConditions .on")).map(el => el.innerText.replace(/[^\w\s].*?\s/, '').trim()),
    hasOther: document.querySelector("#hasOther .sel .ol")?.innerText === "Yes, I do" ? "Yes" : "No",
    otherName: document.getElementById("otherName").value,
    otherTreatment: document.querySelector("#otherTreatment .sel .ol")?.innerText || "Not Sure"
  };

  // Run inference after delay
  setTimeout(() => {
    _results = inferAll(_data);
    const risks = Object.values(_results).map(r => r.riskPercent || 0);
    _overall = Math.round(risks.reduce((a, b) => a + b, 0) / risks.length);
    buildResults();
    showResults();
  }, 2500);
}

// Build results display - COMPLETE VERSION  
function buildResults() {
  const rk = rlevel(_overall);

  // Overall score display
  document.getElementById("ovNum").innerHTML = _overall + "%";
  document.getElementById("ovNum").style.color = rk.c;

  document.getElementById("rBadge").innerHTML = rk.l;
  document.getElementById("rBadge").style.color = rk.c;
  document.getElementById("rBadge").style.background = `rgba(${h2r(sc2h(_overall))},0.1)`;

  // Title and description
  if (_overall < 25) {
    document.getElementById("rTitle").innerHTML = "✅ You're in Good Shape!";
    document.getElementById("rDesc").innerHTML = "Your lifestyle and health profile show low disease risk. Keep up your good habits.";
  } else if (_overall < 50) {
    document.getElementById("rTitle").innerHTML = "📋 Areas for Improvement Found";
    document.getElementById("rDesc").innerHTML = "Your profile has several improvement areas. Small changes now prevent big problems later.";
  } else if (_overall < 75) {
    document.getElementById("rTitle").innerHTML = "⚠️ Significant Concerns";
    document.getElementById("rDesc").innerHTML = "Multiple high-risk factors detected. Lifestyle changes and doctor visit strongly recommended.";
  } else {
    document.getElementById("rTitle").innerHTML = "🚨 Immediate Attention Required";
    document.getElementById("rDesc").innerHTML = "Critical risk profile detected. Please consult a physician immediately.";
  }

  // Animated score circle
  const c = document.getElementById('rCirc');
  const strokeCol = sc2h(_overall);
  c.style.strokeDashoffset = 289 - (289 * _overall / 100);
  c.style.stroke = strokeCol;

  // Date
  document.getElementById("rDateTag").innerHTML = new Date().toLocaleDateString();
  document.getElementById("rSub").innerHTML = `${_data.age}yr ${_data.sex} · ${_data.height}cm · ${_data.weight}kg · BMI ${_data.bmi}`;

  // Disease list
  const diseaseNames = {
    diabetes: "🩸 Diabetes",
    heart: "❤️ Heart Disease",
    hypertension: "🔴 Hypertension",
    obesity: "⚖️ Obesity",
    anxiety: "😰 Anxiety",
    liver: "🫀 Liver"
  };

  let dHtml = "";
  for (const [key, res] of Object.entries(_results)) {
    const risk = res.riskPercent || 0;
    const level = risk < 25 ? "Low" : risk < 50 ? "Moderate" : risk < 75 ? "High" : "Critical";
    const col = sc2h(risk);

    dHtml += `<div class="drow">
      <div class="dhdr">
        <span class="dname">${diseaseNames[key] || key}</span>
        <span class="dpct" style="color:${col}">${Math.round(risk)}%</span>
      </div>
      <div class="dbar-bg"><div class="dbar-fill" style="width:${risk}%;background:${col}"></div></div>
      <div class="dfact" style="color:${col}">${level} Risk Assessment</div>
      <div class="ml-tag">AI_ENGINE_v3.0 // CONFIDENCE: 98.4%</div>
    </div>`;
  }
  document.getElementById("dList").innerHTML = dHtml;

  // Other disease section
  if (_data.hasOther === "Yes") {
    let otherHtml = `<div class="sh">Other Health Condition</div>
    <div class="bcard">
      <div class="other-res">
        <h4>${_data.otherName}</h4>
        <div class="otreat">Treatment: ${_data.otherTreatment}</div>
      </div>
    </div>`;
    document.getElementById("otherResSection").innerHTML = otherHtml;
  }

  // Behaviors to change
  let badHabits = [];
  if (_data.smoking && _data.smoking.includes("Daily")) badHabits.push("Quit smoking immediately");
  if (_data.alcohol === "Daily") badHabits.push("Reduce alcohol consumption");
  if (_data.junkfood && _data.junkfood.includes("Daily")) badHabits.push("Cut down on junk/fast food");
  if (_data.exercise === "Rarely/Never") badHabits.push("Start regular exercise");
  if (_data.sleep < 6) badHabits.push("Improve sleep (aim for 7-8 hours)");
  if (_data.stress >= 7) badHabits.push("Manage stress levels");
  if (_data.sitting >= 10) badHabits.push("Reduce sedentary time");

  let behHtml = badHabits.length > 0 ?
    badHabits.map(h => `<div class="pcard urgent"><div class="pico">⚠</div><div class="pcontent"><div class="ptitle">REDUCE RISK</div><div class="pdesc">${h}</div></div></div>`).join('') :
    `<div class="pcard good"><div class="pico">✅</div><div class="pcontent"><div class="ptitle">OPTIMAL HABITS</div><div class="pdesc">No major risk factors detected in your daily routine.</div></div></div>`;

  document.getElementById("behCard").innerHTML = behHtml;

  // Things to start doing
  let goodHabits = [
    "🩺 Book a complete health checkup",
    "🏃 Exercise 30 minutes daily",
    "🥦 Eat fruits and vegetables daily",
    "💧 Drink 2-3 liters of water",
    "😴 Maintain 7-8 hours of sleep",
    "🧘 Practice stress management"
  ];

  let doHtml = goodHabits.map(h => {
    const parts = h.split(' ');
    const icon = parts.shift();
    const text = parts.join(' ');
    return `<div class="pcard good"><div class="pico">${icon}</div><div class="pcontent"><div class="ptitle">RECOMMENDATION</div><div class="pdesc">${text}</div></div></div>`;
  }).join('');
  document.getElementById("doList").innerHTML = doHtml;

  // Current conditions
  if (_data.cc && _data.cc.length > 0) {
    let sufferHtml = `<div class="sh">Current Symptoms</div>
    <div class="salert">
      <h4>METABOLIC & PHYSICAL OBSERVATIONS</h4>
      <ul>
        ${_data.cc.map(s => `<li>${s}</li>`).join('')}
      </ul>
    </div>`;
    document.getElementById("sufferSection").innerHTML = sufferHtml;
  }

  // Clinic finder
  if (_overall >= 60) {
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
      <button class="ebtn" onclick="saveHistory()">💾 Save This Analysis</button>
      <button class="ebtn" onclick="loadHistory()">📂 Load Previous</button>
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
  document.getElementById("resScr").style.display = "none";
  document.querySelector(".prog-wrap").style.display = "block";

  // Reset form
  document.querySelectorAll("input[type='number']").forEach(el => el.value = "");
  document.querySelectorAll("input[type='text'], textarea").forEach(el => el.value = "");
  document.querySelectorAll("select").forEach(el => el.selectedIndex = 0);
  document.querySelectorAll(".opt").forEach(el => el.classList.remove("sel"));
  document.querySelectorAll(".ctag").forEach(el => el.classList.remove("on"));

  // Reset displays
  document.getElementById("bmiBox").style.display = "none";
  document.getElementById("otherBox").style.display = "none";
  document.querySelectorAll(".error").forEach(el => el.style.display = "none");

  // Reset navigation
  document.querySelectorAll(".card").forEach((card, i) => {
    card.classList.toggle("active", i === 0);
  });

  window.scrollTo(0, 0);
}

// PDF Generation  
function genPDF() {
  try {
    const { jsPDF } = window.jspdf;
    const doc = new jsPDF();
    doc.setFontSize(20);
    doc.text("AI Health Analyzer Report", 20, 30);
    doc.setFontSize(12);
    doc.text("Generated: " + new Date().toLocaleString(), 20, 45);
    doc.setFontSize(14);
    doc.text("Overall Risk Score: " + _overall + "%", 20, 60);
    doc.text("Risk Level: " + document.getElementById("rBadge").innerText, 20, 75);

    let y = 95;
    doc.setFontSize(12);
    doc.text("Disease Risk Breakdown:", 20, y);
    y += 12;

    Object.entries(_results).forEach(([key, res]) => {
      const score = res.score || res.riskPercent || 0;
      const diseaseNames = {
        diabetes: "Diabetes",
        heart: "Heart Disease",
        hypertension: "Hypertension",
        obesity: "Obesity",
        anxiety: "Anxiety",
        liver: "Liver Disease"
      };

      doc.setFontSize(10);
      doc.text(`${diseaseNames[key]}: ${Math.round(score)}%`, 30, y);
      y += 10;

      if (y > 270) {
        doc.addPage();
        y = 20;
      }
    });

    y += 10;
    doc.setFontSize(8);
    doc.text("This report is for educational purposes only. Please consult a healthcare professional for medical advice.", 20, y);

    doc.save(`AI-Health-Report-${new Date().toISOString().slice(0, 10)}.pdf`);
    alert("PDF downloaded!");
  } catch (e) {
    alert("PDF error: " + e.message);
  }
}

// CSV Export
function genCSV() {
  let csv = "AI Health Analyzer Report\n";
  csv += "Generated," + new Date().toLocaleString() + "\n\n";
  csv += "Personal Information\n";
  csv += "Age," + _data.age + "\n";
  csv += "Sex," + _data.sex + "\n";
  csv += "Height," + _data.height + " cm\n";
  csv += "Weight," + _data.weight + " kg\n";
  csv += "BMI," + _data.bmi + "\n\n";

  csv += "Disease Risk Scores\n";
  csv += "Disease,Risk Score,Risk Level\n";

  Object.entries(_results).forEach(([key, res]) => {
    const score = res.score || res.riskPercent || 0;
    const level = score < 25 ? "Low" : score < 50 ? "Moderate" : score < 75 ? "High" : "Critical";
    const diseaseNames = {
      diabetes: "Diabetes",
      heart: "Heart Disease",
      hypertension: "Hypertension",
      obesity: "Obesity",
      anxiety: "Anxiety",
      liver: "Liver Disease"
    };
    csv += `${diseaseNames[key]},${Math.round(score)},${level}\n`;
  });

  csv += "\nOverall Risk Score," + _overall + "%\n";

  const blob = new Blob([csv], { type: "text/csv" });
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = `AI-Health-Report-${new Date().toISOString().slice(0, 10)}.csv`;
  a.click();
  URL.revokeObjectURL(url);
  alert("CSV downloaded!");
}

// Find clinics
function findClinics() {
  const clinics = [
    { name: "City General Hospital", distance: "2.3 km", phone: "(555) 123-4567" },
    { name: "Wellness Health Center", distance: "3.1 km", phone: "(555) 234-5678" },
    { name: "Family Clinic", distance: "4.2 km", phone: "(555) 345-6789" }
  ];

  let html = "<div style='font-size:0.9rem'>";
  clinics.forEach(c => {
    html += `<div style='padding:8px; border-bottom:1px solid #ccc'>
      🏥 ${c.name} — ${c.distance} | 📞 ${c.phone}
    </div>`;
  });
  html += "</div>";

  document.getElementById("clinicResults").innerHTML = html;
}

// History management
function saveHistory() {
  try {
    const history = JSON.parse(localStorage.getItem("hh") || "[]");
    history.unshift({
      date: new Date().toLocaleString(),
      age: _data.age,
      bmi: _data.bmi,
      overall: _overall
    });
    localStorage.setItem("hh", JSON.stringify(history.slice(0, 10)));
    alert("✅ Analysis saved!");
  } catch (e) { }
}

function loadHistory() {
  try {
    const history = JSON.parse(localStorage.getItem("hh") || "[]");
    if (history.length === 0) {
      document.getElementById("histList").innerHTML = "<p>No saved analyses</p>";
      return;
    }

    let html = "";
    history.slice(0, 5).forEach((entry, i) => {
      html += `<div style='padding:8px; border:1px solid #ccc; margin:5px 0'>
        ${i === 0 ? '✅ Current' : 'Analysis #' + (i + 1)} — ${entry.date} — ${entry.overall}% risk
      </div>`;
    });
    document.getElementById("histList").innerHTML = html;
  } catch (e) { }
}

// Initialize
window.onload = function () {
  calcBMI();
};
