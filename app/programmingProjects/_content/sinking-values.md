---
title: "Sinking Values - 結合 LLM 的心理測驗"
summary: "一個用 Next.js 和 Gemini AI 打造的沉浸式心理測驗，玩家置身於一艘逐漸下沉的船，透過一連串抉擇，最終發掘內心深處核心價值觀。"
cover: "https://uxrfpzacouohafjxkwmu.supabase.co/storage/v1/object/public/Portfolio/programming/sinking%20values.png"
time: "Summer 2026"
sortDate: "2026-07"
members: []
cardLinks: [{"label":"查看網站","href":"https://sinking-values.vercel.app/"},{"label":"Github","href":"https://github.com/fengyenchia/sinking_values"}]
tags: ["Next.js", "Gemini AI"]
---

## 作品介紹

故事從一艘逐漸下沉的木船開始。玩家在五道情境題裡做選擇，最後再用一段文字說明自己的想法。測驗把選擇放進同一段故事，透過循環影片和逐字出現的對白，讓題目隨敘事往前推進。

## 結果怎麼產生

答題時，網站用 Zustand 保存玩家的選擇。完成後，Next.js 的伺服器端會把五個答案連同最後一題的自由文字交給 Gemini，整理成包含稱號、標籤、分析和小建議的報告。最後一題讓玩家補上選項沒辦法表達的考量，這段文字也會納入報告。

結果在網頁上會隨螢幕寬度調整。下載時則使用另一份固定比例的直式版型，把報告輸出成 PNG，讓分享圖不會隨畫面寬度改變。

## 相關連結

- [開始測驗](https://sinking-values.vercel.app/)
- [GitHub 原始碼](https://github.com/fengyenchia/sinking_values)
