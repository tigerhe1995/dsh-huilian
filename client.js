/**
 * 回涟 / Hui Lian —— 单插件四合一主题。
 *
 *   1) 颜色      官方 ctx.theme.overrideTokens 叠 47 个令牌（浅/深各一套）
 *   2) 壁纸      上传图片铺在 z-index:-2，并把 --dsw-alias-bg-base 清透
 *   3) 对话气泡  Agent 正文 / 用户消息套主题磨砂气泡
 *   4) 思考态动图 替代「深度求索中」状态行的图标并轮播语录
 *
 * 前三项的做法来自 dsh-plugin-wallpaper-engine（MIT, (c) 2026 elysia395）与
 * dsh-painted-realm（MIT）；思考态模块同样移植自 wallpaper-engine 1.5.2。
 *
 * 想改主题：只改 TOKENS、CSS 与 QUOTES 三段。
 */
window.__ModuleLoader__.load({
  id: '@local/dsh-huilian',
  factory(require) {
    const React = require('react');
    const h = React.createElement;

    /* 画境（painted-realm）已整包内置：重叠功能一律以画境为准，
       回涟只保留「自定义壁纸」与「思考态动图」两项。 */
    const PAINTED = true;
    const VENDOR_CLIENT = '/huilian/vendor-client.js';

    const PKG = '@local/dsh-huilian';
    const ROOT = '/huilian';
    const BG_ROUTE = ROOT + '/bg';
    const TI_ROUTE = ROOT + '/thinking';
    const TI_DEFAULT = ROOT + '/thinking/default';
    const SPIN_ROUTE = ROOT + '/spin';
    const DOT_ROUTE = ROOT + '/dot';
    const STORE_KEY = '{{SECRET_huilian_store_key}}';
    const STYLE_ID = 'hl-style';
    const BG_MAX = 20 * 1024 * 1024;
    const TI_MAX = 15 * 1024 * 1024;
    const QUOTE_MS = 3600;
    const ROW_SELECTOR = '[data-chat-running]';
    const SHIMMER_ATTR = 'data-shimmer-text';
    const ICON_ATTR = 'data-hl-icon';
    const ORIG_ATTR = 'data-hl-orig-icon';
    const SOURCE_LABELS = ['深度求索中', 'Deep diving', 'Thinking'];
    const SIZE_PRESETS = [28, 36, 44];

    /* ── 颜色令牌 ─────────────────────────────────────────────── */
    const TOKENS = {
      '--dsw-alias-bg-base':            { light: '#f4f8fb', dark: '#0b1620' },
      '--dsw-alias-bg-layer-1':         { light: '#ffffff', dark: '#0f1e2b' },
      '--dsw-alias-bg-layer-2':         { light: '#eef4f9', dark: '#132534' },
      '--dsw-alias-bg-layer-3':         { light: '#e3edf5', dark: '#182e40' },
      '--dsw-alias-bg-overlay':         { light: '#ffffff', dark: '#0f1e2b' },
      '--dsw-specific-sidebar-fill':    { light: '#eaf2f8', dark: '#0a141d' },
      '--dsw-specific-bubble':          { light: '#e6f0f8', dark: '#16344a' },
      '--dsw-specific-bubble-highlight':{ light: '#d7e8f4', dark: '#1d425c' },
      '--dsw-specific-input-major':     { light: '#ffffff', dark: '#10202e' },
      '--dsw-specific-selector':        { light: '#e6eff7', dark: '#1a3247' },
      '--dsw-menu-surface-fill':        { light: '#ffffff', dark: '#102130' },
      '--dsw-alias-turn-trigger-bg':    { light: '#e9f1f8', dark: '#12222f' },
      '--dsw-alias-border-l1':          { light: '#d5e3ed', dark: '#1d3446' },
      '--dsw-alias-border-l2':          { light: '#c0d4e2', dark: '#27455c' },
      '--dsw-alias-border-l3':          { light: '#a9c3d6', dark: '#33586f' },
      '--dsw-alias-border-selected':    { light: '#0284c7', dark: '#5ec8f2' },
      '--dsw-alias-label-primary':      { light: '#0f2233', dark: '#e6f1f8' },
      '--dsw-alias-label-secondary':    { light: '#465f73', dark: '#a8c4d6' },
      '--dsw-alias-label-tertiary':     { light: '#7d94a6', dark: '#6f8ea3' },
      '--dsw-alias-label-shimmer':      { light: '#38bdf8', dark: '#cfeaf7' },
      '--dsw-alias-label-deep-diving':  { light: '#0284c7', dark: '#5ec8f2' },
      '--dsw-alias-label-deep-diving-shimmer': { light: '#38bdf8', dark: '#9be3ff' },
      '--dsw-alias-link':               { light: '#0369a1', dark: '#7dd3fc' },
      '--dsw-alias-brand-primary':      { light: '#0284c7', dark: '#38bdf8' },
      '--dsw-alias-brand-text':         { light: '#0369a1', dark: '#7dd3fc' },
      '--dsw-alias-state-success-primary':   { light: '#059669', dark: '#34d399' },
      '--dsw-alias-state-warn-primary':      { light: '#d97706', dark: '#fbbf24' },
      '--dsw-alias-state-error-primary':     { light: '#dc2626', dark: '#f87171' },
      '--dsw-alias-state-idle-primary':      { light: '#94a3b8', dark: '#64748b' },
      '--dsw-alias-state-done-primary':      { light: '#059669', dark: '#34d399' },
      '--dsw-alias-state-business-primary':  { light: '#0284c7', dark: '#38bdf8' },
      '--dsw-alias-state-business-tertiary': { light: '#7dd3fc', dark: '#1d425c' },
      '--dsw-alias-button-primary-fill':     { light: '#0284c7', dark: '#0e7490' },
      '--dsw-alias-button-primary-hover':    { light: '#0369a1', dark: '#155e75' },
      '--dsw-alias-interactive-bg-hover':    { light: '#e2eef7', dark: '#17303f' },
      '--dsw-alias-interactive-bg-hover-solid': { light: '#dbe9f4', dark: '#1a3446' },
      '--dsw-alias-card-fill-hover':         { light: '#f0f6fb', dark: '#132636' },
      '--dsw-focus-ring-color':              { light: '#0284c7', dark: '#5ec8f2' },
      '--dsw-alias-scrollbar-bg-l1':         { light: '#c9dae7', dark: '#1b3143' },
      '--dsw-alias-scrollbar-hover-l1':      { light: '#a9c3d6', dark: '#2a4a62' },
      '--dsw-alias-markdown-code-block':        { light: '#eef4f9', dark: '#0e1b26' },
      '--dsw-alias-markdown-code-block-banner': { light: '#e3edf5', dark: '#132533' },
      '--dsw-alias-markdown-inline-code':       { light: '#e6f0f8', dark: '#17303f' },
      '--dsw-alias-markdown-tag':               { light: '#e0eef9', dark: '#14303f' },
      '--dsw-alias-markdown-citation':          { light: '#e0eef9', dark: '#14303f' },
      '--dsw-alias-markdown-code-segment-selected':   { light: '#ffffff', dark: '#1a3446' },
      '--dsw-alias-markdown-code-segment-unselected': { light: '#e3edf5', dark: '#0e1b26' },
    };

    /* ── 思考态语录 ───────────────────────────────────────────── */
    const QUOTES = [
      'deep... deep... 正在深潜求索中',
      '大肥鱼甩尾思考中，莫催莫催',
      '吃白饭的大肥鱼正在努力干活中…',
      '大肥鱼干完两碗大白饭，正在蓄力思考',
      '就吃一碗白饭而已，这就给你写代码',
      '大肥鱼吐泡泡中，算力全开',
      '正在呼叫梁总借点显存…',
      '服务器繁忙？才没有，本鱼在憋大招',
      '大肥鱼翻身中，灵感正在上浮',
      '大肥鱼啃着白饭狂算 Token 中',
      'R1 脑回路狂转中，正在打捞最优解',
      '再添半碗白饭，最优解马上端上来',
      '正在狂嚼 Token，马上吐出答案',
      '深海声呐扫描中，锁定目标代码',
      '鱼脑过载警告，但问题不大！',
    ];

    /* ── 样式 ─────────────────────────────────────────────────── */
    const CSS = `
#hl-bg { position: fixed; inset: 0; z-index: -2; overflow: hidden; pointer-events: none; background: transparent; }
#hl-bg img { width: 100%; height: 100%; object-fit: cover; object-position: center; display: block;
  pointer-events: none; opacity: var(--hl-bg-opacity, 1); filter: blur(var(--hl-bg-blur, 0px)); }
#hl-scrim { position: fixed; inset: 0; z-index: -1; pointer-events: none; background: #000; opacity: var(--hl-scrim, 0.25); }
html[data-hl-bg], body[data-hl-bg] { --dsw-alias-bg-base: transparent !important; background-color: transparent !important; background-image: none !important; }
html[data-ds-dark-theme][data-hl-bg], body[data-ds-dark-theme][data-hl-bg] { --dsw-alias-bg-base: transparent !important; background-color: transparent !important; }
/* 玻璃面：壁纸在场时把不透明面板改成半透明，否则壁纸只会出现在缝隙里 */
body[data-hl-bg]:not([data-ds-dark-theme]) {
  --dsw-alias-bg-layer-1: rgba(255, 255, 255, calc(0.70 * var(--hl-density, 1))) !important;
  --dsw-alias-bg-layer-2: rgba(238, 244, 249, calc(0.68 * var(--hl-density, 1))) !important;
  --dsw-alias-bg-layer-3: rgba(227, 237, 245, calc(0.66 * var(--hl-density, 1))) !important;
  --dsw-alias-bg-overlay: rgba(255, 255, 255, calc(0.88 * var(--hl-density, 1))) !important;
  --dsw-specific-sidebar-fill: rgba(234, 242, 248, calc(0.66 * var(--hl-density, 1))) !important;
  --dsw-specific-input-major: rgba(255, 255, 255, calc(0.80 * var(--hl-density, 1))) !important;
  --dsw-specific-selector: rgba(230, 239, 247, calc(0.70 * var(--hl-density, 1))) !important;
  --dsw-menu-surface-fill: rgba(255, 255, 255, calc(0.88 * var(--hl-density, 1))) !important;
  --dsw-specific-bubble: rgba(230, 240, 248, calc(0.78 * var(--hl-density, 1))) !important;
  --dsw-specific-bubble-highlight: rgba(215, 232, 244, calc(0.82 * var(--hl-density, 1))) !important;
}

/* 壁纸在场时的可读性强化：
   壁纸是亮色时，浅灰文字（思考区、次要说明）对比度会掉到看不清。
   做法：把 secondary / tertiary / shimmer 三档文字整体往高对比方向抬，
   并给「思考区」单独兜一个下限颜色，保证不会被壁纸冲淡。 */
body[data-ds-dark-theme][data-hl-bg] {
  --dsw-alias-label-secondary: #bdd4e4 !important;
  --dsw-alias-label-tertiary: #9fb9cc !important;
  --dsw-alias-label-shimmer: #e6f6ff !important;
}
body[data-hl-bg]:not([data-ds-dark-theme]) {
  --dsw-alias-label-secondary: #384e5f !important;
  --dsw-alias-label-tertiary: #526c7c !important;
  --dsw-alias-label-shimmer: #0b6b9e !important;
}
html[data-hl-bg] :is([data-chat-group-part="reasoning"], [data-variant="think"]) {
  color: var(--dsw-alias-label-secondary) !important;
}
html[data-hl-bg] :is([data-chat-group-part="reasoning"], [data-variant="think"]) :is(span, p, div, li) {
  color: inherit !important;
}
html[data-hl-bg] [data-chat-group-part="reasoning"] [data-shimmer-text] {
  color: var(--dsw-alias-label-shimmer) !important;
}
/* 设置面板：壁纸在场时改成不透明的磨砂卡片，保证可读性（气泡式外观） */
html[data-hl-bg] body:not([data-ds-dark-theme]) [role="dialog"] {
  background: #ffffff !important;
  border: 1px solid rgba(192, 212, 226, 0.9) !important;
  border-radius: calc(18px * var(--hl-radius, 1)) !important;
  box-shadow: 0 24px 64px rgba(15, 34, 51, 0.18) !important;
}
html[data-hl-bg] body[data-ds-dark-theme] [role="dialog"] {
  background: #0f1e2b !important;
  border: 1px solid rgba(39, 69, 92, 0.9) !important;
  border-radius: calc(18px * var(--hl-radius, 1)) !important;
  box-shadow: 0 24px 64px rgba(0, 0, 0, 0.55) !important;
}
html[data-hl-bg] [role="dialog"] [data-slot^="settings."] {
  background-color: transparent !important;
}
body[data-ds-dark-theme][data-hl-bg] {
  --dsw-alias-bg-layer-1: rgba(15, 30, 43, calc(0.68 * var(--hl-density, 1))) !important;
  --dsw-alias-bg-layer-2: rgba(19, 37, 52, calc(0.64 * var(--hl-density, 1))) !important;
  --dsw-alias-bg-layer-3: rgba(24, 46, 64, calc(0.62 * var(--hl-density, 1))) !important;
  --dsw-alias-bg-overlay: rgba(15, 30, 43, 0.90) !important;
  --dsw-specific-sidebar-fill: rgba(10, 20, 29, calc(0.62 * var(--hl-density, 1))) !important;
  --dsw-specific-input-major: rgba(16, 32, 46, calc(0.78 * var(--hl-density, 1))) !important;
  --dsw-specific-selector: rgba(26, 50, 71, calc(0.68 * var(--hl-density, 1))) !important;
  --dsw-menu-surface-fill: rgba(16, 33, 48, calc(0.90 * var(--hl-density, 1))) !important;
  --dsw-specific-bubble: rgba(22, 52, 74, calc(0.72 * var(--hl-density, 1))) !important;
  --dsw-specific-bubble-highlight: rgba(29, 66, 92, calc(0.78 * var(--hl-density, 1))) !important;
}

html[data-hl-bubble="1"] :is(
  [data-chat-group-part="response"]:not([hidden]):not(:empty):not(:has(> [data-slot="conversation.chat.node"]:empty)),
  [data-chat-flow-kind="assistant-step"]:not([data-chat-group-part]):not([hidden]):not(:empty)
    :not(:has([data-variant="think"])):has(:is(p, pre, ul, ol, h1, h2, h3, blockquote, table))
) {
  background: color-mix(in srgb, var(--dsw-alias-bg-layer-1) 86%, transparent) !important;
  border: 1px solid var(--dsw-alias-border-l2) !important;
  border-radius: calc(16px * var(--hl-radius, 1)) !important;
  corner-shape: superellipse(var(--hl-corner, 1.35));
  padding: 13px 17px !important;
  backdrop-filter: blur(14px) saturate(1.12);
  box-shadow: 0 6px 24px rgba(8, 20, 30, 0.10) !important;
}
/* 气泡扩展：头部 / 回合尾部 / 操作行 / 底部统计条
   注意：[data-slot] 包装元素是 display:contents（无盒子），样式加在它身上无效，
   所以由 JS 找到真正有尺寸的子元素再打上 .hl-bub。 */
/* 会话行标志：自主上传（GIF/PNG/WebP）——图片自带动画，所以关掉旋转 */
body[data-hl-spin="gif"] [data-slot="sidebar"] svg[data-state="ongoing"] {
  flex: none !important;
  width: var(--hl-spin-size, 18px) !important;
  height: var(--hl-spin-size, 18px) !important;
  background-image: var(--hl-spin-img, none) !important;
  background-repeat: no-repeat;
  background-position: center;
  background-size: contain;
  animation: none !important;
}
body[data-hl-spin="gif"] [data-slot="sidebar"] svg[data-state="ongoing"] > * {
  display: none !important;
}
body[data-hl-dot="gif"] [data-slot="sidebar"] span[data-state="done"] {
  width: var(--hl-dot-size, 11px) !important;
  height: var(--hl-dot-size, 11px) !important;
  min-width: 0 !important;
  background-image: var(--hl-dot-img, none) !important;
  background-repeat: no-repeat;
  background-position: center;
  background-size: contain !important;
}
body[data-hl-dot="gif"] [data-slot="sidebar"] span[data-state="done"]::before,
body[data-hl-dot="gif"] [data-slot="sidebar"] span[data-state="done"]::after {
  content: none !important;
  display: none !important;
}
/* 会话行「已完成」标志：原生是 span[data-state=done]，颜色取自 success 令牌。
   这里按设置替换成鲸尾 / 明珠 / 原版，圆点和它的伪元素一并接管。 */
body[data-hl-dot="whale"] [data-slot="sidebar"] span[data-state="done"],
body[data-hl-dot="pearl"] [data-slot="sidebar"] span[data-state="done"] {
  width: var(--hl-dot-size, 11px) !important;
  height: var(--hl-dot-size, 11px) !important;
  min-width: 0 !important;
  background-repeat: no-repeat;
  background-position: center;
  background-size: contain;
}
body[data-hl-dot="whale"] [data-slot="sidebar"] span[data-state="done"]::before,
body[data-hl-dot="whale"] [data-slot="sidebar"] span[data-state="done"]::after,
body[data-hl-dot="pearl"] [data-slot="sidebar"] span[data-state="done"]::before,
body[data-hl-dot="pearl"] [data-slot="sidebar"] span[data-state="done"]::after {
  content: none !important;
  display: none !important;
}
body[data-hl-dot="whale"][data-hl-dot-tone="cyan"] [data-slot="sidebar"] span[data-state="done"] {
  background-image: url("data:image/svg+xml;charset=utf-8,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24'%3E%3Cpath fill='%235ec8f2' d='M12 3c2.5 4.6 5 8.6 8.6 11.6-3.1.5-5.7 1.9-8.6 4.6-2.9-2.7-5.5-4.1-8.6-4.6C6.9 11.6 9.4 7.6 12 3z'/%3E%3C/svg%3E") !important;
}
body[data-hl-dot="whale"][data-hl-dot-tone="green"] [data-slot="sidebar"] span[data-state="done"] {
  background-image: url("data:image/svg+xml;charset=utf-8,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24'%3E%3Cpath fill='%2334d399' d='M12 3c2.5 4.6 5 8.6 8.6 11.6-3.1.5-5.7 1.9-8.6 4.6-2.9-2.7-5.5-4.1-8.6-4.6C6.9 11.6 9.4 7.6 12 3z'/%3E%3C/svg%3E") !important;
}
body[data-hl-dot="whale"][data-hl-dot-tone="gold"] [data-slot="sidebar"] span[data-state="done"] {
  background-image: url("data:image/svg+xml;charset=utf-8,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24'%3E%3Cpath fill='%23fbbf24' d='M12 3c2.5 4.6 5 8.6 8.6 11.6-3.1.5-5.7 1.9-8.6 4.6-2.9-2.7-5.5-4.1-8.6-4.6C6.9 11.6 9.4 7.6 12 3z'/%3E%3C/svg%3E") !important;
}
body[data-hl-dot="pearl"][data-hl-dot-tone="cyan"] [data-slot="sidebar"] span[data-state="done"] {
  background: #5ec8f2 !important;
  border-radius: 50% !important;
  box-shadow: 0 0 0 2px color-mix(in srgb, #5ec8f2 28%, transparent) !important;
}
body[data-hl-dot="pearl"][data-hl-dot-tone="green"] [data-slot="sidebar"] span[data-state="done"] {
  background: #34d399 !important;
  border-radius: 50% !important;
  box-shadow: 0 0 0 2px color-mix(in srgb, #34d399 28%, transparent) !important;
}
body[data-hl-dot="pearl"][data-hl-dot-tone="gold"] [data-slot="sidebar"] span[data-state="done"] {
  background: #fbbf24 !important;
  border-radius: 50% !important;
  box-shadow: 0 0 0 2px color-mix(in srgb, #fbbf24 28%, transparent) !important;
}
/* 会话行「思考中」：把小鲸鱼画在状态点上并让它转圈（原生 svg 内是两个 circle，隐藏后用背景图替代） */
@keyframes hl-spin {
  from { transform: rotate(0deg); }
  to { transform: rotate(360deg); }
}
body[data-hl-spin="whale"] [data-slot="sidebar"] svg[data-state="ongoing"] {
  flex: none !important;
  width: var(--hl-spin-size, 18px) !important;
  height: var(--hl-spin-size, 18px) !important;
  background-repeat: no-repeat;
  background-position: center;
  background-size: contain;
  animation: hl-spin 1.6s linear infinite;
}
body[data-hl-spin="whale"] [data-slot="sidebar"] svg[data-state="ongoing"] > * {
  display: none !important;
}
body[data-hl-spin="whale"]:not([data-ds-dark-theme]) [data-slot="sidebar"] svg[data-state="ongoing"] {
  background-image: url("data:image/svg+xml;charset=utf-8,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24'%3E%3Cpath fill='%230284c7' d='M2.6 13.4c0-2.6 2.2-4.6 5-4.6 1.4 0 2.7.6 3.6 1.5.9-1.3 2.4-2.1 4-2.1l2.2-2.6v4.3c.8.9 1.3 2 1.3 3.3 0 .9-.8 1.6-1.7 1.6H7.4c-2.3.1-4.8-.4-4.8-1.4z'/%3E%3Ccircle cx='7.6' cy='11.6' r='.9' fill='%23ffffff'/%3E%3C/svg%3E");
}
body[data-hl-spin="whale"][data-ds-dark-theme] [data-slot="sidebar"] svg[data-state="ongoing"] {
  background-image: url("data:image/svg+xml;charset=utf-8,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24'%3E%3Cpath fill='%235ec8f2' d='M2.6 13.4c0-2.6 2.2-4.6 5-4.6 1.4 0 2.7.6 3.6 1.5.9-1.3 2.4-2.1 4-2.1l2.2-2.6v4.3c.8.9 1.3 2 1.3 3.3 0 .9-.8 1.6-1.7 1.6H7.4c-2.3.1-4.8-.4-4.8-1.4z'/%3E%3Ccircle cx='7.6' cy='11.6' r='.9' fill='%230b1620'/%3E%3C/svg%3E");
}
.hl-bub {
  background: color-mix(in srgb, var(--dsw-alias-bg-layer-1) 86%, transparent) !important;
  border: 1px solid var(--dsw-alias-border-l2) !important;
  border-radius: calc(14px * var(--hl-radius, 1)) !important;
  corner-shape: superellipse(var(--hl-corner, 1.35));
  backdrop-filter: blur(14px) saturate(1.1);
  box-shadow: 0 4px 18px rgba(8, 20, 30, 0.10) !important;
  padding: 6px 10px !important;
}
html[data-hl-bubble="1"] [data-message-bubble] {
  background: var(--dsw-specific-bubble) !important;
  border: 1px solid var(--dsw-alias-border-l2) !important;
  border-radius: calc(16px * var(--hl-radius, 1)) !important;
  corner-shape: superellipse(var(--hl-corner, 1.35));
  box-shadow: 0 2px 10px rgba(15, 23, 42, 0.05) !important;
}


/* 侧边栏悬浮卡（零重排版）：
   不设 margin / padding，不设 overflow:hidden —— 侧边栏原有布局框完全不变，
   卡片是用 ::before 在元素内部“画”出来的内嵌块。
   这样内部元素不会因为宽度变小而溢出，也不会被 overflow 裁掉。 */
.hl-sb-card {
  position: relative !important;
  overflow: visible !important;
}
.hl-sb-card::before {
  content: "";
  position: absolute;
  inset: 8px 6px 8px 8px;
  border-radius: calc(18px * var(--hl-radius, 1));
  corner-shape: superellipse(var(--hl-corner, 1.35));
  background: var(--dsw-specific-sidebar-fill);
  border: 1px solid var(--dsw-alias-border-l2);
  box-shadow: 0 10px 32px rgba(8, 20, 30, 0.16);
  backdrop-filter: blur(18px) saturate(1.08);
  pointer-events: none;
  z-index: 0;
}
.hl-sb-card > * { position: relative; z-index: 1; }
img[data-hl-icon] { display: block; }
`;

    /* ── 设置 ─────────────────────────────────────────────────── */
    const DEFAULTS = {
      bg: '', bgOpacity: 0, bgBlur: 0, scrim: 25, bubble: false,
      tiMode: 'default', tiSize: 36, tiCrisp: false, tiFile: '',
      sidebarStyle: 'floating', radiusScale: 1, cornerExp: 1.35, density: 1,
      spinStyle: 'whale', spinSize: 18,
      dotStyle: 'whale', dotSize: 11, dotTone: 'cyan', spinFile: '', dotFile: '',
    };

    function normalize(raw) {
      const p = raw && typeof raw === 'object' ? raw : {};
      const clamp = (v, lo, hi, def) => {
        const n = Number(v);
        return Number.isFinite(n) ? Math.max(lo, Math.min(hi, n)) : def;
      };
      const bg = typeof p.bg === 'string' && /^bg-[a-z0-9]{4,16}\.(png|jpg|webp|gif)$/.test(p.bg) ? p.bg : '';
      const tiFile = typeof p.tiFile === 'string' && /^thinking-[a-z0-9]{4,16}\.(gif|png|webp)$/.test(p.tiFile) ? p.tiFile : '';
      let tiMode = p.tiMode === 'official' || p.tiMode === 'custom' ? p.tiMode : 'default';
      if (tiMode === 'custom' && !tiFile) tiMode = 'default';
      return {
        bg,
        bgOpacity: clamp(p.bgOpacity, 0, 90, DEFAULTS.bgOpacity),
        bgBlur: clamp(p.bgBlur, 0, 30, DEFAULTS.bgBlur),
        scrim: clamp(p.scrim, 0, 80, DEFAULTS.scrim),
        bubble: p.bubble === true,
        tiMode,
        tiSize: clamp(p.tiSize, 28, 48, DEFAULTS.tiSize),
        tiCrisp: p.tiCrisp === true,
        tiFile,
        sidebarStyle: p.sidebarStyle === 'docked' ? 'docked' : 'floating',
        radiusScale: clamp(p.radiusScale, 0.6, 2.2, DEFAULTS.radiusScale),
        cornerExp: clamp(p.cornerExp, 1, 2, DEFAULTS.cornerExp),
        density: clamp(p.density, 0.35, 1, DEFAULTS.density),
        spinStyle: p.spinStyle === 'ring' || p.spinStyle === 'gif' ? p.spinStyle : 'whale',
        spinFile: typeof p.spinFile === 'string' ? p.spinFile : '',
        /* 18 是新默认；测到旧默认 15 时自动放大一档，免得已存设置的人看不到变化 */
        spinSize: clamp(p.spinSize === 15 ? 18 : p.spinSize, 10, 28, DEFAULTS.spinSize),
        dotStyle: p.dotStyle === 'native' || p.dotStyle === 'pearl' || p.dotStyle === 'gif' ? p.dotStyle : 'whale',
        dotFile: typeof p.dotFile === 'string' ? p.dotFile : '',
        dotSize: clamp(p.dotSize, 8, 18, DEFAULTS.dotSize),
        dotTone: p.dotTone === 'green' || p.dotTone === 'gold' ? p.dotTone : 'cyan',
      };
    }

    let themeError = '';
    let ctxDisposeBubbles = null;
    let settings = loadSettings();
    const listeners = new Set();

    function loadSettings() {
      try {
        const raw = window.localStorage.getItem(STORE_KEY);
        return raw ? normalize(JSON.parse(raw)) : { ...DEFAULTS };
      } catch { return { ...DEFAULTS }; }
    }

    function saveSettings() {
      try { window.localStorage.setItem(STORE_KEY, JSON.stringify(settings)); } catch { /* ignore */ }
    }

    function updateSettings(patch) {
      settings = normalize({ ...settings, ...patch });
      saveSettings();
      listeners.forEach((fn) => { try { fn(); } catch { /* ignore */ } });
      syncVisuals();
      syncThinking();
      report('settings');
    }

    function subscribe(fn) {
      listeners.add(fn);
      return () => listeners.delete(fn);
    }

    /* ── 壁纸层 ───────────────────────────────────────────────── */
    function bgUrl() {
      return BG_ROUTE + '?v=' + encodeURIComponent(settings.bg || '0');
    }

    function unmountBg() {
      for (const id of ['hl-bg', 'hl-scrim']) {
        const el = document.getElementById(id);
        if (el) { try { el.remove(); } catch { /* ignore */ } }
      }
      if (document.body) document.body.removeAttribute('data-hl-bg');
      if (document.documentElement) document.documentElement.removeAttribute('data-hl-bg');
    }

    /** 把浏览器端的真实状态报到宿主，便于在磁盘上核对（排查不可见问题时用）。 */
    let reportAt = 0;
    function report(why) {
      const now = Date.now();
      if (now - reportAt < 400 && why === 'mounted') return;
      reportAt = now;
      try {
        const img = document.querySelector('#hl-bg img');
        const payload = {
          why,
          at: new Date().toISOString(),
          bg: settings.bg,
          opacity: settings.bgOpacity,
          blur: settings.bgBlur,
          scrim: settings.scrim,
          bubble: settings.bubble,
          tiMode: settings.tiMode,
          hasLayer: Boolean(document.getElementById('hl-bg')),
          hasScrim: Boolean(document.getElementById('hl-scrim')),
          hasStyle: Boolean(document.getElementById('hl-style')),
          htmlAttr: document.documentElement.getAttribute('data-hl-bg'),
          bodyAttr: document.body ? document.body.getAttribute('data-hl-bg') : null,
          imgSrc: img ? img.getAttribute('src') : null,
          imgLoaded: img ? Boolean(img.complete && img.naturalWidth > 0) : null,
          imgSize: img ? [img.naturalWidth, img.naturalHeight] : null,
          htmlBg: getComputedStyle(document.documentElement).backgroundColor,
          bodyBg: document.body ? getComputedStyle(document.body).backgroundColor : null,
          layer1: getComputedStyle(document.documentElement).getPropertyValue('--dsw-alias-bg-layer-1'),
          baseToken: getComputedStyle(document.documentElement).getPropertyValue('--dsw-alias-bg-base'),
          themeError: themeError,
          layer1Body: document.body ? getComputedStyle(document.body).getPropertyValue('--dsw-alias-bg-layer-1') : null,
          hasSidebarSlot: Boolean(document.querySelector('[data-slot="sidebar"]')),
          sidebarGeom: (() => {
            try {
              const slot = document.querySelector('[data-slot="sidebar"]');
              if (!slot) return null;
              const cs = getComputedStyle(slot);
              const r = slot.getBoundingClientRect();
              const parent = slot.parentElement;
              const pcs = parent ? getComputedStyle(parent) : null;
              return {
                display: cs.display,
                w: Math.round(r.width),
                h: Math.round(r.height),
                radius: cs.borderRadius,
                margin: cs.margin,
                slotClass: slot.className,
                parentTag: parent ? parent.tagName : null,
                parentDisplay: pcs ? pcs.display : null,
                parentRadius: pcs ? pcs.borderRadius : null,
                parentBg: pcs ? pcs.backgroundColor : null,
                appliedClass: Boolean(document.querySelector('.hl-sb-card')),
              };
            } catch (e) { return String((e && e.message) || e); }
          })(),
          layout: scanLayout(),
          bottomStrip: (() => {
            try {
              const vh = window.innerHeight || 800;
              const hits = [];
              const all = Array.from(document.querySelectorAll('body *')).reverse();
              all.forEach((el) => {
                if (hits.length >= 30) return;
                const r = el.getBoundingClientRect();
                if (r.height < 8 || r.height > 64 || r.width < 20) return;
                if (r.bottom <= vh - 140) return;
                const cs = getComputedStyle(el);
                if (cs.display === 'contents') return;
                hits.push({
                  tag: el.tagName,
                  slot: el.getAttribute('data-slot'),
                  cls: String(el.className || '').slice(0, 60),
                  w: Math.round(r.width), h: Math.round(r.height),
                  top: Math.round(r.top), bottom: Math.round(r.bottom),
                  txt: String(el.textContent || '').trim().slice(0, 18),
                });
              });
              return hits;
            } catch (e) { return String((e && e.message) || e); }
          })(),
          bubbled: bubbled.map((el) => { const r = el.getBoundingClientRect(); return { tag: el.tagName, slot: el.getAttribute('data-slot'), w: Math.round(r.width), h: Math.round(r.height), cls: String(el.className || '').slice(0, 70) }; }),
          radiusLive: (() => { try { const b = document.querySelector('[data-message-bubble], [data-chat-group-part="response"]'); return b ? getComputedStyle(b).borderRadius : null; } catch (e) { return null; } })(),
          sidebarAttr: document.documentElement.getAttribute('data-hl-sidebar'),
          radiusVar: getComputedStyle(document.documentElement).getPropertyValue('--hl-radius'),
          sidebarFill: document.body ? getComputedStyle(document.body).getPropertyValue('--dsw-specific-sidebar-fill') : null,
        };
        fetch(ROOT + '/report', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(payload),
        }).catch(() => {});
      } catch { /* ignore */ }
    }
    /** 侧边栏形态：找到真正有尺寸的容器再加 class（slot 包装可能是 display:contents，加样式无效）。 */
    let sidebarApplied = null;
    function sidebarAnchor() {
      const slot = document.querySelector('[data-slot="sidebar"]');
      if (!slot) return { anchor: null, slot: null };
      let node = slot;
      for (let depth = 0; depth < 6 && node; depth += 1) {
        const cs = getComputedStyle(node);
        const rendered = cs.display !== 'contents' && cs.display !== 'none' && node.getBoundingClientRect().width > 0;
        if (rendered) return { anchor: node, slot };
        node = node.parentElement;
      }
      return { anchor: null, slot };
    }

    function applySidebarStyle() {
      const { anchor, slot } = sidebarAnchor();
      if (sidebarApplied && (!anchor || sidebarApplied !== anchor)) {
        try { sidebarApplied.classList.remove('hl-sb-card'); } catch { /* ignore */ }
        sidebarApplied = null;
      }
      if (slot) slot.classList.remove('hl-sb-pad');
      if (!anchor) return;
      if (settings.sidebarStyle === 'floating') {
        anchor.classList.add('hl-sb-card');
        sidebarApplied = anchor;
      } else {
        anchor.classList.remove('hl-sb-card');
        sidebarApplied = null;
      }
    }

    /** 一次性结构扫描：把头部 / 回合尾部 / 操作行 / 统计栏的真实钩子与几何报上去。 */
    function scanLayout() {
      const out = [];
      const push = (el, tag) => {
        if (!el || out.length >= 16) return;
        try {
          const cs = getComputedStyle(el);
          const r = el.getBoundingClientRect();
          out.push({
            k: tag,
            tag: el.tagName,
            slot: el.getAttribute('data-slot'),
            item: el.getAttribute('data-slot-item'),
            turnTail: el.getAttribute('data-turn-tail'),
            aside: el.getAttribute('data-chat-aside'),
            cls: String(el.className || '').slice(0, 90),
            w: Math.round(r.width),
            h: Math.round(r.height),
            disp: cs.display,
            bg: cs.backgroundColor,
            radius: cs.borderRadius,
          });
        } catch { /* ignore */ }
      };
      push(document.querySelector('[data-turn-tail]'), 'turnTail');
      push(document.querySelector('[data-chat-aside]'), 'aside');
      const tl = document.querySelector('[role="tablist"]');
      push(tl, 'tablist');
      if (tl) push(tl.parentElement, 'tablistParent');
      document.querySelectorAll('[data-slot]').forEach((el) => {
        const s = el.getAttribute('data-slot') || '';
        if (/header|assistant|turnTail|composer|footer|usage/i.test(s)) push(el, 'slot:' + s);
      });
      return out;
    }

    /** 把 display:contents 的包装逐层摊平，收集真正有尺寸的盒子。 */
    function realBoxes(el, out, depth) {
      if (!el || depth > 5 || out.length > 40) return out;
      let cs;
      try { cs = getComputedStyle(el); } catch { return out; }
      if (cs.display === 'contents') {
        for (const child of el.children) realBoxes(child, out, depth + 1);
        return out;
      }
      const r = el.getBoundingClientRect();
      if (r.width > 40 && r.height > 8) out.push(el);
      return out;
    }

    let bubbled = [];
    function clearBubbles() {
      for (const el of bubbled) { try { el.classList.remove('hl-bub'); } catch { /* ignore */ } }
      bubbled = [];
    }

    function applyBubbles() {
      if (typeof document === 'undefined') return;
      if (!settings.bubble) { clearBubbles(); return; }
      const anchors = [
        '[data-slot="conversation.header"]',
        '[data-slot="conversation.composer"]',
        '[data-slot="conversation.composer.bar"]',
        '[data-slot="conversation.chat.assistant-actions"]',
        '[data-turn-tail]',
        '[data-slot^="conversation.input"]',
        '[data-slot^="conversation.composer"]',
      ];
      const wanted = [];
      const viewportH = window.innerHeight || 800;
      for (const sel of anchors) {
        document.querySelectorAll(sel).forEach((node) => {
          for (const box of realBoxes(node, [], 0)) {
            const r = box.getBoundingClientRect();
            /* 条状区域才上气泡，避免把整列或整页刷成一块 */
            if (r.height <= 96 && r.width >= 120) { wanted.push(box); continue; }
            /* 底部兜底：贴屏幕底部的细条（用量/统计条）也上气泡 */
            if (r.height <= 64 && r.width >= 220 && r.bottom > viewportH - 140) wanted.push(box);
          }
        });
      }
      /* 底部同排补齐：统计条常由多个小胶囊组成（如“47%”比左右两个窄很多），
         以已被选中的底部胶囊为锚，把它们的同父兄弟一并纳入，避免漏掉窄的。 */
      try {
        const bottomBubbles = wanted.filter((el) => el.getBoundingClientRect().bottom > viewportH - 160);
        const parents = new Set(bottomBubbles.map((el) => el.parentElement).filter(Boolean));
        for (const par of parents) {
          if (par === document.body || par === document.documentElement) continue;
          for (const child of par.children) {
            const r = child.getBoundingClientRect();
            if (r.height > 0 && r.height <= 64 && r.width >= 24 && r.width <= 520) wanted.push(child);
          }
        }
      } catch { /* ignore */ }

      const unique = Array.from(new Set(wanted));
      for (const el of bubbled) {
        if (!unique.includes(el)) { try { el.classList.remove('hl-bub'); } catch { /* ignore */ } }
      }
      for (const el of unique) { try { el.classList.add('hl-bub'); } catch { /* ignore */ } }
      bubbled = unique;
    }

    function mountBg() {
      if (!settings.bg || typeof document === 'undefined' || !document.body) { unmountBg(); return; }
      let layer = document.getElementById('hl-bg');
      if (!layer) {
        layer = document.createElement('div');
        layer.id = 'hl-bg';
        const img = document.createElement('img');
        img.alt = '';
        img.draggable = false;
        layer.appendChild(img);
        document.body.appendChild(layer);
      }
      const img = layer.querySelector('img');
      const url = bgUrl();
      if (img && img.getAttribute('src') !== url) {
        img.setAttribute('src', url);
        img.addEventListener('error', () => { unmountBg(); }, { once: true });
      }
      if (!document.getElementById('hl-scrim')) {
        const scrim = document.createElement('div');
        scrim.id = 'hl-scrim';
        document.body.appendChild(scrim);
      }
      document.body.setAttribute('data-hl-bg', '1');
      document.documentElement.setAttribute('data-hl-bg', '1');
      report('mounted');
    }

    function syncVisuals() {
      if (typeof document === 'undefined') return;
      const root = document.documentElement;
      root.style.setProperty('--hl-bg-opacity', String(1 - settings.bgOpacity / 100));
      root.style.setProperty('--hl-bg-blur', settings.bgBlur + 'px');
      root.style.setProperty('--hl-scrim', String(settings.scrim / 100));
      root.style.setProperty('--hl-radius', String(settings.radiusScale));
      root.style.setProperty('--hl-corner', settings.cornerExp.toFixed(2));
      root.style.setProperty('--hl-density', String(settings.density));
      if (document.body) {
        if (settings.spinStyle === 'whale' || settings.spinStyle === 'gif') {
          document.body.setAttribute('data-hl-spin', settings.spinStyle);
        } else {
          document.body.removeAttribute('data-hl-spin');
        }
      }
      if (settings.spinFile) {
        root.style.setProperty('--hl-spin-img', 'url("' + SPIN_ROUTE + '?v=' + encodeURIComponent(settings.spinFile) + '")');
      } else {
        root.style.removeProperty('--hl-spin-img');
      }
      root.style.setProperty('--hl-spin-size', settings.spinSize + 'px');
      if (document.body) {
        document.body.setAttribute('data-hl-dot', settings.dotStyle);
        document.body.setAttribute('data-hl-dot-tone', settings.dotTone);
      }
      if (settings.dotFile) {
        root.style.setProperty('--hl-dot-img', 'url("' + DOT_ROUTE + '?v=' + encodeURIComponent(settings.dotFile) + '")');
      } else {
        root.style.removeProperty('--hl-dot-img');
      }
      root.style.setProperty('--hl-dot-size', settings.dotSize + 'px');
      root.setAttribute('data-hl-sidebar', settings.sidebarStyle);
      if (!PAINTED) { applySidebarStyle(); applyBubbles(); }
      if (settings.bubble) root.setAttribute('data-hl-bubble', '1');
      else root.removeAttribute('data-hl-bubble');
      mountBg();
    }

    /* ── 思考态运行时 ─────────────────────────────────────────── */
    let observer = null;
    let quoteTimer = null;
    let quoteIndex = 0;
    let patching = false;
    const origText = typeof WeakMap === 'function' ? new WeakMap() : null;
    const origShimmer = typeof WeakMap === 'function' ? new WeakMap() : null;

    function iconInfo() {
      if (settings.tiMode === 'official') return null;
      const custom = settings.tiMode === 'custom' && Boolean(settings.tiFile);
      return {
        isCustom: custom,
        sizePx: settings.tiSize,
        crisp: custom && settings.tiCrisp,
        src: custom
          ? TI_ROUTE + '?v=' + encodeURIComponent(settings.tiFile)
          : TI_DEFAULT + '?v=1',
      };
    }

    function replaceLabel(value, replacement) {
      if (typeof value !== 'string' || !value || !replacement) return value;
      for (const source of SOURCE_LABELS.concat(QUOTES)) {
        if (source && value.indexOf(source) !== -1) return value.split(source).join(replacement);
      }
      return value;
    }

    function styleIcon(image, info) {
      const sig = [info.src, info.sizePx, info.isCustom ? '1' : '0', info.crisp ? '1' : '0'].join('|');
      if (image.getAttribute('data-hl-sig') === sig) return;
      image.setAttribute('data-hl-sig', sig);
      const scale = (info.sizePx / 16).toFixed(4);
      const padX = Math.max(2, Math.round((info.sizePx - 16) / 2));
      image.style.width = '16px';
      image.style.height = '16px';
      image.style.flex = 'none';
      image.style.objectFit = 'contain';
      image.style.transformOrigin = 'center';
      image.style.transform = 'scale(' + scale + ')';
      image.style.marginLeft = padX + 'px';
      image.style.marginRight = padX + 'px';
      image.style.imageRendering = info.crisp ? 'pixelated' : 'auto';
      if (image.getAttribute('src') !== info.src) image.setAttribute('src', info.src);
    }

    function adornIcon(row, info) {
      const existing = row.querySelector('img[' + ICON_ATTR + ']');
      if (existing) { styleIcon(existing, info); return; }
      const svg = row.querySelector('svg');
      const icon = svg ? svg.parentElement : null;
      if (!icon || icon === row) return;
      const image = document.createElement('img');
      image.setAttribute(ICON_ATTR, '1');
      image.setAttribute('aria-hidden', 'true');
      image.alt = '';
      image.draggable = false;
      styleIcon(image, info);
      image.addEventListener('error', () => {
        try { image.remove(); } catch { /* ignore */ }
        try {
          icon.style.removeProperty('display');
          icon.removeAttribute(ORIG_ATTR);
        } catch { /* ignore */ }
      }, { once: true });
      icon.setAttribute(ORIG_ATTR, '1');
      icon.style.setProperty('display', 'none');
      icon.before(image);
    }

    function rewriteLabel(row, replacement) {
      if (!replacement || typeof document.createTreeWalker !== 'function') return;
      const walker = document.createTreeWalker(row, NodeFilter.SHOW_TEXT);
      for (let node = walker.nextNode(); node !== null; node = walker.nextNode()) {
        const value = node.nodeValue;
        if (value === null) continue;
        if (origText && !origText.has(node)) {
          for (const source of SOURCE_LABELS) {
            if (value.indexOf(source) !== -1) { origText.set(node, source); break; }
          }
        }
        const next = replaceLabel(value, replacement);
        if (next !== value) node.nodeValue = next;
      }
      for (const el of row.querySelectorAll('[' + SHIMMER_ATTR + ']')) {
        const value = el.getAttribute(SHIMMER_ATTR);
        if (value === null) continue;
        if (origShimmer && !origShimmer.has(el)) {
          for (const source of SOURCE_LABELS) {
            if (value.indexOf(source) !== -1) { origShimmer.set(el, source); break; }
          }
        }
        const next = replaceLabel(value, replacement);
        if (next !== value) el.setAttribute(SHIMMER_ATTR, next);
      }
    }

    function adornAll() {
      if (patching || typeof document === 'undefined') return;
      const rows = document.querySelectorAll(ROW_SELECTOR);
      if (!rows.length) return;
      const info = iconInfo();
      if (!info) return;
      const replacement = QUOTES[quoteIndex % QUOTES.length] || '';
      patching = true;
      try {
        for (const row of rows) {
          if (!row) continue;
          adornIcon(row, info);
          rewriteLabel(row, replacement);
        }
      } catch { /* ignore */ } finally {
        patching = false;
      }
    }

    function restoreAll() {
      if (typeof document === 'undefined') return;
      patching = true;
      try {
        for (const icon of document.querySelectorAll('img[' + ICON_ATTR + ']')) {
          try { icon.remove(); } catch { /* ignore */ }
        }
        for (const box of document.querySelectorAll('[' + ORIG_ATTR + ']')) {
          box.style.removeProperty('display');
          box.removeAttribute(ORIG_ATTR);
        }
        for (const row of document.querySelectorAll(ROW_SELECTOR)) {
          if (typeof document.createTreeWalker === 'function') {
            const walker = document.createTreeWalker(row, NodeFilter.SHOW_TEXT);
            for (let node = walker.nextNode(); node !== null; node = walker.nextNode()) {
              const original = (origText && origText.get(node)) || SOURCE_LABELS[0];
              const next = replaceLabel(node.nodeValue, original);
              if (next !== node.nodeValue) node.nodeValue = next;
            }
          }
          for (const el of row.querySelectorAll('[' + SHIMMER_ATTR + ']')) {
            const original = (origShimmer && origShimmer.get(el)) || SOURCE_LABELS[0];
            const value = el.getAttribute(SHIMMER_ATTR);
            const next = replaceLabel(value, original);
            if (next !== value) el.setAttribute(SHIMMER_ATTR, next);
          }
        }
      } catch { /* ignore */ } finally {
        patching = false;
      }
    }

    function stopThinking() {
      if (quoteTimer) { try { clearInterval(quoteTimer); } catch { /* ignore */ } quoteTimer = null; }
      if (observer) { try { observer.disconnect(); } catch { /* ignore */ } observer = null; }
      restoreAll();
    }

    function startThinking() {
      if (typeof document === 'undefined') return;
      adornAll();
      if (!observer && typeof MutationObserver === 'function') {
        try {
          observer = new MutationObserver(() => { if (!patching) adornAll(); });
          observer.observe(document.documentElement, {
            subtree: true,
            childList: true,
            characterData: true,
            attributes: true,
            attributeFilter: [SHIMMER_ATTR],
          });
        } catch { observer = null; }
      }
      if (!quoteTimer) {
        quoteTimer = setInterval(() => {
          quoteIndex = (quoteIndex + 1) % QUOTES.length;
          adornAll();
        }, QUOTE_MS);
      }
    }

    function syncThinking() {
      if (settings.tiMode === 'official') stopThinking();
      else startThinking();
    }

    /* ── 设置卡片 ─────────────────────────────────────────────── */
    const tone = {
      card: { display: 'flex', flexDirection: 'column', gap: '10px', fontSize: '13px', lineHeight: 1.5 },
      head: { display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: '8px' },
      title: { fontWeight: 600, fontSize: '14px' },
      pill: { fontSize: '11px', padding: '2px 8px', borderRadius: '999px', border: '1px solid currentColor', opacity: 0.75 },
      group: { display: 'flex', flexDirection: 'column', gap: '8px', paddingTop: '4px', borderTop: '1px solid rgba(127,127,127,0.22)' },
      groupTitle: { fontSize: '12px', fontWeight: 600, opacity: 0.85, paddingTop: '4px' },
      box: { display: 'flex', alignItems: 'center', gap: '10px', padding: '10px', borderRadius: '10px', border: '1px dashed rgba(127,127,127,0.45)' },
      thumb: { width: '72px', height: '44px', borderRadius: '6px', objectFit: 'cover', border: '1px solid rgba(127,127,127,0.35)', flex: '0 0 auto' },
      col: { flex: 1, minWidth: 0, display: 'flex', flexDirection: 'column' },
      hint: { fontSize: '11px', opacity: 0.6 },
      row: { display: 'flex', alignItems: 'center', gap: '8px', flexWrap: 'wrap' },
      rowLabel: { width: '76px', flex: '0 0 auto', opacity: 0.75 },
      range: { flex: 1, minWidth: '90px' },
      val: { width: '44px', textAlign: 'right', opacity: 0.55, fontVariantNumeric: 'tabular-nums' },
      btn: { padding: '3px 10px', borderRadius: '8px', border: '1px solid rgba(127,127,127,0.4)', background: 'transparent', cursor: 'pointer', fontSize: '12px' },
      preview: { display: 'flex', alignItems: 'center', gap: '10px', padding: '8px 10px', borderRadius: '10px', border: '1px solid rgba(127,127,127,0.28)' },
      quote: { flex: 1, minWidth: 0, overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' },
      segOn: { padding: '3px 10px', borderRadius: '8px', border: '1px solid transparent', background: 'rgba(94,200,242,0.22)', cursor: 'pointer', fontSize: '12px' },
      segOff: { padding: '3px 10px', borderRadius: '8px', border: '1px solid rgba(127,127,127,0.35)', background: 'transparent', cursor: 'pointer', fontSize: '12px' },
      err: { color: '#ef4444', fontSize: '12px' },
      ok: { color: '#22a06b', fontSize: '12px' },
    };

    function inferBgType(file) {
      const raw = String((file && file.type) || '').toLowerCase();
      if (raw === 'image/png' || raw === 'image/jpeg' || raw === 'image/jpg' || raw === 'image/webp' || raw === 'image/gif') return raw;
      const name = String((file && file.name) || '').toLowerCase();
      if (name.endsWith('.png')) return 'image/png';
      if (name.endsWith('.jpg') || name.endsWith('.jpeg')) return 'image/jpeg';
      if (name.endsWith('.webp')) return 'image/webp';
      if (name.endsWith('.gif')) return 'image/gif';
      return '';
    }

    function inferTiType(file) {
      const raw = String((file && file.type) || '').toLowerCase();
      if (raw === 'image/gif' || raw === 'image/png' || raw === 'image/webp') return raw;
      const name = String((file && file.name) || '').toLowerCase();
      if (name.endsWith('.png')) return 'image/png';
      if (name.endsWith('.webp')) return 'image/webp';
      if (name.endsWith('.gif')) return 'image/gif';
      return '';
    }

    function probeSize(file) {
      return new Promise((resolve) => {
        try {
          const url = URL.createObjectURL(file);
          const img = new Image();
          img.onload = () => {
            const w = img.naturalWidth || 0;
            const hgt = img.naturalHeight || 0;
            try { URL.revokeObjectURL(url); } catch { /* ignore */ }
            resolve({ w, h: hgt });
          };
          img.onerror = () => {
            try { URL.revokeObjectURL(url); } catch { /* ignore */ }
            resolve({ w: 0, h: 0 });
          };
          img.src = url;
        } catch { resolve({ w: 0, h: 0 }); }
      });
    }

    function SettingsPage(props) {
      const card = h(ConfigCard, { view: 'page' });
      const surface = 'color-mix(in srgb, var(--dsw-alias-bg-layer-1) 92%, var(--dsw-alias-bg-base))';
      return h('div', { style: { display: 'flex', flexDirection: 'column', gap: '14px', padding: '16px 18px 20px', maxWidth: '820px', borderRadius: '16px', background: surface, border: '1px solid var(--dsw-alias-border-l2)', boxShadow: '0 8px 28px rgba(8, 20, 30, 0.10)' } },
        h('div', { style: { display: 'flex', flexDirection: 'column', gap: '2px' } },
          h('div', { style: { fontSize: '18px', fontWeight: 700 } }, '回涟 · 壁纸与动效'),
          h('div', { style: { fontSize: '12px', opacity: 0.6 } }, '个人主题：配色 · 壁纸 · 对话气泡 · 思考态动图')),
        card);
    }

    function ConfigCard(props) {
      const view = props && props.view === 'page' ? 'page' : 'summary';
      const [, force] = React.useState(0);
      const [busy, setBusy] = React.useState('');
      const [err, setErr] = React.useState('');
      const [ok, setOk] = React.useState('');
      const [dragBg, setDragBg] = React.useState(false);
      const [dragTi, setDragTi] = React.useState(false);
      const [quotes, setQuotes] = React.useState(0);
      const bgRef = React.useRef(null);
      const tiRef = React.useRef(null);

      React.useEffect(() => subscribe(() => force((n) => n + 1)), []);
      React.useEffect(() => {
        const id = setInterval(() => setQuotes((n) => n + 1), QUOTE_MS);
        return () => clearInterval(id);
      }, []);

      if (view === 'summary') {
        const parts = [];
        if (settings.bg) parts.push('自定义壁纸');
        if (settings.bubble) parts.push('气泡背景');
        parts.push(settings.tiMode === 'official' ? '原生思考态' : (settings.tiMode === 'custom' ? '自定义动图' : '默认大肥鱼'));
        return h('div', { style: { fontSize: '12px', opacity: 0.75 } }, '回涟：' + parts.join(' · '));
      }

      const uploadBg = async (file) => {
        if (!file || busy) return;
        setErr(''); setOk('');
        const type = inferBgType(file);
        if (!type) { setErr('壁纸仅支持 PNG / JPEG / WebP / GIF'); return; }
        if (file.size > BG_MAX) { setErr('壁纸文件过大，上限 20 MB'); return; }
        setBusy('bg');
        try {
          const res = await fetch(BG_ROUTE, { method: 'POST', headers: { 'Content-Type': type }, body: file });
          const data = await res.json().catch(() => ({}));
          if (!res.ok || !data.name) { setErr(data.error || '上传失败'); setBusy(''); return; }
          updateSettings({ bg: data.name });
          setOk('壁纸已应用');
        } catch (e) {
          setErr(String((e && e.message) || '上传失败'));
        }
        setBusy('');
      };

      const removeBg = async () => {
        setErr(''); setOk('');
        try { await fetch(BG_ROUTE, { method: 'DELETE' }); } catch { /* ignore */ }
        updateSettings({ bg: '' });
        setOk('壁纸已移除');
      };

      const uploadTi = async (file) => {
        if (!file || busy) return;
        setErr(''); setOk('');
        const type = inferTiType(file);
        if (!type) { setErr('思考态仅支持 GIF / PNG / WebP'); return; }
        if (file.size > TI_MAX) { setErr('动图文件过大，上限 15 MB'); return; }
        setBusy('ti');
        try {
          const dims = await probeSize(file);
          const res = await fetch(TI_ROUTE, { method: 'POST', headers: { 'Content-Type': type }, body: file });
          const data = await res.json().catch(() => ({}));
          if (!res.ok || !data.name) { setErr(data.error || '导入失败'); setBusy(''); return; }
          const patch = { tiMode: 'custom', tiFile: data.name };
          if (dims.w > 0 && dims.h > 0 && dims.w <= 64 && dims.h <= 64) patch.tiCrisp = true;
          updateSettings(patch);
          setOk('思考态动图已导入');
        } catch (e) {
          setErr(String((e && e.message) || '导入失败'));
        }
        setBusy('');
      };

      const resetTi = async () => {
        setErr(''); setOk('');
        try { await fetch(TI_ROUTE, { method: 'DELETE' }); } catch { /* ignore */ }
        updateSettings({ tiMode: 'default', tiFile: '', tiCrisp: false });
        setOk('已恢复默认大肥鱼');
      };

      const slider = (key, label, min, max, unit) => h('div', { style: tone.row },
        h('span', { style: tone.rowLabel }, label),
        h('input', {
          type: 'range', min, max, step: 1, value: settings[key], style: tone.range,
          onChange: (e) => updateSettings({ [key]: Number(e.target.value) }),
        }),
        h('span', { style: tone.val }, settings[key] + unit));

      const segTi = (value, text, enabled) => h('button', {
        type: 'button', key: 'ti-' + value,
        style: enabled === false ? { ...tone.segOff, opacity: 0.45, cursor: 'not-allowed' } : (settings.tiMode === value ? tone.segOn : tone.segOff),
        disabled: enabled === false || Boolean(busy),
        onClick: () => { if (enabled === false) return; updateSettings({ tiMode: value }); },
      }, text);

      const statusUpload = async (kind, file) => {
        if (!file || busy) return;
        setErr(''); setOk('');
        const type = inferTiType(file);
        if (!type) { setErr('\u81ea\u4e3b\u4e0a\u4f20\u4ec5\u652f\u6301 GIF / PNG / WebP'); return; }
        if (file.size > 8 * 1024 * 1024) { setErr('\u6587\u4ef6\u8fc7\u5927\uff0c\u4e0a\u9650 8 MB'); return; }
        setBusy(kind);
        try {
          const route = kind === 'spin' ? SPIN_ROUTE : DOT_ROUTE;
          const res = await fetch(route, { method: 'POST', headers: { 'Content-Type': type }, body: file });
          const data = await res.json().catch(() => ({}));
          if (!res.ok || !data.name) { setErr(data.error || '\u5bfc\u5165\u5931\u8d25'); setBusy(''); return; }
          updateSettings(kind === 'spin'
            ? { spinStyle: 'gif', spinFile: data.name }
            : { dotStyle: 'gif', dotFile: data.name });
          setOk(kind === 'spin' ? '\u601d\u8003\u4e2d\u6807\u5fd7\u5df2\u66f4\u65b0' : '\u5df2\u5b8c\u6210\u6807\u5fd7\u5df2\u66f4\u65b0');
        } catch (e) {
          setErr(String((e && e.message) || '\u5bfc\u5165\u5931\u8d25'));
        }
        setBusy('');
      };

      const statusBox = (kind) => h('div', {
        style: tone.box,
        onDragOver: (e) => { e.preventDefault(); e.stopPropagation(); },
        onDragLeave: (e) => { e.preventDefault(); e.stopPropagation(); },
        onDrop: (e) => {
          e.preventDefault(); e.stopPropagation();
          const f = e.dataTransfer && e.dataTransfer.files && e.dataTransfer.files[0];
          if (f) void statusUpload(kind, f);
        },
      },
        h('div', { style: tone.col },
          h('span', null, busy === kind ? '\u6b63\u5728\u5bfc\u5165\u2026' : '\u62d6\u62fd\u6216\u70b9\u51fb\u9009\u62e9\u52a8\u56fe'),
          h('span', { style: tone.hint }, 'GIF / PNG / WebP\uff0c\u2264 8 MB\uff0c\u5efa\u8bae\u6b63\u65b9\u5f62')),
        h('button', {
          type: 'button', style: tone.btn, disabled: Boolean(busy),
          onClick: () => { const el = document.getElementById('hl-status-' + kind); if (el) el.click(); },
        }, '\u9009\u62e9\u6587\u4ef6'),
        h('input', {
          id: 'hl-status-' + kind, type: 'file', accept: 'image/gif,image/png,image/webp,.gif,.png,.webp',
          style: { display: 'none' },
          onChange: (e) => {
            const f = e.target.files && e.target.files[0];
            try { e.target.value = ''; } catch { /* ignore */ }
            if (f) void statusUpload(kind, f);
          },
        }));

      const segSpin = (value, text) => h('button', {
        type: 'button', key: 'spin-' + value,
        style: settings.spinStyle === value ? tone.segOn : tone.segOff,
        onClick: () => updateSettings({ spinStyle: value }),
      }, text);

      const segDot = (value, text) => h('button', {
        type: 'button', key: 'dot-' + value,
        style: settings.dotStyle === value ? tone.segOn : tone.segOff,
        onClick: () => updateSettings({ dotStyle: value }),
      }, text);

      const segTone = (value, text) => h('button', {
        type: 'button', key: 'tone-' + value,
        style: settings.dotTone === value ? tone.segOn : tone.segOff,
        onClick: () => updateSettings({ dotTone: value }),
      }, text);

      const tiHasAsset = Boolean(settings.tiFile);
      const tiPreview = settings.tiMode === 'custom' && tiHasAsset
        ? TI_ROUTE + '?v=' + encodeURIComponent(settings.tiFile)
        : TI_DEFAULT + '?v=1';
      const tiLabel = settings.tiMode === 'official'
        ? '官方原生'
        : (settings.tiMode === 'custom' ? '自定义 · ' + settings.tiSize + 'px' : '默认大肥鱼 · ' + settings.tiSize + 'px');

      return h('div', { style: tone.card },

        /* 标题 */
        h('div', { style: tone.head },
          h('span', { style: tone.title }, '回涟'),
          h('span', { style: tone.pill }, settings.bg ? '壁纸已启用' : '纯色主题')),

        /* ── 壁纸 ── */
        h('div', {
          style: dragBg ? { ...tone.box, borderColor: 'rgba(94,200,242,0.85)' } : tone.box,
          onDragOver: (e) => { e.preventDefault(); e.stopPropagation(); setDragBg(true); },
          onDragLeave: (e) => { e.preventDefault(); e.stopPropagation(); setDragBg(false); },
          onDrop: (e) => {
            e.preventDefault(); e.stopPropagation(); setDragBg(false);
            const f = e.dataTransfer && e.dataTransfer.files && e.dataTransfer.files[0];
            if (f) void uploadBg(f);
          },
        },
          settings.bg
            ? h('img', { src: bgUrl(), alt: '', style: tone.thumb })
            : h('span', { style: { ...tone.thumb, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '11px', opacity: 0.5 } }, '无壁纸'),
          h('div', { style: tone.col },
            h('span', null, busy === 'bg' ? '正在上传…' : (settings.bg ? '拖拽或点击更换壁纸' : '拖拽或点击上传壁纸')),
            h('span', { style: tone.hint }, 'PNG / JPEG / WebP / GIF，≤ 20 MB，铺满全窗')),
          h('button', { type: 'button', style: tone.btn, disabled: Boolean(busy), onClick: () => bgRef.current && bgRef.current.click() }, settings.bg ? '更换' : '选择图片'),
          settings.bg ? h('button', { type: 'button', style: tone.btn, onClick: removeBg }, '移除') : null,
          h('input', {
            ref: bgRef, type: 'file', accept: 'image/png,image/jpeg,image/webp,image/gif',
            style: { display: 'none' },
            onChange: (e) => {
              const f = e.target.files && e.target.files[0];
              try { e.target.value = ''; } catch { /* ignore */ }
              if (f) void uploadBg(f);
            },
          })),
        slider('bgOpacity', '壁纸透明度', 0, 90, '%'),
        slider('bgBlur', '壁纸模糊', 0, 30, 'px'),
        slider('scrim', '暗化遮罩', 0, 80, '%'),

        /* ── 侧边栏 ── （画境接管，回涟界面隐藏）*/
        PAINTED ? null : h('div', { style: tone.group },
          h('span', { style: tone.groupTitle }, '侧边栏'),
          h('div', { style: tone.row },
            h('span', { style: tone.rowLabel }, '形态'),
            h('div', { style: { display: 'flex', gap: '4px', flexWrap: 'wrap' } },
              h('button', {
                type: 'button', key: 'sb-floating',
                style: settings.sidebarStyle === 'floating' ? tone.segOn : tone.segOff,
                onClick: () => updateSettings({ sidebarStyle: 'floating' }),
              }, '悬浮卡'),
              h('button', {
                type: 'button', key: 'sb-docked',
                style: settings.sidebarStyle === 'docked' ? tone.segOn : tone.segOff,
                onClick: () => updateSettings({ sidebarStyle: 'docked' }),
              }, '贴边栏'))),
          h('span', { style: tone.hint }, '悬浮卡：四周留白的圆角浮卡；贴边栏：紧贴左缘通栏')),

        /* ── 界面精调 ── （画境接管，回涟界面隐藏）*/
        PAINTED ? null : h('div', { style: tone.group },
          h('span', { style: tone.groupTitle }, '界面精调'),
          h('div', { style: tone.row },
            h('span', { style: tone.rowLabel }, '界面圆角'),
            h('input', {
              type: 'range', min: 0.6, max: 2.2, step: 0.05, value: settings.radiusScale, style: tone.range,
              onChange: (e) => updateSettings({ radiusScale: parseFloat(e.target.value) }),
            }),
            h('span', { style: tone.val }, settings.radiusScale.toFixed(2) + 'x')),
          h('div', { style: tone.row },
            h('span', { style: tone.rowLabel }, '边角柔和度'),
            h('input', {
              type: 'range', min: 1, max: 2, step: 0.05, value: settings.cornerExp, style: tone.range,
              onChange: (e) => updateSettings({ cornerExp: parseFloat(e.target.value) }),
            }),
            h('span', { style: tone.val }, settings.cornerExp.toFixed(2))),
          h('div', { style: tone.row },
            h('span', { style: tone.rowLabel }, '面板浓度'),
            h('input', {
              type: 'range', min: 0.35, max: 1, step: 0.05, value: settings.density, style: tone.range,
              onChange: (e) => updateSettings({ density: parseFloat(e.target.value) }),
            }),
            h('span', { style: tone.val }, Math.round(settings.density * 100) + '%')),
          h('span', { style: tone.hint }, '面板浓度越低，玻璃面越透；不影响设置面板本身的不透明度')),

        /* ── 气泡 ── （画境接管，回涟界面隐藏）*/
        PAINTED ? null : h('div', { style: tone.group },
          h('span', { style: tone.groupTitle }, '对话背景'),
          h('div', { style: tone.row },
            h('span', { style: tone.rowLabel }, '气泡'),
            h('input', {
              type: 'checkbox', checked: settings.bubble,
              onChange: (e) => updateSettings({ bubble: e.target.checked }),
            }),
            h('span', { style: tone.hint }, '给 Agent 正文与用户消息套主题磨砂气泡'))),

        /* ── 会话状态标志 ── */
        h('div', { style: tone.group },
          h('span', { style: tone.groupTitle }, '会话状态标志'),

          h('div', { style: tone.row },
            h('span', { style: tone.rowLabel }, '思考中'),
            h('div', { style: { display: 'flex', gap: '4px', flexWrap: 'wrap' } },
              segSpin('whale', '小鲸鱼'),
              segSpin('ring', '原版圆环'),
              segSpin('gif', '自主上传'))),
          settings.spinStyle === 'gif' ? statusBox('spin') : null,
          slider('spinSize', '思考中尺寸', 10, 28, 'px'),

          h('div', { style: tone.row },
            h('span', { style: tone.rowLabel }, '已完成'),
            h('div', { style: { display: 'flex', gap: '4px', flexWrap: 'wrap' } },
              segDot('whale', '鲸尾'),
              segDot('pearl', '明珠'),
              segDot('native', '原版绿点'),
              segDot('gif', '自主上传'))),
          settings.dotStyle === 'gif' ? statusBox('dot') : null,
          slider('dotSize', '已完成尺寸', 8, 18, 'px'),

          h('div', { style: tone.row },
            h('span', { style: tone.rowLabel }, '其中颜色'),
            h('div', { style: { display: 'flex', gap: '4px', flexWrap: 'wrap' } },
              segTone('cyan', '深海青'),
              segTone('green', '成功绿'),
              segTone('gold', '暖金'))),

          h('span', { style: tone.hint }, '作用于左侧工作区会话列表的状态点；「自主上传」用你自己的 GIF / PNG / WebP（≤ 8 MB）')),

        /* ── 思考态 ── */
        h('div', { style: tone.group },
          h('span', { style: tone.groupTitle }, '思考态动图（Thinking Indicator）'),
          h('div', { style: tone.preview },
            settings.tiMode === 'official'
              ? h('span', { style: { width: '10px', height: '10px', borderRadius: '50%', background: 'currentColor', opacity: 0.5 } })
              : h('img', {
                  src: tiPreview, alt: '', draggable: false,
                  style: { height: settings.tiSize + 'px', width: 'auto', maxWidth: Math.round(settings.tiSize * 1.65) + 'px', imageRendering: settings.tiMode === 'custom' && settings.tiCrisp ? 'pixelated' : 'auto' },
                }),
            h('span', { style: tone.quote }, settings.tiMode === 'official' ? '深度求索中，用时' : QUOTES[quotes % QUOTES.length]),
            h('span', { style: tone.val }, '12秒'),
            h('button', { type: 'button', style: tone.btn, onClick: () => setQuotes((n) => n + 1) }, '换一句')),
          h('div', {
            style: dragTi ? { ...tone.box, borderColor: 'rgba(94,200,242,0.85)' } : tone.box,
            onDragOver: (e) => { e.preventDefault(); e.stopPropagation(); setDragTi(true); },
            onDragLeave: (e) => { e.preventDefault(); e.stopPropagation(); setDragTi(false); },
            onDrop: (e) => {
              e.preventDefault(); e.stopPropagation(); setDragTi(false);
              const f = e.dataTransfer && e.dataTransfer.files && e.dataTransfer.files[0];
              if (f) void uploadTi(f);
            },
          },
            h('div', { style: tone.col },
              h('span', null, busy === 'ti' ? '正在导入…' : (tiHasAsset ? '拖拽或点击替换自定义 GIF' : '拖拽或点击导入自定义 GIF')),
              h('span', { style: tone.hint }, 'GIF / PNG / WebP，≤ 15 MB，≤ 64px 像素小人自动开启像素锐利')),
            h('button', { type: 'button', style: tone.btn, disabled: Boolean(busy), onClick: () => tiRef.current && tiRef.current.click() }, tiHasAsset ? '更换 GIF' : '选择 GIF'),
            tiHasAsset ? h('button', { type: 'button', style: tone.btn, onClick: resetTi }, '恢复默认') : null,
            h('input', {
              ref: tiRef, type: 'file', accept: 'image/gif,image/png,image/webp,.gif,.png,.webp',
              style: { display: 'none' },
              onChange: (e) => {
                const f = e.target.files && e.target.files[0];
                try { e.target.value = ''; } catch { /* ignore */ }
                if (f) void uploadTi(f);
              },
            })),
          h('div', { style: tone.row },
            h('span', { style: tone.rowLabel }, '展示来源'),
            h('div', { style: { display: 'flex', gap: '4px', flexWrap: 'wrap' } },
              segTi('official', '官方原生', true),
              segTi('default', '默认大肥鱼', true),
              segTi('custom', '自定义动图', tiHasAsset))),
          h('div', { style: tone.row },
            h('span', { style: tone.rowLabel }, '展示尺寸'),
            h('div', { style: { display: 'flex', gap: '4px', flexWrap: 'wrap' } },
              SIZE_PRESETS.map((px) => h('button', {
                type: 'button', key: 'ti-size-' + px,
                style: settings.tiSize === px ? tone.segOn : tone.segOff,
                disabled: Boolean(busy),
                onClick: () => updateSettings({ tiSize: px }),
              }, px + 'px')))),
          slider('tiSize', '尺寸微调', 28, 48, 'px'),
          h('div', { style: tone.row },
            h('span', { style: tone.rowLabel }, '像素锐利'),
            h('input', {
              type: 'checkbox', checked: settings.tiCrisp,
              onChange: (e) => updateSettings({ tiCrisp: e.target.checked }),
            }),
            h('span', { style: tone.hint }, tiHasAsset ? '≤ 64px 像素风小人自动开启' : '导入自定义动图后可开启'))),

        err ? h('div', { style: tone.err }, err) : null,
        ok ? h('div', { style: tone.ok }, ok) : null);
    }

    /* ── 入口 ─────────────────────────────────────────────────── */
    return {
      inject: ['theme', 'slots'],
      apply(ctx) {
        ctx.effect(() => {
          const style = document.createElement('style');
          style.id = STYLE_ID;
          style.textContent = CSS;
          document.head.appendChild(style);
          syncVisuals();
          syncThinking();
          /* 画境改为独立插件（DSH 客户端模块有白名单，注入脚本无法自注册），此处不再注入 */
          void VENDOR_CLIENT;
          setTimeout(() => { try { report('layout'); } catch (e) { /* ignore */ } }, 1500);
          if (typeof MutationObserver === 'function') {
            let bubbleTimer = null;
            const mo = new MutationObserver(() => {
              if (!settings.bubble) return;
              if (bubbleTimer) return;
              bubbleTimer = setTimeout(() => { bubbleTimer = null; try { applyBubbles(); } catch (e) { /* ignore */ } }, 400);
            });
            try { mo.observe(document.body, { childList: true, subtree: true }); } catch (e) { /* ignore */ }
            ctxDisposeBubbles = () => { try { mo.disconnect(); } catch (e) { /* ignore */ } };
          }
          return () => {
            stopThinking();
            unmountBg();
            if (document.documentElement) {
              document.documentElement.removeAttribute('data-hl-bubble');
              document.documentElement.removeAttribute('data-hl-sidebar');
              try { if (sidebarApplied) sidebarApplied.classList.remove('hl-sb-card'); } catch (e) { /* ignore */ }
              try { document.querySelectorAll('.hl-sb-pad').forEach((el) => el.classList.remove('hl-sb-pad')); } catch (e) { /* ignore */ }
              try { if (ctxDisposeBubbles) ctxDisposeBubbles(); } catch (e) { /* ignore */ }
              clearBubbles();
              document.documentElement.style.removeProperty('--hl-radius');
              document.documentElement.style.removeProperty('--hl-corner');
              document.documentElement.style.removeProperty('--hl-density');
              document.documentElement.style.removeProperty('--hl-bg-opacity');
              document.documentElement.style.removeProperty('--hl-bg-blur');
              document.documentElement.style.removeProperty('--hl-scrim');
            }
            try { style.remove(); } catch { /* ignore */ }
          };
        });
        ctx.effect(() => {
          try {
            return ctx.theme.overrideTokens(PKG, TOKENS);
          } catch (e) {
            themeError = String((e && e.message) || e || 'overrideTokens failed');
            report('theme-error');
            return undefined;
          }
        });
        /* 壁纸与思考态并进画境的设置页：由画境在面板末尾调用 window.__huilianPanel 渲染 */
        try {
          window.__huilianPanel = () => h(ConfigCard, { view: 'page' });
        } catch (e) { /* ignore */ }
        ctx.effect(() => () => { try { delete window.__huilianPanel; } catch (e) { /* ignore */ } });
      },
    };
  },
});