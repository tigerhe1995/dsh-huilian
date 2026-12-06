# 回涟 / Hui Lian

DSH（DeepSeek Harness）Web 端外观增强插件，为「画境 / painted-realm」补上三件事：

1. **自定义壁纸** —— 上传图片作全窗背景，支持透明度、模糊、暗化遮罩
2. **思考态动图** —— 把「深度求索中」状态行换成自己的 GIF，可调尺寸与像素锐利度，并轮播语录
3. **会话状态标志** —— 左侧会话列表的状态点
   - 思考中：小鲸鱼转圈 / 原版圆环 / **自主上传动图**
   - 已完成：鲸尾 / 明珠 / 原版绿点 / **自主上传图片**
   - 两个元素各自独立的尺寸拖条（10–28px / 8–18px）

## 依赖

设置界面由画境（`dsh-painted-realm`）的设置页承载：本插件在加载时注册
`window.__huilianPanel`，画境渲染设置页末尾时调用它，从而让「壁纸与动效」
和「会话状态标志」出现在同一页里。

**因此需要同时安装并启用 [`dsh-painted-realm`](https://www.npmjs.com/package/dsh-painted-realm)。**

## 安装

```bash
# 在 DSH profile 目录内
npm install <本仓库路径或 tarball>
```

然后把 `@local/dsh-huilian` 加入 profile 的 bundles，重启 DSH。

## 使用

设置 → **回涟** → 页面最下方：

- 壁纸 / 思考态动图 / 会话状态标志三组设置
- 配置保存在本机 localStorage，上传的文件存放在
  `%APPDATA%\dsh-desktop\harness\dsh-huilian\`

## 数据目录

```
<DSH_HOME>/dsh-huilian/
├─ bg/        壁纸（≤ 20 MB，PNG / JPEG / WebP / GIF）
├─ thinking/  思考态动图（≤ 15 MB，GIF / PNG / WebP）
├─ spin/      思考中标志（≤ 8 MB）
├─ dot/       已完成标志（≤ 8 MB）
└─ report.log 诊断上报
```

## 许可

代码以 MIT 发布，见 [LICENSE](./LICENSE)。

`assets/default-whale.gif` / `default-whale.png` 来自
[dsh-plugin-wallpaper-engine](https://www.npmjs.com/package/dsh-plugin-wallpaper-engine)
（MIT, © 2026 elysia395），详见 [NOTICE.md](./NOTICE.md)。

内置的鲸鱼与鲸尾图形为本仓库原创内联 SVG。

## 开发

```bash
node --check client.js
node --check index.js
```
