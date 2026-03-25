// Test script for ML Engine
const fs = require('fs');
const path = require('path');

// Mock browser environment for ml-engine.js
const mlEnginePath = path.join(__dirname, 'ml-engine.js');
const mlEngineCode = fs.readFileSync(mlEnginePath, 'utf8');
eval(mlEngineCode);

// Mock user data - HIGH RISK
const userDataHigh = {
    age: 45,
    sex: "male",
    height: 175,
    weight: 95,
    bmi: 31.0,
    sleep: 5,
    workType: "Desk / Office",
    sitting: 12,
    exercise: "Rarely/Never",
    water: "Under 1L",
    stress: 8,
    screentime: 8,
    smoking: "Daily Smoker",
    alcohol: "Daily",
    junkfood: "Daily",
    meds: "Yes",
    meals: "2 meals",
    dietType: "Mixed",
    fruitveg: "Almost Never",
    breakfast: "Often",
    lateeating: "Regularly",
    doctorVisit: "Rarely/Never",
    familyHistory: ["Diabetes", "Heart Disease"],
    currentConditions: ["High Blood Pressure", "Blood Sugar Issues"]
};

// Mock user data - LOW RISK
const userDataLow = {
    age: 25,
    sex: "female",
    height: 165,
    weight: 55,
    bmi: 20.2,
    sleep: 8,
    workType: "Physical Labour",
    sitting: 4,
    exercise: "Daily",
    water: "2–3 Litres",
    stress: 3,
    screentime: 2,
    smoking: "Never Smoked",
    alcohol: "None",
    junkfood: "Rarely",
    meds: "No",
    meals: "3 meals",
    dietType: "Mixed",
    fruitveg: "Every day",
    breakfast: "Never",
    lateeating: "Rarely",
    doctorVisit: "Regular checkups",
    familyHistory: [],
    currentConditions: []
};

try {
    console.log("--- HIGH RISK TEST ---");
    const resultsHigh = inferAll(userDataHigh);
    const risksHigh = Object.values(resultsHigh).map(r => r.riskPercent || 0);
    const overallHigh = Math.round(risksHigh.reduce((a, b) => a + b, 0) / risksHigh.length);
    console.log("Overall Risk Score:", overallHigh + "%");

    console.log("--- LOW RISK TEST ---");
    const resultsLow = inferAll(userDataLow);
    const risksLow = Object.values(resultsLow).map(r => r.riskPercent || 0);
    const overallLow = Math.round(risksLow.reduce((a, b) => a + b, 0) / risksLow.length);
    console.log("Overall Risk Score:", overallLow + "%");
    
    if (overallHigh > 80 && overallLow < 20) {
        console.log("FINAL TEST PASSED: Both high and low risk profiles correctly identified.");
    } else {
        console.log("FINAL TEST FAILED: Risk distribution incorrect.");
        console.log("High:", overallHigh, "Low:", overallLow);
    }
} catch (e) {
    console.error("TEST FAILED with error:", e.message);
    console.log(e.stack);
}
