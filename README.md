# astro-blog

個人網站與技術部落格 [www.jw-albert.tw](https://www.jw-albert.tw) 的原始碼：把 MDX 文章建置成英文與繁體中文兩套網址，部署到 Cloudflare Workers。

## 為什麼做這個

文章、專案與履歷放在同一個 git repo，內容和程式一起版本控管，更新後重新部署即可。
每個頁面都提供中文與英文，並有各自的網址，方便分享，也讓搜尋引擎能分別收錄。

## 內容

- 首頁、關於（含旅行地圖）、專案、履歷
- 文章列表、單篇文章、標籤頁
- RSS 與 sitemap
- 中英文切換、深色模式

## 快速開始

需要 Node.js 22 以上。

```bash
git clone https://github.com/JW-Albert/astro-blog.git
cd astro-blog
npm ci
npm run dev
```

開啟 <http://localhost:4321> 會看到英文首頁，中文版在 <http://localhost:4321/zh/>。

## 常用指令

| 指令 | 說明 |
|---|---|
| `npm run dev` | 啟動開發伺服器 |
| `npm run build` | 建置到 `dist/` |
| `npm run check` | 建置、TypeScript 檢查與部署試跑，不會真的部署 |
| `npm run preview` | 建置後在本機以 Wrangler 執行 |
| `npm run deploy` | 部署 `dist/` 到 Cloudflare Workers |
| `npx wrangler tail` | 查看線上的即時日誌 |

## 架構

```mermaid
flowchart LR
    M[src/content/blog 的 MDX] --> A[Astro 建置]
    D[src/data 的專案與地點資料] --> A
    P[src/pages] --> A
    A --> E[英文 /]
    A --> Z[中文 /zh/]
    E --> W[Cloudflare Workers]
    Z --> W
```

| 路徑 | 內容 |
|---|---|
| `src/content/blog/` | 文章 |
| `src/data/` | 專案、履歷專案與旅行地點 |
| `src/pages/` | 各頁面 |
| `src/components/`、`src/layouts/` | 共用元件與版型 |
| `public/` | 圖片、履歷等靜態檔案 |

## 關鍵設計決策

- **中英文各有網址，但共用同一份頁面。** `/zh/` 由 Astro 的 i18n 回退機制產生，不需要維護兩套頁面檔案，也能正確標示語言版本。代價是每頁 HTML 都包含兩種語言，由 CSS 隱藏其中一種。
- **文章用 MDX 存放在 git。** 內容可以審查和回溯，不需要後台或資料庫。代價是每次發文都要重新部署。
- **旅行地圖接近畫面時才載入。** 地圖需要 React 與 MapLibre，延遲載入可避免影響其他內容。代價是捲動到地圖時需要等待下載。

## 部署

```bash
npm run check
npm run deploy
```

`npm run deploy` 不會重新建置，會直接上傳現有的 `dist/`；`npm run check` 已包含建置。部署需要先用 `npx wrangler login` 登入 Cloudflare，設定在 `wrangler.json`。

## 文件

- [撰寫文章與修改網站](docs/development.md)

## 授權

本 repo 目前沒有整體授權條款。`src/components/ui/` 的地圖與航線元件來自第三方，授權見該目錄的 [`LICENSE-mapcn`](src/components/ui/LICENSE-mapcn) 與 [`LICENSE-flightcn`](src/components/ui/LICENSE-flightcn)。
