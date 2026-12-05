---
title: "Tiger Camera"
summary: "一台結合實體快門、NFC 領取和手機後製的 DIY 相機。拍完可以在機身回看，再用手機領取照片、加上拍立得相框，自己決定要下載或公開。"
cover: "https://raw.githubusercontent.com/fengyenchia/tiger-camera/main/assets/showcase/tiger-camera.png"
time: "2026 Summer"
sortDate: "2026-08"
cardLinks:
  - href: "https://github.com/fengyenchia/tiger-camera"
tags: ["實體互動", "ESP32", "NFC"]
---

## 作品介紹

Tiger Camera 是一台用 ESP32-S3-CAM 製作的 DIY 相機。按下實體快門後，可以立刻在機身螢幕回看照片。相機負責拍攝和預覽，後製則交給手機，不必在小螢幕上操作一整套編輯功能。

![Tiger Camera 的外觀示意圖](https://raw.githubusercontent.com/fengyenchia/tiger-camera/main/assets/showcase/tiger-camera.png "Tiger Camera 外觀示意。"){width=70%}

## 從相機領取照片

想把照片帶走時，用手機感應機身上的 NFC 貼片開啟網頁，再輸入相機螢幕顯示的六位領取碼。NFC 負責開啟領取頁，領取碼則用來配對照片。整個過程在瀏覽器完成，不用安裝 App。

## 後製與分享

在手機上可以調整裁切比例、加上拍立得白框、日期、文字或濾鏡。完成後，可以只下載留給自己，也可以選擇公開到相簿。拍攝不等於公開：原圖只用於暫存和後製，公開相簿顯示的是使用者選擇分享的成品。

## 作品網站

- [Tiger Camera Website](https://tiger-camera.fengyenchia.com/)
- [查看公開相簿](https://tiger-camera.fengyenchia.com/gallery)
