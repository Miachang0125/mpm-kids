# MPM 平板練習網站守則

1. **資料邊界**：`練習卷/` 與 `試卷/` 皆為原始照片資料夾，嚴禁修改、移動或刪除裡面的任何檔案。
2. **語言與對象**：一律使用台灣繁體中文，對象為幼兒園孩童，字大可愛、零多餘文字。5 歲大班孩童不識字且試卷無注音，題目必須以清晰圖案與符號（如 `⊙` 裡面、`○·` 外面、目標物件圖示、方向箭頭與例題）讓小孩不用讀中文字也能一眼看懂。
3. **平板優先**：按鈕至少 56×56px，全部改為點選、拖曳、方向鍵與內建大數字鍵盤，不要用到滑鼠 hover 或鍵盤打字。
4. **單元只增不減**：
   - 「練習卷」與「試卷」分成兩個分頁或區域，單元檔案獨立放在 `units/`，統一註冊在 `units/index.js`。
   - 每天只追加新單元，**嚴禁刪除或覆蓋**既有單元與 `localStorage` 紀錄。
5. **錯題重練必備**：每個單元固定 2 頁，寫完自動把答錯題目挑進「錯題重練關」，首頁也要有「錯題本」與「回去再玩」按鈕。
6. **圖形重繪**：用清晰的 SVG 向量圖重繪題目圖形，不要直接把拍照圖剪貼上去。

---

## 專案架構約定

- **零建置相容**：使用傳統 `<script>` 載入（不使用 ES Module），確保雙擊 `index.html`（`file://`）或透過 HTTP 伺服器都能正常執行。
- **單元檔案命名與註冊**：
  - 練習卷單元放在 `units/practice-XX.js`（`category: 'practice'`）。
  - 試卷單元放在 `units/exam-XX.js`（`category: 'exam'`）。
  - 每個單元檔呼叫 `window.MPM.registerUnit({ id, category, number, title, subtitle, iconSvg, pages: [page1, page2] })`。
  - 新增單元時，只在 `units/index.js` 的 `window.MPM_UNIT_REGISTRY` 陣列**尾端追加**新項目，嚴禁刪除或覆蓋既有項目。
  - 每個單元固定正好 2 頁（`pages.length === 2`）。
- **`localStorage` 鍵值（只合併、嚴禁覆蓋或清空其他單元）**：
  - `mpm_kids_v1_progress`：各單元完成次數、最佳星數、最後遊玩時間、是否一次全對與 `lastUnitId`。
  - `mpm_kids_v1_mistakes`：尚未打敗的錯題紀錄（鍵為 `${unitId}::${questionId}`）。
  - `mpm_kids_v1_settings`：音效開關等設定。
- **內建題型（`js/widgets.js`）**：
  - `choice`：大圖卡點選（支援 `mark: '✓'` 或 `mark: '✗'`）。
  - `dual-mark`：雙圖卡各自打 `✓` 或 `✗`（例如「大的打 ✓，小的打 ✗」）。
  - `rank-order`：依序點選排序 `1..N`（支援直欄 `cols` 與橫條 `rows`，含 `seamless` 樓梯並排與重排鈕）。
  - `seq-fill`：數列／順序空格填答（點空格再用大數字鍵盤單擊填入）。
  - `numpad`：內建大數字鍵盤（0–9、⌫、好！）。
  - `drag-match`：拖曳配對（同時支援觸控拖曳與點選配對）。
  - `dpad`：大方向鍵（↑ ↓ ← → 與好！）。
