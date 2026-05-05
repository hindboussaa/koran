const container = document.getElementById('bookmarks');
let bookmarks = JSON.parse(localStorage.getItem('bookmarks')) || [];

if(bookmarks.length === 0){
  container.innerHTML = "<p class='text-center text-gray-600'>No bookmarks yet.</p>";
} else {
  bookmarks.forEach(key => {
    const [surahNumber, ayahNumber] = key.split('-');
    fetch(`https://api.alquran.cloud/v1/ayah/${surahNumber}:${ayahNumber}/en.asad`)
      .then(res => res.json())
      .then(data => {
        const div = document.createElement('div');
        div.className = "p-4 mb-4 bg-white rounded shadow relative";
        div.innerHTML = `
          <p class="arabic text-right text-2xl font-amiri">${data.data.text}</p>
          <p class="translation text-gray-700 mt-2">${data.data.translation}</p>
          <button class="removeBookmark absolute top-2 right-2 p-1 rounded bg-red-200 hover:bg-red-300">✖</button>
        `;
        div.querySelector('.removeBookmark').addEventListener('click', () => {
          bookmarks = bookmarks.filter(b => b !== key);
          localStorage.setItem('bookmarks', JSON.stringify(bookmarks));
          div.remove();
        });
        container.appendChild(div);
      });
  });
}