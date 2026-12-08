# 山歌研究所｜客語歌詞與發音工作台

純靜態、免建置步驟的客語創作輔助網站。可查詢詞彙的四縣腔／海陸腔拼音與 Suno 多國語擬音，轉換短句，編輯歌曲段落並整理可貼入 Suno Custom Mode 的歌詞。所有檔案都可直接放進 GitHub 儲存庫，Render 發佈目錄設為 `.` 即可部署。

## 功能

- 即時搜尋客語漢字、拼音與華語釋義，並依分類篩選詞彙。
- 顯示四縣腔、海陸腔拼音、AI 歌唱擬音與簡短歌唱提示。
- 以字典最長詞優先的方式轉換句子；未收錄的字會以「待補拼音／待補擬音」標示。
- 內建桐花五月雪、客家美食、節慶遊行、客庄懷舊、青年返鄉、現代戀愛、奇幻冒險七種完整段落模板。
- 手動修改歌詞漢字時即時同步拼音與 Suno 擬音；拼音與擬音欄仍可自行編修。
- 一鍵複製帶段落標籤的 Suno 擬音版、客語羅馬拼音版、Style Prompt 與字典詞語。
- 收藏當下的主題、英文 Style Prompt 及三語歌詞至瀏覽器 `localStorage`，可從收藏庫複製或刪除。
- 響應式版面支援手機與桌面瀏覽器。

## 本地預覽

最簡單的方式是直接用瀏覽器開啟 `index.html`。若瀏覽器限制本機剪貼簿功能，可用本機靜態伺服器預覽：

```bash
python -m http.server 8000
```

接著開啟 `http://localhost:8000`。也可使用 VS Code 的 Live Server 擴充功能。

## 推送至 GitHub

在 GitHub 建立空白 repository，然後於專案資料夾執行：

```bash
git init
git add index.html style.css data.js app.js README.md .gitignore
git commit -m "Build Hakka song lyric web app"
git branch -M main
git remote add origin https://github.com/<your-account>/<your-repository>.git
git push -u origin main
```

把 `<your-account>` 與 `<your-repository>` 換成自己的 GitHub 帳號與儲存庫名稱。

## Render Static Site 部署

1. 登入 Render，選擇 **New + → Static Site**。
2. 連結 GitHub 帳號並選取此 repository。
3. 設定 **Branch** 為 `main`。
4. **Root Directory** 留空（若網站檔案放在 repository 根目錄）。
5. **Build Command** 留空；此專案不需要建置。
6. **Publish Directory** 設為 `.`。
7. 按 **Create Static Site**。Render 完成發佈後會提供網站網址；之後推送到 `main` 通常會觸發自動部署。

## 專案檔案

```text
.
├── index.html   # 頁面結構
├── style.css    # 樣式與 RWD
├── data.js      # 客語詞典與七組歌曲模板
├── app.js       # 搜尋、轉譯、複製與收藏互動
├── README.md    # 使用與部署說明
└── .gitignore
```

## 發音資料說明

多國語擬音是協助音樂模型模仿發音的近似標註，不是標準羅馬轉寫或語言學音標；客語亦有腔口、地區與個人讀音差異。正式演出或教學使用前，建議請熟悉目標腔口的母語者校訂。網站不會呼叫外部 AI 服務，所謂「換一版靈感」是在內建七種模板間快速切換。
