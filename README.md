# Yen-Chia Portfolio

馮妍嘉（Yen-Chia）的個人作品集，展示網頁開發、互動設計、視覺設計、展覽與 3D 作品。[瀏覽正式網站](https://www.fengyenchia.com/)

![Yen-Chia Portfolio 預覽](./public/og-image.png)

## 技術棧

| 類別 | 技術 |
| --- | --- |
| 前端 | Next.js 16、React 19、TypeScript、Tailwind CSS 4 |
| 資料 | Markdown 作品資料；Supabase PostgreSQL、Prisma 6（首頁、About 與 3D 作品） |
| 作品圖片 | Supabase Storage；Markdown 只存公開網址 |
| 動畫與圖示 | Motion、CSS 動畫、React View Transition、Tabler Icons |
| 部署與分析 | Vercel、Google Analytics |

## 頁面與內容

| 路由 | 內容 | 維護位置 |
| --- | --- | --- |
| `/` | 首頁、側欄資料與座右銘 | Supabase `Profile`；首頁元件在 [`app/_components/`](app/_components/) |
| `/about` | 簡介、學經歷與技能 | Supabase `About_Content`、`About_Education`、`About_Experience`、`About_Skill` |
| `/designProjects` | 設計作品 | [`app/designProjects/_content/`](app/designProjects/_content/)；卡片外連預設「查看專案」 |
| `/programmingProjects` | 程式作品與外部連結 | [`app/programmingProjects/_content/`](app/programmingProjects/_content/)；卡片外連預設「查看網站」和「Github」 |
| `/hciProjects` | HCI 作品與案例 | [`app/hciProjects/_content/`](app/hciProjects/_content/)；卡片外連預設「GitHub」 |
| `/exhibitionWorks` | 展覽作品 | [展覽頁](app/exhibitionWorks/page.tsx) 和 [`public/exhibition/`](public/exhibition/) |
| `/3dWorks` | 3D 影片與列印模型 | Supabase `ThreeDWorks`；圖片素材在 [`public/3d/`](public/3d/) |

## 資料夾結構

```text
app/
├── _components/             # 首頁元件
│   ├── HomeClient.tsx
│   └── home-title/          # 首頁名稱動畫
├── about/                   # 簡介、學經歷與技能
├── designProjects/          # 設計作品
│   └── _content/             # 每份 Markdown 包含卡片資訊及詳細內文
├── programmingProjects/     # 程式作品
│   └── _content/
├── hciProjects/              # 人機互動作品
│   └── _content/
├── exhibitionWorks/         # 展覽作品
├── 3dWorks/                  # 3D 作品
├── globals.css               # 全域樣式與變數
├── font-faces.css            # 自託管字型定義
└── layout.tsx                # 全站共用版型
components/                  # 跨頁共用元件
lib/                         # Prisma、SEO 與圖片尺寸設定
prisma/
├── schema.prisma            # Prisma Client 的連線設定與資料模型
└── seed.ts                  # 開發用範例資料
public/                      # 圖片、影片和 fonts/ 字型檔
schema.sql                   # 空白 Supabase 專案的建庫腳本
```

- 頁面專用元件放在該頁的 `_components/`，共用元件放在 `components/`。

## 編輯作品

- 新增作品只要建立一份 Markdown，不需要 UUID 或 Supabase 資料列。例如 `app/designProjects/_content/my-new-project.md` 就會產生 `/designProjects/my-new-project`。檔名建議用英文小寫與連字號。
- 作品網址由檔名決定，發布後請保留檔名。作品不再使用舊的 UUID 網址。
- 檔頭的 `summary` 是卡片簡介；`cover` 放 Supabase Storage 公開網址。`time`、`members`、`tags` 都可省略。詳細頁的成員顯示在標題下方，時間和逗號分隔的標籤在寬畫面靠右、窄畫面靠左。`time` 可填 `Summer 2026` 之類的文字，時間和成員也會顯示在卡片上。
- `cardLinks` 只控制卡片按鈕，`label` 不填就用該分類的預設字。詳細頁的「相關連結」由 Markdown 內文手動維護。
- `cover` 用於列表卡片和分享預覽，不會自動出現在詳細頁。內文圖片獨立成一段，寫成 `![替代文字](圖片網址 "選填圖說")`。引號內的圖說會顯示在圖片下方，省略時只顯示圖片。
- 在內文圖片語法後面加上 `{width=70%}` 或 `{width=480px}` 可自訂寬度，例如 `![遊戲畫面](圖片網址 "操作示意"){width=70%}`。圖片維持原比例，且不超出內文寬度；沒有填就維持原本大小。
- 清單依必填的 `sortDate` 由新到舊排序，接受 `YYYY`、`YYYY-MM` 或 `YYYY-MM-DD`。日期相同時按檔名排序。`time` 只顯示文字，不影響排序。

```md
---
title: "作品名稱"
summary: "卡片上的短介紹。"
cover: "https://your-project.supabase.co/storage/v1/object/public/Portfolio/example.webp"
time: "Summer 2026"
sortDate: "2026-07"
members: ["成員姓名"]
tags: ["互動設計", "VR"]
cardLinks:
  - href: "https://example.com/project"
    label: "查看專案"
---

## 作品介紹

在這裡撰寫介紹。

![遊戲介面的替代文字](https://your-project.supabase.co/storage/v1/object/public/Portfolio/detail.webp "玩家看到的任務介面")

## 相關連結

- [查看專案](https://example.com/project)
```

## 本機開發

- 需求：Node.js 20.9+、pnpm、Supabase PostgreSQL。
- 安裝：`pnpm install`。
- 在專案根目錄建立 `.env`；不要提交含資料庫連線字串的檔案。

```env
DATABASE_URL=""
DIRECT_URL=""
NEXT_PUBLIC_GA_ID=""
```

| 變數 | 用途 |
| --- | --- |
| `DATABASE_URL` | 網站使用的資料庫連線 |
| `DIRECT_URL` | Prisma CLI 使用的資料庫直接連線 |
| `NEXT_PUBLIC_GA_ID` | Google Analytics Measurement ID，選填 |

- 啟動或建置前，確認資料庫至少已有一筆 `Profile` 和一筆 `About_Content`。
- 執行 `pnpm dev`，開啟 [http://localhost:3000](http://localhost:3000)。

| 指令 | 用途 |
| --- | --- |
| `pnpm lint` | 執行 ESLint |
| `pnpm build` / `pnpm start` | 建置 / 啟動正式版 |
| `pnpm exec prisma generate` | 重新產生 Prisma Client |

## 資料庫與部署

- **空白 Supabase**：在新專案的 SQL Editor 執行 [schema.sql](schema.sql)，只建立目前使用的六張表與讀取政策。網站內容和 Storage 圖片需另外匯入；啟動前至少新增一筆 `Profile` 和一筆 `About_Content`。
- **既有資料庫**：不要重跑 `schema.sql`。需要調整表格時，在 SQL Editor 執行當次的 SQL 變更，再同步更新 `schema.sql` 和 [schema.prisma](prisma/schema.prisma) 對應的模型。
- **About 經歷**：在 Supabase 的 `About_Experience` 編輯。`category` 使用 `work`、`leadership` 或 `awards`；`organization`（公司／組織）和 `description`（內容）可留空。`year` 可填 `2026`、`2026/07` 或 `2026/07 - 2026/08`，網站會依起始時間將各類由新到舊排列。
- **Prisma**：`schema.prisma` 描述網站使用的資料庫連線和資料模型。`pnpm exec prisma generate` 根據它產生 Prisma Client，不會建立或修改資料表。
- **作品資料**：Design、Programming 和 HCI 讀取 Markdown；更新作品後重新部署即可，圖片仍沿用 Storage。
- **Vercel**：設定同一組環境變數，確認部署環境可連線到已初始化的 Supabase。

> [!WARNING]
> `pnpm exec prisma db seed` 會清空首頁、About 與 3D Works 的六張內容表，只能用在可重置的開發資料庫。不會寫入 Markdown 或三張舊作品資料表。
