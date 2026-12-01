# 闪耀优俊少女工具集

本项目基于 [mikumifa/uma-tools 的 ad26154 版本](https://github.com/mikumifa/uma-tools/tree/ad26154534ddbf24ae1561090c1590226fa0c143) 整理，提供身位图计算、种马设计、活动情报和日服前瞻。模拟器和界面亦源于 [alpha123/uma-skill-tools](https://github.com/alpha123/uma-skill-tools) 和 [alpha123/uma-tools](https://github.com/alpha123/uma-tools)。感谢原作者及贡献者。代码沿用 [GPL-3.0-or-later](LICENSE)。

2026-12-01 发布整理记录：保留可编辑的前端和模拟器源码、生成后的游戏数据与页面素材。构建直接使用仓库内的数据。Pages 发布时会在页面顶部加入指向当前版本源码的链接。

## 本地修改与预览

使用 Node.js 22 并在仓库根目录运行：

```sh
npm ci
npm run dev
```

打开终端显示的本地网址。界面在 `umalator/src`，模拟逻辑在 `uma-skill-tools`。运行 `npm run build` 生成静态网站，运行 `npm run preview` 预览构建结果。

## 发布到 GitHub Pages

在自己的仓库中打开 **Settings → Pages**，将 **Source** 设为 **GitHub Actions**。推送到 `main` 或 `master` 会触发发布，也可以在 **Actions → Build and Deploy → Run workflow** 手动发布。部署成功后，在 **Settings → Pages** 可以找到网站地址。

## 更新游戏数据

本版本使用随仓库提交的数据快照。在完整原项目中按其说明刷新游戏数据后，将更新的 `umalator/data`、`uma-skill-tools/data` 和 `umalator/public` 同步到此仓库，再构建发布。
