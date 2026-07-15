// i18n.js
// نظام ترجمة بسيط: بيدور على أي عنصر فيه data-i18n ويستبدل النص بناءً على اللغة الحالية.
// اللغة بتتخزن في localStorage وبتتطبق فورًا عند تحميل الصفحة (قبل ما المحتوى يتعرض) لتجنب الوميض.

const HPP_TRANSLATIONS = {
  ar: {
    "nav.home": "الرئيسية",
    "nav.predict": "قدّر السعر",
    "nav.about": "عن المشروع",
    "nav.cta": "ابدأ التقدير",

    "footer.tagline": "أداة تعليمية لتقدير أسعار الشقق في بنغالورو باستخدام Machine Learning، مبنية على بيانات سوق حقيقية.",
    "footer.links_title": "روابط سريعة",
    "footer.data_title": "عن الداتا",
    "footer.data_count": "13,320 عملية بيع",
    "footer.data_locations": "240+ منطقة",
    "footer.bottom": "© 2026 House Price Predictor — أداة تقديرية تعليمية، مش بديل عن تقييم عقاري رسمي.",

    "home.eyebrow": "⚡ تقدير أسعار مبني على بيانات حقيقية",
    "home.h1": "توقع سعر شقتك في بنغالورو خلال ثواني",
    "home.sub": "موديل Machine Learning اتدرب على أكتر من 13 ألف عملية بيع فعلية في بنغالورو، بيدّيك تقدير فوري للسعر بناءً على المساحة وعدد الغرف والحمامات والمنطقة.",
    "home.btn_primary": "ابدأ التقدير ↗",
    "home.btn_ghost": "إزاي الموديل بيشتغل؟",
    "home.why.eyebrow": "ليه تستخدمه",
    "home.why.h2": "تقدير دقيق، مش تخمين",
    "home.why.sub": "أداة بسيطة مبنية على بيانات سوق حقيقية بدل الاعتماد على حدس أو مقارنات عشوائية.",
    "home.feat1.title": "مبني على بيانات حقيقية",
    "home.feat1.desc": "الموديل اتدرب على أكتر من 13,320 عملية بيع فعلية عبر أكتر من 240 منطقة في بنغالورو.",
    "home.feat2.title": "نتيجة فورية",
    "home.feat2.desc": "دخّل تفاصيل الشقة واستنى تقدير السعر خلال ثواني، من غير تسجيل أو خطوات معقدة.",
    "home.feat3.title": "شفاف وواضح",
    "home.feat3.desc": "الموديل والمنهجية موضحين بالكامل في صفحة \"عن المشروع\"، من غير أرقام مبالغ فيها.",
    "home.how.eyebrow": "إزاي تستخدمه",
    "home.how.h2": "ثلاث خطوات بسيطة",
    "home.step1.title": "دخّل التفاصيل",
    "home.step1.desc": "المساحة، عدد الغرف، الحمامات، والمنطقة.",
    "home.step2.title": "الموديل بيحسب",
    "home.step2.desc": "Linear Regression بيقارن بيانات المنطقة والمساحة.",
    "home.step3.title": "تاخد التقدير",
    "home.step3.desc": "السعر الكامل + السعر لكل قدم مربع فورًا.",
    "home.cta.h2": "جاهز تعرف سعر شقتك؟",
    "home.cta.p": "دخّل تفاصيل الشقة وهات تقدير السعر خلال ثواني، مجانًا وبدون تسجيل.",
    "home.cta.btn": "قدّر سعر شقتي",

    "predict.title": "🏠 تفاصيل الشقة",
    "predict.field.sqft": "المساحة الإجمالية (قدم²)",
    "predict.field.location": "المنطقة",
    "predict.field.location_default": "اختر المنطقة...",
    "predict.field.bhk": "عدد الغرف (BHK)",
    "predict.field.bath": "عدد الحمامات",
    "predict.submit": "احسب السعر المتوقع ↗",
    "predict.submit_loading": "بيتم الحساب...",
    "predict.result.empty": "دخّل تفاصيل الشقة وهيظهر التقدير هنا.",
    "predict.result.eyebrow": "السعر المتوقع",
    "predict.result.pill_default": "مبني على بيانات سوق تاريخية",
    "predict.result.pill_other": "منطقة غير مصنّفة — تم استخدام تصنيف عام",
    "predict.result.stat_full": "السعر الكامل",
    "predict.result.stat_persqft": "السعر / قدم²",
    "predict.result.stat_location": "المنطقة",
    "predict.disclaimer": "التقدير مبني على موديل Linear Regression مدرب على بيانات تاريخية، وممكن يختلف عن سعر السوق الفعلي. استخدمه كنقطة بداية للتفاوض مش كتقييم رسمي.",
    "predict.error_no_location": "من فضلك اختر المنطقة.",
    "predict.error_generic": "حصل خطأ غير متوقع، حاول تاني.",
    "predict.error_locations_failed": "تعذر تحميل قائمة المناطق. تأكد إن السيرفر شغال.",
    "predict.unit_lakh": "لاخ",
    "predict.bath_suffix": "حمام",

    "about.eyebrow": "بنية النظام",
    "about.h2": "عن المشروع",
    "about.sub": "أداة تقدير أسعار عقارات مبنية على موديل Machine Learning بسيط وواضح، من غير أي تعقيد أو مبالغة.",
    "about.strategy.title": "منهجية الموديل",
    "about.strategy.p": "الموديل عبارة عن Linear Regression اتدرب على بيانات بيع شقق حقيقية في بنغالورو. كل منطقة (Location) بيتم تمثيلها كعمود منفصل عن طريق One-Hot Encoding، وبالتالي الموديل بيتعلم \"إضافة\" أو \"خصم\" سعري خاص بكل منطقة، فوق تأثير المساحة وعدد الحمامات والغرف.",
    "about.tag1": "📐 Linear Regression",
    "about.tag2": "📍 240+ منطقة",
    "about.tag3": "🗂️ 13,320 عملية بيع",
    "about.tech.eyebrow": "Technology Stack",
    "about.tech.h2": "الأدوات المستخدمة فعليًا",
    "about.pipeline.eyebrow": "Pipeline Flow",
    "about.pipeline.h2": "من البيانات للموقع",
    "about.pipeline.step1": "الداتا سيت",
    "about.pipeline.step2": "تنظيف البيانات",
    "about.pipeline.step3": "تدريب الموديل",
    "about.pipeline.step4": "API",
    "about.pipeline.step5": "الموقع",
    "about.dev.title": "صاحب المشروع",
    "about.dev.name": "محمد السيد عبدالعالي",
    "about.dev.bio": "طالب في الكلية التكنولوجية بالفيوم، قسم تكنولوجيا المعلومات، تخصص هندسة البرمجيات (Software).",
    "about.warning": "⚠️ التقدير ده مبني بالكامل على بيانات تاريخية وموديل إحصائي بسيط، وبالتالي مش بيعكس عوامل زي حالة العقار الفعلية أو الطابق أو تغيرات السوق الحديثة. استخدمه كنقطة بداية للمقارنة، مش كتقييم عقاري نهائي أو رسمي.",
  },

  en: {
    "nav.home": "Home",
    "nav.predict": "Estimate",
    "nav.about": "About",
    "nav.cta": "Start Estimating",

    "footer.tagline": "An educational tool for estimating Bengaluru apartment prices using Machine Learning, built on real market data.",
    "footer.links_title": "Quick Links",
    "footer.data_title": "About the Data",
    "footer.data_count": "13,320 sale records",
    "footer.data_locations": "240+ locations",
    "footer.bottom": "© 2026 House Price Predictor — an educational estimation tool, not a substitute for an official property valuation.",

    "home.eyebrow": "⚡ Price estimates built on real data",
    "home.h1": "Predict your Bengaluru apartment's price in seconds",
    "home.sub": "A Machine Learning model trained on over 13,000 real Bengaluru sale records, giving you an instant price estimate based on area, rooms, bathrooms and location.",
    "home.btn_primary": "Start Estimating ↗",
    "home.btn_ghost": "How does the model work?",
    "home.why.eyebrow": "Why use it",
    "home.why.h2": "Real estimates, not guesswork",
    "home.why.sub": "A simple tool built on real market data instead of intuition or random comparisons.",
    "home.feat1.title": "Built on real data",
    "home.feat1.desc": "The model was trained on 13,320 real sale records across 240+ locations in Bengaluru.",
    "home.feat2.title": "Instant results",
    "home.feat2.desc": "Enter the apartment details and get a price estimate in seconds — no sign-up, no hassle.",
    "home.feat3.title": "Transparent",
    "home.feat3.desc": "The model and methodology are fully explained on the About page, with no inflated numbers.",
    "home.how.eyebrow": "How it works",
    "home.how.h2": "Three simple steps",
    "home.step1.title": "Enter the details",
    "home.step1.desc": "Area, number of rooms, bathrooms, and location.",
    "home.step2.title": "The model calculates",
    "home.step2.desc": "A Linear Regression model compares location and area data.",
    "home.step3.title": "Get your estimate",
    "home.step3.desc": "Full price plus price per square foot, instantly.",
    "home.cta.h2": "Ready to value your apartment?",
    "home.cta.p": "Enter the apartment details and get a price estimate in seconds, free and with no sign-up.",
    "home.cta.btn": "Estimate my apartment",

    "predict.title": "🏠 Property Details",
    "predict.field.sqft": "Total Square Feet",
    "predict.field.location": "Location",
    "predict.field.location_default": "Select a location...",
    "predict.field.bhk": "Bedrooms (BHK)",
    "predict.field.bath": "Bathrooms",
    "predict.submit": "Predict Price ↗",
    "predict.submit_loading": "Calculating...",
    "predict.result.empty": "Enter the apartment details and the estimate will appear here.",
    "predict.result.eyebrow": "Estimated Price",
    "predict.result.pill_default": "Based on historical market data",
    "predict.result.pill_other": "Unrecognized location — using a general category",
    "predict.result.stat_full": "Total Price",
    "predict.result.stat_persqft": "Price / sqft",
    "predict.result.stat_location": "Location",
    "predict.disclaimer": "This estimate is based on a Linear Regression model trained on historical data, and may differ from the actual market price. Use it as a starting point for negotiation, not an official valuation.",
    "predict.error_no_location": "Please select a location.",
    "predict.error_generic": "Something went wrong, please try again.",
    "predict.error_locations_failed": "Couldn't load the location list. Make sure the server is running.",
    "predict.unit_lakh": "Lakh",
    "predict.bath_suffix": "Bathroom",

    "about.eyebrow": "System Architecture",
    "about.h2": "About the Project",
    "about.sub": "A property price estimation tool built on a simple, transparent Machine Learning model — no unnecessary complexity or hype.",
    "about.strategy.title": "Model Methodology",
    "about.strategy.p": "The model is a Linear Regression trained on real Bengaluru apartment sale data. Each location is represented as its own column via One-Hot Encoding, so the model learns a price adjustment specific to each location, on top of the effect of area, bathrooms, and bedrooms.",
    "about.tag1": "📐 Linear Regression",
    "about.tag2": "📍 240+ locations",
    "about.tag3": "🗂️ 13,320 sale records",
    "about.tech.eyebrow": "Technology Stack",
    "about.tech.h2": "The tools actually used",
    "about.pipeline.eyebrow": "Pipeline Flow",
    "about.pipeline.h2": "From data to website",
    "about.pipeline.step1": "Dataset",
    "about.pipeline.step2": "Cleaning",
    "about.pipeline.step3": "Training",
    "about.pipeline.step4": "API",
    "about.pipeline.step5": "Website",
    "about.dev.title": "Project Owner",
    "about.dev.name": "Mohamed Elsayed Abdelali",
    "about.dev.bio": "Student at the Technological College in Fayoum, Department of Information Technology, specializing in Software Engineering.",
    "about.warning": "⚠️ This estimate is based entirely on historical data and a simple statistical model, so it doesn't reflect factors like the property's actual condition, floor, or recent market shifts. Use it as a starting point for comparison, not a final or official property valuation.",
  },
};

(function () {
  function getStoredLang() {
    try {
      return localStorage.getItem("hpp-lang");
    } catch (e) {
      return null;
    }
  }

  function setStoredLang(lang) {
    try {
      localStorage.setItem("hpp-lang", lang);
    } catch (e) {}
  }

  function applyLanguage(lang) {
    const dict = HPP_TRANSLATIONS[lang] || HPP_TRANSLATIONS.ar;
    document.documentElement.lang = lang;
    document.documentElement.dir = lang === "ar" ? "rtl" : "ltr";

    document.querySelectorAll("[data-i18n]").forEach((el) => {
      const key = el.getAttribute("data-i18n");
      if (dict[key] !== undefined) el.textContent = dict[key];
    });

    document.querySelectorAll("[data-i18n-placeholder]").forEach((el) => {
      const key = el.getAttribute("data-i18n-placeholder");
      if (dict[key] !== undefined) el.setAttribute("placeholder", dict[key]);
    });

    const langBtn = document.getElementById("lang-toggle-btn");
    if (langBtn) langBtn.textContent = lang === "ar" ? "EN" : "AR";
  }

  // بيتنفذ بدري قبل عرض الصفحة عشان نحدد dir/lang الصح من الأول
  const initialLang = getStoredLang() || "ar";
  document.documentElement.lang = initialLang;
  document.documentElement.dir = initialLang === "ar" ? "rtl" : "ltr";

  window.HPPI18n = {
    t: function (key) {
      const lang = window.HPPI18n.current();
      const dict = HPP_TRANSLATIONS[lang] || HPP_TRANSLATIONS.ar;
      return dict[key] !== undefined ? dict[key] : key;
    },
    current: function () {
      return document.documentElement.lang === "en" ? "en" : "ar";
    },
    setLang: function (lang) {
      setStoredLang(lang);
      applyLanguage(lang);
    },
    toggle: function () {
      const next = window.HPPI18n.current() === "ar" ? "en" : "ar";
      window.HPPI18n.setLang(next);
    },
  };

  document.addEventListener("DOMContentLoaded", () => {
    applyLanguage(initialLang);
    const btn = document.getElementById("lang-toggle-btn");
    if (btn) btn.addEventListener("click", window.HPPI18n.toggle);
  });
})();
