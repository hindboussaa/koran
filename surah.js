let surahId = parseInt(new URLSearchParams(window.location.search).get("id"));
const surahList = document.getElementById("surahList");
const content = document.getElementById("content");
const headerCard = document.querySelector(".header-card");
const tabs = document.querySelector(".tabs");
const bottomNav = document.querySelector(".bottom-nav");

// Initially hide elements
headerCard.style.display = 'none';
tabs.style.display = 'none';
bottomNav.style.display = 'none';

// Arrays to store content
let arabicText = [];
let translationText = [];
let tafsirText = [];

// Load the list of Surahs
function loadSurahList() {
  fetch("https://api.alquran.cloud/v1/surah")
    .then(res => res.json())
    .then(data => {
      surahList.innerHTML = data.data.map(surah => `
        <div class="surah-card" onclick="openSurah(${surah.number})">
          <h3>${surah.number}. ${surah.englishName}</h3>
          <div class="surah-arabic">${surah.name}</div>
          <div class="surah-info">${surah.revelationType} • ${surah.numberOfAyahs} Ayahs</div>
        </div>
      `).join("");
    });
}

// Open a Surah
function openSurah(id) {
  surahId = id;
  loadSurah();
  window.scrollTo({ top: 0, behavior: 'smooth' });
}

// Load Surah content with Arabic, Translation, and Tafsir
function loadSurah() {
  if (!surahId) return;
  fetch(`https://api.alquran.cloud/v1/surah/${surahId}/editions/quran-uthmani,en.sahih,tafsir-ibn-uthaymin`)
    .then(res => res.json())
    .then(data => {
      document.getElementById("title").innerText = data.data[0].englishName;
      document.getElementById("meta").innerText = data.data[0].revelationType + " • " + data.data[0].numberOfAyahs + " Ayahs";

      arabicText = data.data[0].ayahs;
      translationText = data.data[1].ayahs;
      tafsirText = data.data[2].ayahs;

      showArabic();
      headerCard.style.display = 'flex';
      tabs.style.display = 'block';
      bottomNav.style.display = 'flex';
    });
}

// Show Arabic
function showArabic() {
  content.innerHTML = arabicText.map((a,i)=>`
    <div class="ayah-box">
      <div class="arabic">${a.text}</div>
      <div class="ayah-number">Ayah ${i+1}</div>
    </div>
  `).join("");
}

// Show Translation
function showTranslation() {
  content.innerHTML = translationText.map((t,i)=>`
    <div class="ayah-box">
      <div class="translation">${t.text}</div>
      <div class="ayah-number">Ayah ${i+1}</div>
    </div>
  `).join("");
}

// Show Tafsir Ibn `Uthaymin
function showTafsir() {
  content.innerHTML = tafsirText.map((t,i)=>`
    <div class="ayah-box">
      <div class="translation">${t.text}</div>
      <div class="ayah-number">Ayah ${i+1}</div>
    </div>
  `).join("");
}

// Navigate Surahs
function nextSurah() { if (surahId<114) openSurah(surahId+1); }
function prevSurah() { if (surahId>1) openSurah(surahId-1); }

// Initialize
loadSurahList();
if(surahId) loadSurah();
