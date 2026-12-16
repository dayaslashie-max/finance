# 我的記帳本

網頁放在 GitHub Pages，資料存在你自己的 Google 試算表，用 Google 帳號登入。

程式碼是公開的，但資料不會公開。
資料只在你的 Google 試算表裡，只有你共用的人看得到。
config.js 裡的兩個 ID 被別人看到也沒關係。

## 檔案

- `index.html`：記帳本本體
- `config.js`：設定檔，要填兩個值
- `manifest.webmanifest`、`icon-*.png`、`favicon-32.png`：加到手機主畫面時用的名稱和圖示

## 一、註冊 GitHub

1. 打開 https://github.com/signup
2. 填 Email、密碼、帳號名稱。
   帳號名稱會變成網址，例如帳號 `abc` → 網址 `abc.github.io`。
   建議用小寫英文，之後不好改。
3. 收信輸入驗證碼，問卷可以直接跳過，選免費方案（Free）。

## 二、建立 repository 並上傳

1. 右上角「＋」→「New repository」。
2. Repository name 填 `finance`（網址會是 `abc.github.io/finance/`）。
3. 選 **Public**，免費帳號要公開才能用 GitHub Pages。
4. 按「Create repository」。
5. 在新頁面按「uploading an existing file」。
6. 把這個資料夾裡的**所有檔案**拖進去（不要拖資料夾本身），按「Commit changes」。

## 三、打開 GitHub Pages

1. repository 上方「Settings」→ 左邊「Pages」。
2. Source 選「Deploy from a branch」，Branch 選 `main`、`/ (root)`，按 Save。
3. 等 1～2 分鐘，上方會出現網址。
   這時打開會看到「還沒設定 config.js」，是正常的。

## 四、準備 Google 試算表

1. 到 Google 雲端硬碟新增一份空白試算表，取名「我的記帳本」。
2. 網址長這樣：`https://docs.google.com/spreadsheets/d/這一長串/edit`
   中間那一長串就是試算表 ID，複製下來。
3. 家人要看的話：右上角「共用」→ 輸入家人的 Gmail → 選「檢視者」。

## 五、Google 登入用的「用戶端 ID」

### 以前做過的話（沿用）

1. 打開 https://console.cloud.google.com ，選以前的「我的記帳本」專案。
2. 左邊「API 和服務」→「憑證」（或 Google Auth Platform →「用戶端」），點開原本的 OAuth 用戶端。
3. 「已授權的 JavaScript 來源」→ 新增 `https://新帳號.github.io`
   只寫到 `.github.io`，後面不要加斜線或資料夾。
4. 儲存，複製上面的「用戶端 ID」。

### 第一次做的話

1. 打開 https://console.cloud.google.com → 上方「選取專案」→「新增專案」，名稱「我的記帳本」。
2. 「API 和服務」→「程式庫」→ 搜尋 **Google Sheets API** →「啟用」。
3. 「OAuth 同意畫面」（或 Google Auth Platform）：
   - 應用程式名稱：我的記帳本
   - 使用者類型：外部
   - 發布狀態維持「測試中」
   - 測試使用者：加入你自己和家人的 Gmail（沒加的人無法登入）
4. 「憑證」→「建立憑證」→「OAuth 用戶端 ID」：
   - 應用程式類型：網頁應用程式
   - 已授權的 JavaScript 來源：`https://你的帳號.github.io`
5. 建立後複製「用戶端 ID」，長得像 `123456789-xxxx.apps.googleusercontent.com`。

## 六、填 config.js

1. 在 GitHub 的 repository 點 `config.js` → 右上角鉛筆圖示（Edit）。
2. 把兩個值貼進引號裡：

```js
window.APP_CONFIG = {
  clientId: '123456789-xxxx.apps.googleusercontent.com',
  sheetId: '你的試算表ID'
};
```

3. 按「Commit changes」，等 1 分鐘。

## 七、第一次打開

1. 打開網址 → 按「用 Google 帳號登入」。
2. 出現「Google 尚未驗證這個應用程式」是正常的，按「繼續」。
3. 允許存取試算表 → 繼續。
4. 要搬原本的資料：歡迎頁選「選擇備份檔匯入」，選從舊版匯出的 .json 檔。
   全新開始的話，按「從頭開始」。

## 八、加到手機主畫面

- iPhone：用 Safari 打開網址 → 下方分享按鈕 →「加入主畫面」。
- Android：用 Chrome 打開 → 右上角 ⋮ →「加到主畫面」或「安裝應用程式」。

## 之後要知道的事

- **登入**：大約維持 1 小時，快到期時會自動續期。
  真的過期會出現「重新登入」，還沒存的資料登入後會補存。
- **更新功能**：在 GitHub 點 `index.html` → 刪掉或覆蓋上傳新的 → Commit。
  手機上重新打開就是新版，不用重新加到主畫面。
- **試算表裡的「data」工作表**：每一列是一筆資料，請不要手動修改或排序。
