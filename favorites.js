const favoritesPerPage = 10;
let currentPage = 1;

function getFavorites() {
  const data = localStorage.getItem('favorites'); // ← ここを 'favorites' に
  return data ? JSON.parse(data) : [];
}


function displayFavorites(page = 1) {
  const favorites = getFavorites();
  const output = document.getElementById("favorites");
  output.innerHTML = "";

  if (favorites.length === 0) {
    output.innerHTML = "<p>お気に入りはまだありません。</p>";
    return;
  }

  const start = (page - 1) * favoritesPerPage;
  const end = start + favoritesPerPage;
  const pageItems = favorites.slice(start, end);

  pageItems.forEach((s, i) => {
    const div = document.createElement("div");
    div.style.marginBottom = "1em";
    div.innerHTML = `
      <b>${start + i + 1}. ${s.sentence}</b><br>
      <i>${s.translation || ""}</i>
    `;
    output.appendChild(div);
  });
}

// ページングボタン
document.getElementById("prevPage").addEventListener("click", () => {
  if (currentPage > 1) {
    currentPage--;
    displayFavorites(currentPage);
  }
});

document.getElementById("nextPage").addEventListener("click", () => {
  const favorites = getFavorites();
  const maxPage = Math.ceil(favorites.length / favoritesPerPage);
  if (currentPage < maxPage) {
    currentPage++;
    displayFavorites(currentPage);
  }
});

// ホームに戻る
document.getElementById("goHome").addEventListener("click", () => {
  window.location.href = "index.html";
});

// 初期表示
displayFavorites();
