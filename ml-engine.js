// AI Health Analyzer - ML Engine
// Knowledge Base for Disease Risk Assessment
// Rule-based Expert System using Forward Chaining

const KB = {
  diabetes: {
    rules: [
      { condition: "family_history_diabetes", weight: 25 },
      { condition: "bmi_overweight", weight: 20 },
      { condition: "bmi_obese", weight: 30 },
      { condition: "exercise_rarely", weight: 20 },
      { condition: "exercise_never", weight: 25 },
      { condition: "age_40_plus", weight: 15 },
      { condition: "age_50_plus", weight: 20 },
      { condition: "smoking_daily", weight: 10 },
      { condition: "alcohol_daily", weight: 10 },
      { condition: "junkfood_daily", weight: 15 },
      { condition: "junkfood_frequent", weight: 10 },
      { condition: "fruitveg_rarely", weight: 15 },
      { condition: "fruitveg_never", weight: 20 },
      { condition: "meals_1", weight: 10 },
      { condition: "meals_2", weight: 5 },
      { condition: "breakfast_often", weight: 15 },
      { condition: "lateeat_regularly", weight: 10 },
      { condition: "sitting_high", weight: 10 },
      { condition: "stress_high", weight: 10 },
      { condition: "sleep_low", weight: 10 }
    ],
    threshold: 100,
    description: "Diabetes risk based on family history, BMI, lifestyle, and dietary habits"
  },

  heart: {
    rules: [
      { condition: "family_history_heart", weight: 30 },
      { condition: "age_40_plus", weight: 20 },
      { condition: "age_50_plus", weight: 25 },
      { condition: "bmi_overweight", weight: 15 },
      { condition: "bmi_obese", weight: 25 },
      { condition: "smoking_daily", weight: 25 },
      { condition: "smoking_occasional", weight: 15 },
      { condition: "alcohol_daily", weight: 15 },
      { condition: "exercise_rarely", weight: 20 },
      { condition: "exercise_never", weight: 25 },
      { condition: "stress_high", weight: 20 },
      { condition: "sitting_high", weight: 15 },
      { condition: "sleep_low", weight: 15 },
      { condition: "junkfood_daily", weight: 10 },
      { condition: "junkfood_frequent", weight: 5 },
      { condition: "fruitveg_rarely", weight: 10 },
      { condition: "fruitveg_never", weight: 15 },
      { condition: "hypertension_current", weight: 30 },
      { condition: "diabetes_current", weight: 20 }
    ],
    threshold: 120,
    description: "Heart disease risk considering cardiovascular factors and lifestyle"
  },

  hypertension: {
    rules: [
      { condition: "family_history_hypertension", weight: 25 },
      { condition: "age_40_plus", weight: 20 },
      { condition: "age_50_plus", weight: 25 },
      { condition: "bmi_overweight", weight: 15 },
      { condition: "bmi_obese", weight: 20 },
      { condition: "smoking_daily", weight: 15 },
      { condition: "alcohol_daily", weight: 15 },
      { condition: "stress_high", weight: 20 },
      { condition: "sitting_high", weight: 15 },
      { condition: "sleep_low", weight: 15 },
      { condition: "salt_high", weight: 10 },
      { condition: "exercise_rarely", weight: 15 },
      { condition: "exercise_never", weight: 20 },
      { condition: "junkfood_daily", weight: 10 },
      { condition: "fruitveg_rarely", weight: 10 },
      { condition: "fruitveg_never", weight: 15 },
      { condition: "water_low", weight: 10 }
    ],
    threshold: 90,
    description: "Hypertension risk based on genetics, lifestyle, and dietary factors"
  },

  obesity: {
    rules: [
      { condition: "family_history_obesity", weight: 20 },
      { condition: "bmi_overweight", weight: 25 },
      { condition: "bmi_obese", weight: 35 },
      { condition: "exercise_rarely", weight: 25 },
      { condition: "exercise_never", weight: 30 },
      { condition: "sitting_high", weight: 20 },
      { condition: "junkfood_daily", weight: 20 },
      { condition: "junkfood_frequent", weight: 15 },
      { condition: "fruitveg_rarely", weight: 15 },
      { condition: "fruitveg_never", weight: 20 },
      { condition: "meals_1", weight: 15 },
      { condition: "meals_2", weight: 10 },
      { condition: "breakfast_often", weight: 15 },
      { condition: "lateeat_regularly", weight: 15 },
      { condition: "screentime_high", weight: 10 },
      { condition: "sleep_low", weight: 15 },
      { condition: "stress_high", weight: 10 },
      { condition: "alcohol_daily", weight: 10 },
      { condition: "water_low", weight: 10 }
    ],
    threshold: 100,
    description: "Obesity risk assessment based on BMI, activity, and eating patterns"
  },

  anxiety: {
    rules: [
      { condition: "family_history_anxiety", weight: 25 },
      { condition: "stress_high", weight: 30 },
      { condition: "sleep_low", weight: 25 },
      { condition: "screentime_high", weight: 20 },
      { condition: "exercise_rarely", weight: 20 },
      { condition: "exercise_never", weight: 25 },
      { condition: "smoking_daily", weight: 15 },
      { condition: "alcohol_daily", weight: 15 },
      { condition: "work_desk", weight: 10 },
      { condition: "sitting_high", weight: 15 },
      { condition: "age_18_30", weight: 10 },
      { condition: "doctor_rarely", weight: 10 },
      { condition: "meds_yes", weight: 15 },
      { condition: "water_low", weight: 5 },
      { condition: "fruitveg_rarely", weight: 5 },
      { condition: "fruitveg_never", weight: 10 }
    ],
    threshold: 80,
    description: "Mental health risk focusing on stress, sleep, and lifestyle factors"
  },

  liver: {
    rules: [
      { condition: "alcohol_daily", weight: 30 },
      { condition: "alcohol_weekly", weight: 20 },
      { condition: "bmi_overweight", weight: 15 },
      { condition: "bmi_obese", weight: 20 },
      { condition: "junkfood_daily", weight: 15 },
      { condition: "junkfood_frequent", weight: 10 },
      { condition: "fruitveg_rarely", weight: 10 },
      { condition: "fruitveg_never", weight: 15 },
      { condition: "meds_yes", weight: 20 },
      { condition: "smoking_daily", weight: 10 },
      { condition: "age_40_plus", weight: 15 },
      { condition: "age_50_plus", weight: 20 },
      { condition: "stress_high", weight: 10 },
      { condition: "sleep_low", weight: 10 },
      { condition: "exercise_rarely", weight: 10 },
      { condition: "exercise_never", weight: 15 }
    ],
    threshold: 85,
    description: "Liver disease risk based on alcohol, BMI, medications, and diet"
  }
};

// Forward Chaining Inference Engine
function inferAll(userData) {
  const results = {};

  // Process each disease
  for (const [disease, config] of Object.entries(KB)) {
    let score = 0;
    const matchedRules = [];

    // Evaluate each rule
    for (const rule of config.rules) {
      if (evaluateCondition(rule.condition, userData)) {
        score += rule.weight;
        matchedRules.push({
          condition: rule.condition,
          weight: rule.weight
        });
      }
    }

    // Calculate risk percentage (0-100)
    const riskPercent = Math.min(100, Math.round((score / config.threshold) * 100));

    results[disease] = {
      score: score,
      riskPercent: riskPercent,
      threshold: config.threshold,
      matchedRules: matchedRules,
      description: config.description,
      riskLevel: getRiskLevel(riskPercent)
    };
  }

  return results;
}

// Evaluate individual conditions
function evaluateCondition(condition, userData) {
  switch (condition) {
    // BMI conditions
    case "bmi_overweight": return userData.bmi >= 25 && userData.bmi < 30;
    case "bmi_obese": return userData.bmi >= 30;

    // Age conditions
    case "age_18_30": return userData.age >= 18 && userData.age <= 30;
    case "age_40_plus": return userData.age >= 40;
    case "age_50_plus": return userData.age >= 50;

    // Exercise conditions
    case "exercise_rarely": return userData.exercise === "1–2x/week";
    case "exercise_never": return userData.exercise === "Rarely/Never";

    // Smoking conditions
    case "smoking_daily": return userData.smoking === "Daily Smoker";
    case "smoking_occasional": return userData.smoking === "Occasional";

    // Alcohol conditions
    case "alcohol_daily": return userData.alcohol === "Daily";
    case "alcohol_weekly": return userData.alcohol === "Weekly";

    // Diet conditions
    case "junkfood_daily": return userData.junkfood === "Daily";
    case "junkfood_frequent": return userData.junkfood === "3–5x/week";
    case "fruitveg_rarely": return userData.fruitveg === "Rarely";
    case "fruitveg_never": return userData.fruitveg === "Almost Never";

    // Meals conditions
    case "meals_1": return userData.meals === "1 meal";
    case "meals_2": return userData.meals === "2 meals";
    case "breakfast_often": return userData.breakfast === "Often";

    // Eating habits
    case "lateeat_regularly": return userData.lateeating === "Regularly";

    // Lifestyle conditions
    case "sitting_high": return userData.sitting >= 10;
    case "stress_high": return userData.stress >= 7;
    case "sleep_low": return userData.sleep < 6;
    case "screentime_high": return userData.screentime >= 6;
    case "water_low": return userData.water === "Under 1L";

    // Work conditions
    case "work_desk": return userData.workType === "Desk / Office";

    // Medical conditions
    case "meds_yes": return userData.meds === "Yes";
    case "doctor_rarely": return userData.doctorVisit === "Rarely/Never";

    // Family history conditions
    case "family_history_diabetes": return userData.familyHistory.includes("Diabetes");
    case "family_history_heart": return userData.familyHistory.includes("Heart Disease");
    case "family_history_hypertension": return userData.familyHistory.includes("Hypertension");
    case "family_history_obesity": return userData.familyHistory.includes("Obesity");
    case "family_history_anxiety": return userData.familyHistory.includes("Anxiety/Depression");

    // Current conditions
    case "hypertension_current": return userData.currentConditions.includes("High Blood Pressure");
    case "diabetes_current": return userData.currentConditions.includes("Blood Sugar Issues");

    // Salt (assuming based on diet type and habits)
    case "salt_high": return userData.junkfood === "Daily" || userData.junkfood === "3–5x/week";

    default: return false;
  }
}

// Get risk level based on percentage
function getRiskLevel(percent) {
  if (percent < 30) return "Low";
  if (percent < 60) return "Moderate";
  if (percent < 80) return "High";
  return "Very High";
}