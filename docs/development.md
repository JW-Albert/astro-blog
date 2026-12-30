# 撰寫文章與修改網站

## 新增文章

在 `src/content/blog/` 建立 `.mdx` 檔案，檔名就是網址。不要使用 `.md`，因為雙語區塊需要 MDX。

```mdx
---
title: "English Title"
titleZh: "中文標題"
description: "English description."
descriptionZh: "中文摘要。"
pubDate: "Apr 10 2026"
heroImage: "/blog-placeholder-1.jpg"
tags: ["Debian", "Server"]
---

<div data-en>

English content.

</div>

<div data-zh>

中文內容。

</div>
```

`<div>` 內側的空行不能省略，否則 Markdown 不會被解析。單獨的標籤要自我關閉，例如 `<br/>`。

### Frontmatter

欄位定義在 `src/content.config.ts`。

| 欄位 | 必填 | 說明 |
|---|---|---|
| `title` | 是 | 英文標題，也用於 SEO |
| `titleZh` | 否 | 中文標題 |
| `description` | 是 | 英文摘要，也用於 SEO |
| `descriptionZh` | 否 | 中文摘要 |
| `summary` | 否 | 文章列表用的一行英文摘要，沒有填時使用 `description` |
| `summaryZh` | 否 | `summary` 的中文版 |
| `pubDate` | 是 | 發布日期，例如 `Apr 10 2026` |
| `updatedDate` | 否 | 更新日期 |
| `heroImage` | 否 | 封面圖片，路徑相對於 `public/` |
| `tags` | 否 | 標籤，會自動產生標籤頁 |

## 雙語機制

- 英文在 `/`，中文在 `/zh/`，由 `astro.config.mjs` 的 `i18n` 設定產生。
- 兩個網址使用同一份頁面，`<html lang>` 依網址決定，`global.css` 再隱藏另一種語言的 `data-en` 或 `data-zh` 元素。
- 語言按鈕是連到另一個網址的連結。`localStorage` 的 `lang` 只記住使用者的選擇，下次載入時導向對應網址。
- 沒有選擇過語言、且瀏覽器語言為中文的訪客，會從英文網址導向 `/zh/`。
- 站內連結要用 `src/utils/i18n.ts` 的 `localizedHref`，否則中文頁會連回英文頁。

在 `.astro` 頁面中，純文字使用 `<T en="Hello" zh="你好" />`；內容含有標記時，使用 `data-en` 與 `data-zh` 屬性。

## 修改內容與外觀

| 目標 | 檔案 |
|---|---|
| 網站名稱與描述 | `src/consts.ts` |
| 專案頁 | `src/data/projects.ts` |
| 履歷頁的專案 | `src/data/cvProjects.ts` |
| 旅行地點 | `src/data/places.ts` |
| 全域樣式 | `src/styles/global.css` |
| 導覽列、頁尾 | `src/components/Header.astro`、`src/components/Footer.astro` |
| 文章版型 | `src/layouts/BlogPost.astro` |

Tailwind 只用於地圖元件，其他頁面使用 `global.css`。

## 提交前檢查

```bash
npm run check
```

不要手動修改 `dist/` 與 `worker-configuration.d.ts`，兩者都是自動產生的。
