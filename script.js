import { useEffect, useState } from "react";

export default function App() {
  const [surahs, setSurahs] = useState([]);
  const [ayahs, setAyahs] = useState([]);
  const [selectedSurah, setSelectedSurah] = useState(1);

  // Load surah list
  useEffect(() => {
    fetch("https://api.alquran.cloud/v1/surah")
      .then(res => res.json())
      .then(data => setSurahs(data.data));
  }, []);

  // Load ayahs
  useEffect(() => {
    fetch(`https://api.alquran.cloud/v1/surah/${selectedSurah}/editions/quran-uthmani,en.sahih`)
      .then(res => res.json())
      .then(data => {
        const arabic = data.data[0].ayahs;
        const translation = data.data[1].ayahs;

        const merged = arabic.map((a, i) => ({
          arabic: a.text,
          translation: translation[i].text
        }));

        setAyahs(merged);
      });
  }, [selectedSurah]);

  return (
    <div className="app">
      <h1>📖 Quran Reader</h1>

      <select onChange={(e) => setSelectedSurah(e.target.value)}>
        {surahs.map(s => (
          <option key={s.number} value={s.number}>
            {s.number}. {s.englishName}
          </option>
        ))}
      </select>

      {ayahs.map((a, i) => (
        <div key={i} className="ayah">
          <p className="arabic">{a.arabic}</p>
          <p className="translation">{a.translation}</p>
        </div>
      ))}
    </div>
  );
}



<audio controls src="https://cdn.islamic.network/quran/audio/128/ar.alafasy/1.mp3" />
localStorage.setItem("bookmark", ayahIndex);
ayahs.filter(a => a.translation.includes(searchText))


const grid = document.getElementById("surahGrid");

fetch("https://api.alquran.cloud/v1/surah")
  .then(res => res.json())
  .then(data => {
    data.data.forEach(surah => {
      grid.innerHTML += `
        <div class="card" onclick="openSurah(${surah.number})">
          <h3>${surah.englishName}</h3>
          <p>${surah.name}</p>
          <small>${surah.numberOfAyahs} Ayahs</small>
        </div>
      `;
    });
  });

function openSurah(number) {
  alert("Open Surah " + number);
  // later: load ayahs page
}