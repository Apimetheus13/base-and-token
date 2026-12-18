/* AI 專區（Token）。與早報（Base）的 data/columns.js 完全分開。
   不要把 GenomeWeb 生技早報寫進這個檔，也不要為了填版面放入尚未發布的稿。

   編號用 T01、T02…，依序遞增。不要用早報的 c1、c206 這類 id。
   type 只有兩種：
     briefing  定期 AI 早報。token.html 會依 date 分成一天一組，新的日期在上面。
     article   深度專欄／文章精選。依 date 新到舊排列。
   tags 只能用下面 vocabulary 裡的詞，一篇 2–4 個。
   date 用 YYYY-MM-DD。weekday 可省略，頁面會依日期算出。
   長文另開 columns/token/ 底下的頁面，把相對網址寫進 href。
   短文可不建新頁，把段落放在 paragraphs（純文字，不要寫 HTML）。
   有 href 時，列表只顯示 title 與 summary，正文留在那一頁。

   目前尚未發布，items 保持空陣列。

   範例（維持註解。取消註解會變成站上的文章，所以在真的要發布之前不要拿掉斜線）：
   // {
   //   id: "T01",
   //   type: "briefing",
   //   date: "2026-12-18",
   //   title: "標題",
   //   summary: "一兩句看得到出處的摘要。",
   //   tags: ["產業動態", "基礎模型"],
   //   source: "來源與日期"
   // },
   // {
   //   id: "T02",
   //   type: "article",
   //   date: "2026-12-18",
   //   title: "標題",
   //   summary: "導讀。",
   //   tags: ["AI Agent", "BioAI"],
   //   href: "columns/token/t02-slug.html"
   // }
*/
window.TOKEN_DATA = {
  "vocabulary": [
    "基礎模型",
    "AI Agent",
    "虛擬細胞",
    "BioAI",
    "開源工具",
    "研究論文",
    "產業動態",
    "算力與基礎設施"
  ],
  "items": []
};
