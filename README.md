# 創意文化設計學系系網

以繁體中文製作的響應式系所形象網站，使用原生 HTML、CSS 與 JavaScript，無需建置步驟或伺服器。

## 本機預覽

直接以瀏覽器開啟 `index.html`，或在專案目錄啟動任意靜態檔案伺服器。

## 部署到 GitHub 與 Render

1. 在 GitHub 建立 repository，將本資料夾的檔案推送至 repository 根目錄。
2. 在 Render 選擇 **New + → Static Site**，連結該 GitHub repository。
3. Render 會讀取 `render.yaml`；若使用手動設定，Publish Directory 設為 `.`，Build Command 留空。
4. 按 **Deploy Static Site**。之後推送新 commit，Render 會自動重新部署。

也可以在 Render 選擇 **New + → Blueprint**，連結 repository 後依 `render.yaml` 建立網站。

## 上線前請替換

- `index.html` 的校名、系所正式名稱、系辦信箱、地址、招生日期與新聞內容。
- 榮譽牆目前的作品名稱、年度、得獎資訊與 CSS 拼貼圖。把正式作品照片放入自建資料夾後，可用 `<img>` 替換各 `.work-art` 插畫區塊。
- 如使用作品圖片，請先確認已取得作者同意並標示作者、班級／屆別與獎項來源。

網站字體使用 Google Fonts；無法連線時會使用系統中文字體回退。
