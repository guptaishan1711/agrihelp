/* ============================================
   AGRI ADVISORY - MAIN JAVASCRIPT FILE
   Handles: Language toggle, Nav, Weather,
            Crop recommendation, Filters
   ============================================ */

/* -----------------------------------------------
   1. LANGUAGE SYSTEM
   All text is stored in two objects (en / hi).
   When user clicks the language button, we swap
   the data-key attributes with new text.
----------------------------------------------- */

const translations = {
  en: {
    // Navbar
    "nav-home":       "Home",
    "nav-crop":       "Crop Advice",
    "nav-pest":       "Pest & Disease",
    "nav-schemes":    "Govt. Schemes",
    "nav-contact":    "Contact",
    "lang-btn":       "हिंदी",

    // Hero
    "hero-title":     "🌾 KisanMitra – Your Digital Farming Guide",
    "hero-sub":       "Get crop recommendations, weather updates, pest control tips, and government schemes — all in one place.",
    "btn-get-advice": "Get Crop Advice",
    "btn-learn-more": "Learn More",

    // Features
    "feat-crop":      "Crop Advice",
    "feat-weather":   "Weather",
    "feat-pest":      "Pest Control",
    "feat-schemes":   "Govt. Schemes",
    "feat-market":    "Market Prices",
    "feat-contact":   "Ask Expert",

    // Weather
    "weather-label":  "Current Weather",
    "weather-feel":   "Feels like farming weather!",

    // Crop page
    "crop-title":     "Crop Recommendation",
    "crop-sub":       "Fill in your field details and get the best crop suggestion",
    "label-state":    "Select State",
    "label-soil":     "Soil Type",
    "label-season":   "Season",
    "label-rainfall": "Annual Rainfall (mm)",
    "label-temp":     "Average Temperature (°C)",
    "label-area":     "Field Area (acres)",
    "btn-recommend":  "Get Recommendation",
    "result-title":   "Recommended Crops for Your Field:",

    // Pest page
    "pest-title":     "Pest & Disease Guide",
    "pest-sub":       "Identify common pests and diseases and learn how to control them",
    "filter-all":     "All",
    "filter-wheat":   "Wheat",
    "filter-rice":    "Rice",
    "filter-cotton":  "Cotton",

    // Schemes page
    "schemes-title":  "Government Schemes for Farmers",
    "schemes-sub":    "Explore central and state government schemes you can benefit from",

    // Contact page
    "contact-title":  "Contact & Ask an Expert",
    "contact-sub":    "Have a question? Our agricultural experts are here to help.",
    "label-name":     "Your Name",
    "label-phone":    "Phone Number",
    "label-email":    "Email Address",
    "label-topic":    "Topic",
    "label-message":  "Your Question / Message",
    "btn-send":       "Send Message",

    // Footer
    "footer-about":   "KisanMitra helps Indian farmers with modern agricultural advice, government scheme info, and expert guidance.",
    "footer-links":   "Quick Links",
    "footer-contact": "Contact Info",

    // Misc
    "severity-high":   "High Risk",
    "severity-medium": "Medium Risk",
    "severity-low":    "Low Risk",
  },

  hi: {
    // Navbar
    "nav-home":       "होम",
    "nav-crop":       "फसल सलाह",
    "nav-pest":       "कीट और रोग",
    "nav-schemes":    "सरकारी योजनाएं",
    "nav-contact":    "संपर्क",
    "lang-btn":       "English",

    // Hero
    "hero-title":     "🌾 किसान मित्र – आपका डिजिटल खेती सहायक",
    "hero-sub":       "फसल सुझाव, मौसम अपडेट, कीट नियंत्रण और सरकारी योजनाएं — सब एक जगह।",
    "btn-get-advice": "फसल सलाह लें",
    "btn-learn-more": "और जानें",

    // Features
    "feat-crop":      "फसल सलाह",
    "feat-weather":   "मौसम",
    "feat-pest":      "कीट नियंत्रण",
    "feat-schemes":   "सरकारी योजनाएं",
    "feat-market":    "बाजार भाव",
    "feat-contact":   "विशेषज्ञ से पूछें",

    // Weather
    "weather-label":  "वर्तमान मौसम",
    "weather-feel":   "खेती के लिए अच्छा मौसम!",

    // Crop page
    "crop-title":     "फसल सिफारिश",
    "crop-sub":       "अपने खेत की जानकारी भरें और सबसे अच्छी फसल सुझाव पाएं",
    "label-state":    "राज्य चुनें",
    "label-soil":     "मिट्टी का प्रकार",
    "label-season":   "मौसम",
    "label-rainfall": "वार्षिक वर्षा (मिमी)",
    "label-temp":     "औसत तापमान (°C)",
    "label-area":     "खेत का क्षेत्रफल (एकड़)",
    "btn-recommend":  "सिफारिश पाएं",
    "result-title":   "आपके खेत के लिए अनुशंसित फसलें:",

    // Pest page
    "pest-title":     "कीट और रोग मार्गदर्शिका",
    "pest-sub":       "सामान्य कीटों और रोगों को पहचानें और नियंत्रण के उपाय जानें",
    "filter-all":     "सभी",
    "filter-wheat":   "गेहूं",
    "filter-rice":    "धान",
    "filter-cotton":  "कपास",

    // Schemes page
    "schemes-title":  "किसानों के लिए सरकारी योजनाएं",
    "schemes-sub":    "केंद्र और राज्य सरकार की योजनाएं जिनसे आप लाभ उठा सकते हैं",

    // Contact page
    "contact-title":  "संपर्क करें और विशेषज्ञ से पूछें",
    "contact-sub":    "कोई सवाल है? हमारे कृषि विशेषज्ञ आपकी मदद के लिए तैयार हैं।",
    "label-name":     "आपका नाम",
    "label-phone":    "फोन नंबर",
    "label-email":    "ईमेल पता",
    "label-topic":    "विषय",
    "label-message":  "आपका प्रश्न / संदेश",
    "btn-send":       "संदेश भेजें",

    // Footer
    "footer-about":   "किसान मित्र भारतीय किसानों को आधुनिक कृषि सलाह, सरकारी योजनाओं और विशेषज्ञ मार्गदर्शन के साथ मदद करता है।",
    "footer-links":   "त्वरित लिंक",
    "footer-contact": "संपर्क जानकारी",

    // Misc
    "severity-high":   "उच्च जोखिम",
    "severity-medium": "मध्यम जोखिम",
    "severity-low":    "कम जोखिम",
  }
};

// Current active language (starts with English)
let currentLang = 'en';

/* Apply all translations to the page */
function applyLanguage(lang) {
  currentLang = lang;
  const t = translations[lang];

  // Find every element with a data-key attribute and update its text
  document.querySelectorAll('[data-key]').forEach(el => {
    const key = el.getAttribute('data-key');
    if (t[key]) {
      // For inputs, update placeholder; for others, update text
      if (el.tagName === 'INPUT' || el.tagName === 'TEXTAREA') {
        el.placeholder = t[key];
      } else {
        el.textContent = t[key];
      }
    }
  });

  // Save preference to localStorage so it persists across pages
  localStorage.setItem('agri-lang', lang);
}

/* Toggle between Hindi and English */
function toggleLanguage() {
  applyLanguage(currentLang === 'en' ? 'hi' : 'en');
}

/* -----------------------------------------------
   2. MOBILE NAVIGATION (Hamburger Menu)
----------------------------------------------- */
function toggleNav() {
  const navLinks = document.querySelector('.nav-links');
  if (navLinks) navLinks.classList.toggle('open');
}

/* -----------------------------------------------
   3. SCROLL TO TOP BUTTON
----------------------------------------------- */
window.addEventListener('scroll', () => {
  const btn = document.getElementById('scrollTop');
  if (btn) {
    btn.style.display = window.scrollY > 300 ? 'block' : 'none';
  }
});

function scrollToTop() {
  window.scrollTo({ top: 0, behavior: 'smooth' });
}

/* -----------------------------------------------
   4. WEATHER WIDGET
   In a real project, you'd fetch from OpenWeatherMap API.
   For now, we simulate with sample data.
----------------------------------------------- */
function loadWeather() {
  const weatherBox = document.getElementById('weather-box');
  if (!weatherBox) return; // Not on home page, skip

  // Simulated weather data — replace with real API call later
  const sampleWeather = {
    city: "Delhi",
    temp: 32,
    condition: "Partly Cloudy ⛅",
    humidity: 65,
    wind: 14
  };

  document.getElementById('w-city').textContent  = sampleWeather.city;
  document.getElementById('w-temp').textContent  = sampleWeather.temp + "°C";
  document.getElementById('w-cond').textContent  = sampleWeather.condition;
  document.getElementById('w-hum').textContent   = "Humidity: " + sampleWeather.humidity + "%";
  document.getElementById('w-wind').textContent  = "Wind: " + sampleWeather.wind + " km/h";
}

/* -----------------------------------------------
   5. CROP RECOMMENDATION LOGIC
   Based on soil + season + rainfall + temperature,
   we suggest the best crops. This is rule-based
   (no AI). In a real project, you'd use PHP + MySQL.
----------------------------------------------- */
const cropData = [
  // { soil, season, minRain, maxRain, minTemp, maxTemp, crops[] }
  { soil: "clay",   season: "kharif", minRain: 700,  maxRain: 2000, minTemp: 24, maxTemp: 40, crops: ["Rice (Paddy)", "Sugarcane", "Cotton", "Jute"] },
  { soil: "loamy",  season: "kharif", minRain: 500,  maxRain: 1500, minTemp: 22, maxTemp: 38, crops: ["Maize", "Groundnut", "Soybean", "Bajra"] },
  { soil: "sandy",  season: "kharif", minRain: 300,  maxRain: 700,  minTemp: 25, maxTemp: 42, crops: ["Bajra (Pearl Millet)", "Moong Dal", "Sesame"] },
  { soil: "black",  season: "kharif", minRain: 500,  maxRain: 1200, minTemp: 22, maxTemp: 38, crops: ["Cotton", "Soybean", "Sorghum (Jowar)"] },
  { soil: "red",    season: "kharif", minRain: 600,  maxRain: 1200, minTemp: 22, maxTemp: 35, crops: ["Groundnut", "Finger Millet (Ragi)", "Maize"] },
  { soil: "clay",   season: "rabi",   minRain: 200,  maxRain: 500,  minTemp: 10, maxTemp: 25, crops: ["Wheat", "Mustard", "Chickpea (Gram)"] },
  { soil: "loamy",  season: "rabi",   minRain: 150,  maxRain: 400,  minTemp: 10, maxTemp: 22, crops: ["Wheat", "Barley", "Peas", "Lentils (Masoor)"] },
  { soil: "sandy",  season: "rabi",   minRain: 100,  maxRain: 300,  minTemp: 12, maxTemp: 24, crops: ["Mustard", "Barley", "Chickpea"] },
  { soil: "black",  season: "rabi",   minRain: 150,  maxRain: 400,  minTemp: 10, maxTemp: 22, crops: ["Wheat", "Mustard", "Chickpea", "Linseed"] },
  { soil: "loamy",  season: "zaid",   minRain: 100,  maxRain: 400,  minTemp: 25, maxTemp: 42, crops: ["Watermelon", "Muskmelon", "Cucumber", "Bitter Gourd"] },
  { soil: "sandy",  season: "zaid",   minRain: 100,  maxRain: 300,  minTemp: 28, maxTemp: 42, crops: ["Watermelon", "Moong Dal", "Cucumber"] },
];

function getCropRecommendation() {
  // Read values from the form
  const soil     = document.getElementById('soil').value;
  const season   = document.getElementById('season').value;
  const rainfall = parseInt(document.getElementById('rainfall').value);
  const temp     = parseInt(document.getElementById('temperature').value);

  // Validate inputs
  if (!soil || !season || isNaN(rainfall) || isNaN(temp)) {
    alert("Please fill in all fields!");
    return;
  }

  // Find matching crop rules
  const matches = cropData.filter(row =>
    row.soil === soil &&
    row.season === season &&
    rainfall >= row.minRain && rainfall <= row.maxRain &&
    temp >= row.minTemp && temp <= row.maxTemp
  );

  const resultBox = document.getElementById('crop-result');
  const cropList  = document.getElementById('crop-list');

  if (matches.length === 0) {
    resultBox.innerHTML = `
      <div class="alert alert-warning">
        ⚠️ No exact match found. Try adjusting soil type or season. 
        Common suggestions: Wheat (Rabi), Rice (Kharif).
      </div>`;
    resultBox.style.display = 'block';
    return;
  }

  // Collect all recommended crops (remove duplicates)
  const allCrops = [...new Set(matches.flatMap(m => m.crops))];

  cropList.innerHTML = allCrops.map(c => `<li>🌱 ${c}</li>`).join('');
  resultBox.style.display = 'block';

  // Scroll to result
  resultBox.scrollIntoView({ behavior: 'smooth', block: 'center' });
}

/* -----------------------------------------------
   6. PEST CARD FILTER
   Filter pest cards by crop type tab
----------------------------------------------- */
function filterPests(crop, tabEl) {
  // Update active tab style
  document.querySelectorAll('.filter-tab').forEach(t => t.classList.remove('active'));
  tabEl.classList.add('active');

  // Show/hide cards
  document.querySelectorAll('.pest-card').forEach(card => {
    const cardCrop = card.getAttribute('data-crop');
    if (crop === 'all' || cardCrop === crop) {
      card.style.display = 'block';
    } else {
      card.style.display = 'none';
    }
  });
}

/* -----------------------------------------------
   7. CONTACT FORM SUBMISSION
   In production this sends to PHP. Here we
   show a success message as a demo.
----------------------------------------------- */
function submitContactForm(event) {
  event.preventDefault(); // Stop page reload

  const name = document.getElementById('c-name').value.trim();
  if (!name) { alert("Please enter your name."); return; }

  // Show success alert
  const msg = document.getElementById('contact-success');
  if (msg) {
    msg.style.display = 'block';
    msg.scrollIntoView({ behavior: 'smooth' });
  }

  // Reset form
  event.target.reset();

  // Hide message after 5 seconds
  setTimeout(() => { if (msg) msg.style.display = 'none'; }, 5000);
}

/* -----------------------------------------------
   8. PAGE INITIALISATION
   Runs once when the page loads
----------------------------------------------- */
document.addEventListener('DOMContentLoaded', () => {
  // Restore saved language preference
  const savedLang = localStorage.getItem('agri-lang') || 'en';
  applyLanguage(savedLang);

  // Load weather on home page
  loadWeather();

  // Set active nav link based on current page
  const currentPage = window.location.pathname.split('/').pop() || 'index.html';
  document.querySelectorAll('.nav-links a').forEach(link => {
    if (link.getAttribute('href') === currentPage) {
      link.classList.add('active');
    }
  });
});
