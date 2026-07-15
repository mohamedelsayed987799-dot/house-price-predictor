// predict.js

const API_BASE = ""; // نفس الأوريجن (السيرفر بيقدم الفرونت والـ API مع بعض)

function t(key) {
  return window.HPPI18n ? window.HPPI18n.t(key) : key;
}

function populateNumericSelect(selectId, max, suffixKey, defaultValue) {
  const select = document.getElementById(selectId);
  select.innerHTML = "";
  for (let i = 1; i <= max; i++) {
    const opt = document.createElement("option");
    opt.value = i;
    opt.textContent = suffixKey === "BHK" ? `${i} BHK` : `${i} ${t(suffixKey)}`;
    if (i === defaultValue) opt.selected = true;
    select.appendChild(opt);
  }
}

async function loadLocations() {
  const select = document.getElementById("location");
  const previousValue = select.value;
  try {
    const res = await fetch(`${API_BASE}/api/locations`);
    if (!res.ok) throw new Error("failed");
    const data = await res.json();
    // امسح كل الاختيارات ما عدا "اختر المنطقة..." الأول
    select.querySelectorAll("option:not(:first-child)").forEach((o) => o.remove());
    data.locations.forEach((loc) => {
      const opt = document.createElement("option");
      opt.value = loc;
      opt.textContent = loc;
      select.appendChild(opt);
    });
    if (previousValue) select.value = previousValue;
  } catch (err) {
    showError(t("predict.error_locations_failed"));
  }
}

function showError(msg) {
  const box = document.getElementById("error-box");
  box.textContent = msg;
  box.classList.add("is-visible");
}

function hideError() {
  const box = document.getElementById("error-box");
  box.classList.remove("is-visible");
}

function formatINR(value) {
  return new Intl.NumberFormat("en-IN").format(Math.round(value));
}

async function handleSubmit(e) {
  e.preventDefault();
  hideError();

  const submitBtn = document.getElementById("submit-btn");
  submitBtn.disabled = true;
  submitBtn.textContent = t("predict.submit_loading");

  const payload = {
    location: document.getElementById("location").value,
    total_sqft: parseFloat(document.getElementById("total_sqft").value),
    bhk: parseInt(document.getElementById("bhk").value, 10),
    bath: parseInt(document.getElementById("bath").value, 10),
  };

  if (!payload.location) {
    showError(t("predict.error_no_location"));
    submitBtn.disabled = false;
    submitBtn.textContent = t("predict.submit");
    return;
  }

  try {
    const res = await fetch(`${API_BASE}/api/predict`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload),
    });

    if (!res.ok) {
      const errData = await res.json().catch(() => ({}));
      throw new Error(errData.detail || t("predict.error_generic"));
    }

    const result = await res.json();
    renderResult(result);
  } catch (err) {
    showError(err.message || t("predict.error_generic"));
  } finally {
    submitBtn.disabled = false;
    submitBtn.textContent = t("predict.submit");
  }
}

function renderResult(result) {
  document.getElementById("result-empty").style.display = "none";
  const content = document.getElementById("result-content");
  content.style.display = "block";

  const priceEl = document.getElementById("result-price");
  priceEl.dataset.lakhs = result.predicted_price_lakhs;
  priceEl.textContent = `₹ ${result.predicted_price_lakhs} ${t("predict.unit_lakh")}`;
  document.getElementById("result-inr").textContent = `₹${formatINR(result.predicted_price_inr)}`;
  document.getElementById("result-persqft").textContent = `₹${formatINR(result.price_per_sqft)}`;
  document.getElementById("result-location").textContent = result.location_used;

  const pill = document.getElementById("result-pill");
  pill.textContent = result.location_used === "Other" ? t("predict.result.pill_other") : t("predict.result.pill_default");
  pill.dataset.state = result.location_used === "Other" ? "other" : "default";
}

function refreshDynamicText() {
  // بيتنادى بعد تبديل اللغة عشان يحدّث أي نص اتحط ديناميكيًا بالجافاسكريبت (مش عن طريق data-i18n)
  populateNumericSelect("bhk", 10, "BHK", parseInt(document.getElementById("bhk").value, 10) || 2);
  populateNumericSelect("bath", 10, "predict.bath_suffix", parseInt(document.getElementById("bath").value, 10) || 2);

  const submitBtn = document.getElementById("submit-btn");
  if (!submitBtn.disabled) submitBtn.textContent = t("predict.submit");

  const pill = document.getElementById("result-pill");
  if (pill && pill.dataset.state) {
    pill.textContent = pill.dataset.state === "other" ? t("predict.result.pill_other") : t("predict.result.pill_default");
  }

  const priceEl = document.getElementById("result-price");
  if (priceEl && priceEl.dataset.lakhs) {
    priceEl.textContent = `₹ ${priceEl.dataset.lakhs} ${t("predict.unit_lakh")}`;
  }
}

document.addEventListener("DOMContentLoaded", () => {
  populateNumericSelect("bhk", 10, "BHK", 2);
  populateNumericSelect("bath", 10, "predict.bath_suffix", 2);
  loadLocations();
  document.getElementById("predict-form").addEventListener("submit", handleSubmit);

  const langBtn = document.getElementById("lang-toggle-btn");
  if (langBtn) langBtn.addEventListener("click", () => setTimeout(refreshDynamicText, 0));
});
