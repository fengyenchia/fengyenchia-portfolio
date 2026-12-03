<img src="./public/favicon.ico" width="36" height="36" alt="" />

# Yen-Chia Portfolio

馮妍嘉（Yen-Chia）的個人作品集，展示網頁開發、互動設計、視覺設計、展覽與 3D 作品。[瀏覽正式網站](https://www.fengyenchia.com/)

![Yen-Chia Portfolio 預覽](./public/og-image.png)

## 技術棧

| 類別 | 技術 |
| --- | --- |
| 前端 | Next.js 16、React 19、TypeScript、Tailwind CSS 4 |
| 資料 | Supabase PostgreSQL、Prisma 6；由伺服器端直接讀取 |
| 動畫與圖示 | Motion、CSS 動畫、React View Transition、Tabler Icons |
| 部署與分析 | Vercel、Google Analytics |

## 頁面與內容

| 路由 | 內容 | 維護位置 |
| --- | --- | --- |
| `/` | 首頁、側欄資料與座右銘 | Supabase `Profile`；首頁元件在 [`app/_components/`](app/_components/) |
| `/about` | 簡介、學經歷與技能 | Supabase `About_Content`、`About_Education`、`About_Experience`、`About_Skill` |
| `/designProjects` | 設計作品 | Supabase `DesignProjects` |
| `/programmingProjects` | 程式作品與兩組外部連結 | Supabase `ProgrammingProjects`；按鈕文字預設為「查看網站」和「Github」 |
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
├── programmingProjects/     # 程式作品
├── exhibitionWorks/         # 展覽作品
├── 3dWorks/                  # 3D 作品
├── globals.css               # 全域樣式與變數
├── font-faces.css            # 自託管字型定義
└── layout.tsx                # 全站共用版型
components/                  # 跨頁共用元件
lib/                         # Prisma、SEO 與圖片尺寸設定
prisma/
├── schema.prisma            # 資料模型
├── migrations/              # 資料庫遷移
└── seed.ts                  # 開發用範例資料
public/                      # 圖片、影片和 fonts/ 字型檔
```

- 頁面專用元件放在該頁的 `_components/`，共用元件放在 `components/`。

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
| `DIRECT_URL` | Prisma migration 使用的直接連線 |
| `NEXT_PUBLIC_GA_ID` | Google Analytics Measurement ID，選填 |

- 啟動或建置前，確認資料庫至少已有一筆 `Profile` 和一筆 `About_Content`。
- 執行 `pnpm dev`，開啟 [http://localhost:3000](http://localhost:3000)。

| 指令 | 用途 |
| --- | --- |
| `pnpm lint` | 執行 ESLint |
| `pnpm build` / `pnpm start` | 建置 / 啟動正式版 |
| `pnpm exec prisma generate` | 重新產生 Prisma Client |

## 資料庫與部署

- **空白 Supabase**：執行 `pnpm exec prisma migrate deploy` 套用 [初始 migration](prisma/migrations/0_baseline/migration.sql)，再另外匯入網站內容。
- **既有資料庫**：不要重跑初始 SQL。只有在比對結構與遷移紀錄後，確認已符合 baseline 但未登記時，才使用 `pnpm exec prisma migrate resolve --applied 0_baseline`。
- **Vercel**：設定同一組環境變數，確認部署環境可連線到已初始化的 Supabase。

> [!WARNING]
> `pnpm exec prisma db seed` 會清空八張內容表，只能用在可重置的開發資料庫。
