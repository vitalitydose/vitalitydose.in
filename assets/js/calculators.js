/* =========================================
   VITALITY DOSE — WELLNESS CALCULATORS
   ========================================= */
document.addEventListener("DOMContentLoaded", () => {
  const waLink = (msg) =>
    "https://wa.me/917019890619?text=" + encodeURIComponent(msg);

  const bcaForm = document.getElementById("calc-bca-form");
  if (bcaForm) {
    bcaForm.addEventListener("submit", (e) => {
      e.preventDefault();
      const sex = document.getElementById("bca-sex").value;
      const age = +document.getElementById("bca-age").value;
      const height = +document.getElementById("bca-height").value;
      const weight = +document.getElementById("bca-weight").value;
      const activity = +document.getElementById("bca-activity").value;
      const goal = document.getElementById("bca-goal").value;

      const hm = height / 100;
      const bmi = +(weight / (hm * hm)).toFixed(1);
      const sexVal = sex === "male" ? 1 : 0;
      const bodyFat = +(1.2 * bmi + 0.23 * age - 10.8 * sexVal - 5.4).toFixed(1);
      const bmr = Math.round(
        10 * weight + 6.25 * height - 5 * age + (sex === "male" ? 5 : -161)
      );
      let calories = Math.round(bmr * activity);
      if (goal === "loss") calories -= 400;
      if (goal === "gain") calories += 300;

      const protein = Math.round(weight * (goal === "gain" ? 1.8 : 1.5));
      const water = +(weight * 0.035).toFixed(1);

      document.getElementById("res-bmi").textContent = bmi;
      document.getElementById("res-bf").textContent = `${Math.max(5, bodyFat)}%`;
      document.getElementById("res-bmr").textContent = `${bmr} kcal`;
      document.getElementById("res-cal").textContent = `${calories} kcal`;
      document.getElementById("res-pro").textContent = `${protein} g/day`;
      document.getElementById("res-wat").textContent = `${water} L/day`;

      document.getElementById("bca-wa-btn").href = waLink(
        `Hi Coach, my Vitality Dose estimate: BMI ${bmi}, Est. Fat ${bodyFat}%, BMR ${bmr} kcal, Target ${calories} kcal, Protein ${protein}g. I'd like to book an in-person BCA scan.`
      );
      document.getElementById("calc-bca-result").classList.add("show");
    });
  }

  const proForm = document.getElementById("calc-protein-form");
  if (proForm) {
    proForm.addEventListener("submit", (e) => {
      e.preventDefault();
      const weight = +document.getElementById("pro-weight").value;
      const mult = +document.getElementById("pro-goal").value;
      const daily = Math.round(weight * mult);
      const perMeal = Math.round(daily / 4);

      document.getElementById("res-pro-daily").textContent = `${daily} g`;
      document.getElementById("res-pro-meal").textContent = `~${perMeal} g`;
      document.getElementById("pro-wa-btn").href = waLink(
        `Hi Coach, my daily protein target is ${daily}g (~${perMeal}g per meal). Can you help me plan a balanced Indian diet?`
      );
      document.getElementById("calc-protein-result").classList.add("show");
    });
  }

  const watForm = document.getElementById("calc-water-form");
  if (watForm) {
    watForm.addEventListener("submit", (e) => {
      e.preventDefault();
      const weight = +document.getElementById("wat-weight").value;
      const mins = +document.getElementById("wat-mins").value;
      const climate = document.getElementById("wat-climate").value;

      let liters = weight * 0.035 + (mins / 30) * 0.35;
      if (climate === "hot") liters += 0.5;
      liters = +liters.toFixed(1);
      const glasses = Math.round((liters * 1000) / 250);

      document.getElementById("res-wat-liters").textContent = `${liters} L`;
      document.getElementById("res-wat-glasses").textContent = `${glasses} glasses`;
      document.getElementById("wat-wa-btn").href = waLink(
        `Hi Coach, my daily hydration target is ${liters}L (${glasses} glasses). I'd love tips on electrolyte hydration.`
      );
      document.getElementById("calc-water-result").classList.add("show");
    });
  }

  const vfForm = document.getElementById("calc-vf-form");
  if (vfForm) {
    vfForm.addEventListener("submit", (e) => {
      e.preventDefault();
      const waist = +document.getElementById("vf-waist").value;
      const height = +document.getElementById("vf-height").value;
      const ratio = +(waist / height).toFixed(2);

      let zone = "Healthy Range";
      if (ratio < 0.4) zone = "Lean / Underweight";
      else if (ratio >= 0.5 && ratio < 0.6) zone = "Elevated Risk";
      else if (ratio >= 0.6) zone = "High Metabolic Risk";

      document.getElementById("res-vf-ratio").textContent = ratio;
      document.getElementById("res-vf-zone").textContent = zone;
      document.getElementById("vf-wa-btn").href = waLink(
        `Hi Coach, my Waist-to-Height Ratio is ${ratio} (${zone}). I'd like to book an Omron HBF-375 scan for my exact visceral fat level.`
      );
      document.getElementById("calc-vf-result").classList.add("show");
    });
  }

  const iwForm = document.getElementById("calc-iw-form");
  if (iwForm) {
    iwForm.addEventListener("submit", (e) => {
      e.preventDefault();
      const sex = document.getElementById("iw-sex").value;
      const height = +document.getElementById("iw-height").value;
      const inchesOver5ft = Math.max(0, height / 2.54 - 60);
      const base = (sex === "male" ? 50 : 45.5) + 2.3 * inchesOver5ft;
      const low = Math.round(base * 0.92);
      const high = Math.round(base * 1.08);
      const muscleTarget = sex === "male" ? "33% - 39%" : "25% - 31%";

      document.getElementById("res-iw-range").textContent = `${low} - ${high} kg`;
      document.getElementById("res-iw-muscle").textContent = muscleTarget;
      document.getElementById("iw-wa-btn").href = waLink(
        `Hi Coach, my healthy weight range is ${low}-${high} kg. I'd like to book a BCA session to check my lean muscle percentage.`
      );
      document.getElementById("calc-iw-result").classList.add("show");
    });
  }

  const slpForm = document.getElementById("calc-sleep-form");
  if (slpForm) {
    slpForm.addEventListener("submit", (e) => {
      e.preventDefault();
      let score = 0;
      slpForm.querySelectorAll("select").forEach((s) => (score += +s.value));
      let status = "Needs Reset";
      if (score >= 80) status = "Strong Foundation";
      else if (score >= 55) status = "Moderate — Room to Optimize";

      document.getElementById("res-slp-score").textContent = `${score} / 100`;
      document.getElementById("res-slp-status").textContent = status;
      document.getElementById("slp-wa-btn").href = waLink(
        `Hi Coach, my Vitality Dose Wellness & Sleep Score is ${score}/100 (${status}). Can we review my daily routine?`
      );
      document.getElementById("calc-sleep-result").classList.add("show");
    });
  }
});
