# 🎲 Tableau Monopoly (網頁版像素大富翁)

這是一款基於 **React 18** 與 **Vite** 開發的互動式網頁大富翁遊戲。專案融合了經典的桌遊邏輯與復古的 **Pixel Art (像素藝術)** UI 設計，並透過 **Tailwind CSS v4** 實作現代化且高效的網格排版。

![React](https://img.shields.io/badge/React-20232A?style=for-the-badge&logo=react&logoColor=61DAFB)
![Vite](https://img.shields.io/badge/Vite-646CFF?style=for-the-badge&logo=vite&logoColor=white)
![TailwindCSS](https://img.shields.io/badge/Tailwind_CSS-38B2AC?style=for-the-badge&logo=tailwind-css&logoColor=white)

---

## 🎯 專案核心功能

本專案不僅是一個視覺作品，更包含了完整的前端狀態機邏輯處理：

### 1. 核心遊戲機制
* **多人對戰系統**：支援 2 至 4 名玩家在同台裝置上遊玩。
* **動態經濟邏輯**：包含土地購買、自動支付租金、過路費結算以及「發薪日」獎勵。
* **隨機事件系統**：整合「機會」與「命運」機制，透過隨機演算法模擬現實生活中的經濟起伏。
* **坐牢/加班機制**：實作「Bug 地獄」邏輯，玩家需擲出特定點數或繳交保釋金才能重返賽場。

### 2. 技術實作亮點
* **CSS Grid 環狀佈局**：自訂網格演算法，動態計算 24 個棋盤格子在 7x7 矩陣中的位置。
* **狀態管理**：使用 React `useState` 集中管理玩家資金、位置及地產所有權，確保資料流單一且可預測。
* **像素美學 UI**：自訂 Tailwind 樣式，實作復古黑框、硬陰影與 DotGothic16 點陣字型。
* **趣味互動**：內建「搞笑稱號生成器」，隨機賦予玩家富有職場幽默感的稱號（如：肝苦工程師、薪水小偷）。

---

## 🛠️ 技術棧 (Tech Stack)

* **框架**: [React 18](https://reactjs.org/) (JavaScript)
* **構建工具**: [Vite](https://vitejs.dev/)
* **樣式解決方案**: [Tailwind CSS v4](https://tailwindcss.com/)
* **圖示庫**: [Lucide React](https://lucide.dev/)
* **部署平台**: [Vercel](https://vercel.com/)

---

## ⚙️ 本地開發指南

若您想在本地端環境運行此專案，請參考以下步驟：

### 安裝需求
* Node.js (建議 v18.0.0 以上版本)
* npm 或 yarn

### 啟動步驟
   ```bash
   https://monopoly-web-1121751.vercel.app/
