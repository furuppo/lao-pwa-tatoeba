const OUTPUT = document.getElementById("output");
const LOAD_BTN = document.getElementById("loadBtn");

let sentences = [];
const PAGE_SIZE = 10;
let currentPage = 0;

// お気に入り取得
function getFavorites() {
  const favs = localStorage.getItem("favorites");
  return favs ? JSON.parse(favs) : [];
}

// お気に入り登録/解除（重複防止）
function toggleFavorite(sentence) {
  const favs = getFavorites();
  const key = sentence.sentence; // 文字列のみで判定

  const index = favs.findIndex(f => f.sentence === key);
  if (index === -1) {
    favs.push({ sentence: key, translation: sentence.translation });
  } else {
    favs.splice(index, 1);
  }

  localStorage.setItem("favorites", JSON.stringify(favs));
  renderPage(currentPage); // 再描画して★反映
}

// ページ描画
function renderPage(page) {
  const start = page * PAGE_SIZE;
  const end = start + PAGE_SIZE;
  const slice = sentences.slice(start, end);

  const favs = getFavorites();

  OUTPUT.innerHTML = slice
    .map((s, i) => {
      const isFav = favs.some(f => f.sentence === s.sentence);
      return `
        <div class="example-block">
          <b>${start + i + 1}. ${s.sentence}</b>
          <span class="star-btn ${isFav ? "active" : ""}" data-index="${i}">★</span>
          <br>
          <i>${s.translation || ""}</i>
        </div>
      `;
    })
    .join("");

  // ページャー
  const totalPages = Math.ceil(sentences.length / PAGE_SIZE);
  OUTPUT.innerHTML += `
    <div class="pager">
      ${page > 0 ? '<button id="prevBtn">◀ 前</button>' : ""}
      ${page < totalPages - 1 ? '<button id="nextBtn">次 ▶</button>' : ""}
    </div>
  `;

  // ページャーボタンイベント
  if (page > 0) document.getElementById("prevBtn").onclick = () => { currentPage--; renderPage(currentPage); };
  if (page < totalPages - 1) document.getElementById("nextBtn").onclick = () => { currentPage++; renderPage(currentPage); };

  // ★ボタンイベント
  document.querySelectorAll(".star-btn").forEach(btn => {
    btn.onclick = () => {
      const idx = parseInt(btn.getAttribute("data-index"));
      toggleFavorite(slice[idx]);
    };
  });
}

// データ取得
async function loadSentences() {
  LOAD_BTN.disabled = true;
  LOAD_BTN.textContent = "読み込み中…";
  OUTPUT.innerHTML = "";

  try {
    const res = await fetch("https://script.google.com/macros/s/AKfycbwpSa9p4FVT9IUZLYi12zf-RDFPN-bYlnDegFjmbhwmEsM0NwnnRh1uo6ky4aGJt0rF/exec");
    const data = await res.json();

    sentences = data.sentences; // 取得した全件
    currentPage = 0;
    renderPage(currentPage);

  } catch (err) {
    console.error(err);
    OUTPUT.innerHTML = "<p>取得できませんでした</p>";
  }

  LOAD_BTN.disabled = false;
  LOAD_BTN.textContent = "例文を取得";
}

// ボタンイベント
LOAD_BTN.onclick = loadSentences;
