function doGet(e) {
  const results = [];
  const count = 5; // 取得する例文数
  const apiUrl = "https://tatoeba.org/ja/sentences/random/lao";

  for (let i = 0; i < count; i++) {
    try {
      const response = UrlFetchApp.fetch(apiUrl, {
        headers: {
          "Accept": "application/json",
          "User-Agent": "Mozilla/5.0"
        },
        muteHttpExceptions: true
      });
      const data = JSON.parse(response.getContentText());
      const sentence = data.sentence?.text || "(本文なし)";
      const translation =
        data.sentence?.translations?.[0]?.find(t => t.lang === "eng")?.text ||
        "(英訳なし)";
      results.push({ sentence, translation });
    } catch (err) {
      results.push({ sentence: "(取得失敗)", translation: "" });
    }
  }

  const output = ContentService.createTextOutput(
    JSON.stringify({ sentences: results })
  );
  output.setMimeType(ContentService.MimeType.JSON);
  return output;
}
