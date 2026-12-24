/* Token。與 Base 早報的 data/columns.js 完全分開。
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
  "items": [
    {
      "id": "T09",
      "type": "briefing",
      "date": "2026-12-24",
      "title": "SpliceAI2 從 DNA 預測剪接與轉錄本，17% 仍是公司比較",
      "summary": "Illumina 2026 年 10 月 8 日發布 SpliceAI2。GenomeWeb 12 月 23 日再列出。公司說在 Genomics England 罕病資料裡比其他剪接模型多找到 17% 疾病相關變異。預印本尚未同儕審查。早報第 231 篇。",
      "tags": ["BioAI", "基礎模型", "研究論文"],
      "source": "Illumina 新聞稿與 bioRxiv 預印本，2026-10",
      "paragraphs": [
        "SpliceAI2 預測剪接位點、剪接接合與完整轉錄本，輸入是 DNA 序列。舊版 SpliceAI 主要回答某個位置會不會被當成剪接位點。",
        "新聞稿寫 Genomics England 分析多找到 17% 疾病相關剪接變異，GTEx 上剪接位點使用量定量比次佳模型好 34%。兩個百分比來自不同資料集。對照模型新聞稿沒有逐一點名。",
        "預印本寫訓練資料 314,745 份 RNA-seq，罕病隊列裡預測會改變剪接的變異解釋 15% 超額遺傳負荷，約一半在深層內含子。程式在 GitHub，權重在 Hugging Face，商業用途要另洽授權。",
        "早報原文：https://apimetheus13.github.io/base-and-token/#c231"
      ]
    },
    {
      "id": "T01",
      "type": "briefing",
      "date": "2026-12-23",
      "title": "Claude Conjectures 仍停在第一輯，補助審查排在 1 月",
      "summary": "12 月 23 日重讀 Anthropic 公告、目錄與補助條款，目錄仍只列 Catalog I、Genome Gazing、December 2026。沒有新的官方則數，也沒有已核發補助的名單。早報見第 211 篇。",
      "tags": ["BioAI", "基礎模型", "產業動態"],
      "source": "Anthropic 公告與目錄，2026-12-17；12/23 重讀",
      "paragraphs": [
        "Anthropic 12 月 17 日公開 Claude Conjectures。技術報告把收錄則數寫成 270。補助計畫上限 1 億美元，單筆 12 萬美元現金，另加 10 萬美元 Claude 點數。申請當天開放，公告寫 1 月第一週開始審查。",
        "12 月 18 日早報已寫過這則，見早報第 211 篇。12 月 23 日重讀公告頁、conjectures.claude.com 與補助條款，目錄首頁仍只寫 Catalog I、Life Sciences、Genome Gazing、December 2026。沒有第二輯，也沒有官方公布的入選名單。",
        "第三方 12 月 22 日文章寫目錄狀態計數，包括審查中與測試中的則數。這次沒有在官方目錄頁核對那些計數，不寫進這則。GenomeWeb 12 月 21 日標題寫 Anthropic 提供 1 億美元請科學家查核 Claude 的生物學猜想，付費全文未讀。",
        "早報原文：https://apimetheus13.github.io/base-and-token/#c211"
      ]
    },
    {
      "id": "T02",
      "type": "briefing",
      "date": "2026-12-23",
      "title": "定序年終回顧再被列出，公開財報沒有新的全年結算",
      "summary": "Sequencing Firms Close Action-Packed 2026 這則 12 月 16 日已寫在第 203 篇。12 月 20 日之後重查 Illumina 投資人頁，沒有新的全年財報。AI 仍是準備稿裡做到一半的 Billion Cell Atlas。",
      "tags": ["BioAI", "產業動態"],
      "source": "GenomeWeb 付費標題；Illumina 2026-10-29 財報與法說準備稿",
      "paragraphs": [
        "GenomeWeb 的定序年終回顧標題把 AI 與地緣政治放在一起。付費全文未讀。第 203 篇用的是 Illumina 10 月 29 日第三季財報：不含大中華區的臨床耗材增 14%，研究與應用減 6%。",
        "同一份準備稿寫 Billion Cell Atlas 做到一半以上，要做給藥廠的擾動資料集。GSK 是當時最新加入的藥廠。細胞數與合約金額沒有寫。SpliceAI2 的 17% 是公司自己的比較，對照模型沒有點名。",
        "12 月 23 日沒有查到 Illumina、PacBio 或 Oxford Nanopore 的 2026 全年結算可以改寫第 203 篇。早報原文：https://apimetheus13.github.io/base-and-token/#c203"
      ]
    },
    {
      "id": "T03",
      "type": "briefing",
      "date": "2026-12-23",
      "title": "空間與單細胞的年終標題再出現，AI-ready 資料仍多半是路線圖",
      "summary": "New Platforms, Demand for AI-Ready Data 這則 12 月 20 日已寫在第 214 篇。12 月 23 日重查 10x、Singular 與 Illumina 新聞室，沒有新的出貨完成數。",
      "tags": ["BioAI", "產業動態", "研究論文"],
      "source": "GenomeWeb 付費標題；10x、Singular、Illumina 公開稿",
      "paragraphs": [
        "第 214 篇寫的是 2026 年三台空間平台：10x Atera 9 月開始出貨，Singular G4X 2 月在美國上市，Illumina StrataMap 6 月推出且當年只做新鮮冷凍。單價與實際裝機數沒有用同一套口徑公布。",
        "10x 4 月稿把後續用途寫到訓練 AI 模型的大規模資料，並列出之後才要加的功能。那些是路線圖。Bioptimus 與 10x 的 STELA 資料集，當時寫先用 Xenium，2027 年再擴到 Atera，沒有交出訓練集大小。",
        "12 月 23 日沒有新的公開出貨完成數。早報原文：https://apimetheus13.github.io/base-and-token/#c214"
      ]
    },
    {
      "id": "T04",
      "type": "briefing",
      "date": "2026-12-23",
      "title": "蛋白體年終回顧再列出，UK Biobank 的大檔仍排在後面",
      "summary": "Proteomics in 2026 這則 12 月 20 日已寫在第 213 篇。12 月 23 日重讀 UK Biobank Upcoming data，頁面更新日仍是 2026 年 10 月 13 日，Olink 第一批仍寫 2027 年下半年。",
      "tags": ["BioAI", "產業動態"],
      "source": "GenomeWeb 付費標題；UK Biobank 公開頁",
      "paragraphs": [
        "第 213 篇把年終標題對上公開時程。UK Biobank 2025 年宣布最多 5,400 個蛋白、60 萬份樣本。2026 年 10 月的時程表把 Olink 第一次釋出寫在 2027 年下半年，15 萬名參與者、5,300 個蛋白。兩個蛋白數沒有合成。",
        "AI 要吃的族群蛋白體大檔，這張時程表還沒有改寫成 2026 年已經交出完整 50 萬人檔。Quantum-Si 的 Proteus 與 Nautilus 的 Voyager，公開上市時程也還在 2027 年。",
        "早報原文：https://apimetheus13.github.io/base-and-token/#c213"
      ]
    },
    {
      "id": "T05",
      "type": "briefing",
      "date": "2026-12-23",
      "title": "片段體學要進臨床，報告框架先寫出來",
      "summary": "GenomeWeb 12 月 21 日的片段體學年終回顧付費全文未讀。公開文件看得到 Nature Reviews 提出的 FRAME 報告框架，以及今年幾篇模型與肝病原型研究。早報第 224 篇。",
      "tags": ["BioAI", "研究論文", "產業動態"],
      "source": "Nature Reviews Clinical Oncology 2026-11-25；GenomeWeb 公開段",
      "paragraphs": [
        "細胞游離 DNA 的片段模式被用來做癌症偵測。Nature Reviews Clinical Oncology 11 月 25 日的綜論寫，臨床規模化仍受干擾因子限制，並提出 FRAME 報告框架。",
        "GenomeWeb 6 月公開段轉述 Geneseeq 的 Fragmentia-AI：把片段當成語言來讀。轉述的數字包括 17 種腫瘤、第一期敏感度約 50%、大腸直腸癌 AUC 約 0.98。期刊全文這次沒有重讀。",
        "另一條線是肝病。GenomeWeb 3 月公開段寫，驗證隊列晚期肝病敏感度約 78%、整體特異度約 83%，研究者稱仍是原型。各研究分母不同，不能加成同一個臨床性能。",
        "早報原文：https://apimetheus13.github.io/base-and-token/#c224"
      ]
    },
    {
      "id": "T06",
      "type": "briefing",
      "date": "2026-12-23",
      "title": "Immunai 要做 IBD 單細胞資料，模型訓練還在資料集之前",
      "summary": "Immunai 與 Crohn’s & Colitis Foundation 12 月 17 日宣布合作。公司把自己定位成 AI 免疫圖譜公司。2,000 份樣本與 600 人來自訪問，資料集尚未交出。早報第 229 篇。",
      "tags": ["BioAI", "產業動態", "研究論文"],
      "source": "合作新聞稿轉載與 Drug Discovery & Development，2026-12-17",
      "paragraphs": [
        "合作內容是用單核基因表現描繪 IBD Plexus 的腸道組織，並對上治療與結局。定序用 10x Flex。新聞稿沒有寫樣本數。",
        "Drug Discovery & Development 訪問執行長 Noam Solomon，寫 600 名病人、2,000 份樣本、六種標準療法。基金會打算之後公開資料集。這是訪問數字。",
        "公司先前用機器學習看 AMICA 免疫圖譜，找到的 IBD 標靶在 2025 年 10 月進入與 AstraZeneca 最高 8,500 萬美元的協議。那是先前計畫。這次 2,000 份還沒有分析結果。",
        "早報原文：https://apimetheus13.github.io/base-and-token/#c229"
      ]
    },
    {
      "id": "T07",
      "type": "briefing",
      "date": "2026-12-23",
      "title": "HelioLiver 把甲基化、蛋白與臨床資料合成一個 AI 結果",
      "summary": "Helio 與 EWAV 的 SPAC 合併把公司作價 4.8 億美元。檢測已在賣，交割排在 2027 年上半年。AI 指的是公司所說的多分析物演算法，模型說明沒有另附。早報第 228 篇。",
      "tags": ["BioAI", "產業動態"],
      "source": "Helio 新聞稿與 EWAV Form 425，2026-12",
      "paragraphs": [
        "Helio 12 月 22 日新聞稿寫，HelioLiver 結合游離 DNA 甲基化、蛋白標記與臨床資料，用專有 AI 演算法給出結果。公司簡介寫平台使用機器學習與深度學習。訓練資料規模與模型結構沒有公開。",
        "公司稿轉述 CLiMB：1,968 人、42 個據點，第一期偵測 40% 對超音波 10%。期刊全文這次沒有重讀。",
        "合併對價是股票，不是已入帳現金。早報原文：https://apimetheus13.github.io/base-and-token/#c228"
      ]
    },
    {
      "id": "T08",
      "type": "briefing",
      "date": "2026-12-23",
      "title": "Novogene 與 QIMR 的備忘錄點到空間組織與 AI 研究中心",
      "summary": "備忘錄要探討空間生物學與多體學。合作對象包括 NCSTAR，該中心把空間基因體、單細胞與 AI 用在疾病問題。專案範圍還沒有寫。早報第 225 篇。",
      "tags": ["BioAI", "產業動態"],
      "source": "Novogene Australia 新聞稿，2026-12-14",
      "paragraphs": [
        "新聞稿寫，QIMR Berghofer 這一側會用上 Quan Nguyen 團隊，以及 National Centre for Spatial Tissue and AI Research。雙方打算探討空間技術如何與定序、多體學和計算方法合在一起。",
        "金額、第一個專案與模型訓練資料都沒有寫。這是意向框架，不是已經完成的 AI 模型。",
        "早報原文：https://apimetheus13.github.io/base-and-token/#c225"
      ]
    }
  ]
};
