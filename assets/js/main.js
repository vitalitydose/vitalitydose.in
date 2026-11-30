// Vitality Dose — site behaviour: lead capture (WhatsApp), calculator, nav, reveal.
document.documentElement.classList.add('js');

/* ------------------------------------------------------------------
   CONTACT SETTINGS — edit only this block.
   whatsapp: country code + number, digits only. Example: '919876543210'
   phone:    optional, same format (shows a "Call" line in the booking section)
   instagram: optional handle without @ (shows an Instagram line)
------------------------------------------------------------------- */
const VD_CONTACT = {
  whatsapp: '917019890619',
  phone: '917019890619',
  instagram: 'vitalitydose.in'
};

/* ------------------------------------------------------------------
   CLIENT REVIEWS — paste real Google Business Profile reviews here.
   The "Client reviews" section stays hidden until this list has entries.
   Format: { name: 'Reviewer name as shown on Google', rating: 5, text: 'Review text', when: '2 months ago' }
   googleReviewsUrl: the link to your Google reviews page (shows "Read all reviews on Google").
------------------------------------------------------------------- */
const VD_REVIEWS = [];
const VD_GOOGLE_REVIEWS_URL = '';

document.addEventListener('DOMContentLoaded', () => {
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => Array.from(r.querySelectorAll(s));

  const waReady = /^\d{10,15}$/.test(VD_CONTACT.whatsapp);
  if (!waReady) console.warn('Vitality Dose: set VD_CONTACT.whatsapp in /assets/js/main.js so lead buttons reach you.');

  const waUrl = (msg) => `https://wa.me/${VD_CONTACT.whatsapp}?text=${encodeURIComponent(msg)}`;

  /* ---------- Contact wiring ---------- */
  $$('[data-wa]').forEach((el) => {
    if (waReady) {
      el.href = waUrl(el.dataset.waMsg || 'Hi Vitality Dose, I would like to know more.');
      el.target = '_blank';
      el.rel = 'noopener';
    } else {
      el.href = '/#book'; // falls back to the on-page booking form until a number is set
    }
  });
  if (/^\d{10,15}$/.test(VD_CONTACT.phone)) {
    const a = $('[data-tel]'); const w = $('[data-tel-wrap]');
    if (a && w) { a.href = `tel:+${VD_CONTACT.phone}`; a.textContent = `+${VD_CONTACT.phone}`; w.hidden = false; }
  }
  if (VD_CONTACT.instagram) {
    const a = $('[data-ig]'); const w = $('[data-ig-wrap]');
    if (a && w) { a.href = `https://instagram.com/${VD_CONTACT.instagram}`; a.textContent = `@${VD_CONTACT.instagram}`; w.hidden = false; }
  }

  /* ---------- Client reviews ---------- */
  const revSection = $('#reviews');
  if (revSection && VD_REVIEWS.length) {
    const esc = (t) => String(t).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
    $('#reviews-grid').innerHTML = VD_REVIEWS.map((r) => {
      const stars = '★'.repeat(Math.max(1, Math.min(5, r.rating || 5)));
      return `<figure class="review-card reveal"><div class="stars" aria-label="${r.rating || 5} out of 5 stars">${stars}</div>` +
        `<blockquote>${esc(r.text)}</blockquote><figcaption><strong>${esc(r.name)}</strong>${r.when ? ' · ' + esc(r.when) : ''} · Google review</figcaption></figure>`;
    }).join('');
    revSection.hidden = false;
    const rl = $('[data-reviews-link]'); if (rl) rl.hidden = false;
    if (VD_GOOGLE_REVIEWS_URL) { const m = $('#reviews-more'); m.hidden = false; $('a', m).href = VD_GOOGLE_REVIEWS_URL; }
  }

  /* ---------- Mobile nav ---------- */
  const toggle = $('.nav-toggle'); const links = $('#nav-links');
  if (toggle && links) {
    const setOpen = (open) => {
      links.classList.toggle('open', open);
      toggle.setAttribute('aria-expanded', String(open));
      toggle.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
      toggle.innerHTML = open ? '&times;' : '&#9776;';
    };
    toggle.addEventListener('click', () => setOpen(!links.classList.contains('open')));
    links.addEventListener('click', (e) => { if (e.target.closest('a')) setOpen(false); });
    document.addEventListener('keydown', (e) => { if (e.key === 'Escape') setOpen(false); });
  }

  /* ---------- Scroll reveal + hero bars ---------- */
  const io = 'IntersectionObserver' in window ? new IntersectionObserver((entries) => {
    entries.forEach((en) => { if (en.isIntersecting) { en.target.classList.add('in'); io.unobserve(en.target); } });
  }, { threshold: 0.15 }) : null;
  $$('.reveal, .report-card').forEach((el) => (io ? io.observe(el) : el.classList.add('in')));

  /* ---------- Lead form -> WhatsApp ---------- */
  const form = $('#lead-form');
  let calcSnapshot = null;
  if (form) {
    const status = $('#lead-status');
    const setStatus = (t, cls) => { status.textContent = t; status.className = 'form-status ' + (cls || ''); };
    form.addEventListener('submit', (e) => {
      e.preventDefault();
      const name = $('#lead-name').value.trim();
      const phone = $('#lead-phone').value.replace(/\D/g, '').replace(/^(91|0)(?=\d{10}$)/, '');
      if (name.length < 2) { setStatus('Please enter your name.', 'err'); $('#lead-name').focus(); return; }
      if (!/^[6-9]\d{9}$/.test(phone)) { setStatus('Please enter a valid 10-digit mobile number.', 'err'); $('#lead-phone').focus(); return; }
      let msg = `Hi Vitality Dose, I'm ${name} (WhatsApp: ${phone}). I'd like to book a Body Composition Analysis.\nGoal: ${$('#lead-goal').value}\nNearest centre: ${$('#lead-centre').value}`;
      if (calcSnapshot) msg += `\nMy estimator results: ${calcSnapshot}`;
      if (!waReady) { setStatus('Booking line is being set up. Please try again shortly.', 'err'); return; }
      setStatus('Opening WhatsApp… tap Send to complete your booking request.', 'ok');
      window.open(waUrl(msg), '_blank', 'noopener');
    });
  }

  /* ---------- Calculator ---------- */
  const bcaForm = $('#bca-calculator-form');
  if (!bcaForm) return;

  const goalLabels = { 'fat-loss': 'Healthy fat loss', 'maintenance': 'Vitality & weight maintenance', 'muscle-gain': 'Lean muscle gain' };

  const calculateMetrics = () => {
    const gender = $('#calc-gender').value;
    const age = parseFloat($('#calc-age').value) || 28;
    const heightCm = parseFloat($('#calc-height').value) || 170;
    const weightKg = parseFloat($('#calc-weight').value) || 70;
    const activity = parseFloat($('#calc-activity').value) || 1.375;
    const goal = $('#calc-goal').value;

    // 1. BMI
    const heightM = heightCm / 100;
    const bmi = weightKg / (heightM * heightM);
    let bmiCategory = 'Optimal Range';
    if (bmi < 18.5) bmiCategory = 'Underweight';
    else if (bmi >= 23 && bmi < 25) bmiCategory = 'Overweight (Asian Standard)';
    else if (bmi >= 25) bmiCategory = 'Elevated Weight';

    // 2. Estimated body fat % (Deurenberg adult equation, screening only)
    const genderFactor = gender === 'male' ? 1 : 0;
    const bodyFat = Math.max(6, Math.min(55, (1.20 * bmi) + (0.23 * age) - (10.8 * genderFactor) - 5.4));

    // 3. BMR (Mifflin-St Jeor)
    const bmrBase = (10 * weightKg) + (6.25 * heightCm) - (5 * age);
    const bmr = gender === 'male' ? bmrBase + 5 : bmrBase - 161;

    // 4. TDEE & target calories (with a safety floor so the estimate never suggests very low intake)
    const tdee = bmr * activity;
    let targetCalories = tdee;
    if (goal === 'fat-loss') targetCalories = tdee - 400;
    else if (goal === 'muscle-gain') targetCalories = tdee + 300;
    const floor = gender === 'male' ? 1500 : 1200;
    targetCalories = Math.max(floor, targetCalories);

    // 5. Protein & hydration
    let proteinFactor = 1.2;
    if (goal === 'fat-loss') proteinFactor = 1.5;
    else if (goal === 'muscle-gain') proteinFactor = 1.8;
    const dailyProtein = Math.round(weightKg * proteinFactor);
    const dailyWaterLiters = (weightKg * 0.035).toFixed(1);

    const out = {
      bmi: `${bmi.toFixed(1)} (${bmiCategory})`,
      bf: `${bodyFat.toFixed(1)}%`,
      kcal: `${Math.round(targetCalories)} kcal`,
      protein: `${dailyProtein} g / day`,
      water: `${dailyWaterLiters} Liters`,
      bmr: `${Math.round(bmr)} kcal`
    };
    $('#res-bmi').textContent = out.bmi;
    $('#res-bodyfat').textContent = out.bf;
    $('#res-calories').textContent = out.kcal;
    $('#res-protein').textContent = out.protein;
    $('#res-water').textContent = out.water;
    $('#res-bmr').textContent = out.bmr;

    // Hot lead touchpoint: hand the visitor's own numbers to the coach
    calcSnapshot = `${gender}, ${Math.round(age)}y, ${heightCm}cm, ${weightKg}kg | goal: ${goalLabels[goal]} | BMI ${bmi.toFixed(1)}, est. fat ${out.bf}, ${out.kcal}, protein ${out.protein}, water ${out.water}`;
    const calcWa = $('#calc-wa');
    if (calcWa && waReady) {
      calcWa.href = waUrl(`Hi Vitality Dose, I used your online estimator and would like help with my plan.\n${calcSnapshot}`);
      calcWa.target = '_blank'; calcWa.rel = 'noopener';
    }

    // Keep the booking form's goal in step with the calculator
    const leadGoal = $('#lead-goal');
    if (leadGoal) {
      const map = { 'fat-loss': 'Healthy fat loss', 'maintenance': 'Vitality & weight maintenance', 'muscle-gain': 'Lean muscle gain' };
      leadGoal.value = map[goal];
    }
  };

  bcaForm.addEventListener('input', calculateMetrics);
  bcaForm.addEventListener('submit', (e) => { e.preventDefault(); calculateMetrics(); });
  calculateMetrics();
});
