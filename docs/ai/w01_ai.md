# W01 AI 協作紀錄

## 本週使用 AI 做了什麼
- 確認 VS Code、Node.js、npm 與 Git 的環境角色。
- 請 AI 說明 Windows 無管理員權限時 Node.js 的 zip／msi 安裝差異。
- 使用 AI 協助建立專案、`.gitignore`、README 與第一次版本紀錄。

## 重要 Prompt
```text
我在Windows使用者權限下無法安裝管理員程式。
請說明zip版與msi版Node.js的差異，以及如何設定使用者PATH。
```

## AI 建議與我的處理
- **採用：** 專案先設定 `.gitignore`，排除依賴、環境變數與系統檔案。
- **採用：** 分離環境與專案資料夾，並使用 Git記錄修改。
- **自行驗證：** 執行 `node --version`、`npm --version`、`git --version`，不能只相信安裝指令。

## 我學到的概念
- Git、VS Code、Node.js 與 GitHub 承擔不同角色。
- `.gitignore`應在安裝套件前建立。
- Commit 應保存可讀的功能版本，而不是只在期末一次大量提交。

## 除錯或修正
- 環境指令失敗時先確認 PATH、終端機是否重啟以及實際安裝位置。
- 不把密鑰、帳號資料或大型依賴放進 repository。
