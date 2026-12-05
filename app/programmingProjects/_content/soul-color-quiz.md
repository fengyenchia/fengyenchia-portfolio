---
title: "尋找你的靈魂色票 - 心理測驗"
summary: "一個用 Next.js 打造的心理測驗，玩家透過回答問題，找出專屬的靈魂色票。"
cover: "https://uxrfpzacouohafjxkwmu.supabase.co/storage/v1/object/public/Portfolio/programming/soul%20color.png"
time: "Spring 2026"
sortDate: "2026-05"
members: []
cardLinks: [{"label":"查看網站","href":"https://114-2-web-112405033-hw2.vercel.app/"},{"label":"Github","href":"https://github.com/fengyenchia/114-2_web_112405033_hw2"}]
tags: ["Next.js", "心理測驗"]
---

## 作品介紹

這是一個以夢境為題的互動測驗。玩家依序回答五道情境題，可以回到前一題改答案，最後會看到一張由選擇算出的色票。結果除了顏色，也附上對應的特質描述和標籤，可以下載成圖片。

## 答案怎麼變成顏色

每個選項都對應一組紅、綠、藍（RGB）數值。答題時，程式會累加三個色彩通道；如果玩家回上一題改答案，就先扣掉原本的數值，再加上新的，避免同一道題被算兩次。答完後，程式把三個通道各自取平均，轉成畫面上的色碼。

色票和結果類別是兩件事：色票直接由答案算出，特質文字則依紅、綠、藍、紫四種類別顯示預先寫好的內容。結果頁會把色票和文字整理成一張可下載的 PNG。

## 相關連結

- [開始測驗](https://114-2-web-112405033-hw2.vercel.app/)
- [GitHub 原始碼](https://github.com/fengyenchia/114-2_web_112405033_hw2)
