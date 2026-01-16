# 狼人杀（Express + Socket.IO + SPA 完整适配）

本包将**后端（server.js）**与**前端单页应用（SPA）**适配打通：
- 同源服务：Express 托管 `public/`，Socket.IO 与页面同源（无需 CORS）。
- SPA：所有页面在 `index.html` 的 `<template>` 中；`app.js` 实现哈希路由与视图挂载。
- 事件映射：前端按钮与服务端事件一一对应（`startGame`/`nightAction`/`voteDay`/`hunterShoot` 等）。
- 自动导航：收到 `roomUpdate.phase` 后前端自动切换视图（lobby→config / night→night / day→vote / ended→end）。
- 顶部倒计时：使用 `roomUpdate.timers.phaseEndsAt` 显示阶段剩余时间。

## 本地运行
```bash
npm ci   # 如无锁文件，使用 npm install
npm start
# 打开 http://localhost:3000
```

## Render 部署（绑定 GitHub）
- Build Command：`npm ci`（推荐，需 `package-lock.json`）或临时用 `npm install`
- Start Command：`node server.js`
- 进程必须监听 `0.0.0.0:$PORT`（本项目已配置）。

## 使用说明
1. 打开首页（`#/config`），输入昵称：
   - **创建房间**（房主）或 **加入房间**（房间号 4 位）。
2. 房主在“角色选择”中设定各角色数量，**总人数需等于当前房间玩家数**。
3. 点击 **开始游戏**，后端立刻进入**夜晚阶段**：
   - 每名玩家根据自己的角色，前端进入对应的**夜间行动**页（狼人/预言家/守卫/女巫）。
4. 夜晚结算 → 白天投票：前端进入 **投票放逐** 页；实时显示票数（`roomUpdate.votes` 聚合）。
5. 结算胜负后进入 **结束页**。

> 若你要保留“发牌动画/发言阶段”等可视化过场，可在 `roomUpdate` 进入夜晚/白天前短暂停留再切页；当前版本以**与后端严格对齐**为优先。
