# Base & Token 鹼基與詞元

個人的生技 × AI 產業觀察。鹼基是實驗數據，詞元是建在上面的模型。本站記產業怎麼把兩者接起來，語氣停在看得到的文件與數字上。

版面有兩個主分頁，共用頁首的 Base & Token 品牌。導覽列寫 **Base** 與 **Token**。`index.html` 是 Base，每日生技早報。最新一批在頁面最上方，以標題連結列出；其後是更早的日期，再來是 GenomeWeb Daily News 與 ASHG 2026 兩個區塊，兩者分開。GenomeWeb 是早報的主要消息來源之一，不是站名。Daily News 含「感染症與照護點檢測」小節。`token.html` 是 Token，定位為 AI 與運算生物學，跟這份生技早報分開，資料在 `data/token.js`。2026-12-18 開張時還沒有已發布的文章。

12/24 早報（臺北時間）取材自 GenomeWeb Daily News 12 月 23 日。12 則正式頭條，略過 3 則廠商白皮書。新增專欄 231–239 共 9 篇。第 232 篇其後補寫全基因體定序：N450、MF-NCR 與約 15.9 kb 全基因體的解析度、公衛實驗室流程、VPD 參考中心量能，以及全基因體在重新取得消除資格上的角色。原有病例數、策略與標題沒有改。10x 與 Roche 再告 Parse 的 Docket 補進第 230 篇：Parse 12 月 22 日送達，答辯期限 2027 年 1 月 12 日。SABCS 減量治療補進第 221 篇：JCO 12 月 22 日社論沒有改寫試驗數字，也沒有查到指引改寫。空間年終回顧補進第 214 篇：11 月 5 日法說會把 2026 年 Atera 出貨展望改成約 50 台，12 月 20 日之後沒有完成數。PAMA 延後一年寫成第 238 篇，第 93 篇加註連過去；12 月 24 日 Congress.gov 仍寫已送交總統。SpliceAI2 同步到 Token T09。GenomeWeb 付費全文未讀。

12/23 早報（臺北時間）取材自 GenomeWeb 12 月 21 日與 22 日的電子報，並補上 Sequencing 12 月 18 日截圖裡先前已寫過的兩則。去重後 21 則，新增專欄 220–230 共 11 篇。Galleri 的 Medicare 法條補進第 118 篇，NCCN 對 DLBCL 的 ctDNA-MRD 轉述補進第 204 篇，都標【12/23 更新】。Anthropic、三則年終回顧、Haystack、Seer、Pixelgen 與 Pillar 自動化，公開來源沒有改寫舊結論的新數字，目錄連回第 211、203、214、213、198、28、178、210 篇。與 AI 實質相關的條目同步到 Token T01–T08。第 227 篇另有獨立深度專欄頁 `columns/227-nirba-rna-biology.html`。GenomeWeb 付費全文未讀。

獨立深度專欄的長文版面寫在 `columns/longform.css` 與 `columns/longform.js`。新開一篇時引入這兩個檔，正文放在 `.lf-article`，章節用帶 `id` 的 `<h2>`，即可沿用閱讀進度條、章節導覽、重點數字與提示框。這兩個檔只作用在引入它們的專欄頁，不改 `index.html` 與 `token.html`。

12/20 早報（臺北時間）取材自 12 月 18 日的 GenomeWeb Europe 頭條。三張截圖去重後 14 則，新增專欄 212–219 共 8 篇。1+ Million Genomes 的兩個新計畫名稱補進第 185 篇並標【12/20 更新】：執委會策略頁寫 USE-1plusMG 與 STORE-1plusMG，2,500 萬與 2,250 萬歐元沒有合成，補助協議仍待簽署。定序年終回顧、LIBRA、聯邦病理、Diatech 與變異效應預測器沿用第 203、209、206、195、190 篇。12 月 16 日到 20 日重查 Illumina 公開稿、UMIN000062786、ClinicalTrials.gov、ASH 摘要、Diatech 新聞稿與 Nature Genetics 頁，沒有新的終點、國家名單或論文更新。GenomeWeb 付費全文未讀。

12/18 早報（臺北時間）取材自 12 月 17 日的 GenomeWeb Research & Tools 四則頭條，另收同日 Endpoints News 的 Claude Conjectures。五則都沒有可改的舊專欄，新增 207–211。Myriad 第 64 篇是產前業務出售與第三季財報，與結腸癌第三期 LIBRA 不同，另開第 209 篇並在文內交叉引用。日本 UMIN000062786 的目標人數是 1,053、狀態仍為開始前，與公司稿的全球超過 1,700 人分別保留。Novogene 的 1260H 除名見第 207 篇，公報保留再列入的可能。GenomeWeb 付費全文未讀。Endpoints 內文未讀。

12/16 早報（臺北時間）取材自 12 月 15 日的 GenomeWeb 電子報。14 則去重、跳過廣告後，新增專欄 200–206 共 7 篇。Galleri 的 FDA 核准補進第 118 篇並標【12/16 更新】：PMA P260005，決定日 12 月 15 日，早於 11 月稿的 2027 年第一季初；FDA 新聞稿沒有把產品稱作 early detection。阿聯酋 12 月 8 日開始發個人化報告，補進第 105 篇：90 萬是參與者人數，不是已開啟份數。Seer 12 月 14 日 8-K 補進第 28 篇：全年初步營收區間收到 1,400–1,450 萬美元，並附一份未具名的收購條款書。奈米孔 AML、Diatech、Delve Bio、白血病全基因體 MRD 沿用第 193、195、196、192 篇。12 月 14 日之後重查 ASH 摘要、Business Wire 與 JCO 原稿，沒有新的終點或國家名單。GenomeWeb 付費全文未讀。

12/15 早報（臺北時間）另收第 199 篇，不是 GenomeWeb。題材是 12 月 13 日晚間 ABC-KY（6598）代子公司公告與 HealthTrackRx 的供貨合約。重訊寫租賃與試劑、期間到 2030 年 12 月 11 日，沒有台數與金額。經濟日報的「前五大」「營收數億美元」「第一年至少十台」沒有對上重訊、實驗室財報或官網營收，文內標未查證。本站沒有舊的瑞磁專欄可改，第 34、107、194 篇只在文內對照別家呼吸道許可。

12/15 早報（臺北時間）取材自 12 月 14 日的 GenomeWeb Molecular Diagnostics Bulletin。10 則去重、跳過置頂廣告後，新增專欄 192–198 共 7 篇。Signatera 的 KLEOS 沿用第 189 篇：聯盟稿、GCAR 頁與 ClinicalTrials.gov 仍沒有 KLEOS 的 NCT。SERENA-6 沿用第 183 篇並標【12/15 更新】：大會 PS7-11 摘要表的生活品質風險比是 0.23，OncLive 仍是 0.26。ArteraAI 沿用第 191 篇，12 月 8 日稿與 RF3-6 沒有新的百分比。第 74 篇補上 BIOFIRE GI1.1 的 K262172。個人化全基因體 MRD 與腫瘤知情 panel 的對照寫在第 198 篇。GenomeWeb 付費全文未讀。11 月 FDA 清單來自 openFDA，不是電子報內文。

12/13 早報（臺北時間）取材自 12 月 11 日的 GenomeWeb Infectious Disease、Daily News、Sequencing 與 Research & Tools。13 則去重後新增專欄 182–191。Waters 兒童培養瓶沿用第 174 篇，Pixelgen 沿用第 178 篇：FDA 510(k) 資料庫仍沒有新的 K 號，Pixelgen 新聞室仍停在 12 月 1 日。Element 裁員沿用第 177 篇並標【12/13 更新】：Ion Genomics 12 月 9 日寫公司稱不到 4.5%，這次下載的 WARN 工作簿收到 12 月 10 日仍沒有 Element。1+ Million Genomes 的兩個新計畫名稱未查證。GenomeWeb 付費全文未讀。

12/12 新增第 181 篇，不是 GenomeWeb 頭條。12 月 12 日下午羅氏在臺北辦的 2026 Roche Sequencing User Group Meeting 會後報導（臺大醫院 WES 自動化、KAPA Total Prep 與 EpiVault、AXELIOS 1 與 SBX），依現場投影片照片與演講逐字稿整理，嵌入 15 張照片（`assets/c181/`，橫幅寬 1400px、直幅寬 1100px，已去除 EXIF），文末有與第 180 篇的「12/12 臺北雙會並讀」。獨立分享頁是 `columns/181-roche-ugm-axelios-taipei-report.html`。第 176 篇加註【12/12 更新】連到這篇，第 180 篇文末的 Roche 場說明也改連到這篇。

12/12 新增第 180 篇，不是 GenomeWeb 頭條。12 月 12 日上午 Ultima 與精創生技在臺北寒舍喜來登合辦的 BioAI and Genomics Symposium 會後報導，依現場投影片照片與演講逐字稿整理，嵌入 12 張照片（`assets/c180/`，寬 1400px、已去除 EXIF）。投影片上的數字標「投影片」，只在逐字稿出現的標「講者口述」。獨立分享頁是 `columns/180-bioai-taipei-meeting-report.html`。第 146 篇加註【12/12 更新】連到這篇。

12/10 早報（臺北時間）取材自 12 月 9 日的 GenomeWeb Research & Tools。三則頭條都新增專欄 177–179。Element 裁員不是第 19 篇的 AVITI Dx 與 VITARI：公開資料是這則不公布人數的調整，所以另開一篇，沒有改第 19 篇。Pixelgen 與 DESTINY-Breast11 的 ctDNA 分析站上沒有舊篇。GenomeWeb 付費全文未讀。

12/09 早報（臺北時間）取材自 12 月 8 日的 GenomeWeb Daily News 與 Sequencing，頁面標成 GenomeWeb 12/8 頭條。九則去掉 Illumina 的 ASHG 與 Invivoscribe 的 PrepQuant 白皮書這兩則贊助後，全部新增專欄 167–175。Caris 的 100 萬人研究與第 143 篇的集體訴訟不是同一件事，另開第 168 篇，只在文內連到舊篇。Waters 公開卡片的標題寫 501(k)，公司稿與 K260213 是 510(k)。GenomeWeb 付費全文未讀。

12/09 另增第 176 篇，不是 GenomeWeb 頭條。12 月 12 日下午，台灣羅氏醫療診斷在台北六福萬怡酒店辦 Roche Sequencing User Group Meeting。三場是臺大醫院的 WES 自動化、KAPA 新品，以及 AXELIOS 1 與 SBX。規格與數字除特別註明外為原廠數據。獨立分享頁是 `columns/176-roche-ugm-axelios-taipei.html`。同日上午的 Ultima BioAI 仍是第 146 篇，兩篇互相連結。

12/09 在第 146 篇新增「技術補充」，補上規格、優劣勢、買家在意的點，以及和其他定序平台的並排比較。規格與價格除標明外為原廠宣稱。獨立頁與總覽頁的這一篇一起改，儲存庫日期維持 2026-12-09。

12/07 早報（臺北時間）取材自 12 月 4 日的 GenomeWeb Sequencing、Infectious Disease 與 Research & Tools。九則標題去掉廣告後，DNAnexus 的 precisionFDA 合約與第 157 篇同一則：12 月 3 日之後重查 USAspending，義務款仍是 2,171,389.20 美元，沒有新任務單，只在早報連到舊篇。Quantum-Si 的 Absea 蛋白與 11 月 18 日的 20 種胺基酸寫進第 70 篇，標【12/07 更新】。其餘七則新增專欄 160–166。Cmbio 只用公開新聞稿。GenomeWeb 付費全文未讀。

12/03 早報（臺北時間）取材自 12 月 2 日的 GenomeWeb Daily News。六則標題去掉 AACR 橫幅廣告後，新增專欄 155–159 共 5 篇。陰影方塊「Biomarker Testing in Pancreatic Cancer Remains Important」當贊助內容，不另開一篇：歐盟 11 月 16 日的上市許可與「適應症沒有把 RAS 檢測寫成處方門檻」補進第 60 篇。GenomeWeb 付費全文未讀，這次也沒有搜到這六則的公開網址。

12/01 早報（臺北時間）取材自 11 月 30 日的 GenomeWeb Daily News。九則標題去掉要沿用的部分之後，新增專欄 147–154 共 8 篇。Caris 的第二件集體訴訟寫進第 143 篇：公開摘要寫超過 2,100 萬，訴狀未讀；Justia 上 11 月 24 日的 Davis 案是契約案件，沒有另開一篇。Arc 的 Virtual Cell Challenge 沿用第 131 篇，只補 11 月 24 日另一種計分，官方名次沒有改。上週五強其餘三篇的篇名未查證，說明在第 151 篇。GenomeWeb 付費全文未讀。

11/26 早報新增第 146 篇。Ultima Genomics 與精創生技（PDC4PM）於 12 月 12 日在臺北寒舍喜來登合辦 BioAI and Genomics Symposium。Solaris 2.0 Max 的單片 200 億 reads、30x 基因體 60 美元、單機一年 6 萬個 30x，仍是廠商宣稱，尚未有第三方獨立驗證。文中保留講者履歷的直接對照、精創與台基盟的區分、PMIA 頭銜和公開報導的落差，以及進場要聽的三件事。獨立分享頁是 `columns/146-ultima-bioai-taipei.html`。

11/25 早報新增第 145 篇。Microba Life Sciences（ASX:MAP）於臺北時間 11 月 25 日上午 7 時 55 分宣布進入自願管理。核心檢測營收連續 13 季成長，9 月 30 日現金約只夠 1.02 季。獨立分享頁是 `columns/145-microba.html`。

11/23 早報另收當日 Weekly Roundup 的四則 Top Trending，接在既有的 11/23 段落，沒有另開一天。Illumina 裁員與 GeneDx 換帥沿用第 115、82 篇：EDD 每日 WARN 表頭改到 11 月 18 日，聖地牙哥仍是同一列 51 人；GeneDx（CIK 0001818331）與 Quanterix（CIK 0001503274）的 8-K 都停在 11 月 18 日。新增第 143 篇（Caris 的集體訴訟名冊與勒索追蹤站點名，訴狀未讀）與第 144 篇（NCI 與 FNIH 的治療性癌症疫苗）。GenomeWeb 付費全文未讀。

11/23 早報（臺北時間）取材自 11/20 的週五電子報，含頭條、研究與工具、感染症、定序、癌症研究與腫瘤學。去掉 Illumina TruPath 與 Roche AXELIOS 1 兩則廣告、並去掉與既有專欄重複的 4 則之後，新增專欄 130–142 共 13 篇，沒有改寫舊篇。阿肯色兒童醫院的麻疹 RT-PCR、GeneDx 換帥、Element 的 VITARI、新加坡 45 萬人全基因體沿用第 125、82、19、40 篇：AMP 場次、SEC 8-K、PRECISE 網頁與 11 月 18 日的轉述稿都沒有新的一手數字。GenomeWeb 付費全文未讀。

11/19 早報（臺北時間）取材自 11/18 的 Headlines from AMP 2026 與 Research & Tools。兩封電子報去掉 Caris 的 MI Clarity 廣告後有 16 則：新增專欄 122–129 共 8 篇，更新既有第 19、116、82、40 篇，另外 4 則本站已有全文，只在早報目錄標出。Rady 的青少年快速全基因體、AMP 的 ESR1 壁報、RAS 廠商場次與 Astromech 收購 Form Bio 沿用第 101、119、111、121 篇。新加坡 45 萬人已在第 40 篇補上 11/17 報導：GenomeWeb 付費全文未讀，另補 Lucence、QIAGEN、PRECISE 網頁、海峽時報與衛生部演講裡對得上的時程、收案與經費代碼；合約金額與個人結果回饋仍未查證。Element 的 VITARI 場次補進第 19 篇，Roche 的 HLA 與 CGP 補進第 116 篇，GeneDx 的換帥補進第 82 篇。

11/18 早報（臺北時間）取材自 11/17 的 Daily News、Liquid Biopsy Bulletin 與 Research & Tools。三封電子報去掉廣告與跨報重複後有 14 則：新增專欄 115–121 共 7 篇，更新既有第 65 篇與第 66 篇，另外 5 則本站已有全文，只在早報目錄標出。Illumina 裁員同時出現在 Daily News 與 Research & Tools，算一則。IQVA Laboratories、Foundation Medicine 研討會與 Mimix Geni 參考標準品是廣告，不寫。Freenome、Guardant 第三季、Natera 換帥、Caris 全年財測與 AMP 的 RAS 場次沿用第 88、66、65、59、111 篇。Guardant 可轉換公司債補進第 66 篇，Natera 與 Incyte 的第二期補進第 65 篇。

11/17 早報（臺北時間）取材自 11/16 的 Daily News（Top Stories）。六則標題去掉「上週五強」裡已經寫過的兩則之後，新增專欄 110–114 共 5 篇，沒有改寫舊篇。GeneDx 給付優先沿用第 82 篇，Vizgen 的 AI 事業單位沿用第 84 篇；標題裡的 More 沒有名單，不另寫。11/16 早報仍是 11 月 12 日與 13 日那一批，這一批另開 11/17，不在同一個日期標題下再掛一節。

11/16 早報（臺北時間）取材自 11/12 的 Daily News，以及 11/13 的 Sequencing 與 Infectious Disease。三張截圖去掉廣告與跨報重複後有 19 則：新增專欄 98–109 共 12 篇，沒有改寫舊篇，另外 7 則本站已有全文，只在早報目錄標出。阿聯酋基因體總體計畫與 Beckman Coulter／MeMed 各出現在兩封電子報，各算一則。Watchmaker 的 Stellar RT-qPCR 套組與 PacBio 研討會是廣告，不寫。

11/12 早報（臺北時間）取材自 11/11 的 Daily News、Research & Tools、Diagnostics 與 Research & Tools Latest Headlines。四張截圖去掉廣告與跨報重複後有 12 則：新增專欄 88–97 共 10 篇，更新既有第 28 篇與第 54 篇，沒有只沿用、不加新資訊的舊題。PacBio、Seer、Switchpoint 各出現在兩張截圖，各算一則。強生精準醫療橫幅是廣告，不寫。

11/11 早報（臺北時間）取材自 11/10 的 Protein Research Bulletin、Daily News 與 Sequencing。五張截圖去掉廣告與跨報重複後有 17 則：新增專欄 82–87 共 6 篇，沒有改寫舊篇，另外 11 則本站已有全文，只在早報目錄標出。Parse 的兩則標題併入第 17 篇；Seer、GeneDx、DeepLife 各只算一則。

11/10 早報（臺北時間）取材自 11/09 的 Daily News、Molecular Diagnostics Bulletin 與 Research & Tools。三封電子報去掉彼此重複後有 13 則標題：新增專欄 72–81 共 10 篇，沒有改寫舊篇，另外 3 則本站已有全文（Natera 第 65 篇、Guardant 第 66 篇、Illumina 新疆業務在第 09 篇），只在早報目錄標出。上週五強其餘的 More 沒有名單。頁首 AXELIOS 1 廣告不當成新聞。

11/09 早報（臺北時間）取材自 11/06 的 Daily News、Latest Headlines、Infectious Disease 與 Research & Tools。四封電子報去掉彼此重複後有 18 則標題：新增專欄 65–71 共 7 篇，更新既有第 09 篇 1 篇，另外 10 則本站已有全文，只在早報目錄標出、不另寫。

10/31 早報新增專欄 24–33 共 10 篇，取材自 10/30 的 GenomeWeb Daily News、Sequencing、Infectious Disease 與 Research & Tools 電子報，並更新既有專欄 2 篇。

已新增手機導覽：右下角有「目錄」與「搜尋」。搜尋列在頁面上方，捲動後會吸在頂端，可搜專欄標題、原始英文標題與內文，不分大小寫。標籤與日期清單寫在 `data/columns.js`。篩選狀態用網址查詢參數 `?q=` 與 `?tag=`，不用井字號，因為井字號已經用來跳到 `#c122` 這類專欄錨點。

新增一天早報時：

1. 在 `index.html` 最上方的早報區改成新的一天，新專欄仍用下一個編號、`section id="cNNN"`、`<h2>` 與 `<p class="orig">`。
2. 打開 `data/columns.js`，把新的一天插到 `days` 陣列最前面。陣列第 1 天要和頁面上展開的早報同一天；第 2、3 天會出現在「近三天」，其餘自動進「更早的早報」。
3. 在同一個檔案的 `tags` 為每個新專欄 id 寫 2–4 個標籤，只能用檔案開頭 `vocabulary` 裡的詞。搜尋索引會從專欄本文自動建立，不必把內文再抄一份。

標籤詞彙：定序平台、液態切片、伴隨診斷、族群基因體、併購募資、法規、AMP2026、ASHG2026、財報、感染症、腫瘤檢測、罕病診斷、基因編輯、蛋白體、人事、AI、藥物基因體、產前。

### Token

`token.html` 與 Base 早報並列，不把整份 GenomeWeb 生技早報搬過來，也不沿用早報專欄的 `c` 編號。頁首兩個主分頁是 **Base** 與 **Token**，活動專欄頁的頁首也有同一列。2026-12-23 起 `data/token.js` 收錄與 AI 實質相關的早報 T01–T08，並連回 Base 對應專欄。不要為了填版面寫尚未發布的稿。

兩種 `type`：

- `briefing`：定期 AI 早報。依 `date`（`YYYY-MM-DD`）分成一天一組，新的日期在上面。
- `article`：深度專欄／文章精選，例如模型、Agent、虛擬細胞、BioAI 工具與論文。依日期新到舊。

新增一篇時只改 `data/token.js`：

1. 在 `items` 末尾加一筆。`id` 用下一個 `T01`、`T02`。`tags` 2–4 個，只能用該檔 `vocabulary` 裡的詞：基礎模型、AI Agent、虛擬細胞、BioAI、開源工具、研究論文、產業動態、算力與基礎設施。
2. 長文另開 `columns/token/` 底下的頁面，把相對網址寫進 `href`。那一頁沿用站上的頁首，並引入 `site-nav.js`（`data-zone="token"`）。短文可不建新頁，把純文字段落放在 `paragraphs`。
3. 篩選寫在網址上：`token.html?type=briefing`、`?type=article`、`?tag=基礎模型`、`?q=關鍵字`。空陣列時這些篩選仍然可用，只是不會出現文章。

檔案裡有一段註解掉的範例。要發布時照那個形狀寫進 `items`，不要只拿掉註解就把範例標題當成新聞。

早報內容、主分頁與 Token 都更新於 2026-12-24。這個日期是儲存庫內容的日期；線上頁面要等變更合併進 `main`、由 GitHub Pages 重新發布後才會更換。

線上閱讀：<https://apimetheus13.github.io/base-and-token/> · Token：<https://apimetheus13.github.io/base-and-token/token.html> · NIRBA 深度專欄：<https://apimetheus13.github.io/base-and-token/columns/227-nirba-rna-biology.html>

本站是靜態網頁，由 GitHub Pages 從儲存庫根目錄的 `index.html` 發布。
