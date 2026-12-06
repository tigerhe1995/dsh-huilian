# 回涟 / Hui Lian

DSH（DeepSeek Harness）Web 端外观插件，**单包含全部能力**：

## 一、外观内核（内置画境 painted-realm 1.1.0 构建产物，已改名为回涟）

- 5 套主题：海屿 / 晨曦 / 云穹 / 青釉 / 星穹
- 4 套全窗画风：极简 / 矢量 / 动漫 / 像素
- 侧边栏样式与磨砂质感
- 6 种对话背景（含气泡）
- 像素吉祥物与快捷浮层
- 界面精调（圆角 / 超椭圆 / 面板浓度）

## 二、回涟自有

1. **自定义壁纸** —— 上传图片作全窗背景，可调透明度、模糊、暗化遮罩
2. **思考态动图** —— 把「深度求索中」状态行换成自己的 GIF，可调尺寸与像素锐利度，轮播语录
3. **会话状态标志** —— 左侧会话列表状态点
   - 思考中：小鲸鱼转圈 / 原版圆环 / 自主上传动图
   - 已完成：鲸尾 / 明珠 / 原版绿点 / 自主上传图片
   - 两个元素各自独立尺寸拖条

## 结构说明

DSH 规定**一个包只能有一个 `./client` 客户端入口**，因此内核客户端与回涟客户端被合并进同一个模块：

```
client.js        456 KB   内核 386 KB + 回涟 68 KB，内联为一个模块
lib/index.js     合并后的宿主入口（同时挂载两套路由）
lib/realm-host.js    外观内核宿主：/api/dsh-painted-realm/*
lib/huilian-host.js  回涟宿主：/huilian/bg、/thinking、/spin、/dot、/report
assets/          素材（背景、吉祥物、字体、默认大肥鱼）
```

这样做的好处：插件列表只有一个条目，卸载即整体移除，不会留下孤儿包。
代价：**内核升级时无法自动跟随**，需要重新取上游代码并重做一次内联。

## 素材与许可（重要）

本仓库**不包含**画境的吉祥物插画、场景背景与字体（它们适用各自独立许可，不随 MIT 授予）。

开箱即用是怎么做到的：`package.json` 里把内核素材的来源声明为依赖 ——

```json
"dependencies": { "dsh-painted-realm": "1.1.0" }
```

安装本插件时，npm 会从画境原作者处取回这些素材；本插件的宿主按以下顺序自动定位素材目录：

1. 包内 `assets/`（开发者本机有完整素材时优先）
2. `node_modules/dsh-painted-realm/assets`（依赖安装位置，会自动解析）
3. 相邻安装位置与工作目录下的同名路径

因此从仓库安装即可正常显示画风背景与吉祥物，而素材并未在本仓库中被二次分发。

## 安装

```bash
# 在 DSH profile 目录内
npm install <本仓库路径或 tarball>
```

然后把 `@local/dsh-huilian` 加入 profile 的 bundles，重启 DSH。

## 使用

设置 → **回涟**，页面上依次是主题、画风、侧边栏、对话背景、吉祥物、界面精调，末尾是壁纸 / 思考态动图 / 会话状态标志。

配置保存在本机 localStorage；上传文件存放在：

```
<DSH_HOME>/dsh-huilian/
├─ bg/        壁纸（≤ 20 MB）
├─ thinking/  思考态动图（≤ 15 MB）
├─ spin/      思考中标志（≤ 8 MB）
└─ dot/       已完成标志（≤ 8 MB）
```

## 许可

代码以 MIT 发布，见 [LICENSE](./LICENSE)。

`assets/` 中的吉祥物插画、场景背景与字体来自 `dsh-painted-realm`，适用其各自独立许可，**不随 MIT 授予**，详见 [NOTICE.md](./NOTICE.md)。

`assets/default-whale.gif` / `default-whale.png` 来自 `dsh-plugin-wallpaper-engine`（MIT, © 2026 elysia395）。

内置的鲸鱼与鲸尾图形为本仓库原创内联 SVG。
