---
title: "side project - p5.js 作品管理網頁"
summary: "編寫 p5.js 程式可以在線上編輯器或是本機執行，不過線上版的有檔案儲存大小限制，且不支持熱鍵使用；而本機執行則面臨重複複製套件、浪費電腦空間的痛點。為了解決此問題，我開發了一個 p5.js 專案管理工具。利用 Node.js 建立自動化腳本，每次只需在終端機輸入一行命令即可產生新專案。這個工具的重點是共用核心套件，讓不同專案間不需要重複存放相同的 library 檔案，不僅節省空間，更能透過統一的介面有效管理與展示多個作品。"
cover: "https://uxrfpzacouohafjxkwmu.supabase.co/storage/v1/object/public/Portfolio/programming/p5jsWebsite.png"
time: "Spring 2026"
sortDate: "2026-02"
members: []
cardLinks: [{"label":"查看網站","href":"https://fengyenchia.github.io/p5-project-archive/"},{"label":"Github","href":"https://github.com/fengyenchia/p5-project-archive"}]
tags: ["p5.js", "Node.js"]
---

## 作品介紹

在本機寫 p5.js 時，我每做一件新作品，就得再複製一次範本和函式庫。作品多了之後，也很難從一串資料夾名稱找到畫面。這個網站把建立專案和展示作品接在一起，讓我能在本機開發，也能在線上瀏覽。

## 從建立專案到展示

我用 Node.js 寫了一個腳本，從範本建立新資料夾，設定頁面標題，並把作品名稱、簡介和縮圖設定加進作品清單。每件作品各自保留自己的程式和素材，但 p5.js 等共用函式庫只存一份。

展示頁會從清單產生卡片。點擊預覽圖或卡片，就能開啟對應的作品頁面，直接看草圖跑起來。

## 相關連結

- [瀏覽 p5.js 作品庫](https://fengyenchia.github.io/p5-project-archive/)
- [GitHub 原始碼](https://github.com/fengyenchia/p5-project-archive)
