# 回涟 / Hui Lian

**一个插件，四项能力。** 这是我自己的 DSH Web 主题，从这三个来源移植、合并而成：

| 能力 | 来源 | 许可 |
|---|---|---|
| 深海配色令牌（47 个） | 原创 | — |
| 自定义壁纸 | `dsh-plugin-wallpaper-engine` 1.5.2 | MIT, (c) 2026 elysia395 |
| 对话气泡 | `dsh-painted-realm`（气泡方案） | MIT |
| 思考态动图 | `dsh-plugin-wallpaper-engine` 1.5.2 | MIT, (c) 2026 elysia395 |

设置位置：**设置 → 插件 → 回涟**。

## 一、配色（47 个令牌）

用官方 `ctx.theme.overrideTokens(source, tokens)` 在**内置浅色/深色主题之上**叠一层。每个令牌必须同时给 `light` 与 `dark`，切昼夜时这层颜色跟着换；没覆盖的令牌保持 DSH 原值。

| 组 | 数量 | 覆盖对象 |
|---|---|---|
| 背景层 | 12 | 应用底色、三级抬升面、侧边栏、气泡、输入框、菜单、回合触发条 |
| 边框 | 4 | 三级边框 + 选中态 |
| 文字 | 7 | 主/次/三级文字、shimmer、**思考态专用两色**、链接 |
| 品牌与状态 | 9 | 品牌色、成功/警告/错误/空闲/完成/业务态 |
| 控件与交互 | 8 | 主按钮、悬停底色、卡片悬停、焦点环、滚动条 |
| Markdown | 7 | 代码块、标题栏、行内代码、标签、引用、代码分段 |

深色：`#0b1620` 底 → `#132534` 面 → `#5ec8f2` 高亮
浅色：`#f4f8fb` 底 → `#eef4f9` 面 → `#0284c7` 高亮

## 二、自定义壁纸

- 上传 PNG / JPEG / WebP / GIF，≤ 20 MB，存到 DSH 数据目录的 `dsh-huilian/bg/`
- 铺在最底层：`#hl-bg { position: fixed; inset: 0; z-index: -2 }`，`object-fit: cover`
- 可见性的两个要点（少一个壁纸就被盖死）：
  1. `body[data-hl-bg] { --dsw-alias-bg-base: transparent !important }` —— 必须 `!important`，宿主可能用内联普通声明写该令牌
  2. 必须挂 `body` —— 该令牌是**继承**的，只挂子元素时祖先仍不透明，中栏会变灰
- 调节：壁纸透明度（0–90%，越大越透）、壁纸模糊（0–30px）、暗化遮罩（0–80%，`#hl-scrim` 在 `z-index:-1`）

## 三、对话气泡

`html[data-hl-bubble="1"]` 门控，只碰宿主真实节点：

| 目标 | 选择器 |
|---|---|
| Agent 正文 | `[data-dsh-ag-stage="1"][data-phase="active"] [data-chat-group-part="response"]` |
| Agent 步骤块 | `[data-dsh-ag-stage="1"][data-phase="active"] [data-chat-flow-kind="assistant-step"]` |
| 用户消息 | `[data-message-bubble]` |

样式：`color-mix(layer-1 86%, transparent)` 底 + 1px 边框 + 16px 圆角 + `backdrop-filter: blur(14px) saturate(1.12)` + 柔和投影。因为引用的是令牌，颜色自动跟随配色与昼夜。

## 四、思考态动图

- 锁定 `[data-chat-running]` 状态行，在行内原生 `svg` 父盒前插入 `img[data-hl-icon]` 并隐藏原图标盒
- 文案改写经 TreeWalker 同步文本节点与 `[data-shimmer-text]` 装饰层，保留「，用时 X 秒」后缀
- 三态来源：官方原生 / 默认大肥鱼 / 自定义动图；尺寸 28–48px；≤ 64px 像素小人自动像素锐利
- 15 句语录，每 3.6 秒轮播；切「官方原生」立即移除全部注入
- 素材存 DSH 数据目录的 `dsh-huilian/thinking/`，默认大肥鱼在包内 `assets/`

## 路由

一次注册、前缀 `/huilian`：

| 路径 | 方法 | 作用 |
|---|---|---|
| `/huilian/bg` | GET / POST / DELETE | 自定义壁纸 |
| `/huilian/thinking` | GET / POST / DELETE | 思考态动图 |
| `/huilian/thinking/default` | GET / HEAD | 包内默认大肥鱼 |

## 冲突提示

- `dsh-plugin-wallpaper-engine` 也画壁纸且同样改 `--dsw-alias-bg-base` —— 同时启用会互相盖住，**只留一个**
- `dsh-painted-realm` 的气泡走它自己的 `data-painted-realm-veil="bubble"` —— 与本插件并存会叠两层边框，建议只留一个

## 后续扩展方向

| 想加的效果 | 做法 |
|---|---|
| 换色 | 改 `client.js` 的 `TOKENS` |
| 换语录 | 改 `QUOTES` 数组 |
| 加对话薄纱 / 景深 | 在 `CSS` 里加 `[data-dsh-ag-stage="1"][data-phase="active"]::before` 规则（需要该元素自身定位上下文，先验证） |
| 换图标 | 用 `ctx.theme.register({ icons })`（另一套接口） |
| 定时换色 | `apply` 里挂定时器改 `overrideTokens` 的值 |