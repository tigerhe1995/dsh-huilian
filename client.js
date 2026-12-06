/*
 * DSH 回涟 / Hui Lian (dsh-painted-realm)
 * Copyright (c) 2026 DSH 回涟 Contributors
 * SPDX-License-Identifier: MIT
 *
 * 本文件（代码）以 MIT 许可发布。吉祥物插画、场景背景、字体等素材适用各自
 * 独立许可，不随 MIT 一并授予，详见仓库根目录 LICENSE 与 THIRD_PARTY_NOTICES.md。
 */
/* dsh-painted-realm client source — built by scripts/build-client.mjs */
((globalObj) => {
  const loader = globalObj.__ModuleLoader__ || (typeof window !== 'undefined' && window.__ModuleLoader__);
  if (!loader || typeof loader.load !== 'function') return;

  const THEME_DATA = {
  "generatedAt": "2026-12-05T04:36:04.163Z",
  "baseRadii": {
    "xs": 4,
    "sm": 8,
    "md": 12,
    "lg": 16,
    "xl": 20,
    "panel": 28
  },
  "themes": {
    "deepseek": {
      "id": "deepseek",
      "name": "海屿",
      "shortName": "海屿",
      "pluginId": "dsh-deepseek-chan-beach",
      "badgeGrad": "linear-gradient(135deg, #1E6091, #5EA7DA)",
      "lightLabel": "阳光海滩",
      "darkLabel": "星夜海滩",
      "fxLabel": "碧海三层浪",
      "iconSvg": "<svg width=\"24\" height=\"24\" viewBox=\"0 0 24 24\" fill=\"none\"><path d=\"M4 13.5C4 8.8 7.8 5.5 12.4 5.5c3 0 5.1 1.6 6 3.7.7 1.6 2 2 3.1 1.3-.3 1.8-1.6 2.9-3.2 2.9-.7 3.2-3.5 5.1-7.2 5.1-3.9 0-7.1-2.1-7.1-5z\" stroke=\"currentColor\" stroke-width=\"1.8\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><path d=\"M8.5 17.6c3.2-2 5.7-4.5 7.4-8\" stroke=\"currentColor\" stroke-width=\"1.6\" stroke-linecap=\"round\"/><circle cx=\"8.5\" cy=\"11.5\" r=\"1.1\" fill=\"currentColor\"/></svg>",
      "tokenOverrides": {
        "--dsw-alias-bg-base": {
          "light": "#DFEBF5",
          "dark": "#05111C"
        },
        "--dsw-specific-sidebar-fill": {
          "light": "#CEE0F0",
          "dark": "#081829"
        },
        "--dsw-alias-bg-layer-1": {
          "light": "#D6E6F4",
          "dark": "#0D2238"
        },
        "--dsw-alias-bg-layer-2": {
          "light": "#FCFDFE",
          "dark": "#0C2034"
        },
        "--dsw-alias-bg-layer-3": {
          "light": "#FFFFFF",
          "dark": "#132F4D"
        },
        "--dsw-alias-bg-module-platform": {
          "light": "rgba(202, 222, 240, 0.86)",
          "dark": "rgba(18, 42, 68, 0.86)"
        },
        "--dsw-alias-card-fill-hover": {
          "light": "rgba(30, 96, 145, 0.14)",
          "dark": "rgba(79, 168, 232, 0.16)"
        },
        "--dsw-menu-surface-fill": {
          "light": "rgba(252, 254, 255, 0.96)",
          "dark": "rgba(12, 32, 52, 0.96)"
        },
        "--dsw-alias-border-l1": {
          "light": "rgba(30, 96, 145, 0.14)",
          "dark": "rgba(94, 174, 238, 0.13)"
        },
        "--dsw-alias-border-l2": {
          "light": "rgba(30, 96, 145, 0.28)",
          "dark": "rgba(94, 174, 238, 0.26)"
        },
        "--dsw-alias-border-selected": {
          "light": "rgba(30, 96, 145, 0.68)",
          "dark": "rgba(79, 168, 232, 0.64)"
        },
        "--dsw-alias-label-primary": {
          "light": "#0B2033",
          "dark": "#EDF6FD"
        },
        "--dsw-alias-label-primary-foreground": {
          "light": "#FFFFFF",
          "dark": "#05111C"
        },
        "--dsw-alias-label-secondary": {
          "light": "#32516C",
          "dark": "#9ABBD8"
        },
        "--dsw-alias-label-tertiary": {
          "light": "#5E7C98",
          "dark": "#5F84A6"
        },
        "--dsw-alias-brand-primary": {
          "light": "#1E6091",
          "dark": "#4FA8E8"
        },
        "--dsw-alias-brand-text": {
          "light": "#164B75",
          "dark": "#88C8F6"
        },
        "--dsw-alias-button-primary-fill": {
          "light": "#1E6091",
          "dark": "#1E6091"
        },
        "--dsw-alias-button-primary-hover": {
          "light": "#164B73",
          "dark": "#2B78B2"
        },
        "--dsw-alias-state-business-primary": {
          "light": "#1E6091",
          "dark": "#4FA8E8"
        },
        "--dsw-alias-state-business-tertiary": {
          "light": "rgba(30, 96, 145, 0.20)",
          "dark": "rgba(79, 168, 232, 0.20)"
        },
        "--dsw-alias-state-done-primary": {
          "light": "#2E74AB",
          "dark": "#6AB4F5"
        },
        "--dsw-alias-state-success-primary": {
          "light": "#23827A",
          "dark": "#4CC9B8"
        },
        "--dsw-alias-state-success-tertiary": {
          "light": "rgba(35, 130, 122, 0.16)",
          "dark": "rgba(76, 201, 184, 0.18)"
        },
        "--dsw-alias-scrollbar-bg-l1": {
          "light": "rgba(30, 96, 145, 0.28)",
          "dark": "rgba(79, 168, 232, 0.24)"
        },
        "--dsw-alias-scrollbar-hover-l1": {
          "light": "rgba(30, 96, 145, 0.48)",
          "dark": "rgba(79, 168, 232, 0.44)"
        },
        "--dsw-specific-input-major": {
          "light": "rgba(255, 255, 255, 0.90)",
          "dark": "rgba(13, 34, 56, 0.86)"
        },
        "--dsw-specific-selector": {
          "light": "rgba(202, 222, 240, 0.86)",
          "dark": "rgba(18, 42, 68, 0.86)"
        },
        "--dsw-alias-interactive-bg-hover": {
          "light": "rgba(30, 96, 145, 0.14)",
          "dark": "rgba(79, 168, 232, 0.16)"
        },
        "--dsw-alias-interactive-bg-hover-solid": {
          "light": "#D6E6F4",
          "dark": "#0D2238"
        },
        "--dsw-alias-button-info-fill": {
          "light": "#1E6091",
          "dark": "#1E6091"
        },
        "--dsw-alias-button-info-hover": {
          "light": "#164B73",
          "dark": "#2B78B2"
        },
        "--dsw-focus-ring-color": {
          "light": "rgba(30, 96, 145, 0.68)",
          "dark": "rgba(79, 168, 232, 0.64)"
        },
        "--dsw-alias-button-elevated-fill": {
          "light": "#FEFEFF",
          "dark": "#163551"
        },
        "--dsw-alias-button-floating-fill": {
          "light": "#FEFEFF",
          "dark": "#163551"
        },
        "--dsw-alias-button-floating-hover": {
          "light": "#E8EEF4",
          "dark": "#214C6F"
        },
        "--dsw-alias-border-l3": {
          "light": "rgba(30, 96, 145, 0.28)",
          "dark": "rgba(94, 174, 238, 0.26)"
        },
        "--dsw-specific-bubble": {
          "light": "#E8F2FA",
          "dark": "#122B44"
        },
        "--dsw-specific-bubble-highlight": {
          "light": "#D7E8F7",
          "dark": "#1B3C5E"
        },
        "--dsw-alias-markdown-code-block": {
          "light": "#F0F5FA",
          "dark": "#071523"
        },
        "--dsw-alias-markdown-code-block-banner": {
          "light": "#E0ECF7",
          "dark": "#0D2136"
        },
        "--dsw-alias-markdown-inline-code": {
          "light": "#C7DBEC",
          "dark": "#173651"
        },
        "--dsw-alias-markdown-code-segment-selected": {
          "light": "#FCFDFE",
          "dark": "#132F4D"
        },
        "--dsw-alias-markdown-code-segment-unselected": {
          "light": "#D6E6F4",
          "dark": "#05111C"
        },
        "--dsw-alias-turn-trigger-bg": {
          "light": "#E0ECF7",
          "dark": "#0D2136"
        },
        "--dsw-alias-markdown-citation": {
          "light": "#C7DBEC",
          "dark": "#173651"
        },
        "--dsw-alias-markdown-tag": {
          "light": "#C7DBEC",
          "dark": "#173651"
        },
        "--dsw-alias-link": {
          "light": "#155787",
          "dark": "#72BDF2"
        },
        "--dsw-alias-label-deep-diving": {
          "light": "#1B5480",
          "dark": "#79BDEE"
        },
        "--dsw-alias-label-deep-diving-shimmer": {
          "light": "#AAC3D5",
          "dark": "#CEE7F9"
        },
        "--dsw-alias-label-shimmer": {
          "light": "rgba(30, 96, 145, 0.34)",
          "dark": "rgba(158, 207, 242, 0.46)"
        }
      },
      "sceneVars": {
        "light": {
          "--wave-box-base": "rgba(30, 96, 145, 0.20)",
          "--wave-glow": "rgba(30, 96, 145, 0.28)",
          "--wave-fill-back": "rgba(46, 118, 174, 0.30)",
          "--wave-fill-front": "rgba(30, 96, 145, 0.42)",
          "--wave-foam-stroke": "rgba(255, 255, 255, 0.94)",
          "--scene-sky-grad": "linear-gradient(168deg, #E2EEF8 0%, #D1E3F2 56%, #E5EFF8 100%)",
          "--scene-mesh-a": "rgba(30, 96, 145, 0.30)",
          "--scene-mesh-b": "rgba(56, 128, 184, 0.24)",
          "--scene-mesh-c": "rgba(130, 178, 218, 0.26)",
          "--scene-ink-strong": "rgba(30, 96, 145, 0.34)",
          "--scene-ink-soft": "rgba(30, 96, 145, 0.18)",
          "--scene-ink-faint": "rgba(30, 96, 145, 0.08)",
          "--scene-accent-line": "rgba(30, 96, 145, 0.48)",
          "--scene-fill-glass": "rgba(30, 96, 145, 0.12)",
          "--scene-grid-color": "rgba(30, 96, 145, 0.08)",
          "--scene-center-veil": "rgba(226, 238, 248, 0.34)",
          "--scene-grain-opacity": "0.032",
          "--scene-sparkle-a": "#9cd4fb",
          "--scene-sparkle-b": "#f6e7c6",
          "--scene-stars-opacity": "0",
          "--art-layer-far": "rgba(118, 166, 206, 0.40)",
          "--art-layer-mid": "rgba(66, 126, 176, 0.46)",
          "--art-layer-near": "rgba(34, 100, 152, 0.50)",
          "--art-layer-front": "rgba(22, 72, 114, 0.54)",
          "--art-rim": "rgba(255, 255, 255, 0.92)",
          "--art-glow": "rgba(244, 232, 206, 0.78)",
          "--art-sand": "rgba(224, 218, 204, 0.80)",
          "--dsh-ag-glass-card": "rgba(255, 255, 255, 0.90)",
          "--dsh-ag-bubble-border": "rgba(30, 96, 145, 0.16)",
          "--dsh-ag-reasoning-accent": "#1E6091",
          "--dsh-ag-reasoning-bg": "rgba(30, 96, 145, 0.045)",
          "--dsh-ag-running-pill-bg": "rgba(30, 96, 145, 0.08)",
          "--dsh-ag-running-pill-border": "rgba(30, 96, 145, 0.22)",
          "--dsh-ag-link-hover-bg": "rgba(21, 87, 135, 0.09)",
          "--dsh-ag-agent-bubble-bg": "linear-gradient(155deg, rgba(251, 254, 255, 0.88) 0%, rgba(237, 246, 253, 0.85) 100%)",
          "--dsh-ag-agent-bubble-border": "rgba(30, 96, 145, 0.16)",
          "--dsh-ag-agent-bubble-highlight": "rgba(255, 255, 255, 0.72)",
          "--dsh-ag-agent-bubble-shadow": "rgba(20, 62, 102, 0.065)",
          "--dsh-ag-think-bubble-bg": "rgba(240, 248, 255, 0.64)",
          "--dsh-ag-think-bubble-border": "rgba(30, 96, 145, 0.14)",
          "--dsh-ag-step-bubble-bg": "rgba(242, 249, 255, 0.68)",
          "--dsh-ag-step-bubble-border": "rgba(30, 96, 145, 0.16)"
        },
        "dark": {
          "--wave-box-base": "rgba(30, 96, 145, 0.38)",
          "--wave-glow": "rgba(79, 168, 232, 0.30)",
          "--wave-fill-back": "rgba(42, 118, 176, 0.40)",
          "--wave-fill-front": "rgba(79, 168, 232, 0.34)",
          "--wave-foam-stroke": "rgba(206, 238, 255, 0.82)",
          "--scene-sky-grad": "linear-gradient(168deg, #030C15 0%, #071829 54%, #0C2540 100%)",
          "--scene-mesh-a": "rgba(30, 96, 145, 0.36)",
          "--scene-mesh-b": "rgba(79, 168, 232, 0.24)",
          "--scene-mesh-c": "rgba(22, 74, 116, 0.26)",
          "--scene-ink-strong": "rgba(96, 180, 240, 0.32)",
          "--scene-ink-soft": "rgba(79, 168, 232, 0.18)",
          "--scene-ink-faint": "rgba(79, 168, 232, 0.08)",
          "--scene-accent-line": "rgba(116, 198, 250, 0.46)",
          "--scene-fill-glass": "rgba(79, 168, 232, 0.11)",
          "--scene-grid-color": "rgba(94, 174, 238, 0.08)",
          "--scene-center-veil": "rgba(5, 17, 28, 0.36)",
          "--scene-grain-opacity": "0.038",
          "--scene-sparkle-a": "#9cd8ff",
          "--scene-sparkle-b": "#f4e6c8",
          "--scene-stars-opacity": "0.82",
          "--art-layer-far": "rgba(18, 56, 90, 0.62)",
          "--art-layer-mid": "rgba(26, 82, 130, 0.58)",
          "--art-layer-near": "rgba(42, 114, 172, 0.52)",
          "--art-layer-front": "rgba(12, 42, 70, 0.84)",
          "--art-rim": "rgba(166, 220, 255, 0.76)",
          "--art-glow": "rgba(184, 228, 255, 0.58)",
          "--art-sand": "rgba(42, 68, 92, 0.70)",
          "--dsh-ag-glass-card": "rgba(13, 34, 56, 0.86)",
          "--dsh-ag-bubble-border": "rgba(116, 192, 248, 0.20)",
          "--dsh-ag-reasoning-accent": "#4FA8E8",
          "--dsh-ag-reasoning-bg": "rgba(79, 168, 232, 0.07)",
          "--dsh-ag-running-pill-bg": "rgba(79, 168, 232, 0.14)",
          "--dsh-ag-running-pill-border": "rgba(79, 168, 232, 0.30)",
          "--dsh-ag-link-hover-bg": "rgba(114, 189, 242, 0.15)",
          "--dsh-ag-agent-bubble-bg": "linear-gradient(155deg, rgba(17, 36, 56, 0.80) 0%, rgba(12, 26, 44, 0.84) 100%)",
          "--dsh-ag-agent-bubble-border": "rgba(104, 184, 245, 0.22)",
          "--dsh-ag-agent-bubble-highlight": "rgba(166, 218, 255, 0.12)",
          "--dsh-ag-agent-bubble-shadow": "rgba(4, 12, 26, 0.34)",
          "--dsh-ag-think-bubble-bg": "rgba(14, 30, 48, 0.58)",
          "--dsh-ag-think-bubble-border": "rgba(79, 168, 232, 0.20)",
          "--dsh-ag-step-bubble-bg": "rgba(16, 34, 54, 0.64)",
          "--dsh-ag-step-bubble-border": "rgba(79, 168, 232, 0.22)"
        }
      },
      "art": {
        "vector": {
          "light": "\n        <svg class=\"scenery-art-svg\" viewBox=\"-80 0 1600 900\" preserveAspectRatio=\"xMidYMid slice\">\n          <defs>\n            <filter id=\"ds-vec-wash\" x=\"-20%\" y=\"-20%\" width=\"140%\" height=\"140%\"><feGaussianBlur stdDeviation=\"24\"/></filter>\n            <filter id=\"ds-vec-soft\" x=\"-20%\" y=\"-20%\" width=\"140%\" height=\"140%\"><feGaussianBlur stdDeviation=\"10\"/></filter>\n            <radialGradient id=\"ds-vec-sunWash\" cx=\"50%\" cy=\"50%\" r=\"50%\">\n              <stop offset=\"0%\" stop-color=\"var(--art-glow)\" stop-opacity=\"0.72\"/>\n              <stop offset=\"46%\" stop-color=\"var(--art-glow)\" stop-opacity=\"0.24\"/>\n              <stop offset=\"100%\" stop-color=\"var(--art-glow)\" stop-opacity=\"0\"/>\n            </radialGradient>\n            <linearGradient id=\"ds-vec-beamGrad\" x1=\"0\" y1=\"0.5\" x2=\"1\" y2=\"0.5\">\n              <stop offset=\"0%\" stop-color=\"var(--art-glow)\" stop-opacity=\"0.62\"/>\n              <stop offset=\"55%\" stop-color=\"var(--art-glow)\" stop-opacity=\"0.16\"/>\n              <stop offset=\"100%\" stop-color=\"var(--art-glow)\" stop-opacity=\"0\"/>\n            </linearGradient>\n            <linearGradient id=\"ds-vec-seaWashA\" x1=\"0\" y1=\"0\" x2=\"0\" y2=\"1\">\n              <stop offset=\"0%\" stop-color=\"var(--art-layer-far)\" stop-opacity=\"0.52\"/>\n              <stop offset=\"100%\" stop-color=\"var(--art-layer-mid)\" stop-opacity=\"0.22\"/>\n            </linearGradient>\n            <linearGradient id=\"ds-vec-seaWashB\" x1=\"0\" y1=\"0\" x2=\"0\" y2=\"1\">\n              <stop offset=\"0%\" stop-color=\"var(--art-layer-mid)\" stop-opacity=\"0.46\"/>\n              <stop offset=\"100%\" stop-color=\"var(--art-layer-near)\" stop-opacity=\"0.34\"/>\n            </linearGradient>\n            <linearGradient id=\"ds-vec-seaWashC\" x1=\"0\" y1=\"0\" x2=\"0\" y2=\"1\">\n              <stop offset=\"0%\" stop-color=\"var(--art-layer-near)\" stop-opacity=\"0.42\"/>\n              <stop offset=\"100%\" stop-color=\"var(--art-layer-front)\" stop-opacity=\"0.55\"/>\n            </linearGradient>\n            <linearGradient id=\"ds-vec-sandWash\" x1=\"0\" y1=\"0\" x2=\"1\" y2=\"1\">\n              <stop offset=\"0%\" stop-color=\"var(--art-sand)\" stop-opacity=\"0.82\"/>\n              <stop offset=\"68%\" stop-color=\"var(--art-sand)\" stop-opacity=\"0.56\"/>\n              <stop offset=\"100%\" stop-color=\"var(--art-layer-far)\" stop-opacity=\"0.18\"/>\n            </linearGradient>\n            <linearGradient id=\"ds-vec-whaleWash\" x1=\"0.1\" y1=\"0\" x2=\"0.9\" y2=\"1\">\n              <stop offset=\"0%\" stop-color=\"var(--art-rim)\" stop-opacity=\"0.52\"/>\n              <stop offset=\"45%\" stop-color=\"var(--art-layer-near)\" stop-opacity=\"0.62\"/>\n              <stop offset=\"100%\" stop-color=\"var(--art-layer-front)\" stop-opacity=\"0.72\"/>\n            </linearGradient>\n            <linearGradient id=\"ds-vec-lineFade\" x1=\"0\" y1=\"0\" x2=\"1\" y2=\"0\">\n              <stop offset=\"0%\" stop-color=\"var(--scene-accent-line)\" stop-opacity=\"0\"/>\n              <stop offset=\"22%\" stop-color=\"var(--scene-accent-line)\" stop-opacity=\"0.72\"/>\n              <stop offset=\"78%\" stop-color=\"var(--scene-accent-line)\" stop-opacity=\"0.72\"/>\n              <stop offset=\"100%\" stop-color=\"var(--scene-accent-line)\" stop-opacity=\"0\"/>\n            </linearGradient>\n          </defs>\n\n          <!-- 1. 柔光水彩天海晕染底（通透无硬边） -->\n          <g opacity=\"0.86\">\n            <ellipse cx=\"1210\" cy=\"175\" rx=\"310\" ry=\"210\" fill=\"url(#ds-vec-sunWash)\" filter=\"url(#ds-vec-wash)\" class=\"art-ray-breathe\"/>\n            <ellipse cx=\"260\" cy=\"590\" rx=\"340\" ry=\"110\" fill=\"var(--art-layer-far)\" opacity=\"0.34\" filter=\"url(#ds-vec-wash)\"/>\n            <ellipse cx=\"1090\" cy=\"640\" rx=\"380\" ry=\"130\" fill=\"var(--art-layer-mid)\" opacity=\"0.28\" filter=\"url(#ds-vec-wash)\"/>\n          </g>\n\n          <!-- 2. 左上与右上古航海星图精雕细线（高定装饰框景） -->\n          <g fill=\"none\" stroke=\"var(--scene-ink-soft)\" stroke-width=\"0.85\">\n            <!-- 左上细角框与经纬标尺 -->\n            <path d=\"M44 108 V48 H126 M52 94 V56 H112\" stroke=\"var(--scene-ink-strong)\" stroke-width=\"0.95\" opacity=\"0.68\"/>\n            <path d=\"M126 48 H268\" stroke-dasharray=\"3 6\" opacity=\"0.6\"/>\n            <circle cx=\"52\" cy=\"56\" r=\"2.2\" fill=\"var(--scene-accent-line)\" stroke=\"none\"/>\n            <!-- 右上太阳与精密航海罗盘刻度环 -->\n            <g transform=\"translate(1222, 166)\">\n              <circle r=\"138\" stroke=\"var(--scene-ink-faint)\" stroke-width=\"0.8\"/>\n              <circle r=\"112\" stroke=\"var(--scene-ink-soft)\" stroke-width=\"0.85\" stroke-dasharray=\"2 7\" class=\"art-spin-slow\"/>\n              <circle r=\"84\" stroke=\"var(--scene-accent-line)\" stroke-width=\"0.95\" opacity=\"0.65\"/>\n              <g class=\"art-spin-slow-rev\" stroke=\"var(--scene-ink-strong)\" stroke-width=\"0.85\" opacity=\"0.58\">\n                <line x1=\"0\" y1=\"-126\" x2=\"0\" y2=\"-92\"/><line x1=\"0\" y1=\"92\" x2=\"0\" y2=\"126\"/>\n                <line x1=\"-126\" y1=\"0\" x2=\"-92\" y2=\"0\"/><line x1=\"92\" y1=\"0\" x2=\"126\" y2=\"0\"/>\n                <line x1=\"-78\" y1=\"-78\" x2=\"-63\" y2=\"-63\"/><line x1=\"63\" y1=\"63\" x2=\"78\" y2=\"78\"/>\n                <line x1=\"78\" y1=\"-78\" x2=\"63\" y2=\"-63\"/><line x1=\"-63\" y1=\"63\" x2=\"-78\" y2=\"78\"/>\n              </g>\n              <circle r=\"44\" fill=\"url(#ds-vec-sunWash)\" stroke=\"var(--art-rim)\" stroke-width=\"1.15\" opacity=\"0.92\"/>\n              <circle r=\"24\" fill=\"var(--art-glow)\" opacity=\"0.52\"/>\n              <!-- 罗盘细指针菱形 -->\n              <path d=\"M0 -64 L5 -48 L0 -38 L-5 -48 Z\" fill=\"var(--scene-accent-line)\" stroke=\"none\" opacity=\"0.72\"/>\n            </g>\n          </g>\n\n          <!-- 3. 远空优雅细线海鸥 -->\n          <g fill=\"none\" stroke=\"var(--scene-ink-strong)\" stroke-width=\"1.15\" stroke-linecap=\"round\" opacity=\"0.55\" class=\"art-drift-slow\">\n            <path d=\"M982 224 Q994 212 1006 222 Q1018 212 1030 225\"/>\n            <path d=\"M1044 256 Q1053 247 1062 254 Q1071 247 1080 256\" stroke-width=\"0.95\"/>\n            <path d=\"M352 248 Q362 238 372 246 Q382 238 392 248\" stroke-width=\"0.9\"/>\n          </g>\n\n          <!-- 4. 远海地平线水彩层 + 精雕立体灯塔礁岛 + 双桅帆船 -->\n          <g>\n            <!-- 远海水平水彩面 -->\n            <path d=\"M-160 604 Q360 590 740 602 T1600 594 L1600 920 L-160 920 Z\" fill=\"url(#ds-vec-seaWashA)\"/>\n            <line x1=\"0\" y1=\"600\" x2=\"1440\" y2=\"596\" stroke=\"url(#ds-vec-lineFade)\" stroke-width=\"0.9\" opacity=\"0.6\"/>\n\n            <!-- 左侧远岸礁石与建筑级精雕灯塔 -->\n            <g transform=\"translate(178, 594)\">\n              <!-- 礁石水彩与精雕等高线 -->\n              <path d=\"M-92 12 C-66 -12, -26 -24, 14 -20 C52 -16, 86 -2, 118 12 Z\" fill=\"var(--art-layer-mid)\" opacity=\"0.55\"/>\n              <path d=\"M-92 12 C-66 -12, -26 -24, 14 -20 C52 -16, 86 -2, 118 12\" fill=\"none\" stroke=\"var(--scene-ink-strong)\" stroke-width=\"1.1\"/>\n              <path d=\"M-54 6 C-34 -8, -4 -14, 24 -10 M-26 9 C-8 0, 18 -2, 46 6\" fill=\"none\" stroke=\"var(--scene-ink-soft)\" stroke-width=\"0.75\"/>\n              <!-- 灯塔扫海暖光束（柔光水彩） -->\n              <path d=\"M6 -112 L252 -156 L252 -74 Z\" fill=\"url(#ds-vec-beamGrad)\" filter=\"url(#ds-vec-soft)\" class=\"art-ray-breathe\"/>\n              <path d=\"M6 -112 L210 -144 M6 -112 L210 -86\" stroke=\"var(--art-rim)\" stroke-width=\"0.65\" stroke-dasharray=\"4 6\" opacity=\"0.45\"/>\n              <!-- 灯塔主体（受光面 + 背光面 + 精细建筑线条） -->\n              <path d=\"M-12 -16 L-7 -98 H15 L20 -16 Z\" fill=\"var(--art-rim)\" fill-opacity=\"0.46\" stroke=\"var(--scene-ink-strong)\" stroke-width=\"1.15\" stroke-linejoin=\"round\"/>\n              <path d=\"M4 -16 L6 -98 H15 L20 -16 Z\" fill=\"var(--art-layer-near)\" opacity=\"0.34\"/>\n              <!-- 灯塔水平分节线、拱窗与观景栏杆 -->\n              <path d=\"M-10 -42 H18 M-9 -68 H17 M-8 -88 H16\" stroke=\"var(--scene-ink-strong)\" stroke-width=\"0.85\" opacity=\"0.75\"/>\n              <path d=\"M-13 -98 H21 V-103 H-13 Z\" fill=\"var(--art-layer-mid)\" fill-opacity=\"0.5\" stroke=\"var(--scene-ink-strong)\" stroke-width=\"1\"/>\n              <!-- 灯室玻璃拱格与尖顶 -->\n              <rect x=\"-5\" y=\"-120\" width=\"18\" height=\"17\" rx=\"1\" fill=\"var(--art-glow)\" fill-opacity=\"0.75\" stroke=\"var(--scene-ink-strong)\" stroke-width=\"1\"/>\n              <path d=\"M0 -120 V-103 M8 -120 V-103\" stroke=\"var(--scene-ink-strong)\" stroke-width=\"0.75\"/>\n              <path d=\"M-8 -120 Q4 -134 16 -120 Z\" fill=\"var(--art-layer-near)\" fill-opacity=\"0.65\" stroke=\"var(--scene-ink-strong)\" stroke-width=\"1\"/>\n              <line x1=\"4\" y1=\"-130\" x2=\"4\" y2=\"-142\" stroke=\"var(--scene-ink-strong)\" stroke-width=\"1.1\" stroke-linecap=\"round\"/>\n              <circle cx=\"4\" cy=\"-112\" r=\"16\" fill=\"var(--art-glow)\" opacity=\"0.65\" filter=\"url(#ds-vec-soft)\" class=\"art-ray-breathe\"/>\n              <!-- 塔身细小拱窗 -->\n              <path d=\"M2 -54 V-60 A2.5 2.5 0 0 1 7 -60 V-54 Z M2 -28 V-34 A2.5 2.5 0 0 1 7 -34 V-28 Z\" fill=\"var(--scene-ink-strong)\" opacity=\"0.65\"/>\n              <!-- 水面灯塔微弱倒影 -->\n              <g stroke=\"var(--scene-accent-line)\" stroke-width=\"0.85\" stroke-linecap=\"round\" opacity=\"0.38\">\n                <line x1=\"-8\" y1=\"22\" x2=\"18\" y2=\"22\"/><line x1=\"-2\" y1=\"30\" x2=\"14\" y2=\"30\"/><line x1=\"1\" y1=\"38\" x2=\"10\" y2=\"38\"/>\n              </g>\n            </g>\n\n            <!-- 中右远海精细双桅帆船（含拉索与水面波光倒影） -->\n            <g transform=\"translate(886, 594)\" opacity=\"0.82\" class=\"art-drift-slow\">\n              <!-- 主帆与前三角帆（柔光水彩 + 细线帆骨） -->\n              <path d=\"M0 -4 L0 -66 C18 -46, 26 -24, 24 -4 Z\" fill=\"var(--art-rim)\" fill-opacity=\"0.58\" stroke=\"var(--scene-ink-strong)\" stroke-width=\"1\"/>\n              <path d=\"M-4 -4 L-4 -52 C-16 -36, -24 -18, -26 -4 Z\" fill=\"var(--art-layer-far)\" fill-opacity=\"0.52\" stroke=\"var(--scene-ink-strong)\" stroke-width=\"0.95\"/>\n              <!-- 纤细桅杆与旗标 -->\n              <line x1=\"0\" y1=\"-72\" x2=\"0\" y2=\"0\" stroke=\"var(--scene-ink-strong)\" stroke-width=\"1.1\"/>\n              <path d=\"M0 -72 L11 -69 L0 -66\" fill=\"var(--scene-accent-line)\" opacity=\"0.75\"/>\n              <line x1=\"0\" y1=\"-64\" x2=\"-28\" y2=\"-2\" stroke=\"var(--scene-ink-soft)\" stroke-width=\"0.65\"/>\n              <!-- 船体 -->\n              <path d=\"M-30 -2 H34 L25 8 H-20 Z\" fill=\"var(--art-layer-near)\" fill-opacity=\"0.62\" stroke=\"var(--scene-ink-strong)\" stroke-width=\"1\"/>\n              <!-- 水面柔波倒影 -->\n              <g stroke=\"var(--art-rim)\" stroke-width=\"0.9\" stroke-linecap=\"round\" opacity=\"0.55\">\n                <line x1=\"-22\" y1=\"14\" x2=\"26\" y2=\"14\"/><line x1=\"-14\" y1=\"21\" x2=\"18\" y2=\"21\"/><line x1=\"-6\" y1=\"28\" x2=\"10\" y2=\"28\"/>\n              </g>\n            </g>\n          </g>\n\n          <!-- 5. 中景水彩碧海与海浪等高线稿 -->\n          <g class=\"art-wave-glide\">\n            <path d=\"M-160 644 C190 606, 440 668, 720 634 C990 600, 1230 656, 1600 622 L1600 920 L-160 920 Z\" fill=\"url(#ds-vec-seaWashB)\"/>\n            <path d=\"M-160 644 C190 606, 440 668, 720 634 C990 600, 1230 656, 1600 622\" fill=\"none\" stroke=\"var(--art-rim)\" stroke-width=\"1.3\" opacity=\"0.76\"/>\n            <path d=\"M-160 654 C195 618, 442 676, 724 644 C994 612, 1232 664, 1600 632\" fill=\"none\" stroke=\"var(--scene-accent-line)\" stroke-width=\"0.75\" stroke-dasharray=\"12 10\" opacity=\"0.55\"/>\n            <!-- 水面粼粼纤细波纹 -->\n            <g stroke=\"var(--art-rim)\" stroke-width=\"1.05\" stroke-linecap=\"round\" opacity=\"0.58\">\n              <line x1=\"468\" y1=\"664\" x2=\"544\" y2=\"664\"/><line x1=\"564\" y1=\"674\" x2=\"612\" y2=\"674\"/>\n              <line x1=\"760\" y1=\"652\" x2=\"824\" y2=\"652\"/><line x1=\"1010\" y1=\"646\" x2=\"1062\" y2=\"646\"/>\n            </g>\n          </g>\n\n          <!-- 6. 灵魂主角：跃海蓝鲸（优雅水彩渐变 + 精密流体等高线稿 + 水花轨迹） -->\n          <g class=\"art-whale-float\">\n            <!-- 鲸跃微光晕 -->\n            <ellipse cx=\"1175\" cy=\"616\" rx=\"180\" ry=\"90\" fill=\"var(--art-glow)\" opacity=\"0.16\" filter=\"url(#ds-vec-wash)\"/>\n            <!-- 巨鲸优雅流线身姿（柔光水彩 + 精雕轮廓） -->\n            <path d=\"M948 696 C974 606, 1052 532, 1148 518 C1208 510, 1262 542, 1296 594 C1314 622, 1326 648, 1348 654 C1362 620, 1384 584, 1418 568 C1396 606, 1388 636, 1390 664 C1412 656, 1436 664, 1454 684 C1420 692, 1392 692, 1366 686 C1336 730, 1264 748, 1192 728 C1150 716, 1114 714, 1082 728 C1064 744, 1044 756, 1020 760 C1032 738, 1036 718, 1026 700 C994 706, 966 706, 948 696 Z\" fill=\"url(#ds-vec-whaleWash)\" stroke=\"var(--scene-ink-strong)\" stroke-width=\"1.25\" stroke-linejoin=\"round\"/>\n            <!-- 鲸背高光描边 -->\n            <path d=\"M962 674 C986 596, 1058 534, 1148 522 C1204 514, 1256 544, 1290 594\" fill=\"none\" stroke=\"var(--art-rim)\" stroke-width=\"1.5\" stroke-linecap=\"round\" opacity=\"0.86\"/>\n            <!-- 鲸身内部建筑/流体精雕等高线与鲸腹褶皱 -->\n            <g fill=\"none\" stroke=\"var(--art-rim)\" stroke-linecap=\"round\">\n              <path d=\"M1006 672 C1062 628, 1138 612, 1212 638 C1262 656, 1304 676, 1348 680\" stroke-width=\"1.15\" opacity=\"0.68\"/>\n              <path d=\"M1026 682 C1078 646, 1146 634, 1212 656 C1256 670, 1294 686, 1332 690\" stroke-width=\"0.85\" opacity=\"0.46\"/>\n              <path d=\"M1050 694 C1094 666, 1152 656, 1208 674\" stroke-width=\"0.75\" stroke-dasharray=\"6 5\" opacity=\"0.44\"/>\n              <!-- 胸鳍精雕流线 -->\n              <path d=\"M1066 644 C1084 654, 1096 670, 1100 688\" stroke-width=\"1.1\" opacity=\"0.58\"/>\n              <!-- 尾翼精致叶脉纹 -->\n              <path d=\"M1356 664 C1372 642, 1384 614, 1404 584 M1364 674 C1388 674, 1412 676, 1436 680\" stroke-width=\"0.85\" opacity=\"0.55\"/>\n            </g>\n            <!-- 跃海星图轨迹弧与水花微粒 -->\n            <path d=\"M980 578 C1034 504, 1132 470, 1236 492 C1278 501, 1312 522, 1338 552\" fill=\"none\" stroke=\"var(--scene-accent-line)\" stroke-width=\"0.9\" stroke-dasharray=\"4 7\" opacity=\"0.62\"/>\n            <g fill=\"var(--art-rim)\" class=\"art-dust-rise\">\n              <circle cx=\"1014\" cy=\"548\" r=\"2.5\"/><circle cx=\"1048\" cy=\"512\" r=\"1.8\"/><circle cx=\"1146\" cy=\"486\" r=\"2.1\"/>\n              <circle cx=\"1286\" cy=\"534\" r=\"2.2\"/><circle cx=\"1328\" cy=\"512\" r=\"1.6\"/>\n              <path d=\"M1088 492 L1090 497 L1095 499 L1090 501 L1088 506 L1086 501 L1081 499 L1086 497 Z\" opacity=\"0.88\"/>\n            </g>\n          </g>\n\n          <!-- 7. 中近海浪水彩与精细卷浪白描 -->\n          <g class=\"art-wave-glide-rev\">\n            <path d=\"M-160 706 C210 742, 490 662, 780 706 C1030 744, 1240 680, 1600 716 L1600 920 L-160 920 Z\" fill=\"url(#ds-vec-seaWashC)\"/>\n            <path d=\"M-160 706 C210 742, 490 662, 780 706 C1030 744, 1240 680, 1600 716\" fill=\"none\" stroke=\"var(--art-rim)\" stroke-width=\"1.4\" opacity=\"0.72\"/>\n            <path d=\"M290 712 C380 698, 460 684, 548 692 M940 714 C1030 724, 1110 702, 1194 704\" fill=\"none\" stroke=\"var(--art-rim)\" stroke-width=\"0.85\" stroke-linecap=\"round\" opacity=\"0.52\"/>\n          </g>\n\n          <!-- 8. 左下温润水彩沙滩弧 + 退潮泡沫双线 + 精雕海星与贝壳 -->\n          <g>\n            <!-- 湿沙柔光晕带 -->\n            <path d=\"M-160 718 C172 712, 378 754, 548 824 C638 862, 702 894, 756 920 L-160 920 Z\" fill=\"var(--art-rim)\" opacity=\"0.22\"/>\n            <!-- 暖金细沙水彩层 -->\n            <path d=\"M-160 734 C162 728, 362 766, 524 830 C614 866, 674 894, 726 920 L-160 920 Z\" fill=\"url(#ds-vec-sandWash)\"/>\n            <!-- 退潮双轨泡沫精雕曲线 -->\n            <path class=\"beach-foam-wave\" d=\"M-30 728 C172 722, 372 762, 538 826\" fill=\"none\" stroke=\"var(--art-rim)\" stroke-width=\"2.2\" stroke-linecap=\"round\" opacity=\"0.86\"/>\n            <path class=\"beach-foam-wave-2\" d=\"M-30 742 C158 738, 336 778, 484 838\" fill=\"none\" stroke=\"var(--scene-accent-line)\" stroke-width=\"1.05\" stroke-dasharray=\"10 8\" stroke-linecap=\"round\" opacity=\"0.62\"/>\n            <!-- 左下精雕五角海星（双线结构 + 纹点） -->\n            <g transform=\"translate(152, 822) rotate(-14)\">\n              <path d=\"M0 -18 L5 -6 L18 -4 L8 5 L11 18 L0 11 L-11 18 L-8 5 L-18 -4 L-5 -6 Z\" fill=\"var(--art-glow)\" fill-opacity=\"0.46\" stroke=\"var(--scene-ink-strong)\" stroke-width=\"1.1\" stroke-linejoin=\"round\"/>\n              <path d=\"M0 -11 L0 0 M10 -2 L0 0 M7 10 L0 0 M-7 10 L0 0 M-10 -2 L0 0\" stroke=\"var(--art-rim)\" stroke-width=\"0.9\" stroke-linecap=\"round\"/>\n              <circle cx=\"0\" cy=\"0\" r=\"2.2\" fill=\"var(--art-rim)\"/>\n            </g>\n            <!-- 左下精雕扇纹贝壳 -->\n            <g transform=\"translate(268, 856) rotate(12)\">\n              <path d=\"M-16 8 C-16 -10, 16 -10, 16 8 L8 12 H-8 Z\" fill=\"var(--art-rim)\" fill-opacity=\"0.52\" stroke=\"var(--scene-ink-strong)\" stroke-width=\"1.05\" stroke-linejoin=\"round\"/>\n              <path d=\"M0 -5 V11 M-6 -3 L-3 11 M6 -3 L3 11 M-11 1 L-6 11 M11 1 L6 11\" stroke=\"var(--scene-ink-strong)\" stroke-width=\"0.75\" opacity=\"0.72\"/>\n            </g>\n          </g>\n\n          <!-- 9. 右下前景深海压舱水彩波与细线波纹 -->\n          <path d=\"M476 920 C700 812, 956 792, 1222 820 C1340 832, 1416 812, 1600 796 L1600 920 Z\" fill=\"var(--art-layer-front)\" opacity=\"0.64\"/>\n          <path d=\"M476 920 C700 812, 956 792, 1222 820 C1340 832, 1416 812, 1600 796\" fill=\"none\" stroke=\"var(--art-rim)\" stroke-width=\"1.2\" opacity=\"0.65\"/>\n        </svg>",
          "dark": "\n        <svg class=\"scenery-art-svg\" viewBox=\"-80 0 1600 900\" preserveAspectRatio=\"xMidYMid slice\">\n          <defs>\n            <filter id=\"ds-vec-wash\" x=\"-20%\" y=\"-20%\" width=\"140%\" height=\"140%\"><feGaussianBlur stdDeviation=\"24\"/></filter>\n            <filter id=\"ds-vec-soft\" x=\"-20%\" y=\"-20%\" width=\"140%\" height=\"140%\"><feGaussianBlur stdDeviation=\"10\"/></filter>\n            <radialGradient id=\"ds-vec-sunWash\" cx=\"50%\" cy=\"50%\" r=\"50%\">\n              <stop offset=\"0%\" stop-color=\"var(--art-glow)\" stop-opacity=\"0.72\"/>\n              <stop offset=\"46%\" stop-color=\"var(--art-glow)\" stop-opacity=\"0.24\"/>\n              <stop offset=\"100%\" stop-color=\"var(--art-glow)\" stop-opacity=\"0\"/>\n            </radialGradient>\n            <linearGradient id=\"ds-vec-beamGrad\" x1=\"0\" y1=\"0.5\" x2=\"1\" y2=\"0.5\">\n              <stop offset=\"0%\" stop-color=\"var(--art-glow)\" stop-opacity=\"0.62\"/>\n              <stop offset=\"55%\" stop-color=\"var(--art-glow)\" stop-opacity=\"0.16\"/>\n              <stop offset=\"100%\" stop-color=\"var(--art-glow)\" stop-opacity=\"0\"/>\n            </linearGradient>\n            <linearGradient id=\"ds-vec-seaWashA\" x1=\"0\" y1=\"0\" x2=\"0\" y2=\"1\">\n              <stop offset=\"0%\" stop-color=\"var(--art-layer-far)\" stop-opacity=\"0.52\"/>\n              <stop offset=\"100%\" stop-color=\"var(--art-layer-mid)\" stop-opacity=\"0.22\"/>\n            </linearGradient>\n            <linearGradient id=\"ds-vec-seaWashB\" x1=\"0\" y1=\"0\" x2=\"0\" y2=\"1\">\n              <stop offset=\"0%\" stop-color=\"var(--art-layer-mid)\" stop-opacity=\"0.46\"/>\n              <stop offset=\"100%\" stop-color=\"var(--art-layer-near)\" stop-opacity=\"0.34\"/>\n            </linearGradient>\n            <linearGradient id=\"ds-vec-seaWashC\" x1=\"0\" y1=\"0\" x2=\"0\" y2=\"1\">\n              <stop offset=\"0%\" stop-color=\"var(--art-layer-near)\" stop-opacity=\"0.42\"/>\n              <stop offset=\"100%\" stop-color=\"var(--art-layer-front)\" stop-opacity=\"0.55\"/>\n            </linearGradient>\n            <linearGradient id=\"ds-vec-sandWash\" x1=\"0\" y1=\"0\" x2=\"1\" y2=\"1\">\n              <stop offset=\"0%\" stop-color=\"var(--art-sand)\" stop-opacity=\"0.82\"/>\n              <stop offset=\"68%\" stop-color=\"var(--art-sand)\" stop-opacity=\"0.56\"/>\n              <stop offset=\"100%\" stop-color=\"var(--art-layer-far)\" stop-opacity=\"0.18\"/>\n            </linearGradient>\n            <linearGradient id=\"ds-vec-whaleWash\" x1=\"0.1\" y1=\"0\" x2=\"0.9\" y2=\"1\">\n              <stop offset=\"0%\" stop-color=\"var(--art-rim)\" stop-opacity=\"0.52\"/>\n              <stop offset=\"45%\" stop-color=\"var(--art-layer-near)\" stop-opacity=\"0.62\"/>\n              <stop offset=\"100%\" stop-color=\"var(--art-layer-front)\" stop-opacity=\"0.72\"/>\n            </linearGradient>\n            <linearGradient id=\"ds-vec-lineFade\" x1=\"0\" y1=\"0\" x2=\"1\" y2=\"0\">\n              <stop offset=\"0%\" stop-color=\"var(--scene-accent-line)\" stop-opacity=\"0\"/>\n              <stop offset=\"22%\" stop-color=\"var(--scene-accent-line)\" stop-opacity=\"0.72\"/>\n              <stop offset=\"78%\" stop-color=\"var(--scene-accent-line)\" stop-opacity=\"0.72\"/>\n              <stop offset=\"100%\" stop-color=\"var(--scene-accent-line)\" stop-opacity=\"0\"/>\n            </linearGradient>\n          </defs>\n\n          <!-- 1. 柔光水彩天海晕染底（通透无硬边） -->\n          <g opacity=\"0.86\">\n            <ellipse cx=\"1210\" cy=\"175\" rx=\"310\" ry=\"210\" fill=\"url(#ds-vec-sunWash)\" filter=\"url(#ds-vec-wash)\" class=\"art-ray-breathe\"/>\n            <ellipse cx=\"260\" cy=\"590\" rx=\"340\" ry=\"110\" fill=\"var(--art-layer-far)\" opacity=\"0.34\" filter=\"url(#ds-vec-wash)\"/>\n            <ellipse cx=\"1090\" cy=\"640\" rx=\"380\" ry=\"130\" fill=\"var(--art-layer-mid)\" opacity=\"0.28\" filter=\"url(#ds-vec-wash)\"/>\n          </g>\n\n          <!-- 2. 左上与右上古航海星图精雕细线（高定装饰框景） -->\n          <g fill=\"none\" stroke=\"var(--scene-ink-soft)\" stroke-width=\"0.85\">\n            <!-- 左上细角框与经纬标尺 -->\n            <path d=\"M44 108 V48 H126 M52 94 V56 H112\" stroke=\"var(--scene-ink-strong)\" stroke-width=\"0.95\" opacity=\"0.68\"/>\n            <path d=\"M126 48 H268\" stroke-dasharray=\"3 6\" opacity=\"0.6\"/>\n            <circle cx=\"52\" cy=\"56\" r=\"2.2\" fill=\"var(--scene-accent-line)\" stroke=\"none\"/>\n            <!-- 右上太阳与精密航海罗盘刻度环 -->\n            <g transform=\"translate(1222, 166)\">\n              <circle r=\"138\" stroke=\"var(--scene-ink-faint)\" stroke-width=\"0.8\"/>\n              <circle r=\"112\" stroke=\"var(--scene-ink-soft)\" stroke-width=\"0.85\" stroke-dasharray=\"2 7\" class=\"art-spin-slow\"/>\n              <circle r=\"84\" stroke=\"var(--scene-accent-line)\" stroke-width=\"0.95\" opacity=\"0.65\"/>\n              <g class=\"art-spin-slow-rev\" stroke=\"var(--scene-ink-strong)\" stroke-width=\"0.85\" opacity=\"0.58\">\n                <line x1=\"0\" y1=\"-126\" x2=\"0\" y2=\"-92\"/><line x1=\"0\" y1=\"92\" x2=\"0\" y2=\"126\"/>\n                <line x1=\"-126\" y1=\"0\" x2=\"-92\" y2=\"0\"/><line x1=\"92\" y1=\"0\" x2=\"126\" y2=\"0\"/>\n                <line x1=\"-78\" y1=\"-78\" x2=\"-63\" y2=\"-63\"/><line x1=\"63\" y1=\"63\" x2=\"78\" y2=\"78\"/>\n                <line x1=\"78\" y1=\"-78\" x2=\"63\" y2=\"-63\"/><line x1=\"-63\" y1=\"63\" x2=\"-78\" y2=\"78\"/>\n              </g>\n              <circle r=\"44\" fill=\"url(#ds-vec-sunWash)\" stroke=\"var(--art-rim)\" stroke-width=\"1.15\" opacity=\"0.92\"/>\n              <circle r=\"24\" fill=\"var(--art-glow)\" opacity=\"0.52\"/>\n              <!-- 罗盘细指针菱形 -->\n              <path d=\"M0 -64 L5 -48 L0 -38 L-5 -48 Z\" fill=\"var(--scene-accent-line)\" stroke=\"none\" opacity=\"0.72\"/>\n            </g>\n          </g>\n\n          <!-- 3. 远空优雅细线海鸥 -->\n          <g fill=\"none\" stroke=\"var(--scene-ink-strong)\" stroke-width=\"1.15\" stroke-linecap=\"round\" opacity=\"0.55\" class=\"art-drift-slow\">\n            <path d=\"M982 224 Q994 212 1006 222 Q1018 212 1030 225\"/>\n            <path d=\"M1044 256 Q1053 247 1062 254 Q1071 247 1080 256\" stroke-width=\"0.95\"/>\n            <path d=\"M352 248 Q362 238 372 246 Q382 238 392 248\" stroke-width=\"0.9\"/>\n          </g>\n\n          <!-- 4. 远海地平线水彩层 + 精雕立体灯塔礁岛 + 双桅帆船 -->\n          <g>\n            <!-- 远海水平水彩面 -->\n            <path d=\"M-160 604 Q360 590 740 602 T1600 594 L1600 920 L-160 920 Z\" fill=\"url(#ds-vec-seaWashA)\"/>\n            <line x1=\"0\" y1=\"600\" x2=\"1440\" y2=\"596\" stroke=\"url(#ds-vec-lineFade)\" stroke-width=\"0.9\" opacity=\"0.6\"/>\n\n            <!-- 左侧远岸礁石与建筑级精雕灯塔 -->\n            <g transform=\"translate(178, 594)\">\n              <!-- 礁石水彩与精雕等高线 -->\n              <path d=\"M-92 12 C-66 -12, -26 -24, 14 -20 C52 -16, 86 -2, 118 12 Z\" fill=\"var(--art-layer-mid)\" opacity=\"0.55\"/>\n              <path d=\"M-92 12 C-66 -12, -26 -24, 14 -20 C52 -16, 86 -2, 118 12\" fill=\"none\" stroke=\"var(--scene-ink-strong)\" stroke-width=\"1.1\"/>\n              <path d=\"M-54 6 C-34 -8, -4 -14, 24 -10 M-26 9 C-8 0, 18 -2, 46 6\" fill=\"none\" stroke=\"var(--scene-ink-soft)\" stroke-width=\"0.75\"/>\n              <!-- 灯塔扫海暖光束（柔光水彩） -->\n              <path d=\"M6 -112 L252 -156 L252 -74 Z\" fill=\"url(#ds-vec-beamGrad)\" filter=\"url(#ds-vec-soft)\" class=\"art-ray-breathe\"/>\n              <path d=\"M6 -112 L210 -144 M6 -112 L210 -86\" stroke=\"var(--art-rim)\" stroke-width=\"0.65\" stroke-dasharray=\"4 6\" opacity=\"0.45\"/>\n              <!-- 灯塔主体（受光面 + 背光面 + 精细建筑线条） -->\n              <path d=\"M-12 -16 L-7 -98 H15 L20 -16 Z\" fill=\"var(--art-rim)\" fill-opacity=\"0.46\" stroke=\"var(--scene-ink-strong)\" stroke-width=\"1.15\" stroke-linejoin=\"round\"/>\n              <path d=\"M4 -16 L6 -98 H15 L20 -16 Z\" fill=\"var(--art-layer-near)\" opacity=\"0.34\"/>\n              <!-- 灯塔水平分节线、拱窗与观景栏杆 -->\n              <path d=\"M-10 -42 H18 M-9 -68 H17 M-8 -88 H16\" stroke=\"var(--scene-ink-strong)\" stroke-width=\"0.85\" opacity=\"0.75\"/>\n              <path d=\"M-13 -98 H21 V-103 H-13 Z\" fill=\"var(--art-layer-mid)\" fill-opacity=\"0.5\" stroke=\"var(--scene-ink-strong)\" stroke-width=\"1\"/>\n              <!-- 灯室玻璃拱格与尖顶 -->\n              <rect x=\"-5\" y=\"-120\" width=\"18\" height=\"17\" rx=\"1\" fill=\"var(--art-glow)\" fill-opacity=\"0.75\" stroke=\"var(--scene-ink-strong)\" stroke-width=\"1\"/>\n              <path d=\"M0 -120 V-103 M8 -120 V-103\" stroke=\"var(--scene-ink-strong)\" stroke-width=\"0.75\"/>\n              <path d=\"M-8 -120 Q4 -134 16 -120 Z\" fill=\"var(--art-layer-near)\" fill-opacity=\"0.65\" stroke=\"var(--scene-ink-strong)\" stroke-width=\"1\"/>\n              <line x1=\"4\" y1=\"-130\" x2=\"4\" y2=\"-142\" stroke=\"var(--scene-ink-strong)\" stroke-width=\"1.1\" stroke-linecap=\"round\"/>\n              <circle cx=\"4\" cy=\"-112\" r=\"16\" fill=\"var(--art-glow)\" opacity=\"0.65\" filter=\"url(#ds-vec-soft)\" class=\"art-ray-breathe\"/>\n              <!-- 塔身细小拱窗 -->\n              <path d=\"M2 -54 V-60 A2.5 2.5 0 0 1 7 -60 V-54 Z M2 -28 V-34 A2.5 2.5 0 0 1 7 -34 V-28 Z\" fill=\"var(--scene-ink-strong)\" opacity=\"0.65\"/>\n              <!-- 水面灯塔微弱倒影 -->\n              <g stroke=\"var(--scene-accent-line)\" stroke-width=\"0.85\" stroke-linecap=\"round\" opacity=\"0.38\">\n                <line x1=\"-8\" y1=\"22\" x2=\"18\" y2=\"22\"/><line x1=\"-2\" y1=\"30\" x2=\"14\" y2=\"30\"/><line x1=\"1\" y1=\"38\" x2=\"10\" y2=\"38\"/>\n              </g>\n            </g>\n\n            <!-- 中右远海精细双桅帆船（含拉索与水面波光倒影） -->\n            <g transform=\"translate(886, 594)\" opacity=\"0.82\" class=\"art-drift-slow\">\n              <!-- 主帆与前三角帆（柔光水彩 + 细线帆骨） -->\n              <path d=\"M0 -4 L0 -66 C18 -46, 26 -24, 24 -4 Z\" fill=\"var(--art-rim)\" fill-opacity=\"0.58\" stroke=\"var(--scene-ink-strong)\" stroke-width=\"1\"/>\n              <path d=\"M-4 -4 L-4 -52 C-16 -36, -24 -18, -26 -4 Z\" fill=\"var(--art-layer-far)\" fill-opacity=\"0.52\" stroke=\"var(--scene-ink-strong)\" stroke-width=\"0.95\"/>\n              <!-- 纤细桅杆与旗标 -->\n              <line x1=\"0\" y1=\"-72\" x2=\"0\" y2=\"0\" stroke=\"var(--scene-ink-strong)\" stroke-width=\"1.1\"/>\n              <path d=\"M0 -72 L11 -69 L0 -66\" fill=\"var(--scene-accent-line)\" opacity=\"0.75\"/>\n              <line x1=\"0\" y1=\"-64\" x2=\"-28\" y2=\"-2\" stroke=\"var(--scene-ink-soft)\" stroke-width=\"0.65\"/>\n              <!-- 船体 -->\n              <path d=\"M-30 -2 H34 L25 8 H-20 Z\" fill=\"var(--art-layer-near)\" fill-opacity=\"0.62\" stroke=\"var(--scene-ink-strong)\" stroke-width=\"1\"/>\n              <!-- 水面柔波倒影 -->\n              <g stroke=\"var(--art-rim)\" stroke-width=\"0.9\" stroke-linecap=\"round\" opacity=\"0.55\">\n                <line x1=\"-22\" y1=\"14\" x2=\"26\" y2=\"14\"/><line x1=\"-14\" y1=\"21\" x2=\"18\" y2=\"21\"/><line x1=\"-6\" y1=\"28\" x2=\"10\" y2=\"28\"/>\n              </g>\n            </g>\n          </g>\n\n          <!-- 5. 中景水彩碧海与海浪等高线稿 -->\n          <g class=\"art-wave-glide\">\n            <path d=\"M-160 644 C190 606, 440 668, 720 634 C990 600, 1230 656, 1600 622 L1600 920 L-160 920 Z\" fill=\"url(#ds-vec-seaWashB)\"/>\n            <path d=\"M-160 644 C190 606, 440 668, 720 634 C990 600, 1230 656, 1600 622\" fill=\"none\" stroke=\"var(--art-rim)\" stroke-width=\"1.3\" opacity=\"0.76\"/>\n            <path d=\"M-160 654 C195 618, 442 676, 724 644 C994 612, 1232 664, 1600 632\" fill=\"none\" stroke=\"var(--scene-accent-line)\" stroke-width=\"0.75\" stroke-dasharray=\"12 10\" opacity=\"0.55\"/>\n            <!-- 水面粼粼纤细波纹 -->\n            <g stroke=\"var(--art-rim)\" stroke-width=\"1.05\" stroke-linecap=\"round\" opacity=\"0.58\">\n              <line x1=\"468\" y1=\"664\" x2=\"544\" y2=\"664\"/><line x1=\"564\" y1=\"674\" x2=\"612\" y2=\"674\"/>\n              <line x1=\"760\" y1=\"652\" x2=\"824\" y2=\"652\"/><line x1=\"1010\" y1=\"646\" x2=\"1062\" y2=\"646\"/>\n            </g>\n          </g>\n\n          <!-- 6. 灵魂主角：跃海蓝鲸（优雅水彩渐变 + 精密流体等高线稿 + 水花轨迹） -->\n          <g class=\"art-whale-float\">\n            <!-- 鲸跃微光晕 -->\n            <ellipse cx=\"1175\" cy=\"616\" rx=\"180\" ry=\"90\" fill=\"var(--art-glow)\" opacity=\"0.16\" filter=\"url(#ds-vec-wash)\"/>\n            <!-- 巨鲸优雅流线身姿（柔光水彩 + 精雕轮廓） -->\n            <path d=\"M948 696 C974 606, 1052 532, 1148 518 C1208 510, 1262 542, 1296 594 C1314 622, 1326 648, 1348 654 C1362 620, 1384 584, 1418 568 C1396 606, 1388 636, 1390 664 C1412 656, 1436 664, 1454 684 C1420 692, 1392 692, 1366 686 C1336 730, 1264 748, 1192 728 C1150 716, 1114 714, 1082 728 C1064 744, 1044 756, 1020 760 C1032 738, 1036 718, 1026 700 C994 706, 966 706, 948 696 Z\" fill=\"url(#ds-vec-whaleWash)\" stroke=\"var(--scene-ink-strong)\" stroke-width=\"1.25\" stroke-linejoin=\"round\"/>\n            <!-- 鲸背高光描边 -->\n            <path d=\"M962 674 C986 596, 1058 534, 1148 522 C1204 514, 1256 544, 1290 594\" fill=\"none\" stroke=\"var(--art-rim)\" stroke-width=\"1.5\" stroke-linecap=\"round\" opacity=\"0.86\"/>\n            <!-- 鲸身内部建筑/流体精雕等高线与鲸腹褶皱 -->\n            <g fill=\"none\" stroke=\"var(--art-rim)\" stroke-linecap=\"round\">\n              <path d=\"M1006 672 C1062 628, 1138 612, 1212 638 C1262 656, 1304 676, 1348 680\" stroke-width=\"1.15\" opacity=\"0.68\"/>\n              <path d=\"M1026 682 C1078 646, 1146 634, 1212 656 C1256 670, 1294 686, 1332 690\" stroke-width=\"0.85\" opacity=\"0.46\"/>\n              <path d=\"M1050 694 C1094 666, 1152 656, 1208 674\" stroke-width=\"0.75\" stroke-dasharray=\"6 5\" opacity=\"0.44\"/>\n              <!-- 胸鳍精雕流线 -->\n              <path d=\"M1066 644 C1084 654, 1096 670, 1100 688\" stroke-width=\"1.1\" opacity=\"0.58\"/>\n              <!-- 尾翼精致叶脉纹 -->\n              <path d=\"M1356 664 C1372 642, 1384 614, 1404 584 M1364 674 C1388 674, 1412 676, 1436 680\" stroke-width=\"0.85\" opacity=\"0.55\"/>\n            </g>\n            <!-- 跃海星图轨迹弧与水花微粒 -->\n            <path d=\"M980 578 C1034 504, 1132 470, 1236 492 C1278 501, 1312 522, 1338 552\" fill=\"none\" stroke=\"var(--scene-accent-line)\" stroke-width=\"0.9\" stroke-dasharray=\"4 7\" opacity=\"0.62\"/>\n            <g fill=\"var(--art-rim)\" class=\"art-dust-rise\">\n              <circle cx=\"1014\" cy=\"548\" r=\"2.5\"/><circle cx=\"1048\" cy=\"512\" r=\"1.8\"/><circle cx=\"1146\" cy=\"486\" r=\"2.1\"/>\n              <circle cx=\"1286\" cy=\"534\" r=\"2.2\"/><circle cx=\"1328\" cy=\"512\" r=\"1.6\"/>\n              <path d=\"M1088 492 L1090 497 L1095 499 L1090 501 L1088 506 L1086 501 L1081 499 L1086 497 Z\" opacity=\"0.88\"/>\n            </g>\n          </g>\n\n          <!-- 7. 中近海浪水彩与精细卷浪白描 -->\n          <g class=\"art-wave-glide-rev\">\n            <path d=\"M-160 706 C210 742, 490 662, 780 706 C1030 744, 1240 680, 1600 716 L1600 920 L-160 920 Z\" fill=\"url(#ds-vec-seaWashC)\"/>\n            <path d=\"M-160 706 C210 742, 490 662, 780 706 C1030 744, 1240 680, 1600 716\" fill=\"none\" stroke=\"var(--art-rim)\" stroke-width=\"1.4\" opacity=\"0.72\"/>\n            <path d=\"M290 712 C380 698, 460 684, 548 692 M940 714 C1030 724, 1110 702, 1194 704\" fill=\"none\" stroke=\"var(--art-rim)\" stroke-width=\"0.85\" stroke-linecap=\"round\" opacity=\"0.52\"/>\n          </g>\n\n          <!-- 8. 左下温润水彩沙滩弧 + 退潮泡沫双线 + 精雕海星与贝壳 -->\n          <g>\n            <!-- 湿沙柔光晕带 -->\n            <path d=\"M-160 718 C172 712, 378 754, 548 824 C638 862, 702 894, 756 920 L-160 920 Z\" fill=\"var(--art-rim)\" opacity=\"0.22\"/>\n            <!-- 暖金细沙水彩层 -->\n            <path d=\"M-160 734 C162 728, 362 766, 524 830 C614 866, 674 894, 726 920 L-160 920 Z\" fill=\"url(#ds-vec-sandWash)\"/>\n            <!-- 退潮双轨泡沫精雕曲线 -->\n            <path class=\"beach-foam-wave\" d=\"M-30 728 C172 722, 372 762, 538 826\" fill=\"none\" stroke=\"var(--art-rim)\" stroke-width=\"2.2\" stroke-linecap=\"round\" opacity=\"0.86\"/>\n            <path class=\"beach-foam-wave-2\" d=\"M-30 742 C158 738, 336 778, 484 838\" fill=\"none\" stroke=\"var(--scene-accent-line)\" stroke-width=\"1.05\" stroke-dasharray=\"10 8\" stroke-linecap=\"round\" opacity=\"0.62\"/>\n            <!-- 左下精雕五角海星（双线结构 + 纹点） -->\n            <g transform=\"translate(152, 822) rotate(-14)\">\n              <path d=\"M0 -18 L5 -6 L18 -4 L8 5 L11 18 L0 11 L-11 18 L-8 5 L-18 -4 L-5 -6 Z\" fill=\"var(--art-glow)\" fill-opacity=\"0.46\" stroke=\"var(--scene-ink-strong)\" stroke-width=\"1.1\" stroke-linejoin=\"round\"/>\n              <path d=\"M0 -11 L0 0 M10 -2 L0 0 M7 10 L0 0 M-7 10 L0 0 M-10 -2 L0 0\" stroke=\"var(--art-rim)\" stroke-width=\"0.9\" stroke-linecap=\"round\"/>\n              <circle cx=\"0\" cy=\"0\" r=\"2.2\" fill=\"var(--art-rim)\"/>\n            </g>\n            <!-- 左下精雕扇纹贝壳 -->\n            <g transform=\"translate(268, 856) rotate(12)\">\n              <path d=\"M-16 8 C-16 -10, 16 -10, 16 8 L8 12 H-8 Z\" fill=\"var(--art-rim)\" fill-opacity=\"0.52\" stroke=\"var(--scene-ink-strong)\" stroke-width=\"1.05\" stroke-linejoin=\"round\"/>\n              <path d=\"M0 -5 V11 M-6 -3 L-3 11 M6 -3 L3 11 M-11 1 L-6 11 M11 1 L6 11\" stroke=\"var(--scene-ink-strong)\" stroke-width=\"0.75\" opacity=\"0.72\"/>\n            </g>\n          </g>\n\n          <!-- 9. 右下前景深海压舱水彩波与细线波纹 -->\n          <path d=\"M476 920 C700 812, 956 792, 1222 820 C1340 832, 1416 812, 1600 796 L1600 920 Z\" fill=\"var(--art-layer-front)\" opacity=\"0.64\"/>\n          <path d=\"M476 920 C700 812, 956 792, 1222 820 C1340 832, 1416 812, 1600 796\" fill=\"none\" stroke=\"var(--art-rim)\" stroke-width=\"1.2\" opacity=\"0.65\"/>\n        </svg>"
        },
        "anime": {
          "light": "\n        <svg class=\"scenery-ambient-particles\" viewBox=\"0 0 1200 720\" preserveAspectRatio=\"xMidYMid slice\">\n          <defs>\n            <linearGradient id=\"anm-deepseek-l-hd-beam\" x1=\"0%\" y1=\"0%\" x2=\"35%\" y2=\"100%\">\n              <stop offset=\"0%\" stop-color=\"#ffffff\" stop-opacity=\"0.46\"/>\n              <stop offset=\"100%\" stop-color=\"#d8f2ff\" stop-opacity=\"0\"/>\n            </linearGradient>\n            <radialGradient id=\"anm-deepseek-l-hd-halo\" cx=\"50%\" cy=\"50%\" r=\"50%\">\n              <stop offset=\"0%\" stop-color=\"#fff8e2\" stop-opacity=\"0.48\"/>\n              <stop offset=\"100%\" stop-color=\"#ffffff\" stop-opacity=\"0\"/>\n            </radialGradient>\n          </defs>\n          \n            <polygon class=\"art-ray-breathe\" points=\"760,-20 960,-20 620,720 380,720\" fill=\"url(#anm-deepseek-l-hd-beam)\"/>\n            <polygon class=\"art-ray-breathe\" points=\"980,-20 1120,-20 880,720 710,720\" fill=\"url(#anm-deepseek-l-hd-beam)\"/>\n            <g fill=\"#ffffff\" opacity=\"0.82\">\n              <circle class=\"art-dust-rise\" cx=\"220\" cy=\"550\" r=\"2.2\"/>\n              <circle class=\"art-dust-rise\" cx=\"880\" cy=\"585\" r=\"2.4\"/>\n              <circle class=\"art-twinkle\" cx=\"955\" cy=\"540\" r=\"2\"/>\n              <circle class=\"art-twinkle-alt\" cx=\"1040\" cy=\"610\" r=\"1.8\"/>\n            </g>\n          \n        </svg>",
          "dark": "\n        <svg class=\"scenery-ambient-particles\" viewBox=\"0 0 1200 720\" preserveAspectRatio=\"xMidYMid slice\">\n          <defs>\n            <linearGradient id=\"anm-deepseek-d-hd-beam\" x1=\"0%\" y1=\"0%\" x2=\"35%\" y2=\"100%\">\n              <stop offset=\"0%\" stop-color=\"#8aefff\" stop-opacity=\"0.28\"/>\n              <stop offset=\"100%\" stop-color=\"#38d6ee\" stop-opacity=\"0\"/>\n            </linearGradient>\n            <radialGradient id=\"anm-deepseek-d-hd-halo\" cx=\"50%\" cy=\"50%\" r=\"50%\">\n              <stop offset=\"0%\" stop-color=\"#7cf0ff\" stop-opacity=\"0.42\"/>\n              <stop offset=\"100%\" stop-color=\"#ffffff\" stop-opacity=\"0\"/>\n            </radialGradient>\n          </defs>\n          \n            <circle class=\"art-ray-breathe\" cx=\"930\" cy=\"150\" r=\"175\" fill=\"url(#anm-deepseek-d-hd-halo)\"/>\n            <g fill=\"#8ef3ff\">\n              <circle class=\"art-twinkle\" cx=\"195\" cy=\"545\" r=\"2.2\"/>\n              <circle class=\"art-twinkle-alt\" cx=\"268\" cy=\"588\" r=\"1.6\"/>\n              <circle class=\"art-twinkle\" cx=\"870\" cy=\"560\" r=\"2.4\"/>\n              <circle class=\"art-twinkle-alt\" cx=\"980\" cy=\"532\" r=\"1.8\"/>\n              <circle class=\"art-twinkle\" cx=\"1065\" cy=\"604\" r=\"2.1\"/>\n              <circle class=\"art-dust-rise\" cx=\"760\" cy=\"620\" r=\"2\"/>\n            </g>\n          \n        </svg>"
        }
      },
      "fxHtml": "<div class=\"wave-bob\"><div class=\"wave-track back\"><svg viewBox=\"0 0 240 44\" preserveAspectRatio=\"none\"><path d=\"M0 20 Q30 29 60 20 T120 20 T180 20 T240 20 L240 44 L0 44 Z\" fill=\"var(--wave-fill-back)\"/></svg><svg viewBox=\"0 0 240 44\" preserveAspectRatio=\"none\"><path d=\"M0 20 Q30 29 60 20 T120 20 T180 20 T240 20 L240 44 L0 44 Z\" fill=\"var(--wave-fill-back)\"/></svg></div><div class=\"wave-track\"><svg viewBox=\"0 0 240 44\" preserveAspectRatio=\"none\"><path d=\"M0 24 Q30 14 60 24 T120 24 T180 24 T240 24 L240 44 L0 44 Z\" fill=\"var(--wave-fill-front)\"/><path d=\"M0 24 Q30 14 60 24 T120 24 T180 24 T240 24\" fill=\"none\" stroke=\"var(--wave-foam-stroke)\" stroke-width=\"1.6\"/><circle cx=\"48\" cy=\"14\" r=\"1.4\" fill=\"var(--wave-foam-stroke)\" opacity=\"0.8\"/><circle cx=\"164\" cy=\"13\" r=\"1.2\" fill=\"var(--wave-foam-stroke)\" opacity=\"0.75\"/></svg><svg viewBox=\"0 0 240 44\" preserveAspectRatio=\"none\"><path d=\"M0 24 Q30 14 60 24 T120 24 T180 24 T240 24 L240 44 L0 44 Z\" fill=\"var(--wave-fill-front)\"/><path d=\"M0 24 Q30 14 60 24 T120 24 T180 24 T240 24\" fill=\"none\" stroke=\"var(--wave-foam-stroke)\" stroke-width=\"1.6\"/><circle cx=\"48\" cy=\"14\" r=\"1.4\" fill=\"var(--wave-foam-stroke)\" opacity=\"0.8\"/><circle cx=\"164\" cy=\"13\" r=\"1.2\" fill=\"var(--wave-foam-stroke)\" opacity=\"0.75\"/></svg></div></div>"
    },
    "claude": {
      "id": "claude",
      "name": "晨曦",
      "shortName": "晨曦",
      "pluginId": "dsh-claude-chan-sanctuary",
      "badgeGrad": "linear-gradient(135deg, #b85d2e, #f2a154)",
      "lightLabel": "晨曦金殿",
      "darkLabel": "星火金殿",
      "fxLabel": "晨曦圣光耀",
      "iconSvg": "<svg width=\"24\" height=\"24\" viewBox=\"0 0 24 24\" fill=\"none\"><circle cx=\"12\" cy=\"12\" r=\"4\" fill=\"currentColor\" fill-opacity=\"0.22\" stroke=\"currentColor\" stroke-width=\"1.7\"/><g stroke=\"currentColor\" stroke-width=\"1.7\" stroke-linecap=\"round\"><path d=\"M12 2.5v2.6M12 18.9v2.6M2.5 12h2.6M18.9 12h2.6M5.3 5.3l1.9 1.9M16.8 16.8l1.9 1.9M18.7 5.3l-1.9 1.9M7.2 16.8l-1.9 1.9\"/></g></svg>",
      "tokenOverrides": {
        "--dsw-alias-bg-base": {
          "light": "#FBF6EE",
          "dark": "#191310"
        },
        "--dsw-specific-sidebar-fill": {
          "light": "#F4EBDD",
          "dark": "#211915"
        },
        "--dsw-alias-bg-layer-1": {
          "light": "#F7F0E4",
          "dark": "#251C17"
        },
        "--dsw-alias-bg-layer-2": {
          "light": "#FEFBF5",
          "dark": "#271D17"
        },
        "--dsw-alias-bg-layer-3": {
          "light": "#FFFDF9",
          "dark": "#33261F"
        },
        "--dsw-alias-bg-module-platform": {
          "light": "rgba(237, 224, 204, 0.78)",
          "dark": "rgba(54, 40, 32, 0.82)"
        },
        "--dsw-alias-card-fill-hover": {
          "light": "rgba(217, 119, 60, 0.12)",
          "dark": "rgba(240, 152, 82, 0.12)"
        },
        "--dsw-menu-surface-fill": {
          "light": "rgba(255, 252, 246, 0.94)",
          "dark": "rgba(38, 28, 22, 0.94)"
        },
        "--dsw-alias-border-l1": {
          "light": "rgba(92, 60, 34, 0.09)",
          "dark": "rgba(246, 194, 142, 0.09)"
        },
        "--dsw-alias-border-l2": {
          "light": "rgba(130, 82, 42, 0.18)",
          "dark": "rgba(246, 194, 142, 0.18)"
        },
        "--dsw-alias-border-selected": {
          "light": "rgba(212, 109, 49, 0.50)",
          "dark": "rgba(240, 152, 82, 0.54)"
        },
        "--dsw-alias-label-primary": {
          "light": "#2D211A",
          "dark": "#FAF0E4"
        },
        "--dsw-alias-label-primary-foreground": {
          "light": "#FFFBF5",
          "dark": "#1D140F"
        },
        "--dsw-alias-label-secondary": {
          "light": "#6B5344",
          "dark": "#CBB5A1"
        },
        "--dsw-alias-label-tertiary": {
          "light": "#9D8372",
          "dark": "#8F7865"
        },
        "--dsw-alias-brand-primary": {
          "light": "#C8642E",
          "dark": "#F09A56"
        },
        "--dsw-alias-brand-text": {
          "light": "#AD4F1F",
          "dark": "#F6B67D"
        },
        "--dsw-alias-button-primary-fill": {
          "light": "#D46D31",
          "dark": "#EA8B44"
        },
        "--dsw-alias-button-primary-hover": {
          "light": "#BD5A22",
          "dark": "#F69E5B"
        },
        "--dsw-alias-state-business-primary": {
          "light": "#D46D31",
          "dark": "#F09A56"
        },
        "--dsw-alias-state-business-tertiary": {
          "light": "rgba(229, 138, 76, 0.18)",
          "dark": "rgba(240, 154, 86, 0.18)"
        },
        "--dsw-alias-state-done-primary": {
          "light": "#9B5A8E",
          "dark": "#D492C4"
        },
        "--dsw-alias-state-success-primary": {
          "light": "#4E8B63",
          "dark": "#7CC492"
        },
        "--dsw-alias-state-success-tertiary": {
          "light": "rgba(78, 139, 99, 0.15)",
          "dark": "rgba(124, 196, 146, 0.16)"
        },
        "--dsw-alias-scrollbar-bg-l1": {
          "light": "rgba(166, 102, 56, 0.24)",
          "dark": "rgba(240, 154, 86, 0.24)"
        },
        "--dsw-alias-scrollbar-hover-l1": {
          "light": "rgba(166, 102, 56, 0.42)",
          "dark": "rgba(240, 154, 86, 0.42)"
        },
        "--dsw-specific-input-major": {
          "light": "rgba(255, 252, 246, 0.84)",
          "dark": "rgba(42, 31, 25, 0.82)"
        },
        "--dsw-specific-selector": {
          "light": "rgba(237, 224, 204, 0.78)",
          "dark": "rgba(54, 40, 32, 0.82)"
        },
        "--dsw-alias-interactive-bg-hover": {
          "light": "rgba(217, 119, 60, 0.12)",
          "dark": "rgba(240, 152, 82, 0.12)"
        },
        "--dsw-alias-interactive-bg-hover-solid": {
          "light": "#F7F0E4",
          "dark": "#251C17"
        },
        "--dsw-alias-button-info-fill": {
          "light": "#D46D31",
          "dark": "#EA8B44"
        },
        "--dsw-alias-button-info-hover": {
          "light": "#BD5A22",
          "dark": "#F69E5B"
        },
        "--dsw-focus-ring-color": {
          "light": "rgba(212, 109, 49, 0.50)",
          "dark": "rgba(240, 152, 82, 0.54)"
        },
        "--dsw-alias-button-elevated-fill": {
          "light": "#FFFDFB",
          "dark": "#453022"
        },
        "--dsw-alias-button-floating-fill": {
          "light": "#FFFDFB",
          "dark": "#453022"
        },
        "--dsw-alias-button-floating-hover": {
          "light": "#FAEEE7",
          "dark": "#67452C"
        },
        "--dsw-alias-border-l3": {
          "light": "rgba(130, 82, 42, 0.18)",
          "dark": "rgba(246, 194, 142, 0.18)"
        },
        "--dsw-specific-bubble": {
          "light": "#F3ECE2",
          "dark": "#2C2117"
        },
        "--dsw-specific-bubble-highlight": {
          "light": "#E9DEC9",
          "dark": "#3D2E20"
        },
        "--dsw-alias-markdown-code-block": {
          "light": "#FDFBF7",
          "dark": "#1D1613"
        },
        "--dsw-alias-markdown-code-block-banner": {
          "light": "#F9F4EB",
          "dark": "#261D17"
        },
        "--dsw-alias-markdown-inline-code": {
          "light": "#F3E5D5",
          "dark": "#473121"
        },
        "--dsw-alias-markdown-code-segment-selected": {
          "light": "#FEFBF5",
          "dark": "#33261F"
        },
        "--dsw-alias-markdown-code-segment-unselected": {
          "light": "#F7F0E4",
          "dark": "#191310"
        },
        "--dsw-alias-turn-trigger-bg": {
          "light": "#F9F4EB",
          "dark": "#261D17"
        },
        "--dsw-alias-markdown-citation": {
          "light": "#F3E5D5",
          "dark": "#473121"
        },
        "--dsw-alias-markdown-tag": {
          "light": "#F3E5D5",
          "dark": "#473121"
        },
        "--dsw-alias-link": {
          "light": "#A85420",
          "dark": "#F2AE6B"
        },
        "--dsw-alias-label-deep-diving": {
          "light": "#AC582A",
          "dark": "#F4B27F"
        },
        "--dsw-alias-label-deep-diving-shimmer": {
          "light": "#EAC4B0",
          "dark": "#FBE3D0"
        },
        "--dsw-alias-label-shimmer": {
          "light": "rgba(200, 100, 46, 0.34)",
          "dark": "rgba(247, 199, 162, 0.46)"
        }
      },
      "sceneVars": {
        "light": {
          "--wave-box-base": "rgba(244, 178, 104, 0.22)",
          "--wave-glow": "rgba(212, 109, 49, 0.22)",
          "--fx-ray-core": "rgba(255, 198, 108, 0.36)",
          "--fx-ray-edge": "rgba(255, 244, 206, 0.72)",
          "--scene-sky-grad": "linear-gradient(168deg, #FDF9F2 0%, #F9EFE0 54%, #FCF6EC 100%)",
          "--scene-mesh-a": "rgba(242, 184, 114, 0.24)",
          "--scene-mesh-b": "rgba(252, 206, 134, 0.30)",
          "--scene-mesh-c": "rgba(217, 134, 78, 0.16)",
          "--scene-ink-strong": "rgba(178, 92, 38, 0.22)",
          "--scene-ink-soft": "rgba(196, 114, 52, 0.12)",
          "--scene-ink-faint": "rgba(196, 114, 52, 0.06)",
          "--scene-accent-line": "rgba(218, 128, 48, 0.36)",
          "--scene-fill-glass": "rgba(232, 168, 92, 0.09)",
          "--scene-grid-color": "rgba(176, 108, 56, 0.055)",
          "--scene-center-veil": "rgba(253, 249, 242, 0.56)",
          "--scene-grain-opacity": "0.028",
          "--scene-sparkle-a": "#ffd59a",
          "--scene-sparkle-b": "#ffebb8",
          "--scene-stars-opacity": "0",
          "--art-layer-far": "rgba(244, 214, 174, 0.42)",
          "--art-layer-mid": "rgba(232, 184, 126, 0.44)",
          "--art-layer-near": "rgba(214, 146, 84, 0.40)",
          "--art-layer-front": "rgba(184, 108, 52, 0.36)",
          "--art-rim": "rgba(255, 246, 224, 0.92)",
          "--art-glow": "rgba(255, 210, 122, 0.80)",
          "--art-sand": "rgba(248, 232, 206, 0.78)",
          "--dsh-ag-glass-card": "rgba(255, 252, 246, 0.84)",
          "--dsh-ag-bubble-border": "rgba(176, 118, 48, 0.17)",
          "--dsh-ag-reasoning-accent": "#C8642E",
          "--dsh-ag-reasoning-bg": "rgba(200, 100, 46, 0.045)",
          "--dsh-ag-running-pill-bg": "rgba(200, 100, 46, 0.08)",
          "--dsh-ag-running-pill-border": "rgba(200, 100, 46, 0.22)",
          "--dsh-ag-link-hover-bg": "rgba(168, 84, 32, 0.09)",
          "--dsh-ag-agent-bubble-bg": "linear-gradient(155deg, rgba(255, 253, 249, 0.88) 0%, rgba(249, 242, 232, 0.86) 100%)",
          "--dsh-ag-agent-bubble-border": "rgba(176, 118, 48, 0.17)",
          "--dsh-ag-agent-bubble-highlight": "rgba(255, 252, 245, 0.78)",
          "--dsh-ag-agent-bubble-shadow": "rgba(92, 58, 22, 0.06)",
          "--dsh-ag-think-bubble-bg": "rgba(251, 246, 238, 0.64)",
          "--dsh-ag-think-bubble-border": "rgba(200, 100, 46, 0.14)",
          "--dsh-ag-step-bubble-bg": "rgba(252, 247, 240, 0.68)",
          "--dsh-ag-step-bubble-border": "rgba(200, 100, 46, 0.16)"
        },
        "dark": {
          "--wave-box-base": "rgba(218, 126, 60, 0.24)",
          "--wave-glow": "rgba(240, 154, 86, 0.26)",
          "--fx-ray-core": "rgba(245, 165, 86, 0.30)",
          "--fx-ray-edge": "rgba(255, 224, 166, 0.52)",
          "--scene-sky-grad": "linear-gradient(168deg, #16100D 0%, #1F1612 54%, #281C16 100%)",
          "--scene-mesh-a": "rgba(218, 122, 54, 0.18)",
          "--scene-mesh-b": "rgba(248, 168, 86, 0.22)",
          "--scene-mesh-c": "rgba(186, 108, 52, 0.16)",
          "--scene-ink-strong": "rgba(246, 188, 118, 0.26)",
          "--scene-ink-soft": "rgba(240, 154, 86, 0.14)",
          "--scene-ink-faint": "rgba(240, 154, 86, 0.065)",
          "--scene-accent-line": "rgba(255, 208, 134, 0.38)",
          "--scene-fill-glass": "rgba(240, 154, 86, 0.075)",
          "--scene-grid-color": "rgba(246, 194, 142, 0.055)",
          "--scene-center-veil": "rgba(25, 19, 16, 0.50)",
          "--scene-grain-opacity": "0.036",
          "--scene-sparkle-a": "#ffcb8c",
          "--scene-sparkle-b": "#ffe4b5",
          "--scene-stars-opacity": "0.62",
          "--art-layer-far": "rgba(72, 48, 34, 0.62)",
          "--art-layer-mid": "rgba(104, 66, 42, 0.58)",
          "--art-layer-near": "rgba(148, 90, 48, 0.50)",
          "--art-layer-front": "rgba(54, 34, 24, 0.80)",
          "--art-rim": "rgba(255, 206, 134, 0.72)",
          "--art-glow": "rgba(255, 178, 92, 0.58)",
          "--art-sand": "rgba(92, 62, 42, 0.68)",
          "--dsh-ag-glass-card": "rgba(42, 31, 25, 0.82)",
          "--dsh-ag-bubble-border": "rgba(232, 178, 108, 0.22)",
          "--dsh-ag-reasoning-accent": "#F09A56",
          "--dsh-ag-reasoning-bg": "rgba(240, 154, 86, 0.07)",
          "--dsh-ag-running-pill-bg": "rgba(240, 154, 86, 0.14)",
          "--dsh-ag-running-pill-border": "rgba(240, 154, 86, 0.30)",
          "--dsh-ag-link-hover-bg": "rgba(242, 174, 107, 0.15)",
          "--dsh-ag-agent-bubble-bg": "linear-gradient(155deg, rgba(39, 30, 22, 0.80) 0%, rgba(28, 21, 15, 0.84) 100%)",
          "--dsh-ag-agent-bubble-border": "rgba(232, 178, 108, 0.22)",
          "--dsh-ag-agent-bubble-highlight": "rgba(255, 224, 182, 0.11)",
          "--dsh-ag-agent-bubble-shadow": "rgba(12, 8, 4, 0.36)",
          "--dsh-ag-think-bubble-bg": "rgba(34, 26, 19, 0.58)",
          "--dsh-ag-think-bubble-border": "rgba(240, 154, 86, 0.20)",
          "--dsh-ag-step-bubble-bg": "rgba(38, 29, 21, 0.64)",
          "--dsh-ag-step-bubble-border": "rgba(240, 154, 86, 0.22)"
        }
      },
      "art": {
        "vector": {
          "light": "\n        <svg class=\"scenery-art-svg\" viewBox=\"-80 0 1600 900\" preserveAspectRatio=\"xMidYMid slice\">\n          <defs>\n            <filter id=\"cl-vec-wash\" x=\"-25%\" y=\"-25%\" width=\"150%\" height=\"150%\"><feGaussianBlur stdDeviation=\"26\"/></filter>\n            <filter id=\"cl-vec-soft\" x=\"-25%\" y=\"-25%\" width=\"150%\" height=\"150%\"><feGaussianBlur stdDeviation=\"11\"/></filter>\n            <radialGradient id=\"cl-vec-sunOrb\" cx=\"50%\" cy=\"50%\" r=\"50%\">\n              <stop offset=\"0%\" stop-color=\"var(--art-rim)\" stop-opacity=\"0.92\"/>\n              <stop offset=\"32%\" stop-color=\"var(--art-glow)\" stop-opacity=\"0.55\"/>\n              <stop offset=\"68%\" stop-color=\"var(--art-glow)\" stop-opacity=\"0.16\"/>\n              <stop offset=\"100%\" stop-color=\"var(--art-glow)\" stop-opacity=\"0\"/>\n            </radialGradient>\n            <linearGradient id=\"cl-vec-rayGrad\" x1=\"1\" y1=\"0\" x2=\"0.12\" y2=\"1\">\n              <stop offset=\"0%\" stop-color=\"var(--art-glow)\" stop-opacity=\"0.34\"/>\n              <stop offset=\"55%\" stop-color=\"var(--art-glow)\" stop-opacity=\"0.10\"/>\n              <stop offset=\"100%\" stop-color=\"var(--art-glow)\" stop-opacity=\"0\"/>\n            </linearGradient>\n            <linearGradient id=\"cl-vec-pillarWash\" x1=\"0\" y1=\"0\" x2=\"1\" y2=\"0\">\n              <stop offset=\"0%\" stop-color=\"var(--art-rim)\" stop-opacity=\"0.48\"/>\n              <stop offset=\"55%\" stop-color=\"var(--art-layer-mid)\" stop-opacity=\"0.34\"/>\n              <stop offset=\"100%\" stop-color=\"var(--art-layer-near)\" stop-opacity=\"0.54\"/>\n            </linearGradient>\n            <linearGradient id=\"cl-vec-marbleFloor\" x1=\"0\" y1=\"0\" x2=\"0\" y2=\"1\">\n              <stop offset=\"0%\" stop-color=\"var(--art-sand)\" stop-opacity=\"0.62\"/>\n              <stop offset=\"52%\" stop-color=\"var(--art-layer-near)\" stop-opacity=\"0.46\"/>\n              <stop offset=\"100%\" stop-color=\"var(--art-layer-front)\" stop-opacity=\"0.68\"/>\n            </linearGradient>\n          </defs>\n\n          <!-- 1. 晨曦丁达尔水彩光束与柔光氤氲 -->\n          <g class=\"art-ray-breathe\">\n            <polygon points=\"1140,-20 1340,-20 650,900 370,900\" fill=\"url(#cl-vec-rayGrad)\" filter=\"url(#cl-vec-soft)\"/>\n            <polygon points=\"990,-20 1090,-20 260,900 90,900\" fill=\"url(#cl-vec-rayGrad)\" opacity=\"0.55\" filter=\"url(#cl-vec-soft)\"/>\n            <polygon points=\"1330,-20 1470,-20 1020,900 840,900\" fill=\"url(#cl-vec-rayGrad)\" opacity=\"0.62\" filter=\"url(#cl-vec-soft)\"/>\n          </g>\n          <ellipse cx=\"1210\" cy=\"160\" rx=\"340\" ry=\"230\" fill=\"url(#cl-vec-sunOrb)\" filter=\"url(#cl-vec-wash)\"/>\n          <ellipse cx=\"720\" cy=\"830\" rx=\"540\" ry=\"120\" fill=\"var(--art-glow)\" opacity=\"0.16\" filter=\"url(#cl-vec-wash)\"/>\n\n          <!-- 2. 古典建筑四隅细金双框装饰 -->\n          <g fill=\"none\" stroke=\"var(--scene-accent-line)\" stroke-width=\"0.9\" opacity=\"0.56\">\n            <path d=\"M40 120 V42 H148 M50 106 V52 H134\"/>\n            <path d=\"M1400 120 V42 H1292 M1390 106 V52 H1306\"/>\n            <polygon points=\"50,52 56,58 50,64 44,58\" fill=\"var(--scene-accent-line)\" stroke=\"none\" opacity=\"0.6\"/>\n            <polygon points=\"1390,52 1396,58 1390,64 1384,58\" fill=\"var(--scene-accent-line)\" stroke=\"none\" opacity=\"0.6\"/>\n          </g>\n\n          <!-- 3. 右上灵魂核心：精密黄金分割太阳星盘 + 十二晨曦圣芒 -->\n          <g transform=\"translate(1208, 168)\">\n            <circle r=\"192\" fill=\"url(#cl-vec-sunOrb)\"/>\n            <circle r=\"158\" fill=\"none\" stroke=\"var(--scene-ink-faint)\" stroke-width=\"0.85\"/>\n            <circle r=\"134\" fill=\"none\" stroke=\"var(--scene-ink-soft)\" stroke-width=\"0.9\" stroke-dasharray=\"2 7\" class=\"art-spin-slow\"/>\n            <circle r=\"106\" fill=\"none\" stroke=\"var(--scene-accent-line)\" stroke-width=\"1.05\" opacity=\"0.78\"/>\n            <!-- 慢转外层太阳细光芒 -->\n            <g class=\"art-spin-slow\" stroke=\"var(--scene-accent-line)\" stroke-linecap=\"round\" opacity=\"0.72\">\n              <path d=\"M0 -148 V-114 M0 114 V148 M-148 0 H-114 M114 0 H148\" stroke-width=\"1.2\"/>\n              <path d=\"M-104 -104 L-81 -81 M81 81 L104 104 M104 -104 L81 -81 M-81 81 L-104 104\" stroke-width=\"1.05\"/>\n              <path d=\"M-56 -136 L-44 -106 M56 136 L44 106 M136 -56 L106 -44 M-136 56 L-106 44 M56 -136 L44 -106 M-56 136 L-44 106 M136 56 L106 44 M-136 -56 L-106 -44\" stroke-width=\"0.75\" opacity=\"0.65\"/>\n            </g>\n            <!-- 内层反向旋转八芒晨曦星轮 -->\n            <g class=\"art-spin-slow-rev\" fill=\"none\" stroke=\"var(--art-rim)\" stroke-width=\"0.95\" opacity=\"0.82\">\n              <polygon points=\"0,-90 22,-22 90,0 22,22 0,90 -22,22 -90,0 -22,-22\"/>\n              <circle r=\"68\" stroke-dasharray=\"6 5\"/>\n            </g>\n            <circle r=\"44\" fill=\"var(--art-glow)\" opacity=\"0.72\" filter=\"url(#cl-vec-soft)\"/>\n            <circle r=\"30\" fill=\"var(--art-rim)\" opacity=\"0.82\" stroke=\"var(--scene-accent-line)\" stroke-width=\"1.1\"/>\n          </g>\n\n          <!-- 4. 远景水彩圣殿大穹顶与回廊剪影（远景空气虚化） -->\n          <g opacity=\"0.58\">\n            <path d=\"M180 760 V616 A126 126 0 0 1 432 616 V760 Z\" fill=\"var(--art-layer-far)\" opacity=\"0.45\"/>\n            <path d=\"M180 616 A126 126 0 0 1 432 616\" fill=\"none\" stroke=\"var(--scene-ink-soft)\" stroke-width=\"0.95\"/>\n            <path d=\"M220 616 A86 86 0 0 1 392 616\" fill=\"none\" stroke=\"var(--scene-ink-faint)\" stroke-width=\"0.8\" stroke-dasharray=\"4 5\"/>\n            <path d=\"M1008 760 V616 A126 126 0 0 1 1260 616 V760 Z\" fill=\"var(--art-layer-far)\" opacity=\"0.45\"/>\n            <path d=\"M1008 616 A126 126 0 0 1 1260 616\" fill=\"none\" stroke=\"var(--scene-ink-soft)\" stroke-width=\"0.95\"/>\n            <path d=\"M1048 616 A86 86 0 0 1 1220 616\" fill=\"none\" stroke=\"var(--scene-ink-faint)\" stroke-width=\"0.8\" stroke-dasharray=\"4 5\"/>\n          </g>\n\n          <!-- 5. 左右对称黄金圣殿古典精雕翼廊（中央完全净空） -->\n          <g stroke=\"var(--scene-ink-strong)\" stroke-linejoin=\"round\">\n            <!-- 左侧黄金圣殿拱廊与三角山花 -->\n            <g>\n              <polygon points=\"16,522 158,448 300,522\" fill=\"var(--art-sand)\" fill-opacity=\"0.42\" stroke-width=\"1.15\"/>\n              <polygon points=\"38,515 158,458 278,515\" fill=\"none\" stroke=\"var(--scene-accent-line)\" stroke-width=\"0.85\"/>\n              <!-- 山花中央太阳徽记 -->\n              <circle cx=\"158\" cy=\"492\" r=\"11\" fill=\"var(--art-glow)\" fill-opacity=\"0.55\" stroke=\"var(--scene-accent-line)\" stroke-width=\"0.95\"/>\n              <rect x=\"20\" y=\"522\" width=\"276\" height=\"16\" fill=\"var(--art-layer-mid)\" fill-opacity=\"0.38\" stroke-width=\"1\"/>\n              <line x1=\"20\" y1=\"530\" x2=\"296\" y2=\"530\" stroke=\"var(--art-rim)\" stroke-width=\"0.8\" opacity=\"0.72\"/>\n              <!-- 左侧双半圆雕花拱门 -->\n              <path d=\"M36 806 V538 H282 V806 H244 V634 A36 36 0 0 0 172 634 V806 H144 V624 A44 44 0 0 0 56 624 V806 Z\" fill=\"var(--art-layer-mid)\" fill-opacity=\"0.28\" stroke-width=\"1.05\"/>\n              <!-- 拱券放射楔石线与内圈金线 -->\n              <path d=\"M48 624 A52 52 0 0 1 152 624 M164 634 A44 44 0 0 1 252 634\" fill=\"none\" stroke=\"var(--scene-accent-line)\" stroke-width=\"0.85\" opacity=\"0.72\"/>\n              <path d=\"M100 572 V582 M64 588 L71 595 M136 588 L129 595\" fill=\"none\" stroke=\"var(--scene-accent-line)\" stroke-width=\"0.8\" opacity=\"0.65\"/>\n            </g>\n\n            <!-- 右侧黄金圣殿拱廊与三角山花 -->\n            <g>\n              <polygon points=\"1140,514 1282,440 1424,514\" fill=\"var(--art-sand)\" fill-opacity=\"0.42\" stroke-width=\"1.15\"/>\n              <polygon points=\"1162,507 1282,450 1402,507\" fill=\"none\" stroke=\"var(--scene-accent-line)\" stroke-width=\"0.85\"/>\n              <circle cx=\"1282\" cy=\"484\" r=\"11\" fill=\"var(--art-glow)\" fill-opacity=\"0.55\" stroke=\"var(--scene-accent-line)\" stroke-width=\"0.95\"/>\n              <rect x=\"1144\" y=\"514\" width=\"276\" height=\"16\" fill=\"var(--art-layer-mid)\" fill-opacity=\"0.38\" stroke-width=\"1\"/>\n              <line x1=\"1144\" y1=\"522\" x2=\"1420\" y2=\"522\" stroke=\"var(--art-rim)\" stroke-width=\"0.8\" opacity=\"0.72\"/>\n              <path d=\"M1158 806 V530 H1404 V806 H1384 V624 A44 44 0 0 0 1296 624 V806 H1268 V634 A36 36 0 0 0 1196 634 V806 Z\" fill=\"var(--art-layer-mid)\" fill-opacity=\"0.28\" stroke-width=\"1.05\"/>\n              <path d=\"M1188 634 A44 44 0 0 1 1276 634 M1288 624 A52 52 0 0 1 1392 624\" fill=\"none\" stroke=\"var(--scene-accent-line)\" stroke-width=\"0.85\" opacity=\"0.72\"/>\n              <path d=\"M1340 572 V582 M1304 588 L1311 595 M1376 588 L1369 595\" fill=\"none\" stroke=\"var(--scene-accent-line)\" stroke-width=\"0.8\" opacity=\"0.65\"/>\n            </g>\n\n            <!-- 近景左右高耸爱奥尼克白玉石柱（精细竖向柱槽 + 卷涡柱头） -->\n            <g>\n              <!-- 左前景立柱 -->\n              <rect x=\"60\" y=\"388\" width=\"42\" height=\"422\" fill=\"url(#cl-vec-pillarWash)\" stroke-width=\"1.15\"/>\n              <path d=\"M70 392 V806 M78 392 V806 M86 392 V806 M94 392 V806\" stroke=\"var(--scene-ink-soft)\" stroke-width=\"0.75\"/>\n              <path d=\"M48 378 H114 V390 H48 Z\" fill=\"var(--art-sand)\" fill-opacity=\"0.62\" stroke-width=\"1.05\"/>\n              <circle cx=\"52\" cy=\"390\" r=\"7\" fill=\"var(--art-rim)\" fill-opacity=\"0.45\" stroke-width=\"1\"/>\n              <circle cx=\"110\" cy=\"390\" r=\"7\" fill=\"var(--art-rim)\" fill-opacity=\"0.45\" stroke-width=\"1\"/>\n              <rect x=\"48\" y=\"798\" width=\"66\" height=\"12\" fill=\"var(--art-sand)\" fill-opacity=\"0.58\" stroke-width=\"1\"/>\n              <!-- 右前景立柱 -->\n              <rect x=\"1338\" y=\"380\" width=\"42\" height=\"430\" fill=\"url(#cl-vec-pillarWash)\" stroke-width=\"1.15\"/>\n              <path d=\"M1348 384 V806 M1356 384 V806 M1364 384 V806 M1372 384 V806\" stroke=\"var(--scene-ink-soft)\" stroke-width=\"0.75\"/>\n              <path d=\"M1326 370 H1392 V382 H1326 Z\" fill=\"var(--art-sand)\" fill-opacity=\"0.62\" stroke-width=\"1.05\"/>\n              <circle cx=\"1330\" cy=\"382\" r=\"7\" fill=\"var(--art-rim)\" fill-opacity=\"0.45\" stroke-width=\"1\"/>\n              <circle cx=\"1388\" cy=\"382\" r=\"7\" fill=\"var(--art-rim)\" fill-opacity=\"0.45\" stroke-width=\"1\"/>\n              <rect x=\"1326\" y=\"798\" width=\"66\" height=\"12\" fill=\"var(--art-sand)\" fill-opacity=\"0.58\" stroke-width=\"1\"/>\n            </g>\n\n            <!-- 6. 圣殿底部白玉阶梯、鎏金雕花回廊与火盆微光 -->\n            <g>\n              <path d=\"M-160 806 H1600 V920 H-160 Z\" fill=\"url(#cl-vec-marbleFloor)\" stroke=\"none\"/>\n              <line x1=\"-160\" y1=\"806\" x2=\"1600\" y2=\"806\" stroke=\"var(--art-rim)\" stroke-width=\"1.4\" opacity=\"0.82\"/>\n              <line x1=\"-160\" y1=\"836\" x2=\"1600\" y2=\"836\" stroke=\"var(--scene-accent-line)\" stroke-width=\"1\" opacity=\"0.68\"/>\n              <line x1=\"-160\" y1=\"870\" x2=\"1600\" y2=\"870\" stroke=\"var(--scene-ink-soft)\" stroke-width=\"0.9\" opacity=\"0.58\"/>\n              <!-- 白玉殿道透视线 -->\n              <g stroke=\"var(--scene-ink-faint)\" stroke-width=\"0.85\">\n                <line x1=\"560\" y1=\"806\" x2=\"430\" y2=\"920\"/><line x1=\"640\" y1=\"806\" x2=\"575\" y2=\"920\"/>\n                <line x1=\"720\" y1=\"806\" x2=\"720\" y2=\"920\"/><line x1=\"800\" y1=\"806\" x2=\"865\" y2=\"920\"/>\n                <line x1=\"880\" y1=\"806\" x2=\"1010\" y2=\"920\"/>\n              </g>\n              <!-- 两侧圣殿暖光铜火盆 -->\n              <g transform=\"translate(332, 782)\">\n                <path d=\"M-16 0 Q0 14 16 0 L10 24 H-10 Z\" fill=\"var(--art-layer-near)\" fill-opacity=\"0.55\" stroke-width=\"1\"/>\n                <circle cx=\"0\" cy=\"-10\" r=\"18\" fill=\"var(--art-glow)\" opacity=\"0.6\" filter=\"url(#cl-vec-soft)\" class=\"art-ray-breathe\"/>\n                <path d=\"M0 -18 Q5 -10 0 -4 Q-5 -10 0 -18 Z\" fill=\"var(--art-rim)\" stroke=\"none\" opacity=\"0.9\"/>\n              </g>\n              <g transform=\"translate(1108, 782)\">\n                <path d=\"M-16 0 Q0 14 16 0 L10 24 H-10 Z\" fill=\"var(--art-layer-near)\" fill-opacity=\"0.55\" stroke-width=\"1\"/>\n                <circle cx=\"0\" cy=\"-10\" r=\"18\" fill=\"var(--art-glow)\" opacity=\"0.6\" filter=\"url(#cl-vec-soft)\" class=\"art-ray-breathe\"/>\n                <path d=\"M0 -18 Q5 -10 0 -4 Q-5 -10 0 -18 Z\" fill=\"var(--art-rim)\" stroke=\"none\" opacity=\"0.9\"/>\n              </g>\n              <!-- 中央神殿日徽拱顶线 -->\n              <path d=\"M686 806 Q720 778 754 806\" fill=\"none\" stroke=\"var(--scene-accent-line)\" stroke-width=\"1.25\"/>\n              <path d=\"M720 784 L723 792 L731 795 L723 798 L720 806 L717 798 L709 795 L717 792 Z\" fill=\"var(--art-rim)\" stroke=\"none\" opacity=\"0.88\"/>\n            </g>\n          </g>\n\n          <!-- 7. 光柱中缓缓升腾的晨曦星芒与浮金微尘 -->\n          <g fill=\"var(--art-rim)\" class=\"art-dust-rise\">\n            <path d=\"M294 432 L296.5 438.5 L303 441 L296.5 443.5 L294 450 L291.5 443.5 L285 441 L291.5 438.5 Z\" opacity=\"0.85\"/>\n            <path d=\"M1076 376 L1078 381 L1083 383 L1078 385 L1076 390 L1074 385 L1069 383 L1074 381 Z\" opacity=\"0.78\"/>\n            <circle cx=\"348\" cy=\"512\" r=\"2\"/><circle cx=\"412\" cy=\"462\" r=\"1.5\"/>\n            <circle cx=\"1018\" cy=\"440\" r=\"1.8\"/><circle cx=\"1138\" cy=\"316\" r=\"1.6\"/>\n          </g>\n        </svg>",
          "dark": "\n        <svg class=\"scenery-art-svg\" viewBox=\"-80 0 1600 900\" preserveAspectRatio=\"xMidYMid slice\">\n          <defs>\n            <filter id=\"cl-vec-wash\" x=\"-25%\" y=\"-25%\" width=\"150%\" height=\"150%\"><feGaussianBlur stdDeviation=\"26\"/></filter>\n            <filter id=\"cl-vec-soft\" x=\"-25%\" y=\"-25%\" width=\"150%\" height=\"150%\"><feGaussianBlur stdDeviation=\"11\"/></filter>\n            <radialGradient id=\"cl-vec-sunOrb\" cx=\"50%\" cy=\"50%\" r=\"50%\">\n              <stop offset=\"0%\" stop-color=\"var(--art-rim)\" stop-opacity=\"0.92\"/>\n              <stop offset=\"32%\" stop-color=\"var(--art-glow)\" stop-opacity=\"0.55\"/>\n              <stop offset=\"68%\" stop-color=\"var(--art-glow)\" stop-opacity=\"0.16\"/>\n              <stop offset=\"100%\" stop-color=\"var(--art-glow)\" stop-opacity=\"0\"/>\n            </radialGradient>\n            <linearGradient id=\"cl-vec-rayGrad\" x1=\"1\" y1=\"0\" x2=\"0.12\" y2=\"1\">\n              <stop offset=\"0%\" stop-color=\"var(--art-glow)\" stop-opacity=\"0.34\"/>\n              <stop offset=\"55%\" stop-color=\"var(--art-glow)\" stop-opacity=\"0.10\"/>\n              <stop offset=\"100%\" stop-color=\"var(--art-glow)\" stop-opacity=\"0\"/>\n            </linearGradient>\n            <linearGradient id=\"cl-vec-pillarWash\" x1=\"0\" y1=\"0\" x2=\"1\" y2=\"0\">\n              <stop offset=\"0%\" stop-color=\"var(--art-rim)\" stop-opacity=\"0.48\"/>\n              <stop offset=\"55%\" stop-color=\"var(--art-layer-mid)\" stop-opacity=\"0.34\"/>\n              <stop offset=\"100%\" stop-color=\"var(--art-layer-near)\" stop-opacity=\"0.54\"/>\n            </linearGradient>\n            <linearGradient id=\"cl-vec-marbleFloor\" x1=\"0\" y1=\"0\" x2=\"0\" y2=\"1\">\n              <stop offset=\"0%\" stop-color=\"var(--art-sand)\" stop-opacity=\"0.62\"/>\n              <stop offset=\"52%\" stop-color=\"var(--art-layer-near)\" stop-opacity=\"0.46\"/>\n              <stop offset=\"100%\" stop-color=\"var(--art-layer-front)\" stop-opacity=\"0.68\"/>\n            </linearGradient>\n          </defs>\n\n          <!-- 1. 晨曦丁达尔水彩光束与柔光氤氲 -->\n          <g class=\"art-ray-breathe\">\n            <polygon points=\"1140,-20 1340,-20 650,900 370,900\" fill=\"url(#cl-vec-rayGrad)\" filter=\"url(#cl-vec-soft)\"/>\n            <polygon points=\"990,-20 1090,-20 260,900 90,900\" fill=\"url(#cl-vec-rayGrad)\" opacity=\"0.55\" filter=\"url(#cl-vec-soft)\"/>\n            <polygon points=\"1330,-20 1470,-20 1020,900 840,900\" fill=\"url(#cl-vec-rayGrad)\" opacity=\"0.62\" filter=\"url(#cl-vec-soft)\"/>\n          </g>\n          <ellipse cx=\"1210\" cy=\"160\" rx=\"340\" ry=\"230\" fill=\"url(#cl-vec-sunOrb)\" filter=\"url(#cl-vec-wash)\"/>\n          <ellipse cx=\"720\" cy=\"830\" rx=\"540\" ry=\"120\" fill=\"var(--art-glow)\" opacity=\"0.16\" filter=\"url(#cl-vec-wash)\"/>\n\n          <!-- 2. 古典建筑四隅细金双框装饰 -->\n          <g fill=\"none\" stroke=\"var(--scene-accent-line)\" stroke-width=\"0.9\" opacity=\"0.56\">\n            <path d=\"M40 120 V42 H148 M50 106 V52 H134\"/>\n            <path d=\"M1400 120 V42 H1292 M1390 106 V52 H1306\"/>\n            <polygon points=\"50,52 56,58 50,64 44,58\" fill=\"var(--scene-accent-line)\" stroke=\"none\" opacity=\"0.6\"/>\n            <polygon points=\"1390,52 1396,58 1390,64 1384,58\" fill=\"var(--scene-accent-line)\" stroke=\"none\" opacity=\"0.6\"/>\n          </g>\n\n          <!-- 3. 右上灵魂核心：精密黄金分割太阳星盘 + 十二晨曦圣芒 -->\n          <g transform=\"translate(1208, 168)\">\n            <circle r=\"192\" fill=\"url(#cl-vec-sunOrb)\"/>\n            <circle r=\"158\" fill=\"none\" stroke=\"var(--scene-ink-faint)\" stroke-width=\"0.85\"/>\n            <circle r=\"134\" fill=\"none\" stroke=\"var(--scene-ink-soft)\" stroke-width=\"0.9\" stroke-dasharray=\"2 7\" class=\"art-spin-slow\"/>\n            <circle r=\"106\" fill=\"none\" stroke=\"var(--scene-accent-line)\" stroke-width=\"1.05\" opacity=\"0.78\"/>\n            <!-- 慢转外层太阳细光芒 -->\n            <g class=\"art-spin-slow\" stroke=\"var(--scene-accent-line)\" stroke-linecap=\"round\" opacity=\"0.72\">\n              <path d=\"M0 -148 V-114 M0 114 V148 M-148 0 H-114 M114 0 H148\" stroke-width=\"1.2\"/>\n              <path d=\"M-104 -104 L-81 -81 M81 81 L104 104 M104 -104 L81 -81 M-81 81 L-104 104\" stroke-width=\"1.05\"/>\n              <path d=\"M-56 -136 L-44 -106 M56 136 L44 106 M136 -56 L106 -44 M-136 56 L-106 44 M56 -136 L44 -106 M-56 136 L-44 106 M136 56 L106 44 M-136 -56 L-106 -44\" stroke-width=\"0.75\" opacity=\"0.65\"/>\n            </g>\n            <!-- 内层反向旋转八芒晨曦星轮 -->\n            <g class=\"art-spin-slow-rev\" fill=\"none\" stroke=\"var(--art-rim)\" stroke-width=\"0.95\" opacity=\"0.82\">\n              <polygon points=\"0,-90 22,-22 90,0 22,22 0,90 -22,22 -90,0 -22,-22\"/>\n              <circle r=\"68\" stroke-dasharray=\"6 5\"/>\n            </g>\n            <circle r=\"44\" fill=\"var(--art-glow)\" opacity=\"0.72\" filter=\"url(#cl-vec-soft)\"/>\n            <circle r=\"30\" fill=\"var(--art-rim)\" opacity=\"0.82\" stroke=\"var(--scene-accent-line)\" stroke-width=\"1.1\"/>\n          </g>\n\n          <!-- 4. 远景水彩圣殿大穹顶与回廊剪影（远景空气虚化） -->\n          <g opacity=\"0.58\">\n            <path d=\"M180 760 V616 A126 126 0 0 1 432 616 V760 Z\" fill=\"var(--art-layer-far)\" opacity=\"0.45\"/>\n            <path d=\"M180 616 A126 126 0 0 1 432 616\" fill=\"none\" stroke=\"var(--scene-ink-soft)\" stroke-width=\"0.95\"/>\n            <path d=\"M220 616 A86 86 0 0 1 392 616\" fill=\"none\" stroke=\"var(--scene-ink-faint)\" stroke-width=\"0.8\" stroke-dasharray=\"4 5\"/>\n            <path d=\"M1008 760 V616 A126 126 0 0 1 1260 616 V760 Z\" fill=\"var(--art-layer-far)\" opacity=\"0.45\"/>\n            <path d=\"M1008 616 A126 126 0 0 1 1260 616\" fill=\"none\" stroke=\"var(--scene-ink-soft)\" stroke-width=\"0.95\"/>\n            <path d=\"M1048 616 A86 86 0 0 1 1220 616\" fill=\"none\" stroke=\"var(--scene-ink-faint)\" stroke-width=\"0.8\" stroke-dasharray=\"4 5\"/>\n          </g>\n\n          <!-- 5. 左右对称黄金圣殿古典精雕翼廊（中央完全净空） -->\n          <g stroke=\"var(--scene-ink-strong)\" stroke-linejoin=\"round\">\n            <!-- 左侧黄金圣殿拱廊与三角山花 -->\n            <g>\n              <polygon points=\"16,522 158,448 300,522\" fill=\"var(--art-sand)\" fill-opacity=\"0.42\" stroke-width=\"1.15\"/>\n              <polygon points=\"38,515 158,458 278,515\" fill=\"none\" stroke=\"var(--scene-accent-line)\" stroke-width=\"0.85\"/>\n              <!-- 山花中央太阳徽记 -->\n              <circle cx=\"158\" cy=\"492\" r=\"11\" fill=\"var(--art-glow)\" fill-opacity=\"0.55\" stroke=\"var(--scene-accent-line)\" stroke-width=\"0.95\"/>\n              <rect x=\"20\" y=\"522\" width=\"276\" height=\"16\" fill=\"var(--art-layer-mid)\" fill-opacity=\"0.38\" stroke-width=\"1\"/>\n              <line x1=\"20\" y1=\"530\" x2=\"296\" y2=\"530\" stroke=\"var(--art-rim)\" stroke-width=\"0.8\" opacity=\"0.72\"/>\n              <!-- 左侧双半圆雕花拱门 -->\n              <path d=\"M36 806 V538 H282 V806 H244 V634 A36 36 0 0 0 172 634 V806 H144 V624 A44 44 0 0 0 56 624 V806 Z\" fill=\"var(--art-layer-mid)\" fill-opacity=\"0.28\" stroke-width=\"1.05\"/>\n              <!-- 拱券放射楔石线与内圈金线 -->\n              <path d=\"M48 624 A52 52 0 0 1 152 624 M164 634 A44 44 0 0 1 252 634\" fill=\"none\" stroke=\"var(--scene-accent-line)\" stroke-width=\"0.85\" opacity=\"0.72\"/>\n              <path d=\"M100 572 V582 M64 588 L71 595 M136 588 L129 595\" fill=\"none\" stroke=\"var(--scene-accent-line)\" stroke-width=\"0.8\" opacity=\"0.65\"/>\n            </g>\n\n            <!-- 右侧黄金圣殿拱廊与三角山花 -->\n            <g>\n              <polygon points=\"1140,514 1282,440 1424,514\" fill=\"var(--art-sand)\" fill-opacity=\"0.42\" stroke-width=\"1.15\"/>\n              <polygon points=\"1162,507 1282,450 1402,507\" fill=\"none\" stroke=\"var(--scene-accent-line)\" stroke-width=\"0.85\"/>\n              <circle cx=\"1282\" cy=\"484\" r=\"11\" fill=\"var(--art-glow)\" fill-opacity=\"0.55\" stroke=\"var(--scene-accent-line)\" stroke-width=\"0.95\"/>\n              <rect x=\"1144\" y=\"514\" width=\"276\" height=\"16\" fill=\"var(--art-layer-mid)\" fill-opacity=\"0.38\" stroke-width=\"1\"/>\n              <line x1=\"1144\" y1=\"522\" x2=\"1420\" y2=\"522\" stroke=\"var(--art-rim)\" stroke-width=\"0.8\" opacity=\"0.72\"/>\n              <path d=\"M1158 806 V530 H1404 V806 H1384 V624 A44 44 0 0 0 1296 624 V806 H1268 V634 A36 36 0 0 0 1196 634 V806 Z\" fill=\"var(--art-layer-mid)\" fill-opacity=\"0.28\" stroke-width=\"1.05\"/>\n              <path d=\"M1188 634 A44 44 0 0 1 1276 634 M1288 624 A52 52 0 0 1 1392 624\" fill=\"none\" stroke=\"var(--scene-accent-line)\" stroke-width=\"0.85\" opacity=\"0.72\"/>\n              <path d=\"M1340 572 V582 M1304 588 L1311 595 M1376 588 L1369 595\" fill=\"none\" stroke=\"var(--scene-accent-line)\" stroke-width=\"0.8\" opacity=\"0.65\"/>\n            </g>\n\n            <!-- 近景左右高耸爱奥尼克白玉石柱（精细竖向柱槽 + 卷涡柱头） -->\n            <g>\n              <!-- 左前景立柱 -->\n              <rect x=\"60\" y=\"388\" width=\"42\" height=\"422\" fill=\"url(#cl-vec-pillarWash)\" stroke-width=\"1.15\"/>\n              <path d=\"M70 392 V806 M78 392 V806 M86 392 V806 M94 392 V806\" stroke=\"var(--scene-ink-soft)\" stroke-width=\"0.75\"/>\n              <path d=\"M48 378 H114 V390 H48 Z\" fill=\"var(--art-sand)\" fill-opacity=\"0.62\" stroke-width=\"1.05\"/>\n              <circle cx=\"52\" cy=\"390\" r=\"7\" fill=\"var(--art-rim)\" fill-opacity=\"0.45\" stroke-width=\"1\"/>\n              <circle cx=\"110\" cy=\"390\" r=\"7\" fill=\"var(--art-rim)\" fill-opacity=\"0.45\" stroke-width=\"1\"/>\n              <rect x=\"48\" y=\"798\" width=\"66\" height=\"12\" fill=\"var(--art-sand)\" fill-opacity=\"0.58\" stroke-width=\"1\"/>\n              <!-- 右前景立柱 -->\n              <rect x=\"1338\" y=\"380\" width=\"42\" height=\"430\" fill=\"url(#cl-vec-pillarWash)\" stroke-width=\"1.15\"/>\n              <path d=\"M1348 384 V806 M1356 384 V806 M1364 384 V806 M1372 384 V806\" stroke=\"var(--scene-ink-soft)\" stroke-width=\"0.75\"/>\n              <path d=\"M1326 370 H1392 V382 H1326 Z\" fill=\"var(--art-sand)\" fill-opacity=\"0.62\" stroke-width=\"1.05\"/>\n              <circle cx=\"1330\" cy=\"382\" r=\"7\" fill=\"var(--art-rim)\" fill-opacity=\"0.45\" stroke-width=\"1\"/>\n              <circle cx=\"1388\" cy=\"382\" r=\"7\" fill=\"var(--art-rim)\" fill-opacity=\"0.45\" stroke-width=\"1\"/>\n              <rect x=\"1326\" y=\"798\" width=\"66\" height=\"12\" fill=\"var(--art-sand)\" fill-opacity=\"0.58\" stroke-width=\"1\"/>\n            </g>\n\n            <!-- 6. 圣殿底部白玉阶梯、鎏金雕花回廊与火盆微光 -->\n            <g>\n              <path d=\"M-160 806 H1600 V920 H-160 Z\" fill=\"url(#cl-vec-marbleFloor)\" stroke=\"none\"/>\n              <line x1=\"-160\" y1=\"806\" x2=\"1600\" y2=\"806\" stroke=\"var(--art-rim)\" stroke-width=\"1.4\" opacity=\"0.82\"/>\n              <line x1=\"-160\" y1=\"836\" x2=\"1600\" y2=\"836\" stroke=\"var(--scene-accent-line)\" stroke-width=\"1\" opacity=\"0.68\"/>\n              <line x1=\"-160\" y1=\"870\" x2=\"1600\" y2=\"870\" stroke=\"var(--scene-ink-soft)\" stroke-width=\"0.9\" opacity=\"0.58\"/>\n              <!-- 白玉殿道透视线 -->\n              <g stroke=\"var(--scene-ink-faint)\" stroke-width=\"0.85\">\n                <line x1=\"560\" y1=\"806\" x2=\"430\" y2=\"920\"/><line x1=\"640\" y1=\"806\" x2=\"575\" y2=\"920\"/>\n                <line x1=\"720\" y1=\"806\" x2=\"720\" y2=\"920\"/><line x1=\"800\" y1=\"806\" x2=\"865\" y2=\"920\"/>\n                <line x1=\"880\" y1=\"806\" x2=\"1010\" y2=\"920\"/>\n              </g>\n              <!-- 两侧圣殿暖光铜火盆 -->\n              <g transform=\"translate(332, 782)\">\n                <path d=\"M-16 0 Q0 14 16 0 L10 24 H-10 Z\" fill=\"var(--art-layer-near)\" fill-opacity=\"0.55\" stroke-width=\"1\"/>\n                <circle cx=\"0\" cy=\"-10\" r=\"18\" fill=\"var(--art-glow)\" opacity=\"0.6\" filter=\"url(#cl-vec-soft)\" class=\"art-ray-breathe\"/>\n                <path d=\"M0 -18 Q5 -10 0 -4 Q-5 -10 0 -18 Z\" fill=\"var(--art-rim)\" stroke=\"none\" opacity=\"0.9\"/>\n              </g>\n              <g transform=\"translate(1108, 782)\">\n                <path d=\"M-16 0 Q0 14 16 0 L10 24 H-10 Z\" fill=\"var(--art-layer-near)\" fill-opacity=\"0.55\" stroke-width=\"1\"/>\n                <circle cx=\"0\" cy=\"-10\" r=\"18\" fill=\"var(--art-glow)\" opacity=\"0.6\" filter=\"url(#cl-vec-soft)\" class=\"art-ray-breathe\"/>\n                <path d=\"M0 -18 Q5 -10 0 -4 Q-5 -10 0 -18 Z\" fill=\"var(--art-rim)\" stroke=\"none\" opacity=\"0.9\"/>\n              </g>\n              <!-- 中央神殿日徽拱顶线 -->\n              <path d=\"M686 806 Q720 778 754 806\" fill=\"none\" stroke=\"var(--scene-accent-line)\" stroke-width=\"1.25\"/>\n              <path d=\"M720 784 L723 792 L731 795 L723 798 L720 806 L717 798 L709 795 L717 792 Z\" fill=\"var(--art-rim)\" stroke=\"none\" opacity=\"0.88\"/>\n            </g>\n          </g>\n\n          <!-- 7. 光柱中缓缓升腾的晨曦星芒与浮金微尘 -->\n          <g fill=\"var(--art-rim)\" class=\"art-dust-rise\">\n            <path d=\"M294 432 L296.5 438.5 L303 441 L296.5 443.5 L294 450 L291.5 443.5 L285 441 L291.5 438.5 Z\" opacity=\"0.85\"/>\n            <path d=\"M1076 376 L1078 381 L1083 383 L1078 385 L1076 390 L1074 385 L1069 383 L1074 381 Z\" opacity=\"0.78\"/>\n            <circle cx=\"348\" cy=\"512\" r=\"2\"/><circle cx=\"412\" cy=\"462\" r=\"1.5\"/>\n            <circle cx=\"1018\" cy=\"440\" r=\"1.8\"/><circle cx=\"1138\" cy=\"316\" r=\"1.6\"/>\n          </g>\n        </svg>"
        },
        "anime": {
          "light": "\n        <svg class=\"scenery-ambient-particles\" viewBox=\"0 0 1200 720\" preserveAspectRatio=\"xMidYMid slice\">\n          <defs>\n            <linearGradient id=\"anm-claude-l-hd-sunbeam\" x1=\"15%\" y1=\"0%\" x2=\"55%\" y2=\"100%\">\n              <stop offset=\"0%\" stop-color=\"#fff2bf\" stop-opacity=\"0.48\"/>\n              <stop offset=\"100%\" stop-color=\"#ffd28a\" stop-opacity=\"0\"/>\n            </linearGradient>\n            <radialGradient id=\"anm-claude-l-hd-torch\" cx=\"50%\" cy=\"50%\" r=\"50%\">\n              <stop offset=\"0%\" stop-color=\"#ffcf6e\" stop-opacity=\"0.56\"/>\n              <stop offset=\"100%\" stop-color=\"#ff9d42\" stop-opacity=\"0\"/>\n            </radialGradient>\n          </defs>\n          <polygon class=\"art-ray-breathe\" points=\"160,-10 340,-10 720,720 490,720\" fill=\"url(#anm-claude-l-hd-sunbeam)\"/>\n          <polygon class=\"art-ray-breathe\" points=\"860,-10 1010,-10 1160,720 960,720\" fill=\"url(#anm-claude-l-hd-sunbeam)\"/>\n          \n            <g fill=\"#fff1c4\" opacity=\"0.86\">\n              <circle class=\"art-dust-rise\" cx=\"220\" cy=\"460\" r=\"2.2\"/>\n              <circle class=\"art-dust-rise\" cx=\"340\" cy=\"550\" r=\"1.8\"/>\n              <circle class=\"art-dust-rise\" cx=\"930\" cy=\"520\" r=\"2.3\"/>\n              <circle class=\"art-twinkle\" cx=\"1020\" cy=\"430\" r=\"2\"/>\n            </g>\n          \n        </svg>",
          "dark": "\n        <svg class=\"scenery-ambient-particles\" viewBox=\"0 0 1200 720\" preserveAspectRatio=\"xMidYMid slice\">\n          <defs>\n            <linearGradient id=\"anm-claude-d-hd-sunbeam\" x1=\"15%\" y1=\"0%\" x2=\"55%\" y2=\"100%\">\n              <stop offset=\"0%\" stop-color=\"#ffd07c\" stop-opacity=\"0.32\"/>\n              <stop offset=\"100%\" stop-color=\"#ffd28a\" stop-opacity=\"0\"/>\n            </linearGradient>\n            <radialGradient id=\"anm-claude-d-hd-torch\" cx=\"50%\" cy=\"50%\" r=\"50%\">\n              <stop offset=\"0%\" stop-color=\"#ffcf6e\" stop-opacity=\"0.56\"/>\n              <stop offset=\"100%\" stop-color=\"#ff9d42\" stop-opacity=\"0\"/>\n            </radialGradient>\n          </defs>\n          <polygon class=\"art-ray-breathe\" points=\"160,-10 340,-10 720,720 490,720\" fill=\"url(#anm-claude-d-hd-sunbeam)\"/>\n          <polygon class=\"art-ray-breathe\" points=\"860,-10 1010,-10 1160,720 960,720\" fill=\"url(#anm-claude-d-hd-sunbeam)\"/>\n          \n            <circle class=\"art-ray-breathe\" cx=\"185\" cy=\"480\" r=\"85\" fill=\"url(#anm-claude-d-hd-torch)\"/>\n            <circle class=\"art-ray-breathe\" cx=\"1015\" cy=\"480\" r=\"85\" fill=\"url(#anm-claude-d-hd-torch)\"/>\n            <g fill=\"#ffe4a8\">\n              <circle class=\"art-twinkle\" cx=\"310\" cy=\"140\" r=\"1.8\"/>\n              <circle class=\"art-twinkle-alt\" cx=\"920\" cy=\"110\" r=\"2\"/>\n              <circle class=\"art-dust-rise\" cx=\"240\" cy=\"540\" r=\"2\"/>\n              <circle class=\"art-dust-rise\" cx=\"965\" cy=\"550\" r=\"2.2\"/>\n            </g>\n          \n        </svg>"
        }
      },
      "fxHtml": "<div class=\"fx-sunrays\">\n            <div class=\"fx-sunbeam\"></div>\n            <div class=\"fx-sunbeam sub\"></div>\n            <svg class=\"fx-sunburst-svg\" viewBox=\"0 0 240 44\" preserveAspectRatio=\"none\">\n              <g fill=\"var(--fx-ray-edge)\" opacity=\"0.88\">\n                <path d=\"M206 10 L207.8 14.2 L212 16 L207.8 17.8 L206 22 L204.2 17.8 L200 16 L204.2 14.2 Z\"/>\n                <circle cx=\"48\" cy=\"14\" r=\"1.4\"/><circle cx=\"96\" cy=\"28\" r=\"1.2\"/><circle cx=\"152\" cy=\"12\" r=\"1.6\"/>\n              </g>\n            </svg>\n          </div>"
    },
    "gpt": {
      "id": "gpt",
      "name": "云穹",
      "shortName": "云穹",
      "pluginId": "dsh-gpt-chan-sanctuary",
      "badgeGrad": "linear-gradient(135deg, #71839c, #e5edf8)",
      "lightLabel": "银白圣殿",
      "darkLabel": "月蚀龙穹",
      "fxLabel": "原版·龙尾",
      "iconSvg": "<svg width=\"24\" height=\"24\" viewBox=\"0 0 24 24\" fill=\"none\"><path d=\"M12 3.2 19.6 7.6v8.8L12 20.8 4.4 16.4V7.6L12 3.2z\" fill=\"currentColor\" fill-opacity=\"0.14\" stroke=\"currentColor\" stroke-width=\"1.65\" stroke-linejoin=\"round\"/><path d=\"M12 7.2 15.8 12 12 16.8 8.2 12 12 7.2z\" stroke=\"currentColor\" stroke-width=\"1.6\" stroke-linejoin=\"round\"/><circle cx=\"12\" cy=\"12\" r=\"1.3\" fill=\"currentColor\"/></svg>",
      "tokenOverrides": {
        "--dsw-alias-bg-base": {
          "light": "#F9FBFD",
          "dark": "#0D0F13"
        },
        "--dsw-specific-sidebar-fill": {
          "light": "#EEF2F7",
          "dark": "#12151B"
        },
        "--dsw-alias-bg-layer-1": {
          "light": "#F3F6FA",
          "dark": "#161A22"
        },
        "--dsw-alias-bg-layer-2": {
          "light": "#FEFEFF",
          "dark": "#171A23"
        },
        "--dsw-alias-bg-layer-3": {
          "light": "#FFFFFF",
          "dark": "#212734"
        },
        "--dsw-alias-bg-module-platform": {
          "light": "rgba(229, 235, 244, 0.82)",
          "dark": "rgba(34, 42, 60, 0.84)"
        },
        "--dsw-alias-card-fill-hover": {
          "light": "rgba(92, 114, 144, 0.11)",
          "dark": "rgba(216, 228, 246, 0.11)"
        },
        "--dsw-menu-surface-fill": {
          "light": "rgba(255, 255, 255, 0.95)",
          "dark": "rgba(23, 29, 42, 0.95)"
        },
        "--dsw-alias-border-l1": {
          "light": "rgba(71, 85, 105, 0.08)",
          "dark": "rgba(218, 228, 244, 0.09)"
        },
        "--dsw-alias-border-l2": {
          "light": "rgba(100, 116, 139, 0.20)",
          "dark": "rgba(218, 228, 244, 0.20)"
        },
        "--dsw-alias-border-selected": {
          "light": "rgba(96, 118, 148, 0.52)",
          "dark": "rgba(216, 228, 246, 0.56)"
        },
        "--dsw-alias-label-primary": {
          "light": "#18202C",
          "dark": "#F3F6FC"
        },
        "--dsw-alias-label-primary-foreground": {
          "light": "#FFFFFF",
          "dark": "#0E131D"
        },
        "--dsw-alias-label-secondary": {
          "light": "#4C5B70",
          "dark": "#B6C2D4"
        },
        "--dsw-alias-label-tertiary": {
          "light": "#8494AB",
          "dark": "#77869E"
        },
        "--dsw-alias-brand-primary": {
          "light": "#4E5866",
          "dark": "#DCE6F5"
        },
        "--dsw-alias-brand-text": {
          "light": "#3A4350",
          "dark": "#EBF2FC"
        },
        "--dsw-alias-button-primary-fill": {
          "light": "#4A5462",
          "dark": "#CFDCEF"
        },
        "--dsw-alias-button-primary-hover": {
          "light": "#38414E",
          "dark": "#E3EDF9"
        },
        "--dsw-alias-state-business-primary": {
          "light": "#4E5866",
          "dark": "#DCE6F5"
        },
        "--dsw-alias-state-business-tertiary": {
          "light": "rgba(148, 168, 198, 0.20)",
          "dark": "rgba(208, 222, 242, 0.16)"
        },
        "--dsw-alias-state-done-primary": {
          "light": "#6F84A3",
          "dark": "#A8BDD9"
        },
        "--dsw-alias-state-success-primary": {
          "light": "#3B8E85",
          "dark": "#6BC7BA"
        },
        "--dsw-alias-state-success-tertiary": {
          "light": "rgba(59, 142, 133, 0.14)",
          "dark": "rgba(107, 199, 186, 0.16)"
        },
        "--dsw-alias-scrollbar-bg-l1": {
          "light": "rgba(100, 118, 145, 0.22)",
          "dark": "rgba(208, 222, 242, 0.24)"
        },
        "--dsw-alias-scrollbar-hover-l1": {
          "light": "rgba(100, 118, 145, 0.40)",
          "dark": "rgba(208, 222, 242, 0.42)"
        },
        "--dsw-specific-input-major": {
          "light": "rgba(255, 255, 255, 0.86)",
          "dark": "rgba(25, 29, 38, 0.82)"
        },
        "--dsw-specific-selector": {
          "light": "rgba(229, 235, 244, 0.82)",
          "dark": "rgba(34, 42, 60, 0.84)"
        },
        "--dsw-alias-interactive-bg-hover": {
          "light": "rgba(92, 114, 144, 0.11)",
          "dark": "rgba(216, 228, 246, 0.11)"
        },
        "--dsw-alias-interactive-bg-hover-solid": {
          "light": "#F3F6FA",
          "dark": "#161A22"
        },
        "--dsw-alias-button-info-fill": {
          "light": "#4A5462",
          "dark": "#CFDCEF"
        },
        "--dsw-alias-button-info-hover": {
          "light": "#38414E",
          "dark": "#E3EDF9"
        },
        "--dsw-focus-ring-color": {
          "light": "rgba(96, 118, 148, 0.52)",
          "dark": "rgba(216, 228, 246, 0.56)"
        },
        "--dsw-alias-button-elevated-fill": {
          "light": "#FFFFFF",
          "dark": "#343943"
        },
        "--dsw-alias-button-floating-fill": {
          "light": "#FFFFFF",
          "dark": "#343943"
        },
        "--dsw-alias-button-floating-hover": {
          "light": "#EDEEF0",
          "dark": "#565C67"
        },
        "--dsw-alias-border-l3": {
          "light": "rgba(100, 116, 139, 0.20)",
          "dark": "rgba(218, 228, 244, 0.20)"
        },
        "--dsw-specific-bubble": {
          "light": "#EEF1F6",
          "dark": "#232936"
        },
        "--dsw-specific-bubble-highlight": {
          "light": "#DFE5F0",
          "dark": "#2F3748"
        },
        "--dsw-alias-markdown-code-block": {
          "light": "#FCFDFE",
          "dark": "#101217"
        },
        "--dsw-alias-markdown-code-block-banner": {
          "light": "#F6F8FB",
          "dark": "#171A23"
        },
        "--dsw-alias-markdown-inline-code": {
          "light": "#E6E9EE",
          "dark": "#373B45"
        },
        "--dsw-alias-markdown-code-segment-selected": {
          "light": "#FEFEFF",
          "dark": "#212734"
        },
        "--dsw-alias-markdown-code-segment-unselected": {
          "light": "#F3F6FA",
          "dark": "#0D0F13"
        },
        "--dsw-alias-turn-trigger-bg": {
          "light": "#F6F8FB",
          "dark": "#171A23"
        },
        "--dsw-alias-markdown-citation": {
          "light": "#E6E9EE",
          "dark": "#373B45"
        },
        "--dsw-alias-markdown-tag": {
          "light": "#E6E9EE",
          "dark": "#373B45"
        },
        "--dsw-alias-link": {
          "light": "#3B5B8A",
          "dark": "#9BC0F0"
        },
        "--dsw-alias-label-deep-diving": {
          "light": "#444E5C",
          "dark": "#E4ECF7"
        },
        "--dsw-alias-label-deep-diving-shimmer": {
          "light": "#BCC0C5",
          "dark": "#F5F8FC"
        },
        "--dsw-alias-label-shimmer": {
          "light": "rgba(78, 88, 102, 0.34)",
          "dark": "rgba(236, 241, 250, 0.46)"
        }
      },
      "sceneVars": {
        "light": {
          "--wave-box-base": "rgba(205, 217, 234, 0.34)",
          "--wave-glow": "rgba(120, 142, 174, 0.22)",
          "--fx-dragon-glow": "rgba(255, 255, 255, 0.65)",
          "--fx-dragon-tail-a": "rgba(106, 128, 158, 0.50)",
          "--fx-dragon-tail-b": "rgba(255, 255, 255, 0.92)",
          "--scene-sky-grad": "linear-gradient(168deg, #FFFFFF 0%, #F2F5FA 54%, #F9FBFE 100%)",
          "--scene-mesh-a": "rgba(202, 214, 232, 0.34)",
          "--scene-mesh-b": "rgba(226, 236, 250, 0.42)",
          "--scene-mesh-c": "rgba(182, 198, 222, 0.24)",
          "--scene-ink-strong": "rgba(72, 90, 118, 0.22)",
          "--scene-ink-soft": "rgba(100, 118, 145, 0.13)",
          "--scene-ink-faint": "rgba(100, 118, 145, 0.06)",
          "--scene-accent-line": "rgba(82, 103, 132, 0.34)",
          "--scene-fill-glass": "rgba(180, 196, 220, 0.10)",
          "--scene-grid-color": "rgba(82, 103, 132, 0.055)",
          "--scene-center-veil": "rgba(255, 255, 255, 0.62)",
          "--scene-grain-opacity": "0.024",
          "--scene-sparkle-a": "#e8effa",
          "--scene-sparkle-b": "#ffffff",
          "--scene-stars-opacity": "0.16",
          "--art-layer-far": "rgba(204, 216, 234, 0.42)",
          "--art-layer-mid": "rgba(174, 192, 218, 0.44)",
          "--art-layer-near": "rgba(138, 160, 192, 0.42)",
          "--art-layer-front": "rgba(104, 126, 158, 0.44)",
          "--art-rim": "rgba(255, 255, 255, 0.94)",
          "--art-glow": "rgba(232, 240, 252, 0.86)",
          "--art-sand": "rgba(242, 246, 252, 0.84)",
          "--dsh-ag-glass-card": "rgba(255, 255, 255, 0.86)",
          "--dsh-ag-bubble-border": "rgba(82, 98, 128, 0.16)",
          "--dsh-ag-reasoning-accent": "#4E5866",
          "--dsh-ag-reasoning-bg": "rgba(78, 88, 102, 0.045)",
          "--dsh-ag-running-pill-bg": "rgba(78, 88, 102, 0.08)",
          "--dsh-ag-running-pill-border": "rgba(78, 88, 102, 0.22)",
          "--dsh-ag-link-hover-bg": "rgba(59, 91, 138, 0.09)",
          "--dsh-ag-agent-bubble-bg": "linear-gradient(155deg, rgba(252, 253, 255, 0.88) 0%, rgba(241, 244, 249, 0.86) 100%)",
          "--dsh-ag-agent-bubble-border": "rgba(82, 98, 128, 0.16)",
          "--dsh-ag-agent-bubble-highlight": "rgba(255, 255, 255, 0.78)",
          "--dsh-ag-agent-bubble-shadow": "rgba(32, 44, 68, 0.06)",
          "--dsh-ag-think-bubble-bg": "rgba(244, 247, 251, 0.64)",
          "--dsh-ag-think-bubble-border": "rgba(78, 88, 102, 0.14)",
          "--dsh-ag-step-bubble-bg": "rgba(246, 248, 252, 0.68)",
          "--dsh-ag-step-bubble-border": "rgba(78, 88, 102, 0.16)"
        },
        "dark": {
          "--wave-box-base": "rgba(182, 200, 228, 0.20)",
          "--wave-glow": "rgba(218, 230, 248, 0.26)",
          "--fx-dragon-glow": "rgba(222, 235, 252, 0.34)",
          "--fx-dragon-tail-a": "rgba(176, 196, 224, 0.44)",
          "--fx-dragon-tail-b": "rgba(246, 250, 255, 0.88)",
          "--scene-sky-grad": "linear-gradient(168deg, #0A0D14 0%, #101521 54%, #151C2B 100%)",
          "--scene-mesh-a": "rgba(148, 172, 206, 0.14)",
          "--scene-mesh-b": "rgba(218, 230, 248, 0.14)",
          "--scene-mesh-c": "rgba(98, 118, 152, 0.16)",
          "--scene-ink-strong": "rgba(220, 232, 248, 0.26)",
          "--scene-ink-soft": "rgba(202, 216, 238, 0.14)",
          "--scene-ink-faint": "rgba(202, 216, 238, 0.065)",
          "--scene-accent-line": "rgba(240, 246, 255, 0.40)",
          "--scene-fill-glass": "rgba(182, 200, 228, 0.07)",
          "--scene-grid-color": "rgba(218, 228, 244, 0.055)",
          "--scene-center-veil": "rgba(13, 16, 23, 0.50)",
          "--scene-grain-opacity": "0.036",
          "--scene-sparkle-a": "#dfe8f5",
          "--scene-sparkle-b": "#ffffff",
          "--scene-stars-opacity": "0.78",
          "--art-layer-far": "rgba(34, 44, 66, 0.62)",
          "--art-layer-mid": "rgba(56, 70, 102, 0.58)",
          "--art-layer-near": "rgba(98, 118, 152, 0.50)",
          "--art-layer-front": "rgba(24, 30, 44, 0.84)",
          "--art-rim": "rgba(232, 240, 252, 0.78)",
          "--art-glow": "rgba(220, 234, 252, 0.58)",
          "--art-sand": "rgba(196, 212, 236, 0.24)",
          "--dsh-ag-glass-card": "rgba(25, 29, 38, 0.82)",
          "--dsh-ag-bubble-border": "rgba(182, 198, 224, 0.18)",
          "--dsh-ag-reasoning-accent": "#DCE6F5",
          "--dsh-ag-reasoning-bg": "rgba(220, 230, 245, 0.07)",
          "--dsh-ag-running-pill-bg": "rgba(220, 230, 245, 0.14)",
          "--dsh-ag-running-pill-border": "rgba(220, 230, 245, 0.30)",
          "--dsh-ag-link-hover-bg": "rgba(155, 192, 240, 0.15)",
          "--dsh-ag-agent-bubble-bg": "linear-gradient(155deg, rgba(31, 37, 49, 0.80) 0%, rgba(22, 27, 37, 0.84) 100%)",
          "--dsh-ag-agent-bubble-border": "rgba(182, 198, 224, 0.20)",
          "--dsh-ag-agent-bubble-highlight": "rgba(226, 236, 252, 0.11)",
          "--dsh-ag-agent-bubble-shadow": "rgba(6, 10, 18, 0.34)",
          "--dsh-ag-think-bubble-bg": "rgba(26, 32, 42, 0.58)",
          "--dsh-ag-think-bubble-border": "rgba(220, 230, 245, 0.20)",
          "--dsh-ag-step-bubble-bg": "rgba(30, 36, 48, 0.64)",
          "--dsh-ag-step-bubble-border": "rgba(220, 230, 245, 0.22)"
        }
      },
      "art": {
        "vector": {
          "light": "\n        <svg class=\"scenery-art-svg\" viewBox=\"-80 0 1600 900\" preserveAspectRatio=\"xMidYMid slice\">\n          <defs>\n            <filter id=\"gp-vec-wash\" x=\"-25%\" y=\"-25%\" width=\"150%\" height=\"150%\"><feGaussianBlur stdDeviation=\"26\"/></filter>\n            <filter id=\"gp-vec-soft\" x=\"-25%\" y=\"-25%\" width=\"150%\" height=\"150%\"><feGaussianBlur stdDeviation=\"10\"/></filter>\n            <radialGradient id=\"gp-vec-moonWash\" cx=\"50%\" cy=\"50%\" r=\"50%\">\n              <stop offset=\"0%\" stop-color=\"var(--art-rim)\" stop-opacity=\"0.92\"/>\n              <stop offset=\"36%\" stop-color=\"var(--art-glow)\" stop-opacity=\"0.44\"/>\n              <stop offset=\"72%\" stop-color=\"var(--art-layer-far)\" stop-opacity=\"0.14\"/>\n              <stop offset=\"100%\" stop-color=\"var(--art-glow)\" stop-opacity=\"0\"/>\n            </radialGradient>\n            <linearGradient id=\"gp-vec-cloudWashA\" x1=\"0\" y1=\"0\" x2=\"0\" y2=\"1\">\n              <stop offset=\"0%\" stop-color=\"var(--art-layer-far)\" stop-opacity=\"0.54\"/>\n              <stop offset=\"100%\" stop-color=\"var(--art-layer-mid)\" stop-opacity=\"0.28\"/>\n            </linearGradient>\n            <linearGradient id=\"gp-vec-cloudWashB\" x1=\"0\" y1=\"0\" x2=\"0\" y2=\"1\">\n              <stop offset=\"0%\" stop-color=\"var(--art-layer-mid)\" stop-opacity=\"0.52\"/>\n              <stop offset=\"100%\" stop-color=\"var(--art-layer-near)\" stop-opacity=\"0.48\"/>\n            </linearGradient>\n            <linearGradient id=\"gp-vec-tailGrad\" x1=\"0\" y1=\"0\" x2=\"1\" y2=\"0\">\n              <stop offset=\"0%\" stop-color=\"var(--art-rim)\" stop-opacity=\"0.12\"/>\n              <stop offset=\"35%\" stop-color=\"var(--art-rim)\" stop-opacity=\"0.88\"/>\n              <stop offset=\"72%\" stop-color=\"var(--scene-accent-line)\" stop-opacity=\"0.72\"/>\n              <stop offset=\"100%\" stop-color=\"var(--art-rim)\" stop-opacity=\"0.16\"/>\n            </linearGradient>\n            <!-- 边缘渐隐银丝龙鳞暗纹 -->\n            <pattern id=\"gp-vec-scalePat\" width=\"32\" height=\"24\" patternUnits=\"userSpaceOnUse\">\n              <path d=\"M0 24 Q8 10 16 24 Q24 10 32 24 M-8 12 Q0 -2 8 12 Q16 -2 24 12 Q32 -2 40 12\" fill=\"none\" stroke=\"var(--scene-ink-soft)\" stroke-width=\"0.75\"/>\n            </pattern>\n            <radialGradient id=\"gp-vec-scaleFadeR\" cx=\"1\" cy=\"0\" r=\"1\">\n              <stop offset=\"0%\" stop-color=\"#fff\" stop-opacity=\"0.85\"/>\n              <stop offset=\"62%\" stop-color=\"#fff\" stop-opacity=\"0\"/>\n            </radialGradient>\n            <radialGradient id=\"gp-vec-scaleFadeL\" cx=\"0\" cy=\"0\" r=\"1\">\n              <stop offset=\"0%\" stop-color=\"#fff\" stop-opacity=\"0.65\"/>\n              <stop offset=\"56%\" stop-color=\"#fff\" stop-opacity=\"0\"/>\n            </radialGradient>\n            <mask id=\"gp-vec-maskR\"><rect x=\"940\" y=\"0\" width=\"500\" height=\"420\" fill=\"url(#gp-vec-scaleFadeR)\"/></mask>\n            <mask id=\"gp-vec-maskL\"><rect x=\"0\" y=\"0\" width=\"460\" height=\"360\" fill=\"url(#gp-vec-scaleFadeL)\"/></mask>\n          </defs>\n\n          <!-- 1. 柔光冷银月雾水彩底（严格 0 紫色） -->\n          <ellipse cx=\"1195\" cy=\"175\" rx=\"340\" ry=\"230\" fill=\"url(#gp-vec-moonWash)\" filter=\"url(#gp-vec-wash)\" class=\"art-ray-breathe\"/>\n          <ellipse cx=\"260\" cy=\"670\" rx=\"360\" ry=\"130\" fill=\"var(--art-layer-far)\" opacity=\"0.32\" filter=\"url(#gp-vec-wash)\"/>\n          <ellipse cx=\"1120\" cy=\"690\" rx=\"390\" ry=\"140\" fill=\"var(--art-layer-mid)\" opacity=\"0.28\" filter=\"url(#gp-vec-wash)\"/>\n\n          <!-- 2. 顶部双角渐隐银丝龙鳞暗纹（极克制，中央完全留白） -->\n          <rect x=\"940\" y=\"0\" width=\"500\" height=\"420\" fill=\"url(#gp-vec-scalePat)\" mask=\"url(#gp-vec-maskR)\" opacity=\"0.78\"/>\n          <rect x=\"0\" y=\"0\" width=\"460\" height=\"360\" fill=\"url(#gp-vec-scalePat)\" mask=\"url(#gp-vec-maskL)\" opacity=\"0.64\"/>\n\n          <!-- 3. 右上灵魂核心：冷铂金月神银月蚀环 + 对称舒展精雕银翼 + 垂坠菱星链 -->\n          <g transform=\"translate(1196, 174)\">\n            <circle r=\"184\" fill=\"url(#gp-vec-moonWash)\"/>\n            <circle r=\"144\" fill=\"none\" stroke=\"var(--scene-ink-faint)\" stroke-width=\"0.8\"/>\n            <circle r=\"118\" fill=\"none\" stroke=\"var(--scene-ink-soft)\" stroke-width=\"0.85\" stroke-dasharray=\"6 5\" class=\"art-spin-slow\"/>\n            <!-- 几何菱星外框 -->\n            <polygon points=\"0,-102 82,0 0,102 -82,0\" fill=\"none\" stroke=\"var(--scene-accent-line)\" stroke-width=\"0.9\" opacity=\"0.58\" class=\"art-spin-slow-rev\"/>\n            <!-- 四向微缩月相小银徽与精细十字星标（纯净圣洁） -->\n            <g fill=\"var(--art-rim)\" stroke=\"var(--scene-ink-strong)\" stroke-width=\"0.85\">\n              <circle cx=\"-118\" cy=\"0\" r=\"3.4\" fill-opacity=\"0.72\"/>\n              <circle cx=\"118\" cy=\"0\" r=\"3.4\" fill=\"none\"/>\n              <circle cx=\"0\" cy=\"-118\" r=\"3.2\" fill-opacity=\"0.52\"/>\n              <path d=\"M0 -84 L3 -76 L11 -73 L3 -70 L0 -62 L-3 -70 L-11 -73 L-3 -76 Z\" fill=\"var(--art-rim)\" stroke=\"none\" opacity=\"0.78\"/>\n              <path d=\"M-84 0 L-76 -2.5 L-73 -10 L-70 -2.5 L-62 0 L-70 2.5 L-73 10 L-76 2.5 Z\" fill=\"var(--art-rim)\" stroke=\"none\" opacity=\"0.62\"/>\n              <path d=\"M84 0 L76 -2.5 L73 -10 L70 -2.5 L62 0 L70 2.5 L73 10 L76 2.5 Z\" fill=\"var(--art-rim)\" stroke=\"none\" opacity=\"0.62\"/>\n            </g>\n            <!-- 银白新月与内月蚀光轮 -->\n            <circle r=\"54\" fill=\"var(--art-glow)\" opacity=\"0.46\" filter=\"url(#gp-vec-soft)\"/>\n            <path d=\"M16 -46 A48 48 0 1 0 16 46 A38 38 0 1 1 16 -46 Z\" fill=\"var(--art-rim)\" fill-opacity=\"0.78\" stroke=\"var(--scene-ink-strong)\" stroke-width=\"1.05\"/>\n            <circle cx=\"14\" cy=\"0\" r=\"24\" fill=\"none\" stroke=\"var(--scene-accent-line)\" stroke-width=\"0.85\" stroke-dasharray=\"2 4\" opacity=\"0.7\"/>\n            <!-- 悬垂银链与菱晶坠 -->\n            <line x1=\"0\" y1=\"62\" x2=\"0\" y2=\"128\" stroke=\"var(--scene-accent-line)\" stroke-width=\"0.85\" stroke-dasharray=\"2 4\" opacity=\"0.7\"/>\n            <polygon points=\"0,128 5,138 0,148 -5,138\" fill=\"var(--art-rim)\" fill-opacity=\"0.72\" stroke=\"var(--scene-ink-strong)\" stroke-width=\"0.9\"/>\n          </g>\n\n          <!-- 4. 远景月亮神宫殿高耸哥特尖塔天际线（空气水彩透视） -->\n          <g fill=\"var(--art-layer-far)\" fill-opacity=\"0.34\" stroke=\"var(--scene-ink-soft)\" stroke-width=\"0.9\" stroke-linejoin=\"round\">\n            <path d=\"M52 740 V506 L82 372 L112 506 V564 H146 V478 L174 348 L202 478 V740 Z\"/>\n            <path d=\"M214 740 V556 L236 456 L258 556 V740 Z\"/>\n            <line x1=\"82\" y1=\"340\" x2=\"82\" y2=\"372\" stroke=\"var(--scene-accent-line)\"/>\n            <line x1=\"174\" y1=\"312\" x2=\"174\" y2=\"348\" stroke=\"var(--scene-accent-line)\"/>\n            <!-- 右远景月宫尖塔群 -->\n            <path d=\"M1194 740 V540 L1218 432 L1242 540 V582 H1276 V472 L1306 342 L1336 472 V554 H1378 V740 Z\"/>\n            <line x1=\"1306\" y1=\"306\" x2=\"1306\" y2=\"342\" stroke=\"var(--scene-accent-line)\"/>\n          </g>\n\n          <!-- 5. 左右对称近景月亮神宫哥特尖拱与精密玫瑰花窗线稿 -->\n          <g stroke=\"var(--scene-ink-strong)\" stroke-linejoin=\"round\">\n            <!-- 左侧月神殿尖拱大厅 -->\n            <g>\n              <path d=\"M-10 830 V574 L58 432 L126 574 V610 H248 V528 L286 444 L324 528 V830 Z\" fill=\"var(--art-layer-mid)\" fill-opacity=\"0.26\" stroke-width=\"1.1\"/>\n              <!-- 哥特尖拱肋线与精细玫瑰花窗 -->\n              <path d=\"M142 780 V622 Q188 554 234 622 V780\" fill=\"var(--art-layer-far)\" fill-opacity=\"0.28\" stroke-width=\"1.05\"/>\n              <path d=\"M154 780 V626 Q188 570 222 626 V780\" fill=\"none\" stroke=\"var(--scene-accent-line)\" stroke-width=\"0.8\" opacity=\"0.72\"/>\n              <g transform=\"translate(188, 624)\" fill=\"none\" stroke=\"var(--scene-accent-line)\" stroke-width=\"0.8\" opacity=\"0.78\">\n                <circle r=\"19\"/><circle r=\"10\" stroke-dasharray=\"2 3\"/>\n                <line x1=\"0\" y1=\"-19\" x2=\"0\" y2=\"19\"/><line x1=\"-19\" y1=\"0\" x2=\"19\" y2=\"0\"/>\n                <line x1=\"-13.5\" y1=\"-13.5\" x2=\"13.5\" y2=\"13.5\"/><line x1=\"13.5\" y1=\"-13.5\" x2=\"-13.5\" y2=\"13.5\"/>\n              </g>\n              <!-- 左塔楼细长尖拱窗 -->\n              <path d=\"M44 680 V582 Q58 556 72 582 V680 Z\" fill=\"var(--art-rim)\" fill-opacity=\"0.24\" stroke-width=\"0.9\"/>\n              <line x1=\"58\" y1=\"566\" x2=\"58\" y2=\"680\" stroke=\"var(--scene-ink-soft)\" stroke-width=\"0.75\"/>\n              <!-- 悬空云桥引道细线 -->\n              <path d=\"M324 664 Q420 638 510 718\" fill=\"none\" stroke=\"var(--scene-accent-line)\" stroke-width=\"1.05\" opacity=\"0.65\"/>\n              <path d=\"M324 674 Q414 650 494 722\" fill=\"none\" stroke=\"var(--scene-ink-soft)\" stroke-width=\"0.75\" stroke-dasharray=\"5 5\"/>\n            </g>\n\n            <!-- 右侧月神殿尖拱大厅 -->\n            <g>\n              <path d=\"M1116 830 V528 L1154 444 L1192 528 V610 H1314 V574 L1382 432 L1450 574 V830 Z\" fill=\"var(--art-layer-mid)\" fill-opacity=\"0.26\" stroke-width=\"1.1\"/>\n              <path d=\"M1206 780 V622 Q1252 554 1298 622 V780\" fill=\"var(--art-layer-far)\" fill-opacity=\"0.28\" stroke-width=\"1.05\"/>\n              <path d=\"M1218 780 V626 Q1252 570 1286 626 V780\" fill=\"none\" stroke=\"var(--scene-accent-line)\" stroke-width=\"0.8\" opacity=\"0.72\"/>\n              <g transform=\"translate(1252, 624)\" fill=\"none\" stroke=\"var(--scene-accent-line)\" stroke-width=\"0.8\" opacity=\"0.78\">\n                <circle r=\"19\"/><circle r=\"10\" stroke-dasharray=\"2 3\"/>\n                <line x1=\"0\" y1=\"-19\" x2=\"0\" y2=\"19\"/><line x1=\"-19\" y1=\"0\" x2=\"19\" y2=\"0\"/>\n                <line x1=\"-13.5\" y1=\"-13.5\" x2=\"13.5\" y2=\"13.5\"/><line x1=\"13.5\" y1=\"-13.5\" x2=\"-13.5\" y2=\"13.5\"/>\n              </g>\n              <path d=\"M1368 680 V582 Q1382 556 1396 582 V680 Z\" fill=\"var(--art-rim)\" fill-opacity=\"0.24\" stroke-width=\"0.9\"/>\n              <line x1=\"1382\" y1=\"566\" x2=\"1382\" y2=\"680\" stroke=\"var(--scene-ink-soft)\" stroke-width=\"0.75\"/>\n            </g>\n          </g>\n\n          <!-- 6. 盘绕月宫云海的白龙尾流光双轨丝带（写意神韵，高贵不臃肿） -->\n          <g class=\"art-silk-drift\" fill=\"none\">\n            <path d=\"M-30 742 C180 650, 390 788, 660 704 C920 622, 1140 762, 1470 676\" stroke=\"url(#gp-vec-tailGrad)\" stroke-width=\"4.5\" stroke-linecap=\"round\" opacity=\"0.45\" filter=\"url(#gp-vec-soft)\"/>\n            <path d=\"M-30 742 C180 650, 390 788, 660 704 C920 622, 1140 762, 1470 676\" stroke=\"var(--art-rim)\" stroke-width=\"1.45\" stroke-linecap=\"round\" opacity=\"0.85\"/>\n            <path d=\"M-30 754 C188 666, 398 796, 668 716 C926 636, 1146 772, 1470 688\" stroke=\"var(--scene-accent-line)\" stroke-width=\"0.85\" stroke-dasharray=\"10 7\" stroke-linecap=\"round\" opacity=\"0.65\"/>\n          </g>\n\n          <!-- 7. 多层柔光银白云海 + 悬浮切面棱镜冰晶 -->\n          <g class=\"art-wave-glide\">\n            <path d=\"M-160 728 Q80 678 210 720 Q340 670 480 726 Q620 684 760 730 Q910 678 1060 722 Q1210 674 1350 718 Q1420 698 1600 716 L1600 920 L-160 920 Z\" fill=\"url(#gp-vec-cloudWashA)\"/>\n            <path d=\"M-160 728 Q80 678 210 720 Q340 670 480 726 Q620 684 760 730 Q910 678 1060 722 Q1210 674 1350 718 Q1420 698 1600 716\" fill=\"none\" stroke=\"var(--art-rim)\" stroke-width=\"1.25\" opacity=\"0.76\"/>\n          </g>\n          <g class=\"art-wave-glide-rev\">\n            <path d=\"M-160 784 Q120 734 270 778 Q420 732 580 786 Q740 740 900 788 Q1060 736 1220 782 Q1350 744 1600 776 L1600 920 L-160 920 Z\" fill=\"url(#gp-vec-cloudWashB)\"/>\n            <path d=\"M-160 784 Q120 734 270 778 Q420 732 580 786 Q740 740 900 788 Q1060 736 1220 782 Q1350 744 1600 776\" fill=\"none\" stroke=\"var(--art-rim)\" stroke-width=\"1.35\" opacity=\"0.82\"/>\n          </g>\n          <path d=\"M-160 842 Q220 804 490 844 Q790 802 1090 846 Q1310 812 1600 842 L1600 920 L-160 920 Z\" fill=\"var(--art-layer-front)\" opacity=\"0.62\"/>\n\n          <!-- 悬浮多切面棱镜冰晶（有受光/背光面分线） -->\n          <g class=\"scene-float-slow\" stroke=\"var(--scene-ink-strong)\" stroke-width=\"0.95\" stroke-linejoin=\"round\">\n            <g transform=\"translate(362, 566)\">\n              <polygon points=\"0,-24 13,0 0,24 -13,0\" fill=\"var(--art-rim)\" fill-opacity=\"0.46\"/>\n              <polygon points=\"0,-24 13,0 0,24\" fill=\"var(--art-layer-near)\" fill-opacity=\"0.34\" stroke=\"none\"/>\n              <line x1=\"0\" y1=\"-24\" x2=\"0\" y2=\"24\" stroke=\"var(--art-rim)\" stroke-width=\"0.9\"/>\n              <line x1=\"-13\" y1=\"0\" x2=\"13\" y2=\"0\" stroke=\"var(--scene-accent-line)\" stroke-width=\"0.75\"/>\n            </g>\n            <g transform=\"translate(1074, 524) scale(0.88)\">\n              <polygon points=\"0,-24 13,0 0,24 -13,0\" fill=\"var(--art-rim)\" fill-opacity=\"0.46\"/>\n              <polygon points=\"0,-24 13,0 0,24\" fill=\"var(--art-layer-near)\" fill-opacity=\"0.34\" stroke=\"none\"/>\n              <line x1=\"0\" y1=\"-24\" x2=\"0\" y2=\"24\" stroke=\"var(--art-rim)\" stroke-width=\"0.9\"/>\n              <line x1=\"-13\" y1=\"0\" x2=\"13\" y2=\"0\" stroke=\"var(--scene-accent-line)\" stroke-width=\"0.75\"/>\n            </g>\n            <g transform=\"translate(1018, 636) scale(0.55)\" opacity=\"0.82\">\n              <polygon points=\"0,-24 13,0 0,24 -13,0\" fill=\"var(--art-rim)\" fill-opacity=\"0.52\"/>\n              <line x1=\"0\" y1=\"-24\" x2=\"0\" y2=\"24\" stroke=\"var(--art-rim)\"/>\n            </g>\n          </g>\n        </svg>",
          "dark": "\n        <svg class=\"scenery-art-svg\" viewBox=\"-80 0 1600 900\" preserveAspectRatio=\"xMidYMid slice\">\n          <defs>\n            <filter id=\"gp-vec-wash\" x=\"-25%\" y=\"-25%\" width=\"150%\" height=\"150%\"><feGaussianBlur stdDeviation=\"26\"/></filter>\n            <filter id=\"gp-vec-soft\" x=\"-25%\" y=\"-25%\" width=\"150%\" height=\"150%\"><feGaussianBlur stdDeviation=\"10\"/></filter>\n            <radialGradient id=\"gp-vec-moonWash\" cx=\"50%\" cy=\"50%\" r=\"50%\">\n              <stop offset=\"0%\" stop-color=\"var(--art-rim)\" stop-opacity=\"0.92\"/>\n              <stop offset=\"36%\" stop-color=\"var(--art-glow)\" stop-opacity=\"0.44\"/>\n              <stop offset=\"72%\" stop-color=\"var(--art-layer-far)\" stop-opacity=\"0.14\"/>\n              <stop offset=\"100%\" stop-color=\"var(--art-glow)\" stop-opacity=\"0\"/>\n            </radialGradient>\n            <linearGradient id=\"gp-vec-cloudWashA\" x1=\"0\" y1=\"0\" x2=\"0\" y2=\"1\">\n              <stop offset=\"0%\" stop-color=\"var(--art-layer-far)\" stop-opacity=\"0.54\"/>\n              <stop offset=\"100%\" stop-color=\"var(--art-layer-mid)\" stop-opacity=\"0.28\"/>\n            </linearGradient>\n            <linearGradient id=\"gp-vec-cloudWashB\" x1=\"0\" y1=\"0\" x2=\"0\" y2=\"1\">\n              <stop offset=\"0%\" stop-color=\"var(--art-layer-mid)\" stop-opacity=\"0.52\"/>\n              <stop offset=\"100%\" stop-color=\"var(--art-layer-near)\" stop-opacity=\"0.48\"/>\n            </linearGradient>\n            <linearGradient id=\"gp-vec-tailGrad\" x1=\"0\" y1=\"0\" x2=\"1\" y2=\"0\">\n              <stop offset=\"0%\" stop-color=\"var(--art-rim)\" stop-opacity=\"0.12\"/>\n              <stop offset=\"35%\" stop-color=\"var(--art-rim)\" stop-opacity=\"0.88\"/>\n              <stop offset=\"72%\" stop-color=\"var(--scene-accent-line)\" stop-opacity=\"0.72\"/>\n              <stop offset=\"100%\" stop-color=\"var(--art-rim)\" stop-opacity=\"0.16\"/>\n            </linearGradient>\n            <!-- 边缘渐隐银丝龙鳞暗纹 -->\n            <pattern id=\"gp-vec-scalePat\" width=\"32\" height=\"24\" patternUnits=\"userSpaceOnUse\">\n              <path d=\"M0 24 Q8 10 16 24 Q24 10 32 24 M-8 12 Q0 -2 8 12 Q16 -2 24 12 Q32 -2 40 12\" fill=\"none\" stroke=\"var(--scene-ink-soft)\" stroke-width=\"0.75\"/>\n            </pattern>\n            <radialGradient id=\"gp-vec-scaleFadeR\" cx=\"1\" cy=\"0\" r=\"1\">\n              <stop offset=\"0%\" stop-color=\"#fff\" stop-opacity=\"0.85\"/>\n              <stop offset=\"62%\" stop-color=\"#fff\" stop-opacity=\"0\"/>\n            </radialGradient>\n            <radialGradient id=\"gp-vec-scaleFadeL\" cx=\"0\" cy=\"0\" r=\"1\">\n              <stop offset=\"0%\" stop-color=\"#fff\" stop-opacity=\"0.65\"/>\n              <stop offset=\"56%\" stop-color=\"#fff\" stop-opacity=\"0\"/>\n            </radialGradient>\n            <mask id=\"gp-vec-maskR\"><rect x=\"940\" y=\"0\" width=\"500\" height=\"420\" fill=\"url(#gp-vec-scaleFadeR)\"/></mask>\n            <mask id=\"gp-vec-maskL\"><rect x=\"0\" y=\"0\" width=\"460\" height=\"360\" fill=\"url(#gp-vec-scaleFadeL)\"/></mask>\n          </defs>\n\n          <!-- 1. 柔光冷银月雾水彩底（严格 0 紫色） -->\n          <ellipse cx=\"1195\" cy=\"175\" rx=\"340\" ry=\"230\" fill=\"url(#gp-vec-moonWash)\" filter=\"url(#gp-vec-wash)\" class=\"art-ray-breathe\"/>\n          <ellipse cx=\"260\" cy=\"670\" rx=\"360\" ry=\"130\" fill=\"var(--art-layer-far)\" opacity=\"0.32\" filter=\"url(#gp-vec-wash)\"/>\n          <ellipse cx=\"1120\" cy=\"690\" rx=\"390\" ry=\"140\" fill=\"var(--art-layer-mid)\" opacity=\"0.28\" filter=\"url(#gp-vec-wash)\"/>\n\n          <!-- 2. 顶部双角渐隐银丝龙鳞暗纹（极克制，中央完全留白） -->\n          <rect x=\"940\" y=\"0\" width=\"500\" height=\"420\" fill=\"url(#gp-vec-scalePat)\" mask=\"url(#gp-vec-maskR)\" opacity=\"0.78\"/>\n          <rect x=\"0\" y=\"0\" width=\"460\" height=\"360\" fill=\"url(#gp-vec-scalePat)\" mask=\"url(#gp-vec-maskL)\" opacity=\"0.64\"/>\n\n          <!-- 3. 右上灵魂核心：冷铂金月神银月蚀环 + 对称舒展精雕银翼 + 垂坠菱星链 -->\n          <g transform=\"translate(1196, 174)\">\n            <circle r=\"184\" fill=\"url(#gp-vec-moonWash)\"/>\n            <circle r=\"144\" fill=\"none\" stroke=\"var(--scene-ink-faint)\" stroke-width=\"0.8\"/>\n            <circle r=\"118\" fill=\"none\" stroke=\"var(--scene-ink-soft)\" stroke-width=\"0.85\" stroke-dasharray=\"6 5\" class=\"art-spin-slow\"/>\n            <!-- 几何菱星外框 -->\n            <polygon points=\"0,-102 82,0 0,102 -82,0\" fill=\"none\" stroke=\"var(--scene-accent-line)\" stroke-width=\"0.9\" opacity=\"0.58\" class=\"art-spin-slow-rev\"/>\n            <!-- 四向微缩月相小银徽与精细十字星标（纯净圣洁） -->\n            <g fill=\"var(--art-rim)\" stroke=\"var(--scene-ink-strong)\" stroke-width=\"0.85\">\n              <circle cx=\"-118\" cy=\"0\" r=\"3.4\" fill-opacity=\"0.72\"/>\n              <circle cx=\"118\" cy=\"0\" r=\"3.4\" fill=\"none\"/>\n              <circle cx=\"0\" cy=\"-118\" r=\"3.2\" fill-opacity=\"0.52\"/>\n              <path d=\"M0 -84 L3 -76 L11 -73 L3 -70 L0 -62 L-3 -70 L-11 -73 L-3 -76 Z\" fill=\"var(--art-rim)\" stroke=\"none\" opacity=\"0.78\"/>\n              <path d=\"M-84 0 L-76 -2.5 L-73 -10 L-70 -2.5 L-62 0 L-70 2.5 L-73 10 L-76 2.5 Z\" fill=\"var(--art-rim)\" stroke=\"none\" opacity=\"0.62\"/>\n              <path d=\"M84 0 L76 -2.5 L73 -10 L70 -2.5 L62 0 L70 2.5 L73 10 L76 2.5 Z\" fill=\"var(--art-rim)\" stroke=\"none\" opacity=\"0.62\"/>\n            </g>\n            <!-- 银白新月与内月蚀光轮 -->\n            <circle r=\"54\" fill=\"var(--art-glow)\" opacity=\"0.46\" filter=\"url(#gp-vec-soft)\"/>\n            <path d=\"M16 -46 A48 48 0 1 0 16 46 A38 38 0 1 1 16 -46 Z\" fill=\"var(--art-rim)\" fill-opacity=\"0.78\" stroke=\"var(--scene-ink-strong)\" stroke-width=\"1.05\"/>\n            <circle cx=\"14\" cy=\"0\" r=\"24\" fill=\"none\" stroke=\"var(--scene-accent-line)\" stroke-width=\"0.85\" stroke-dasharray=\"2 4\" opacity=\"0.7\"/>\n            <!-- 悬垂银链与菱晶坠 -->\n            <line x1=\"0\" y1=\"62\" x2=\"0\" y2=\"128\" stroke=\"var(--scene-accent-line)\" stroke-width=\"0.85\" stroke-dasharray=\"2 4\" opacity=\"0.7\"/>\n            <polygon points=\"0,128 5,138 0,148 -5,138\" fill=\"var(--art-rim)\" fill-opacity=\"0.72\" stroke=\"var(--scene-ink-strong)\" stroke-width=\"0.9\"/>\n          </g>\n\n          <!-- 4. 远景月亮神宫殿高耸哥特尖塔天际线（空气水彩透视） -->\n          <g fill=\"var(--art-layer-far)\" fill-opacity=\"0.34\" stroke=\"var(--scene-ink-soft)\" stroke-width=\"0.9\" stroke-linejoin=\"round\">\n            <path d=\"M52 740 V506 L82 372 L112 506 V564 H146 V478 L174 348 L202 478 V740 Z\"/>\n            <path d=\"M214 740 V556 L236 456 L258 556 V740 Z\"/>\n            <line x1=\"82\" y1=\"340\" x2=\"82\" y2=\"372\" stroke=\"var(--scene-accent-line)\"/>\n            <line x1=\"174\" y1=\"312\" x2=\"174\" y2=\"348\" stroke=\"var(--scene-accent-line)\"/>\n            <!-- 右远景月宫尖塔群 -->\n            <path d=\"M1194 740 V540 L1218 432 L1242 540 V582 H1276 V472 L1306 342 L1336 472 V554 H1378 V740 Z\"/>\n            <line x1=\"1306\" y1=\"306\" x2=\"1306\" y2=\"342\" stroke=\"var(--scene-accent-line)\"/>\n          </g>\n\n          <!-- 5. 左右对称近景月亮神宫哥特尖拱与精密玫瑰花窗线稿 -->\n          <g stroke=\"var(--scene-ink-strong)\" stroke-linejoin=\"round\">\n            <!-- 左侧月神殿尖拱大厅 -->\n            <g>\n              <path d=\"M-10 830 V574 L58 432 L126 574 V610 H248 V528 L286 444 L324 528 V830 Z\" fill=\"var(--art-layer-mid)\" fill-opacity=\"0.26\" stroke-width=\"1.1\"/>\n              <!-- 哥特尖拱肋线与精细玫瑰花窗 -->\n              <path d=\"M142 780 V622 Q188 554 234 622 V780\" fill=\"var(--art-layer-far)\" fill-opacity=\"0.28\" stroke-width=\"1.05\"/>\n              <path d=\"M154 780 V626 Q188 570 222 626 V780\" fill=\"none\" stroke=\"var(--scene-accent-line)\" stroke-width=\"0.8\" opacity=\"0.72\"/>\n              <g transform=\"translate(188, 624)\" fill=\"none\" stroke=\"var(--scene-accent-line)\" stroke-width=\"0.8\" opacity=\"0.78\">\n                <circle r=\"19\"/><circle r=\"10\" stroke-dasharray=\"2 3\"/>\n                <line x1=\"0\" y1=\"-19\" x2=\"0\" y2=\"19\"/><line x1=\"-19\" y1=\"0\" x2=\"19\" y2=\"0\"/>\n                <line x1=\"-13.5\" y1=\"-13.5\" x2=\"13.5\" y2=\"13.5\"/><line x1=\"13.5\" y1=\"-13.5\" x2=\"-13.5\" y2=\"13.5\"/>\n              </g>\n              <!-- 左塔楼细长尖拱窗 -->\n              <path d=\"M44 680 V582 Q58 556 72 582 V680 Z\" fill=\"var(--art-rim)\" fill-opacity=\"0.24\" stroke-width=\"0.9\"/>\n              <line x1=\"58\" y1=\"566\" x2=\"58\" y2=\"680\" stroke=\"var(--scene-ink-soft)\" stroke-width=\"0.75\"/>\n              <!-- 悬空云桥引道细线 -->\n              <path d=\"M324 664 Q420 638 510 718\" fill=\"none\" stroke=\"var(--scene-accent-line)\" stroke-width=\"1.05\" opacity=\"0.65\"/>\n              <path d=\"M324 674 Q414 650 494 722\" fill=\"none\" stroke=\"var(--scene-ink-soft)\" stroke-width=\"0.75\" stroke-dasharray=\"5 5\"/>\n            </g>\n\n            <!-- 右侧月神殿尖拱大厅 -->\n            <g>\n              <path d=\"M1116 830 V528 L1154 444 L1192 528 V610 H1314 V574 L1382 432 L1450 574 V830 Z\" fill=\"var(--art-layer-mid)\" fill-opacity=\"0.26\" stroke-width=\"1.1\"/>\n              <path d=\"M1206 780 V622 Q1252 554 1298 622 V780\" fill=\"var(--art-layer-far)\" fill-opacity=\"0.28\" stroke-width=\"1.05\"/>\n              <path d=\"M1218 780 V626 Q1252 570 1286 626 V780\" fill=\"none\" stroke=\"var(--scene-accent-line)\" stroke-width=\"0.8\" opacity=\"0.72\"/>\n              <g transform=\"translate(1252, 624)\" fill=\"none\" stroke=\"var(--scene-accent-line)\" stroke-width=\"0.8\" opacity=\"0.78\">\n                <circle r=\"19\"/><circle r=\"10\" stroke-dasharray=\"2 3\"/>\n                <line x1=\"0\" y1=\"-19\" x2=\"0\" y2=\"19\"/><line x1=\"-19\" y1=\"0\" x2=\"19\" y2=\"0\"/>\n                <line x1=\"-13.5\" y1=\"-13.5\" x2=\"13.5\" y2=\"13.5\"/><line x1=\"13.5\" y1=\"-13.5\" x2=\"-13.5\" y2=\"13.5\"/>\n              </g>\n              <path d=\"M1368 680 V582 Q1382 556 1396 582 V680 Z\" fill=\"var(--art-rim)\" fill-opacity=\"0.24\" stroke-width=\"0.9\"/>\n              <line x1=\"1382\" y1=\"566\" x2=\"1382\" y2=\"680\" stroke=\"var(--scene-ink-soft)\" stroke-width=\"0.75\"/>\n            </g>\n          </g>\n\n          <!-- 6. 盘绕月宫云海的白龙尾流光双轨丝带（写意神韵，高贵不臃肿） -->\n          <g class=\"art-silk-drift\" fill=\"none\">\n            <path d=\"M-30 742 C180 650, 390 788, 660 704 C920 622, 1140 762, 1470 676\" stroke=\"url(#gp-vec-tailGrad)\" stroke-width=\"4.5\" stroke-linecap=\"round\" opacity=\"0.45\" filter=\"url(#gp-vec-soft)\"/>\n            <path d=\"M-30 742 C180 650, 390 788, 660 704 C920 622, 1140 762, 1470 676\" stroke=\"var(--art-rim)\" stroke-width=\"1.45\" stroke-linecap=\"round\" opacity=\"0.85\"/>\n            <path d=\"M-30 754 C188 666, 398 796, 668 716 C926 636, 1146 772, 1470 688\" stroke=\"var(--scene-accent-line)\" stroke-width=\"0.85\" stroke-dasharray=\"10 7\" stroke-linecap=\"round\" opacity=\"0.65\"/>\n          </g>\n\n          <!-- 7. 多层柔光银白云海 + 悬浮切面棱镜冰晶 -->\n          <g class=\"art-wave-glide\">\n            <path d=\"M-160 728 Q80 678 210 720 Q340 670 480 726 Q620 684 760 730 Q910 678 1060 722 Q1210 674 1350 718 Q1420 698 1600 716 L1600 920 L-160 920 Z\" fill=\"url(#gp-vec-cloudWashA)\"/>\n            <path d=\"M-160 728 Q80 678 210 720 Q340 670 480 726 Q620 684 760 730 Q910 678 1060 722 Q1210 674 1350 718 Q1420 698 1600 716\" fill=\"none\" stroke=\"var(--art-rim)\" stroke-width=\"1.25\" opacity=\"0.76\"/>\n          </g>\n          <g class=\"art-wave-glide-rev\">\n            <path d=\"M-160 784 Q120 734 270 778 Q420 732 580 786 Q740 740 900 788 Q1060 736 1220 782 Q1350 744 1600 776 L1600 920 L-160 920 Z\" fill=\"url(#gp-vec-cloudWashB)\"/>\n            <path d=\"M-160 784 Q120 734 270 778 Q420 732 580 786 Q740 740 900 788 Q1060 736 1220 782 Q1350 744 1600 776\" fill=\"none\" stroke=\"var(--art-rim)\" stroke-width=\"1.35\" opacity=\"0.82\"/>\n          </g>\n          <path d=\"M-160 842 Q220 804 490 844 Q790 802 1090 846 Q1310 812 1600 842 L1600 920 L-160 920 Z\" fill=\"var(--art-layer-front)\" opacity=\"0.62\"/>\n\n          <!-- 悬浮多切面棱镜冰晶（有受光/背光面分线） -->\n          <g class=\"scene-float-slow\" stroke=\"var(--scene-ink-strong)\" stroke-width=\"0.95\" stroke-linejoin=\"round\">\n            <g transform=\"translate(362, 566)\">\n              <polygon points=\"0,-24 13,0 0,24 -13,0\" fill=\"var(--art-rim)\" fill-opacity=\"0.46\"/>\n              <polygon points=\"0,-24 13,0 0,24\" fill=\"var(--art-layer-near)\" fill-opacity=\"0.34\" stroke=\"none\"/>\n              <line x1=\"0\" y1=\"-24\" x2=\"0\" y2=\"24\" stroke=\"var(--art-rim)\" stroke-width=\"0.9\"/>\n              <line x1=\"-13\" y1=\"0\" x2=\"13\" y2=\"0\" stroke=\"var(--scene-accent-line)\" stroke-width=\"0.75\"/>\n            </g>\n            <g transform=\"translate(1074, 524) scale(0.88)\">\n              <polygon points=\"0,-24 13,0 0,24 -13,0\" fill=\"var(--art-rim)\" fill-opacity=\"0.46\"/>\n              <polygon points=\"0,-24 13,0 0,24\" fill=\"var(--art-layer-near)\" fill-opacity=\"0.34\" stroke=\"none\"/>\n              <line x1=\"0\" y1=\"-24\" x2=\"0\" y2=\"24\" stroke=\"var(--art-rim)\" stroke-width=\"0.9\"/>\n              <line x1=\"-13\" y1=\"0\" x2=\"13\" y2=\"0\" stroke=\"var(--scene-accent-line)\" stroke-width=\"0.75\"/>\n            </g>\n            <g transform=\"translate(1018, 636) scale(0.55)\" opacity=\"0.82\">\n              <polygon points=\"0,-24 13,0 0,24 -13,0\" fill=\"var(--art-rim)\" fill-opacity=\"0.52\"/>\n              <line x1=\"0\" y1=\"-24\" x2=\"0\" y2=\"24\" stroke=\"var(--art-rim)\"/>\n            </g>\n          </g>\n        </svg>"
        },
        "anime": {
          "light": "\n        <svg class=\"scenery-ambient-particles\" viewBox=\"0 0 1200 720\" preserveAspectRatio=\"xMidYMid slice\">\n          <defs>\n            <radialGradient id=\"anm-gpt-l-hd-moon\" cx=\"50%\" cy=\"50%\" r=\"50%\">\n              <stop offset=\"0%\" stop-color=\"#ffffff\" stop-opacity=\"0.48\"/>\n              <stop offset=\"100%\" stop-color=\"#8cc8ff\" stop-opacity=\"0\"/>\n            </radialGradient>\n          </defs>\n          <circle class=\"art-ray-breathe\" cx=\"600\" cy=\"160\" r=\"185\" fill=\"url(#anm-gpt-l-hd-moon)\"/>\n          <g fill=\"#ffffff\" opacity=\"0.88\">\n            <path class=\"art-twinkle\" d=\"M190 210 L193 219 L202 222 L193 225 L190 234 L187 225 L178 222 L187 219 Z\"/>\n            <path class=\"art-twinkle-alt\" d=\"M1010 245 L1013 254 L1022 257 L1013 260 L1010 269 L1007 260 L998 257 L1007 254 Z\"/>\n            <circle class=\"art-dust-rise\" cx=\"250\" cy=\"510\" r=\"2\"/>\n            <circle class=\"art-dust-rise\" cx=\"940\" cy=\"495\" r=\"2.2\"/>\n            <circle class=\"art-twinkle\" cx=\"840\" cy=\"590\" r=\"1.8\"/>\n            <circle class=\"art-twinkle-alt\" cx=\"350\" cy=\"585\" r=\"1.7\"/>\n          </g>\n        </svg>",
          "dark": "\n        <svg class=\"scenery-ambient-particles\" viewBox=\"0 0 1200 720\" preserveAspectRatio=\"xMidYMid slice\">\n          <defs>\n            <radialGradient id=\"anm-gpt-d-hd-moon\" cx=\"50%\" cy=\"50%\" r=\"50%\">\n              <stop offset=\"0%\" stop-color=\"#b4dcff\" stop-opacity=\"0.44\"/>\n              <stop offset=\"100%\" stop-color=\"#8cc8ff\" stop-opacity=\"0\"/>\n            </radialGradient>\n          </defs>\n          <circle class=\"art-ray-breathe\" cx=\"600\" cy=\"160\" r=\"210\" fill=\"url(#anm-gpt-d-hd-moon)\"/>\n          <g fill=\"#cde9ff\" opacity=\"0.88\">\n            <path class=\"art-twinkle\" d=\"M190 210 L193 219 L202 222 L193 225 L190 234 L187 225 L178 222 L187 219 Z\"/>\n            <path class=\"art-twinkle-alt\" d=\"M1010 245 L1013 254 L1022 257 L1013 260 L1010 269 L1007 260 L998 257 L1007 254 Z\"/>\n            <circle class=\"art-dust-rise\" cx=\"250\" cy=\"510\" r=\"2\"/>\n            <circle class=\"art-dust-rise\" cx=\"940\" cy=\"495\" r=\"2.2\"/>\n            <circle class=\"art-twinkle\" cx=\"840\" cy=\"590\" r=\"1.8\"/>\n            <circle class=\"art-twinkle-alt\" cx=\"350\" cy=\"585\" r=\"1.7\"/>\n          </g>\n        </svg>"
        }
      },
      "fxHtml": "<div class=\"fx-dragon-aura\"></div><div class=\"fx-dragon-svg rev\"><svg viewBox=\"0 0 240 44\" preserveAspectRatio=\"none\"><path d=\"M0 14 C40 36, 80 6, 120 24 C160 40, 200 6, 240 14\" fill=\"none\" stroke=\"var(--fx-dragon-tail-b)\" stroke-width=\"2.4\" stroke-linecap=\"round\" stroke-dasharray=\"14 6 4 6\"/></svg><svg viewBox=\"0 0 240 44\" preserveAspectRatio=\"none\"><path d=\"M0 14 C40 36, 80 6, 120 24 C160 40, 200 6, 240 14\" fill=\"none\" stroke=\"var(--fx-dragon-tail-b)\" stroke-width=\"2.4\" stroke-linecap=\"round\" stroke-dasharray=\"14 6 4 6\"/></svg></div><div class=\"fx-dragon-svg\"><svg viewBox=\"0 0 240 44\" preserveAspectRatio=\"none\"><path d=\"M0 28 C40 6, 80 38, 120 20 C160 4, 200 38, 240 28\" fill=\"none\" stroke=\"var(--fx-dragon-tail-a)\" stroke-width=\"6.5\" stroke-linecap=\"round\"/><path d=\"M0 28 C40 6, 80 38, 120 20 C160 4, 200 38, 240 28\" fill=\"none\" stroke=\"var(--fx-dragon-tail-b)\" stroke-width=\"1.8\" stroke-linecap=\"round\"/><polygon points=\"118,16 122,20 118,24 114,20\" fill=\"var(--fx-dragon-tail-b)\"/><polygon points=\"236,24 240,28 236,32 232,28\" fill=\"var(--fx-dragon-tail-b)\"/></svg><svg viewBox=\"0 0 240 44\" preserveAspectRatio=\"none\"><path d=\"M0 28 C40 6, 80 38, 120 20 C160 4, 200 38, 240 28\" fill=\"none\" stroke=\"var(--fx-dragon-tail-a)\" stroke-width=\"6.5\" stroke-linecap=\"round\"/><path d=\"M0 28 C40 6, 80 38, 120 20 C160 4, 200 38, 240 28\" fill=\"none\" stroke=\"var(--fx-dragon-tail-b)\" stroke-width=\"1.8\" stroke-linecap=\"round\"/><polygon points=\"118,16 122,20 118,24 114,20\" fill=\"var(--fx-dragon-tail-b)\"/><polygon points=\"236,24 240,28 236,32 232,28\" fill=\"var(--fx-dragon-tail-b)\"/></svg></div>"
    },
    "qwen": {
      "id": "qwen",
      "name": "青釉",
      "shortName": "青釉",
      "pluginId": "dsh-qwen-chan-porcelain",
      "badgeGrad": "linear-gradient(135deg, #163172, #D4A146)",
      "lightLabel": "烟雨青花",
      "darkLabel": "金灯画舫",
      "fxLabel": "原版·扇折",
      "iconSvg": "<svg width=\"24\" height=\"24\" viewBox=\"0 0 24 24\" fill=\"none\"><path d=\"M2.35 10.5A12.6 12.6 0 0 1 21.65 10.5L16.29 15A5.6 5.6 0 0 0 7.71 15Z\" fill=\"currentColor\" fill-opacity=\"0.18\" stroke=\"currentColor\" stroke-width=\"1.65\" stroke-linejoin=\"round\"/><path d=\"M12 18.6L7.71 15M12 18.6L16.29 15\" stroke=\"currentColor\" stroke-width=\"1.65\" stroke-linecap=\"round\"/><path d=\"M12 18.6V6.4M12 18.6L6.84 7.55M12 18.6L17.16 7.55\" stroke=\"currentColor\" stroke-width=\"1.3\" stroke-linecap=\"round\" stroke-opacity=\"0.88\"/><circle cx=\"12\" cy=\"18.6\" r=\"1.45\" fill=\"currentColor\"/></svg>",
      "tokenOverrides": {
        "--dsw-alias-bg-base": {
          "light": "#0F2250",
          "dark": "#060D21"
        },
        "--dsw-specific-sidebar-fill": {
          "light": "#112659",
          "dark": "#0A1534"
        },
        "--dsw-alias-bg-layer-1": {
          "light": "#142C66",
          "dark": "#0F1E46"
        },
        "--dsw-alias-bg-layer-2": {
          "light": "#102456",
          "dark": "#0E1C40"
        },
        "--dsw-alias-bg-layer-3": {
          "light": "#1C3D8C",
          "dark": "#152A5E"
        },
        "--dsw-alias-bg-module-platform": {
          "light": "rgba(21, 46, 108, 0.80)",
          "dark": "rgba(20, 38, 86, 0.86)"
        },
        "--dsw-alias-card-fill-hover": {
          "light": "rgba(238, 196, 98, 0.16)",
          "dark": "rgba(235, 193, 98, 0.16)"
        },
        "--dsw-menu-surface-fill": {
          "light": "rgba(14, 32, 78, 0.96)",
          "dark": "rgba(12, 26, 60, 0.96)"
        },
        "--dsw-alias-border-l1": {
          "light": "rgba(226, 184, 88, 0.22)",
          "dark": "rgba(235, 193, 98, 0.16)"
        },
        "--dsw-alias-border-l2": {
          "light": "rgba(226, 184, 88, 0.54)",
          "dark": "rgba(235, 193, 98, 0.36)"
        },
        "--dsw-alias-border-selected": {
          "light": "rgba(244, 206, 110, 0.90)",
          "dark": "rgba(235, 193, 98, 0.72)"
        },
        "--dsw-alias-label-primary": {
          "light": "#FAF8F2",
          "dark": "#F6F5EE"
        },
        "--dsw-alias-label-primary-foreground": {
          "light": "#0C2056",
          "dark": "#060D21"
        },
        "--dsw-alias-label-secondary": {
          "light": "#C4D6F7",
          "dark": "#B4C4E6"
        },
        "--dsw-alias-label-tertiary": {
          "light": "#8CA8DF",
          "dark": "#7084B4"
        },
        "--dsw-alias-brand-primary": {
          "light": "#EAC05E",
          "dark": "#EBC162"
        },
        "--dsw-alias-brand-text": {
          "light": "#F6D686",
          "dark": "#F6D88C"
        },
        "--dsw-alias-button-primary-fill": {
          "light": "#E2B44E",
          "dark": "#1E4296"
        },
        "--dsw-alias-button-primary-hover": {
          "light": "#F0C666",
          "dark": "#2A54B5"
        },
        "--dsw-alias-state-business-primary": {
          "light": "#EAC05E",
          "dark": "#EBC162"
        },
        "--dsw-alias-state-business-tertiary": {
          "light": "rgba(234, 192, 94, 0.22)",
          "dark": "rgba(235, 193, 98, 0.20)"
        },
        "--dsw-alias-state-done-primary": {
          "light": "#82B4FF",
          "dark": "#6D9EF0"
        },
        "--dsw-alias-state-success-primary": {
          "light": "#6CD0D8",
          "dark": "#62C8D8"
        },
        "--dsw-alias-state-success-tertiary": {
          "light": "rgba(108, 208, 216, 0.18)",
          "dark": "rgba(98, 200, 216, 0.18)"
        },
        "--dsw-alias-scrollbar-bg-l1": {
          "light": "rgba(234, 192, 94, 0.30)",
          "dark": "rgba(235, 193, 98, 0.26)"
        },
        "--dsw-alias-scrollbar-hover-l1": {
          "light": "rgba(244, 206, 110, 0.58)",
          "dark": "rgba(235, 193, 98, 0.48)"
        },
        "--dsw-specific-input-major": {
          "light": "rgba(16, 36, 88, 0.78)",
          "dark": "rgba(15, 30, 68, 0.88)"
        },
        "--dsw-specific-selector": {
          "light": "rgba(21, 46, 108, 0.80)",
          "dark": "rgba(20, 38, 86, 0.86)"
        },
        "--dsw-alias-interactive-bg-hover": {
          "light": "rgba(238, 196, 98, 0.16)",
          "dark": "rgba(235, 193, 98, 0.16)"
        },
        "--dsw-alias-interactive-bg-hover-solid": {
          "light": "#142C66",
          "dark": "#0F1E46"
        },
        "--dsw-alias-button-info-fill": {
          "light": "#E2B44E",
          "dark": "#1E4296"
        },
        "--dsw-alias-button-info-hover": {
          "light": "#F0C666",
          "dark": "#2A54B5"
        },
        "--dsw-focus-ring-color": {
          "light": "rgba(244, 206, 110, 0.90)",
          "dark": "rgba(235, 193, 98, 0.72)"
        },
        "--dsw-alias-button-elevated-fill": {
          "light": "#34446C",
          "dark": "#2E3549"
        },
        "--dsw-alias-button-floating-fill": {
          "light": "#34446C",
          "dark": "#2E3549"
        },
        "--dsw-alias-button-floating-hover": {
          "light": "#585D69",
          "dark": "#54514E"
        },
        "--dsw-alias-border-l3": {
          "light": "rgba(226, 184, 88, 0.54)",
          "dark": "rgba(235, 193, 98, 0.36)"
        },
        "--dsw-specific-bubble": {
          "light": "#314A6B",
          "dark": "#142754"
        },
        "--dsw-specific-bubble-highlight": {
          "light": "#3A567C",
          "dark": "#1D3670"
        },
        "--dsw-alias-markdown-code-block": {
          "light": "#102455",
          "dark": "#08112B"
        },
        "--dsw-alias-markdown-code-block-banner": {
          "light": "#12285E",
          "dark": "#0F1D43"
        },
        "--dsw-alias-markdown-inline-code": {
          "light": "#333D57",
          "dark": "#313645"
        },
        "--dsw-alias-markdown-code-segment-selected": {
          "light": "#1C3D8C",
          "dark": "#152A5E"
        },
        "--dsw-alias-markdown-code-segment-unselected": {
          "light": "#0F2250",
          "dark": "#060D21"
        },
        "--dsw-alias-turn-trigger-bg": {
          "light": "#12285E",
          "dark": "#0F1D43"
        },
        "--dsw-alias-markdown-citation": {
          "light": "#333D57",
          "dark": "#313645"
        },
        "--dsw-alias-markdown-tag": {
          "light": "#333D57",
          "dark": "#313645"
        },
        "--dsw-alias-link": {
          "light": "#F4D078",
          "dark": "#E6C26E"
        },
        "--dsw-alias-label-deep-diving": {
          "light": "#EFCF85",
          "dark": "#F0D088"
        },
        "--dsw-alias-label-deep-diving-shimmer": {
          "light": "#F9EDD2",
          "dark": "#F9EED3"
        },
        "--dsw-alias-label-shimmer": {
          "light": "rgba(243, 220, 166, 0.46)",
          "dark": "rgba(244, 221, 169, 0.46)"
        }
      },
      "sceneVars": {
        "light": {
          "--wave-box-base": "rgba(34, 77, 178, 0.56)",
          "--wave-glow": "rgba(234, 192, 94, 0.38)",
          "--fx-fan-pleat-a": "rgba(42, 92, 204, 0.62)",
          "--fx-fan-pleat-b": "rgba(16, 40, 102, 0.84)",
          "--fx-fan-rib": "rgba(244, 206, 110, 0.96)",
          "--fx-fan-glow": "rgba(250, 216, 126, 0.48)",
          "--scene-sky-grad": "linear-gradient(164deg, #0D1C42 0%, #152D66 52%, #1E408C 100%)",
          "--scene-mesh-a": "rgba(68, 122, 224, 0.34)",
          "--scene-mesh-b": "rgba(228, 184, 96, 0.19)",
          "--scene-mesh-c": "rgba(42, 86, 178, 0.32)",
          "--scene-ink-strong": "rgba(168, 202, 255, 0.34)",
          "--scene-ink-soft": "rgba(138, 178, 248, 0.20)",
          "--scene-ink-faint": "rgba(138, 178, 248, 0.09)",
          "--scene-accent-line": "rgba(244, 206, 110, 0.68)",
          "--scene-fill-glass": "rgba(46, 98, 212, 0.16)",
          "--scene-grid-color": "rgba(234, 192, 94, 0.08)",
          "--scene-center-veil": "rgba(11, 24, 58, 0.34)",
          "--scene-grain-opacity": "0.044",
          "--scene-sparkle-a": "#b8cbf4",
          "--scene-sparkle-b": "#f4cf7a",
          "--scene-stars-opacity": "0",
          "--art-layer-far": "rgba(116, 142, 198, 0.38)",
          "--art-layer-mid": "rgba(64, 96, 166, 0.44)",
          "--art-layer-near": "rgba(28, 60, 132, 0.48)",
          "--art-layer-front": "rgba(18, 42, 98, 0.54)",
          "--art-rim": "rgba(212, 160, 68, 0.92)",
          "--art-glow": "rgba(246, 206, 118, 0.76)",
          "--art-sand": "rgba(222, 228, 242, 0.76)",
          "--dsh-ag-glass-card": "rgba(16, 36, 88, 0.78)",
          "--dsh-ag-bubble-border": "rgba(205, 220, 238, 0.30)",
          "--dsh-ag-reasoning-accent": "#EAC05E",
          "--dsh-ag-reasoning-bg": "rgba(234, 192, 94, 0.07)",
          "--dsh-ag-running-pill-bg": "rgba(234, 192, 94, 0.14)",
          "--dsh-ag-running-pill-border": "rgba(234, 192, 94, 0.30)",
          "--dsh-ag-link-hover-bg": "rgba(244, 208, 120, 0.15)",
          "--dsh-ag-agent-bubble-bg": "linear-gradient(155deg, rgba(20, 48, 120, 0.86) 0%, rgba(13, 34, 88, 0.90) 100%)",
          "--dsh-ag-agent-bubble-border": "rgba(226, 184, 88, 0.62)",
          "--dsh-ag-agent-bubble-highlight": "rgba(248, 224, 156, 0.16)",
          "--dsh-ag-agent-bubble-shadow": "rgba(6, 16, 48, 0.34)",
          "--dsh-ag-think-bubble-bg": "rgba(14, 34, 86, 0.68)",
          "--dsh-ag-think-bubble-border": "rgba(234, 192, 94, 0.20)",
          "--dsh-ag-step-bubble-bg": "rgba(17, 40, 100, 0.74)",
          "--dsh-ag-step-bubble-border": "rgba(234, 192, 94, 0.22)"
        },
        "dark": {
          "--wave-box-base": "rgba(22, 49, 114, 0.56)",
          "--wave-glow": "rgba(235, 193, 98, 0.34)",
          "--fx-fan-pleat-a": "rgba(30, 66, 150, 0.56)",
          "--fx-fan-pleat-b": "rgba(12, 26, 62, 0.82)",
          "--fx-fan-rib": "rgba(238, 196, 102, 0.92)",
          "--fx-fan-glow": "rgba(246, 206, 114, 0.44)",
          "--scene-sky-grad": "linear-gradient(168deg, #040917 0%, #091430 54%, #10204C 100%)",
          "--scene-mesh-a": "rgba(30, 66, 150, 0.32)",
          "--scene-mesh-b": "rgba(235, 193, 98, 0.22)",
          "--scene-mesh-c": "rgba(22, 49, 114, 0.26)",
          "--scene-ink-strong": "rgba(138, 180, 246, 0.32)",
          "--scene-ink-soft": "rgba(109, 158, 240, 0.18)",
          "--scene-ink-faint": "rgba(109, 158, 240, 0.08)",
          "--scene-accent-line": "rgba(244, 204, 110, 0.58)",
          "--scene-fill-glass": "rgba(42, 84, 168, 0.12)",
          "--scene-grid-color": "rgba(235, 193, 98, 0.07)",
          "--scene-center-veil": "rgba(6, 13, 33, 0.42)",
          "--scene-grain-opacity": "0.036",
          "--scene-sparkle-a": "#a8c8fa",
          "--scene-sparkle-b": "#f6d488",
          "--scene-stars-opacity": "0.76",
          "--art-layer-far": "rgba(18, 38, 86, 0.66)",
          "--art-layer-mid": "rgba(28, 60, 128, 0.58)",
          "--art-layer-near": "rgba(46, 86, 170, 0.52)",
          "--art-layer-front": "rgba(10, 22, 54, 0.86)",
          "--art-rim": "rgba(244, 204, 110, 0.88)",
          "--art-glow": "rgba(248, 210, 118, 0.62)",
          "--art-sand": "rgba(26, 48, 96, 0.72)",
          "--dsh-ag-glass-card": "rgba(15, 30, 68, 0.88)",
          "--dsh-ag-bubble-border": "rgba(235, 193, 98, 0.28)",
          "--dsh-ag-reasoning-accent": "#EBC162",
          "--dsh-ag-reasoning-bg": "rgba(235, 193, 98, 0.07)",
          "--dsh-ag-running-pill-bg": "rgba(235, 193, 98, 0.14)",
          "--dsh-ag-running-pill-border": "rgba(235, 193, 98, 0.30)",
          "--dsh-ag-link-hover-bg": "rgba(230, 194, 110, 0.15)",
          "--dsh-ag-agent-bubble-bg": "linear-gradient(155deg, rgba(16, 29, 64, 0.84) 0%, rgba(10, 19, 45, 0.88) 100%)",
          "--dsh-ag-agent-bubble-border": "rgba(235, 193, 98, 0.24)",
          "--dsh-ag-agent-bubble-highlight": "rgba(246, 224, 168, 0.11)",
          "--dsh-ag-agent-bubble-shadow": "rgba(4, 9, 24, 0.38)",
          "--dsh-ag-think-bubble-bg": "rgba(13, 24, 54, 0.62)",
          "--dsh-ag-think-bubble-border": "rgba(235, 193, 98, 0.20)",
          "--dsh-ag-step-bubble-bg": "rgba(15, 28, 62, 0.68)",
          "--dsh-ag-step-bubble-border": "rgba(235, 193, 98, 0.22)"
        },
        "lightPaper": {
          "--wave-box-base": "rgba(49, 74, 107, 0.14)",
          "--wave-glow": "rgba(184, 142, 68, 0.24)",
          "--fx-fan-pleat-a": "rgba(72, 104, 148, 0.16)",
          "--fx-fan-pleat-b": "rgba(38, 70, 122, 0.26)",
          "--fx-fan-rib": "rgba(184, 142, 68, 0.80)",
          "--fx-fan-glow": "rgba(222, 184, 102, 0.36)",
          "--scene-sky-grad": "linear-gradient(164deg, #F5F2E8 0%, #EFECE1 52%, #E8EEF5 100%)",
          "--scene-mesh-a": "rgba(92, 128, 178, 0.18)",
          "--scene-mesh-b": "rgba(208, 172, 104, 0.16)",
          "--scene-mesh-c": "rgba(68, 102, 148, 0.14)",
          "--scene-ink-strong": "rgba(38, 70, 122, 0.30)",
          "--scene-ink-soft": "rgba(49, 74, 107, 0.18)",
          "--scene-ink-faint": "rgba(49, 74, 107, 0.08)",
          "--scene-accent-line": "rgba(184, 142, 68, 0.56)",
          "--scene-fill-glass": "rgba(49, 74, 107, 0.10)",
          "--scene-grid-color": "rgba(38, 70, 122, 0.06)",
          "--scene-center-veil": "rgba(250, 247, 240, 0.42)",
          "--scene-grain-opacity": "0.026",
          "--scene-sparkle-a": "#b8cbf4",
          "--scene-sparkle-b": "#e8c474",
          "--scene-stars-opacity": "0",
          "--art-layer-far": "rgba(116, 142, 198, 0.38)",
          "--art-layer-mid": "rgba(64, 96, 166, 0.44)",
          "--art-layer-near": "rgba(28, 60, 132, 0.48)",
          "--art-layer-front": "rgba(18, 42, 98, 0.54)",
          "--art-rim": "rgba(196, 152, 72, 0.88)",
          "--art-glow": "rgba(242, 206, 128, 0.72)",
          "--art-sand": "rgba(244, 241, 232, 0.80)",
          "--dsh-ag-glass-card": "rgba(252, 250, 245, 0.86)",
          "--dsh-ag-bubble-border": "rgba(205, 220, 238, 0.30)",
          "--dsh-ag-reasoning-accent": "#26467A",
          "--dsh-ag-reasoning-bg": "rgba(38, 70, 122, 0.045)",
          "--dsh-ag-running-pill-bg": "rgba(38, 70, 122, 0.08)",
          "--dsh-ag-running-pill-border": "rgba(38, 70, 122, 0.22)",
          "--dsh-ag-link-hover-bg": "rgba(35, 75, 130, 0.09)",
          "--dsh-ag-agent-bubble-bg": "linear-gradient(155deg, rgba(252, 251, 247, 0.88) 0%, rgba(239, 244, 250, 0.86) 100%)",
          "--dsh-ag-agent-bubble-border": "rgba(38, 70, 122, 0.18)",
          "--dsh-ag-agent-bubble-highlight": "rgba(255, 254, 250, 0.82)",
          "--dsh-ag-agent-bubble-shadow": "rgba(22, 43, 82, 0.065)",
          "--dsh-ag-think-bubble-bg": "rgba(247, 245, 239, 0.68)",
          "--dsh-ag-think-bubble-border": "rgba(38, 70, 122, 0.14)",
          "--dsh-ag-step-bubble-bg": "rgba(244, 246, 250, 0.72)",
          "--dsh-ag-step-bubble-border": "rgba(38, 70, 122, 0.16)"
        }
      },
      "art": {
        "vector": {
          "light": "\n        <svg class=\"scenery-art-svg\" viewBox=\"-80 0 1600 900\" preserveAspectRatio=\"xMidYMid slice\">\n          <defs>\n            <filter id=\"qw-vec-wash\" x=\"-25%\" y=\"-25%\" width=\"150%\" height=\"150%\"><feGaussianBlur stdDeviation=\"24\"/></filter>\n            <filter id=\"qw-vec-soft\" x=\"-25%\" y=\"-25%\" width=\"150%\" height=\"150%\"><feGaussianBlur stdDeviation=\"9\"/></filter>\n            <linearGradient id=\"qw-vec-mtWashA\" x1=\"0\" y1=\"0\" x2=\"0\" y2=\"1\">\n              <stop offset=\"0%\" stop-color=\"var(--art-layer-far)\" stop-opacity=\"0.58\"/>\n              <stop offset=\"100%\" stop-color=\"var(--art-layer-far)\" stop-opacity=\"0.06\"/>\n            </linearGradient>\n            <linearGradient id=\"qw-vec-mtWashB\" x1=\"0\" y1=\"0\" x2=\"0\" y2=\"1\">\n              <stop offset=\"0%\" stop-color=\"var(--art-layer-mid)\" stop-opacity=\"0.52\"/>\n              <stop offset=\"100%\" stop-color=\"var(--art-layer-mid)\" stop-opacity=\"0.14\"/>\n            </linearGradient>\n            <linearGradient id=\"qw-vec-lakeWash\" x1=\"0\" y1=\"0\" x2=\"0\" y2=\"1\">\n              <stop offset=\"0%\" stop-color=\"var(--art-layer-near)\" stop-opacity=\"0.28\"/>\n              <stop offset=\"100%\" stop-color=\"var(--art-layer-front)\" stop-opacity=\"0.58\"/>\n            </linearGradient>\n            <linearGradient id=\"qw-vec-silkWash\" x1=\"0\" y1=\"0\" x2=\"1\" y2=\"0\">\n              <stop offset=\"0%\" stop-color=\"var(--art-rim)\" stop-opacity=\"0\"/>\n              <stop offset=\"28%\" stop-color=\"var(--art-sand)\" stop-opacity=\"0.58\"/>\n              <stop offset=\"68%\" stop-color=\"var(--art-rim)\" stop-opacity=\"0.48\"/>\n              <stop offset=\"100%\" stop-color=\"var(--art-rim)\" stop-opacity=\"0\"/>\n            </linearGradient>\n            <radialGradient id=\"qw-vec-lanternGlow\" cx=\"50%\" cy=\"50%\" r=\"50%\">\n              <stop offset=\"0%\" stop-color=\"var(--art-rim)\" stop-opacity=\"0.88\"/>\n              <stop offset=\"55%\" stop-color=\"var(--art-glow)\" stop-opacity=\"0.32\"/>\n              <stop offset=\"100%\" stop-color=\"var(--art-glow)\" stop-opacity=\"0\"/>\n            </radialGradient>\n          </defs>\n\n          <!-- 1. 宣纸水彩青绿/青花烟雨云岚底 -->\n          <ellipse cx=\"320\" cy=\"600\" rx=\"380\" ry=\"110\" fill=\"var(--art-layer-far)\" opacity=\"0.32\" filter=\"url(#qw-vec-wash)\"/>\n          <ellipse cx=\"1140\" cy=\"560\" rx=\"340\" ry=\"120\" fill=\"var(--art-sand)\" opacity=\"0.28\" filter=\"url(#qw-vec-wash)\"/>\n\n          <!-- 2. 四角精雕苏式双线回纹框景 -->\n          <g fill=\"none\" stroke=\"var(--scene-accent-line)\" stroke-width=\"0.95\" opacity=\"0.56\">\n            <path d=\"M36 112 V38 H118 M46 98 V48 H104 M56 84 V58 H90\"/>\n            <path d=\"M1404 112 V38 H1322 M1394 98 V48 H1336 M1384 84 V58 H1350\"/>\n          </g>\n\n          <!-- 3. 左侧苏州园林景墙：精雕月洞门 + 海棠花窗棂 + 垂悬鎏金六角宫灯 + 几枝墨竹 -->\n          <g stroke=\"var(--scene-ink-strong)\" fill=\"none\">\n            <!-- 园林月洞门双环与细冰裂纹花窗 -->\n            <g transform=\"translate(154, 494)\">\n              <circle r=\"134\" stroke=\"var(--scene-ink-soft)\" stroke-width=\"0.9\" stroke-dasharray=\"6 5\"/>\n              <circle r=\"118\" fill=\"var(--art-sand)\" fill-opacity=\"0.16\" stroke=\"var(--scene-ink-strong)\" stroke-width=\"1.15\"/>\n              <circle r=\"106\" stroke=\"var(--scene-accent-line)\" stroke-width=\"0.8\" opacity=\"0.65\"/>\n              <!-- 局部雅致冰裂纹/万字窗棂线稿（仅左半圆，保留通透留白） -->\n              <g stroke=\"var(--scene-ink-soft)\" stroke-width=\"0.72\" opacity=\"0.62\">\n                <path d=\"M-104 -18 L-68 -36 L-44 -78 M-96 34 L-62 12 L-68 -36 M-76 74 L-48 44 L-62 12\"/>\n                <path d=\"M-62 12 L-24 26 M-68 -36 L-36 -28\"/>\n              </g>\n              <!-- 洞门畔数竿清雅细线翠竹 -->\n              <g stroke=\"var(--scene-ink-strong)\" stroke-linecap=\"round\" opacity=\"0.68\">\n                <path d=\"M-92 108 Q-84 36 -74 -58\" stroke-width=\"1.2\"/>\n                <path d=\"M-76 106 Q-64 46 -48 -24\" stroke-width=\"0.95\"/>\n                <path d=\"M-76 -16 Q-58 -26 -42 -18 Q-58 -12 -76 -16 Z\" fill=\"var(--art-layer-mid)\" fill-opacity=\"0.48\" stroke-width=\"0.7\"/>\n                <path d=\"M-78 -36 Q-98 -48 -112 -38 Q-96 -30 -78 -36 Z\" fill=\"var(--art-layer-mid)\" fill-opacity=\"0.42\" stroke-width=\"0.7\"/>\n                <path d=\"M-56 16 Q-36 6 -22 14 Q-38 20 -56 16 Z\" fill=\"var(--art-layer-mid)\" fill-opacity=\"0.42\" stroke-width=\"0.7\"/>\n              </g>\n            </g>\n\n            <!-- 左上轩窗悬垂精雕六角鎏金宫灯（微风轻摆 + 暖光灯芯） -->\n            <g transform=\"translate(232, 36)\">\n              <g class=\"art-lantern-sway\">\n                <line x1=\"0\" y1=\"0\" x2=\"0\" y2=\"112\" stroke=\"var(--scene-accent-line)\" stroke-width=\"1.15\"/>\n                <circle cx=\"0\" cy=\"144\" r=\"36\" fill=\"url(#qw-vec-lanternGlow)\" stroke=\"none\" filter=\"url(#qw-vec-soft)\" class=\"art-ray-breathe\"/>\n                <!-- 宫灯翘角檐顶 -->\n                <path d=\"M-24 122 Q0 110 24 122 L18 128 H-18 Z\" fill=\"var(--art-layer-near)\" fill-opacity=\"0.52\" stroke-width=\"1\"/>\n                <!-- 宫灯六角纱面与木格 -->\n                <path d=\"M-18 128 H18 L22 158 L16 168 H-16 L-22 158 Z\" fill=\"var(--art-sand)\" fill-opacity=\"0.46\" stroke=\"var(--scene-accent-line)\" stroke-width=\"1.1\"/>\n                <path d=\"M-8 128 L-10 168 M8 128 L10 168 M-20 144 H20\" stroke=\"var(--scene-accent-line)\" stroke-width=\"0.75\" opacity=\"0.78\"/>\n                <circle cx=\"0\" cy=\"146\" r=\"6\" fill=\"var(--art-rim)\" stroke=\"none\" opacity=\"0.82\"/>\n                <!-- 宫灯底托与丝穗流苏 -->\n                <path d=\"M-16 168 H16 L10 174 H-10 Z\" fill=\"var(--art-layer-near)\" fill-opacity=\"0.5\" stroke-width=\"0.9\"/>\n                <line x1=\"0\" y1=\"174\" x2=\"0\" y2=\"210\" stroke=\"var(--scene-accent-line)\" stroke-width=\"1.2\" stroke-linecap=\"round\"/>\n                <line x1=\"-4\" y1=\"184\" x2=\"-7\" y2=\"206\" stroke=\"var(--scene-accent-line)\" stroke-width=\"0.75\" opacity=\"0.72\"/>\n                <line x1=\"4\" y1=\"184\" x2=\"7\" y2=\"206\" stroke=\"var(--scene-accent-line)\" stroke-width=\"0.75\" opacity=\"0.72\"/>\n              </g>\n            </g>\n          </g>\n\n          <!-- 4. 右上灵魂器物：工笔青花瓷鎏金半开折扇（镂空扇骨 + 缠枝青花云纹 + 玉佩流苏） -->\n          <g transform=\"translate(1214, 192) rotate(-16)\">\n            <circle cx=\"0\" cy=\"-16\" r=\"158\" fill=\"none\" stroke=\"var(--scene-ink-faint)\" stroke-width=\"0.85\"/>\n            <circle cx=\"0\" cy=\"-16\" r=\"144\" fill=\"none\" stroke=\"var(--scene-ink-soft)\" stroke-width=\"0.8\" stroke-dasharray=\"3 6\"/>\n            <!-- 扇面宣纸水彩底 -->\n            <path d=\"M-134 -78 A155 155 0 0 1 134 -78 L48 16 A54 54 0 0 1 -48 16 Z\" fill=\"var(--art-sand)\" fill-opacity=\"0.46\" stroke=\"var(--scene-ink-strong)\" stroke-width=\"1.2\" stroke-linejoin=\"round\"/>\n            <!-- 扇面青花釉彩柔晕 -->\n            <path d=\"M-112 -64 A130 130 0 0 1 112 -64 L78 -24 A88 88 0 0 0 -78 -24 Z\" fill=\"var(--art-layer-mid)\" fill-opacity=\"0.28\"/>\n            <!-- 扇面鎏金边线与工笔青花缠枝祥云细纹 -->\n            <path d=\"M-118 -68 A136 136 0 0 1 118 -68\" fill=\"none\" stroke=\"var(--scene-accent-line)\" stroke-width=\"1.25\"/>\n            <path d=\"M-92 -52 A106 106 0 0 1 92 -52\" fill=\"none\" stroke=\"var(--scene-ink-soft)\" stroke-width=\"0.85\" stroke-dasharray=\"4 4\"/>\n            <path d=\"M-64 -92 Q-46 -112 -28 -96 Q-14 -84 4 -100 Q22 -116 44 -98 Q62 -86 78 -98\" fill=\"none\" stroke=\"var(--scene-ink-strong)\" stroke-width=\"0.95\" opacity=\"0.62\"/>\n            <!-- 11 根精致放射鎏金扇骨 -->\n            <g stroke=\"var(--scene-accent-line)\" stroke-width=\"0.9\" opacity=\"0.78\">\n              <line x1=\"0\" y1=\"20\" x2=\"0\" y2=\"-150\"/>\n              <line x1=\"-5\" y1=\"19\" x2=\"-30\" y2=\"-147\"/><line x1=\"5\" y1=\"19\" x2=\"30\" y2=\"-147\"/>\n              <line x1=\"-11\" y1=\"18\" x2=\"-60\" y2=\"-138\"/><line x1=\"11\" y1=\"18\" x2=\"60\" y2=\"-138\"/>\n              <line x1=\"-17\" y1=\"16\" x2=\"-88\" y2=\"-122\"/><line x1=\"17\" y1=\"16\" x2=\"88\" y2=\"-122\"/>\n              <line x1=\"-24\" y1=\"14\" x2=\"-112\" y2=\"-102\"/><line x1=\"24\" y1=\"14\" x2=\"112\" y2=\"-102\"/>\n            </g>\n            <!-- 扇钉青花玉佩与飘逸流苏 -->\n            <polygon points=\"0,20 7,28 0,36 -7,28\" fill=\"var(--art-rim)\" fill-opacity=\"0.72\" stroke=\"var(--scene-accent-line)\" stroke-width=\"1\"/>\n            <path d=\"M0 36 Q4 62 10 88 M-3 42 Q-2 64 2 82 M3 42 Q7 62 14 82\" fill=\"none\" stroke=\"var(--scene-accent-line)\" stroke-width=\"1\" stroke-linecap=\"round\" opacity=\"0.75\"/>\n          </g>\n\n          <!-- 5. 宋代青绿/青花水墨四层叠嶂远山 + 缥缈云岚 -->\n          <g>\n            <path d=\"M-160 608 C140 520, 310 598, 510 546 C690 500, 860 612, 1060 558 C1220 514, 1340 554, 1600 596 L1600 920 L-160 920 Z\" fill=\"url(#qw-vec-mtWashA)\"/>\n            <path d=\"M-160 608 C140 520, 310 598, 510 546 C690 500, 860 612, 1060 558 C1220 514, 1340 554, 1600 596\" fill=\"none\" stroke=\"var(--scene-ink-soft)\" stroke-width=\"0.95\"/>\n            <!-- 山脊水墨皴法细线 -->\n            <path d=\"M110 554 C146 568, 178 586, 206 602 M664 532 C704 548, 738 570, 768 594 M1174 538 C1210 554, 1244 576, 1270 596\" fill=\"none\" stroke=\"var(--scene-ink-faint)\" stroke-width=\"0.85\"/>\n            <!-- 中景青黛峰峦 -->\n            <path d=\"M-160 672 C190 606, 390 684, 630 638 C850 596, 1060 676, 1600 628 L1600 920 L-160 920 Z\" fill=\"url(#qw-vec-mtWashB)\"/>\n            <path d=\"M-160 672 C190 606, 390 684, 630 638 C850 596, 1060 676, 1600 628\" fill=\"none\" stroke=\"var(--art-rim)\" stroke-width=\"1.15\" opacity=\"0.72\"/>\n          </g>\n\n          <!-- 6. 飘逸国风丝绸飘带（柔和透明渐变 + 鎏金细边双轨） -->\n          <g class=\"art-silk-drift\">\n            <path d=\"M-160 688 C220 632, 460 726, 760 666 C1020 614, 1240 694, 1600 648 L1600 674 C1240 718, 1020 642, 760 692 C460 752, 220 658, -160 712 Z\" fill=\"url(#qw-vec-silkWash)\" opacity=\"0.62\"/>\n            <path d=\"M-160 688 C220 632, 460 726, 760 666 C1020 614, 1240 694, 1600 648\" fill=\"none\" stroke=\"var(--scene-accent-line)\" stroke-width=\"1.05\" opacity=\"0.68\"/>\n            <path d=\"M-160 712 C220 658, 460 752, 760 692 C1020 642, 1240 718, 1600 674\" fill=\"none\" stroke=\"var(--art-rim)\" stroke-width=\"0.85\" stroke-dasharray=\"8 6\" opacity=\"0.58\"/>\n          </g>\n\n          <!-- 7. 右下苏州园林建筑：精雕飞檐亭阁 + 江南单孔拱桥 + 左下青花瓷梅瓶细线 -->\n          <g stroke=\"var(--scene-ink-strong)\" stroke-linejoin=\"round\">\n            <!-- 左下雅致青花瓷梅瓶（精雕青花缠枝莲与蕉叶纹细线） -->\n            <g transform=\"translate(118, 704)\">\n              <path d=\"M-16 -64 H16 L11 -46 C36 -32, 42 4, 34 50 L26 88 H-26 L-34 50 C-42 4, -36 -32, -11 -46 Z\" fill=\"var(--art-sand)\" fill-opacity=\"0.38\" stroke-width=\"1.15\"/>\n              <path d=\"M-28 -18 Q0 -6 28 -18 M-34 8 Q0 22 34 8 M-31 36 Q0 48 31 36\" fill=\"none\" stroke=\"var(--scene-accent-line)\" stroke-width=\"0.95\"/>\n              <circle cx=\"0\" cy=\"-2\" r=\"10\" fill=\"none\" stroke=\"var(--scene-ink-strong)\" stroke-width=\"0.85\" stroke-dasharray=\"2 2\"/>\n              <circle cx=\"0\" cy=\"-2\" r=\"4.5\" fill=\"var(--art-layer-mid)\" fill-opacity=\"0.55\" stroke-width=\"0.7\"/>\n              <path d=\"M-22 62 L-14 48 L-6 62 L2 48 L10 62 L18 48 L24 62\" fill=\"none\" stroke=\"var(--scene-ink-soft)\" stroke-width=\"0.75\"/>\n            </g>\n\n            <!-- 右下苏州园林飞檐翘角水榭亭阁 -->\n            <g>\n              <!-- 双层精雕翘角飞檐 -->\n              <path d=\"M1196 626 Q1272 602 1334 548 Q1384 598 1468 622 L1462 634 H1210 Z\" fill=\"var(--art-layer-near)\" fill-opacity=\"0.44\" stroke-width=\"1.15\"/>\n              <path d=\"M1226 588 Q1286 570 1334 528 Q1378 568 1442 586\" fill=\"none\" stroke=\"var(--scene-accent-line)\" stroke-width=\"1\"/>\n              <!-- 屋脊宝顶与细腻瓦楞线 -->\n              <line x1=\"1334\" y1=\"514\" x2=\"1334\" y2=\"548\" stroke=\"var(--scene-accent-line)\" stroke-width=\"1.2\"/>\n              <circle cx=\"1334\" cy=\"512\" r=\"3\" fill=\"var(--art-rim)\" stroke=\"var(--scene-accent-line)\" stroke-width=\"0.9\"/>\n              <path d=\"M1256 634 V776 M1264 634 V776 M1396 634 V776 M1404 634 V776\" stroke-width=\"1\"/>\n              <!-- 亭阁美人靠雕花栏杆 -->\n              <path d=\"M1264 716 H1396 M1264 736 H1396\" stroke=\"var(--scene-accent-line)\" stroke-width=\"0.9\"/>\n              <path d=\"M1292 716 V736 M1320 716 V736 M1348 716 V736 M1376 716 V736\" stroke=\"var(--scene-ink-soft)\" stroke-width=\"0.75\"/>\n            </g>\n\n            <!-- 江南精雕单孔石拱桥（拱石细线 + 雕花望柱） -->\n            <g>\n              <path d=\"M842 778 C918 716, 1020 694, 1112 708 C1188 720, 1252 750, 1304 778 L1304 798 H1198 A86 86 0 0 0 1026 798 H842 Z\" fill=\"var(--art-layer-mid)\" fill-opacity=\"0.46\" stroke-width=\"1.15\"/>\n              <path d=\"M856 756 C930 700, 1028 680, 1116 694 C1188 706, 1248 734, 1296 760\" fill=\"none\" stroke=\"var(--scene-accent-line)\" stroke-width=\"1.1\"/>\n              <path d=\"M1018 798 A94 94 0 0 1 1206 798\" fill=\"none\" stroke=\"var(--art-rim)\" stroke-width=\"0.95\" stroke-dasharray=\"6 4\" opacity=\"0.75\"/>\n              <!-- 桥栏小望柱 -->\n              <g stroke=\"var(--scene-accent-line)\" stroke-width=\"0.95\" opacity=\"0.75\">\n                <line x1=\"944\" y1=\"704\" x2=\"944\" y2=\"720\"/><line x1=\"1028\" y1=\"686\" x2=\"1028\" y2=\"702\"/>\n                <line x1=\"1114\" y1=\"690\" x2=\"1114\" y2=\"706\"/><line x1=\"1198\" y1=\"712\" x2=\"1198\" y2=\"728\"/>\n              </g>\n            </g>\n          </g>\n\n          <!-- 8. 江南静水水彩湖面 + 桥洞倒影 + 鎏金扩散水波纹 -->\n          <path d=\"M-160 784 Q380 768 780 788 T1600 782 L1600 920 L-160 920 Z\" fill=\"url(#qw-vec-lakeWash)\"/>\n          <path d=\"M-160 784 Q380 768 780 788 T1600 782\" fill=\"none\" stroke=\"var(--art-rim)\" stroke-width=\"1.15\" opacity=\"0.74\"/>\n          <!-- 桥拱半圆水上倒影 -->\n          <path d=\"M1026 798 A86 42 0 0 0 1198 798\" fill=\"none\" stroke=\"var(--scene-accent-line)\" stroke-width=\"0.9\" stroke-dasharray=\"5 5\" opacity=\"0.48\"/>\n          <g fill=\"none\" stroke=\"var(--art-rim)\" stroke-width=\"1.05\">\n            <ellipse class=\"art-ripple-expand\" cx=\"1112\" cy=\"834\" rx=\"68\" ry=\"13\" opacity=\"0.62\"/>\n            <ellipse class=\"art-ripple-expand\" style=\"animation-delay: 2.2s;\" cx=\"1112\" cy=\"834\" rx=\"50\" ry=\"9\" opacity=\"0.46\"/>\n            <ellipse class=\"art-ripple-expand\" style=\"animation-delay: 1.1s;\" cx=\"426\" cy=\"846\" rx=\"58\" ry=\"11\" opacity=\"0.48\"/>\n          </g>\n          <g stroke=\"var(--scene-accent-line)\" stroke-width=\"0.95\" stroke-linecap=\"round\" opacity=\"0.52\">\n            <line x1=\"920\" y1=\"854\" x2=\"1032\" y2=\"854\"/><line x1=\"234\" y1=\"830\" x2=\"322\" y2=\"830\"/><line x1=\"628\" y1=\"862\" x2=\"724\" y2=\"862\"/>\n          </g>\n        </svg>",
          "dark": "\n        <svg class=\"scenery-art-svg\" viewBox=\"-80 0 1600 900\" preserveAspectRatio=\"xMidYMid slice\">\n          <defs>\n            <filter id=\"qw-vec-wash\" x=\"-25%\" y=\"-25%\" width=\"150%\" height=\"150%\"><feGaussianBlur stdDeviation=\"24\"/></filter>\n            <filter id=\"qw-vec-soft\" x=\"-25%\" y=\"-25%\" width=\"150%\" height=\"150%\"><feGaussianBlur stdDeviation=\"9\"/></filter>\n            <linearGradient id=\"qw-vec-mtWashA\" x1=\"0\" y1=\"0\" x2=\"0\" y2=\"1\">\n              <stop offset=\"0%\" stop-color=\"var(--art-layer-far)\" stop-opacity=\"0.58\"/>\n              <stop offset=\"100%\" stop-color=\"var(--art-layer-far)\" stop-opacity=\"0.06\"/>\n            </linearGradient>\n            <linearGradient id=\"qw-vec-mtWashB\" x1=\"0\" y1=\"0\" x2=\"0\" y2=\"1\">\n              <stop offset=\"0%\" stop-color=\"var(--art-layer-mid)\" stop-opacity=\"0.52\"/>\n              <stop offset=\"100%\" stop-color=\"var(--art-layer-mid)\" stop-opacity=\"0.14\"/>\n            </linearGradient>\n            <linearGradient id=\"qw-vec-lakeWash\" x1=\"0\" y1=\"0\" x2=\"0\" y2=\"1\">\n              <stop offset=\"0%\" stop-color=\"var(--art-layer-near)\" stop-opacity=\"0.28\"/>\n              <stop offset=\"100%\" stop-color=\"var(--art-layer-front)\" stop-opacity=\"0.58\"/>\n            </linearGradient>\n            <linearGradient id=\"qw-vec-silkWash\" x1=\"0\" y1=\"0\" x2=\"1\" y2=\"0\">\n              <stop offset=\"0%\" stop-color=\"var(--art-rim)\" stop-opacity=\"0\"/>\n              <stop offset=\"28%\" stop-color=\"var(--art-sand)\" stop-opacity=\"0.58\"/>\n              <stop offset=\"68%\" stop-color=\"var(--art-rim)\" stop-opacity=\"0.48\"/>\n              <stop offset=\"100%\" stop-color=\"var(--art-rim)\" stop-opacity=\"0\"/>\n            </linearGradient>\n            <radialGradient id=\"qw-vec-lanternGlow\" cx=\"50%\" cy=\"50%\" r=\"50%\">\n              <stop offset=\"0%\" stop-color=\"var(--art-rim)\" stop-opacity=\"0.88\"/>\n              <stop offset=\"55%\" stop-color=\"var(--art-glow)\" stop-opacity=\"0.32\"/>\n              <stop offset=\"100%\" stop-color=\"var(--art-glow)\" stop-opacity=\"0\"/>\n            </radialGradient>\n          </defs>\n\n          <!-- 1. 宣纸水彩青绿/青花烟雨云岚底 -->\n          <ellipse cx=\"320\" cy=\"600\" rx=\"380\" ry=\"110\" fill=\"var(--art-layer-far)\" opacity=\"0.32\" filter=\"url(#qw-vec-wash)\"/>\n          <ellipse cx=\"1140\" cy=\"560\" rx=\"340\" ry=\"120\" fill=\"var(--art-sand)\" opacity=\"0.28\" filter=\"url(#qw-vec-wash)\"/>\n\n          <!-- 2. 四角精雕苏式双线回纹框景 -->\n          <g fill=\"none\" stroke=\"var(--scene-accent-line)\" stroke-width=\"0.95\" opacity=\"0.56\">\n            <path d=\"M36 112 V38 H118 M46 98 V48 H104 M56 84 V58 H90\"/>\n            <path d=\"M1404 112 V38 H1322 M1394 98 V48 H1336 M1384 84 V58 H1350\"/>\n          </g>\n\n          <!-- 3. 左侧苏州园林景墙：精雕月洞门 + 海棠花窗棂 + 垂悬鎏金六角宫灯 + 几枝墨竹 -->\n          <g stroke=\"var(--scene-ink-strong)\" fill=\"none\">\n            <!-- 园林月洞门双环与细冰裂纹花窗 -->\n            <g transform=\"translate(154, 494)\">\n              <circle r=\"134\" stroke=\"var(--scene-ink-soft)\" stroke-width=\"0.9\" stroke-dasharray=\"6 5\"/>\n              <circle r=\"118\" fill=\"var(--art-sand)\" fill-opacity=\"0.16\" stroke=\"var(--scene-ink-strong)\" stroke-width=\"1.15\"/>\n              <circle r=\"106\" stroke=\"var(--scene-accent-line)\" stroke-width=\"0.8\" opacity=\"0.65\"/>\n              <!-- 局部雅致冰裂纹/万字窗棂线稿（仅左半圆，保留通透留白） -->\n              <g stroke=\"var(--scene-ink-soft)\" stroke-width=\"0.72\" opacity=\"0.62\">\n                <path d=\"M-104 -18 L-68 -36 L-44 -78 M-96 34 L-62 12 L-68 -36 M-76 74 L-48 44 L-62 12\"/>\n                <path d=\"M-62 12 L-24 26 M-68 -36 L-36 -28\"/>\n              </g>\n              <!-- 洞门畔数竿清雅细线翠竹 -->\n              <g stroke=\"var(--scene-ink-strong)\" stroke-linecap=\"round\" opacity=\"0.68\">\n                <path d=\"M-92 108 Q-84 36 -74 -58\" stroke-width=\"1.2\"/>\n                <path d=\"M-76 106 Q-64 46 -48 -24\" stroke-width=\"0.95\"/>\n                <path d=\"M-76 -16 Q-58 -26 -42 -18 Q-58 -12 -76 -16 Z\" fill=\"var(--art-layer-mid)\" fill-opacity=\"0.48\" stroke-width=\"0.7\"/>\n                <path d=\"M-78 -36 Q-98 -48 -112 -38 Q-96 -30 -78 -36 Z\" fill=\"var(--art-layer-mid)\" fill-opacity=\"0.42\" stroke-width=\"0.7\"/>\n                <path d=\"M-56 16 Q-36 6 -22 14 Q-38 20 -56 16 Z\" fill=\"var(--art-layer-mid)\" fill-opacity=\"0.42\" stroke-width=\"0.7\"/>\n              </g>\n            </g>\n\n            <!-- 左上轩窗悬垂精雕六角鎏金宫灯（微风轻摆 + 暖光灯芯） -->\n            <g transform=\"translate(232, 36)\">\n              <g class=\"art-lantern-sway\">\n                <line x1=\"0\" y1=\"0\" x2=\"0\" y2=\"112\" stroke=\"var(--scene-accent-line)\" stroke-width=\"1.15\"/>\n                <circle cx=\"0\" cy=\"144\" r=\"36\" fill=\"url(#qw-vec-lanternGlow)\" stroke=\"none\" filter=\"url(#qw-vec-soft)\" class=\"art-ray-breathe\"/>\n                <!-- 宫灯翘角檐顶 -->\n                <path d=\"M-24 122 Q0 110 24 122 L18 128 H-18 Z\" fill=\"var(--art-layer-near)\" fill-opacity=\"0.52\" stroke-width=\"1\"/>\n                <!-- 宫灯六角纱面与木格 -->\n                <path d=\"M-18 128 H18 L22 158 L16 168 H-16 L-22 158 Z\" fill=\"var(--art-sand)\" fill-opacity=\"0.46\" stroke=\"var(--scene-accent-line)\" stroke-width=\"1.1\"/>\n                <path d=\"M-8 128 L-10 168 M8 128 L10 168 M-20 144 H20\" stroke=\"var(--scene-accent-line)\" stroke-width=\"0.75\" opacity=\"0.78\"/>\n                <circle cx=\"0\" cy=\"146\" r=\"6\" fill=\"var(--art-rim)\" stroke=\"none\" opacity=\"0.82\"/>\n                <!-- 宫灯底托与丝穗流苏 -->\n                <path d=\"M-16 168 H16 L10 174 H-10 Z\" fill=\"var(--art-layer-near)\" fill-opacity=\"0.5\" stroke-width=\"0.9\"/>\n                <line x1=\"0\" y1=\"174\" x2=\"0\" y2=\"210\" stroke=\"var(--scene-accent-line)\" stroke-width=\"1.2\" stroke-linecap=\"round\"/>\n                <line x1=\"-4\" y1=\"184\" x2=\"-7\" y2=\"206\" stroke=\"var(--scene-accent-line)\" stroke-width=\"0.75\" opacity=\"0.72\"/>\n                <line x1=\"4\" y1=\"184\" x2=\"7\" y2=\"206\" stroke=\"var(--scene-accent-line)\" stroke-width=\"0.75\" opacity=\"0.72\"/>\n              </g>\n            </g>\n          </g>\n\n          <!-- 4. 右上灵魂器物：工笔青花瓷鎏金半开折扇（镂空扇骨 + 缠枝青花云纹 + 玉佩流苏） -->\n          <g transform=\"translate(1214, 192) rotate(-16)\">\n            <circle cx=\"0\" cy=\"-16\" r=\"158\" fill=\"none\" stroke=\"var(--scene-ink-faint)\" stroke-width=\"0.85\"/>\n            <circle cx=\"0\" cy=\"-16\" r=\"144\" fill=\"none\" stroke=\"var(--scene-ink-soft)\" stroke-width=\"0.8\" stroke-dasharray=\"3 6\"/>\n            <!-- 扇面宣纸水彩底 -->\n            <path d=\"M-134 -78 A155 155 0 0 1 134 -78 L48 16 A54 54 0 0 1 -48 16 Z\" fill=\"var(--art-sand)\" fill-opacity=\"0.46\" stroke=\"var(--scene-ink-strong)\" stroke-width=\"1.2\" stroke-linejoin=\"round\"/>\n            <!-- 扇面青花釉彩柔晕 -->\n            <path d=\"M-112 -64 A130 130 0 0 1 112 -64 L78 -24 A88 88 0 0 0 -78 -24 Z\" fill=\"var(--art-layer-mid)\" fill-opacity=\"0.28\"/>\n            <!-- 扇面鎏金边线与工笔青花缠枝祥云细纹 -->\n            <path d=\"M-118 -68 A136 136 0 0 1 118 -68\" fill=\"none\" stroke=\"var(--scene-accent-line)\" stroke-width=\"1.25\"/>\n            <path d=\"M-92 -52 A106 106 0 0 1 92 -52\" fill=\"none\" stroke=\"var(--scene-ink-soft)\" stroke-width=\"0.85\" stroke-dasharray=\"4 4\"/>\n            <path d=\"M-64 -92 Q-46 -112 -28 -96 Q-14 -84 4 -100 Q22 -116 44 -98 Q62 -86 78 -98\" fill=\"none\" stroke=\"var(--scene-ink-strong)\" stroke-width=\"0.95\" opacity=\"0.62\"/>\n            <!-- 11 根精致放射鎏金扇骨 -->\n            <g stroke=\"var(--scene-accent-line)\" stroke-width=\"0.9\" opacity=\"0.78\">\n              <line x1=\"0\" y1=\"20\" x2=\"0\" y2=\"-150\"/>\n              <line x1=\"-5\" y1=\"19\" x2=\"-30\" y2=\"-147\"/><line x1=\"5\" y1=\"19\" x2=\"30\" y2=\"-147\"/>\n              <line x1=\"-11\" y1=\"18\" x2=\"-60\" y2=\"-138\"/><line x1=\"11\" y1=\"18\" x2=\"60\" y2=\"-138\"/>\n              <line x1=\"-17\" y1=\"16\" x2=\"-88\" y2=\"-122\"/><line x1=\"17\" y1=\"16\" x2=\"88\" y2=\"-122\"/>\n              <line x1=\"-24\" y1=\"14\" x2=\"-112\" y2=\"-102\"/><line x1=\"24\" y1=\"14\" x2=\"112\" y2=\"-102\"/>\n            </g>\n            <!-- 扇钉青花玉佩与飘逸流苏 -->\n            <polygon points=\"0,20 7,28 0,36 -7,28\" fill=\"var(--art-rim)\" fill-opacity=\"0.72\" stroke=\"var(--scene-accent-line)\" stroke-width=\"1\"/>\n            <path d=\"M0 36 Q4 62 10 88 M-3 42 Q-2 64 2 82 M3 42 Q7 62 14 82\" fill=\"none\" stroke=\"var(--scene-accent-line)\" stroke-width=\"1\" stroke-linecap=\"round\" opacity=\"0.75\"/>\n          </g>\n\n          <!-- 5. 宋代青绿/青花水墨四层叠嶂远山 + 缥缈云岚 -->\n          <g>\n            <path d=\"M-160 608 C140 520, 310 598, 510 546 C690 500, 860 612, 1060 558 C1220 514, 1340 554, 1600 596 L1600 920 L-160 920 Z\" fill=\"url(#qw-vec-mtWashA)\"/>\n            <path d=\"M-160 608 C140 520, 310 598, 510 546 C690 500, 860 612, 1060 558 C1220 514, 1340 554, 1600 596\" fill=\"none\" stroke=\"var(--scene-ink-soft)\" stroke-width=\"0.95\"/>\n            <!-- 山脊水墨皴法细线 -->\n            <path d=\"M110 554 C146 568, 178 586, 206 602 M664 532 C704 548, 738 570, 768 594 M1174 538 C1210 554, 1244 576, 1270 596\" fill=\"none\" stroke=\"var(--scene-ink-faint)\" stroke-width=\"0.85\"/>\n            <!-- 中景青黛峰峦 -->\n            <path d=\"M-160 672 C190 606, 390 684, 630 638 C850 596, 1060 676, 1600 628 L1600 920 L-160 920 Z\" fill=\"url(#qw-vec-mtWashB)\"/>\n            <path d=\"M-160 672 C190 606, 390 684, 630 638 C850 596, 1060 676, 1600 628\" fill=\"none\" stroke=\"var(--art-rim)\" stroke-width=\"1.15\" opacity=\"0.72\"/>\n          </g>\n\n          <!-- 6. 飘逸国风丝绸飘带（柔和透明渐变 + 鎏金细边双轨） -->\n          <g class=\"art-silk-drift\">\n            <path d=\"M-160 688 C220 632, 460 726, 760 666 C1020 614, 1240 694, 1600 648 L1600 674 C1240 718, 1020 642, 760 692 C460 752, 220 658, -160 712 Z\" fill=\"url(#qw-vec-silkWash)\" opacity=\"0.62\"/>\n            <path d=\"M-160 688 C220 632, 460 726, 760 666 C1020 614, 1240 694, 1600 648\" fill=\"none\" stroke=\"var(--scene-accent-line)\" stroke-width=\"1.05\" opacity=\"0.68\"/>\n            <path d=\"M-160 712 C220 658, 460 752, 760 692 C1020 642, 1240 718, 1600 674\" fill=\"none\" stroke=\"var(--art-rim)\" stroke-width=\"0.85\" stroke-dasharray=\"8 6\" opacity=\"0.58\"/>\n          </g>\n\n          <!-- 7. 右下苏州园林建筑：精雕飞檐亭阁 + 江南单孔拱桥 + 左下青花瓷梅瓶细线 -->\n          <g stroke=\"var(--scene-ink-strong)\" stroke-linejoin=\"round\">\n            <!-- 左下雅致青花瓷梅瓶（精雕青花缠枝莲与蕉叶纹细线） -->\n            <g transform=\"translate(118, 704)\">\n              <path d=\"M-16 -64 H16 L11 -46 C36 -32, 42 4, 34 50 L26 88 H-26 L-34 50 C-42 4, -36 -32, -11 -46 Z\" fill=\"var(--art-sand)\" fill-opacity=\"0.38\" stroke-width=\"1.15\"/>\n              <path d=\"M-28 -18 Q0 -6 28 -18 M-34 8 Q0 22 34 8 M-31 36 Q0 48 31 36\" fill=\"none\" stroke=\"var(--scene-accent-line)\" stroke-width=\"0.95\"/>\n              <circle cx=\"0\" cy=\"-2\" r=\"10\" fill=\"none\" stroke=\"var(--scene-ink-strong)\" stroke-width=\"0.85\" stroke-dasharray=\"2 2\"/>\n              <circle cx=\"0\" cy=\"-2\" r=\"4.5\" fill=\"var(--art-layer-mid)\" fill-opacity=\"0.55\" stroke-width=\"0.7\"/>\n              <path d=\"M-22 62 L-14 48 L-6 62 L2 48 L10 62 L18 48 L24 62\" fill=\"none\" stroke=\"var(--scene-ink-soft)\" stroke-width=\"0.75\"/>\n            </g>\n\n            <!-- 右下苏州园林飞檐翘角水榭亭阁 -->\n            <g>\n              <!-- 双层精雕翘角飞檐 -->\n              <path d=\"M1196 626 Q1272 602 1334 548 Q1384 598 1468 622 L1462 634 H1210 Z\" fill=\"var(--art-layer-near)\" fill-opacity=\"0.44\" stroke-width=\"1.15\"/>\n              <path d=\"M1226 588 Q1286 570 1334 528 Q1378 568 1442 586\" fill=\"none\" stroke=\"var(--scene-accent-line)\" stroke-width=\"1\"/>\n              <!-- 屋脊宝顶与细腻瓦楞线 -->\n              <line x1=\"1334\" y1=\"514\" x2=\"1334\" y2=\"548\" stroke=\"var(--scene-accent-line)\" stroke-width=\"1.2\"/>\n              <circle cx=\"1334\" cy=\"512\" r=\"3\" fill=\"var(--art-rim)\" stroke=\"var(--scene-accent-line)\" stroke-width=\"0.9\"/>\n              <path d=\"M1256 634 V776 M1264 634 V776 M1396 634 V776 M1404 634 V776\" stroke-width=\"1\"/>\n              <!-- 亭阁美人靠雕花栏杆 -->\n              <path d=\"M1264 716 H1396 M1264 736 H1396\" stroke=\"var(--scene-accent-line)\" stroke-width=\"0.9\"/>\n              <path d=\"M1292 716 V736 M1320 716 V736 M1348 716 V736 M1376 716 V736\" stroke=\"var(--scene-ink-soft)\" stroke-width=\"0.75\"/>\n            </g>\n\n            <!-- 江南精雕单孔石拱桥（拱石细线 + 雕花望柱） -->\n            <g>\n              <path d=\"M842 778 C918 716, 1020 694, 1112 708 C1188 720, 1252 750, 1304 778 L1304 798 H1198 A86 86 0 0 0 1026 798 H842 Z\" fill=\"var(--art-layer-mid)\" fill-opacity=\"0.46\" stroke-width=\"1.15\"/>\n              <path d=\"M856 756 C930 700, 1028 680, 1116 694 C1188 706, 1248 734, 1296 760\" fill=\"none\" stroke=\"var(--scene-accent-line)\" stroke-width=\"1.1\"/>\n              <path d=\"M1018 798 A94 94 0 0 1 1206 798\" fill=\"none\" stroke=\"var(--art-rim)\" stroke-width=\"0.95\" stroke-dasharray=\"6 4\" opacity=\"0.75\"/>\n              <!-- 桥栏小望柱 -->\n              <g stroke=\"var(--scene-accent-line)\" stroke-width=\"0.95\" opacity=\"0.75\">\n                <line x1=\"944\" y1=\"704\" x2=\"944\" y2=\"720\"/><line x1=\"1028\" y1=\"686\" x2=\"1028\" y2=\"702\"/>\n                <line x1=\"1114\" y1=\"690\" x2=\"1114\" y2=\"706\"/><line x1=\"1198\" y1=\"712\" x2=\"1198\" y2=\"728\"/>\n              </g>\n            </g>\n          </g>\n\n          <!-- 8. 江南静水水彩湖面 + 桥洞倒影 + 鎏金扩散水波纹 -->\n          <path d=\"M-160 784 Q380 768 780 788 T1600 782 L1600 920 L-160 920 Z\" fill=\"url(#qw-vec-lakeWash)\"/>\n          <path d=\"M-160 784 Q380 768 780 788 T1600 782\" fill=\"none\" stroke=\"var(--art-rim)\" stroke-width=\"1.15\" opacity=\"0.74\"/>\n          <!-- 桥拱半圆水上倒影 -->\n          <path d=\"M1026 798 A86 42 0 0 0 1198 798\" fill=\"none\" stroke=\"var(--scene-accent-line)\" stroke-width=\"0.9\" stroke-dasharray=\"5 5\" opacity=\"0.48\"/>\n          <g fill=\"none\" stroke=\"var(--art-rim)\" stroke-width=\"1.05\">\n            <ellipse class=\"art-ripple-expand\" cx=\"1112\" cy=\"834\" rx=\"68\" ry=\"13\" opacity=\"0.62\"/>\n            <ellipse class=\"art-ripple-expand\" style=\"animation-delay: 2.2s;\" cx=\"1112\" cy=\"834\" rx=\"50\" ry=\"9\" opacity=\"0.46\"/>\n            <ellipse class=\"art-ripple-expand\" style=\"animation-delay: 1.1s;\" cx=\"426\" cy=\"846\" rx=\"58\" ry=\"11\" opacity=\"0.48\"/>\n          </g>\n          <g stroke=\"var(--scene-accent-line)\" stroke-width=\"0.95\" stroke-linecap=\"round\" opacity=\"0.52\">\n            <line x1=\"920\" y1=\"854\" x2=\"1032\" y2=\"854\"/><line x1=\"234\" y1=\"830\" x2=\"322\" y2=\"830\"/><line x1=\"628\" y1=\"862\" x2=\"724\" y2=\"862\"/>\n          </g>\n        </svg>"
        },
        "anime": {
          "light": "\n        <svg class=\"scenery-ambient-particles\" viewBox=\"0 0 1200 720\" preserveAspectRatio=\"xMidYMid slice\">\n          <defs>\n            <radialGradient id=\"anm-qwen-l-hd-lamp\" cx=\"50%\" cy=\"50%\" r=\"50%\">\n              <stop offset=\"0%\" stop-color=\"#fff8e2\" stop-opacity=\"0.45\"/>\n              <stop offset=\"100%\" stop-color=\"#ffb85c\" stop-opacity=\"0\"/>\n            </radialGradient>\n          </defs>\n          \n            <circle class=\"art-ray-breathe\" cx=\"990\" cy=\"180\" r=\"185\" fill=\"url(#anm-qwen-l-hd-lamp)\"/>\n          \n          <g stroke=\"#ffffff\" fill=\"none\" stroke-linecap=\"round\" opacity=\"0.68\">\n            <path class=\"art-wave-glide\" d=\"M440 608 Q520 600 600 608 T760 608\" stroke-width=\"1.6\"/>\n            <path class=\"art-wave-glide-rev\" d=\"M680 644 Q785 636 890 644 T1060 644\" stroke-width=\"1.5\"/>\n            <ellipse class=\"art-ripple-expand\" cx=\"560\" cy=\"600\" rx=\"26\" ry=\"7\" stroke-width=\"1.2\"/>\n          </g>\n          <g fill=\"#ffffff\" opacity=\"0.82\">\n            <circle class=\"art-dust-rise\" cx=\"285\" cy=\"480\" r=\"1.9\"/>\n            <circle class=\"art-dust-rise\" cx=\"945\" cy=\"470\" r=\"2.1\"/>\n          </g>\n        </svg>",
          "dark": "\n        <svg class=\"scenery-ambient-particles\" viewBox=\"0 0 1200 720\" preserveAspectRatio=\"xMidYMid slice\">\n          <defs>\n            <radialGradient id=\"anm-qwen-d-hd-lamp\" cx=\"50%\" cy=\"50%\" r=\"50%\">\n              <stop offset=\"0%\" stop-color=\"#ffcf74\" stop-opacity=\"0.56\"/>\n              <stop offset=\"100%\" stop-color=\"#ffb85c\" stop-opacity=\"0\"/>\n            </radialGradient>\n          </defs>\n          \n            <circle class=\"art-lantern-sway\" cx=\"122\" cy=\"164\" r=\"95\" fill=\"url(#anm-qwen-d-hd-lamp)\"/>\n            <circle class=\"art-lantern-sway\" cx=\"1126\" cy=\"245\" r=\"92\" fill=\"url(#anm-qwen-d-hd-lamp)\"/>\n            <ellipse class=\"art-ray-breathe\" cx=\"980\" cy=\"585\" rx=\"140\" ry=\"68\" fill=\"url(#anm-qwen-d-hd-lamp)\"/>\n          \n          <g stroke=\"#ffe09c\" fill=\"none\" stroke-linecap=\"round\" opacity=\"0.62\">\n            <path class=\"art-wave-glide\" d=\"M440 608 Q520 600 600 608 T760 608\" stroke-width=\"1.6\"/>\n            <path class=\"art-wave-glide-rev\" d=\"M680 644 Q785 636 890 644 T1060 644\" stroke-width=\"1.5\"/>\n            <ellipse class=\"art-ripple-expand\" cx=\"560\" cy=\"600\" rx=\"26\" ry=\"7\" stroke-width=\"1.2\"/>\n          </g>\n          <g fill=\"#ffe4ae\" opacity=\"0.82\">\n            <circle class=\"art-dust-rise\" cx=\"285\" cy=\"480\" r=\"1.9\"/>\n            <circle class=\"art-dust-rise\" cx=\"945\" cy=\"470\" r=\"2.1\"/>\n          </g>\n        </svg>"
        }
      },
      "fxHtml": "<div class=\"fx-fan-wrap\">\n            <svg class=\"fx-fan-svg\" viewBox=\"0 0 240 44\" preserveAspectRatio=\"none\">\n              <g>\n                <polygon points=\"224,48 0,0 26,0\" fill=\"var(--fx-fan-pleat-a)\"/>\n                <polygon points=\"224,48 26,0 52,0\" fill=\"var(--fx-fan-pleat-b)\"/>\n                <polygon points=\"224,48 52,0 78,0\" fill=\"var(--fx-fan-pleat-a)\"/>\n                <polygon points=\"224,48 78,0 104,0\" fill=\"var(--fx-fan-pleat-b)\"/>\n                <polygon points=\"224,48 104,0 130,0\" fill=\"var(--fx-fan-pleat-a)\"/>\n                <polygon points=\"224,48 130,0 156,0\" fill=\"var(--fx-fan-pleat-b)\"/>\n                <polygon points=\"224,48 156,0 182,0\" fill=\"var(--fx-fan-pleat-a)\"/>\n                <polygon points=\"224,48 182,0 208,0\" fill=\"var(--fx-fan-pleat-b)\"/>\n                <polygon points=\"224,48 208,0 240,0\" fill=\"var(--fx-fan-pleat-a)\"/>\n              </g>\n              <g stroke=\"var(--fx-fan-rib)\" stroke-width=\"0.95\">\n                <line x1=\"224\" y1=\"48\" x2=\"26\" y2=\"0\"/><line x1=\"224\" y1=\"48\" x2=\"52\" y2=\"0\"/>\n                <line x1=\"224\" y1=\"48\" x2=\"78\" y2=\"0\"/><line x1=\"224\" y1=\"48\" x2=\"104\" y2=\"0\"/>\n                <line x1=\"224\" y1=\"48\" x2=\"130\" y2=\"0\"/><line x1=\"224\" y1=\"48\" x2=\"156\" y2=\"0\"/>\n                <line x1=\"224\" y1=\"48\" x2=\"182\" y2=\"0\"/><line x1=\"224\" y1=\"48\" x2=\"208\" y2=\"0\"/>\n              </g>\n              <path d=\"M0 10 Q112 28 240 12\" fill=\"none\" stroke=\"var(--fx-fan-rib)\" stroke-width=\"1.2\" opacity=\"0.78\"/>\n            </svg>\n            <div class=\"fx-fan-sheen\"></div>\n          </div>",
      "tokenOverridesPaper": {
        "--dsw-alias-bg-base": {
          "light": "#F4F1E8",
          "dark": "#060D21"
        },
        "--dsw-specific-sidebar-fill": {
          "light": "#ECE8DC",
          "dark": "#0A1534"
        },
        "--dsw-alias-bg-layer-1": {
          "light": "#F0ECE2",
          "dark": "#0F1E46"
        },
        "--dsw-alias-bg-layer-2": {
          "light": "#FBF9F3",
          "dark": "#0E1C40"
        },
        "--dsw-alias-bg-layer-3": {
          "light": "#FDFBF7",
          "dark": "#152A5E"
        },
        "--dsw-alias-bg-module-platform": {
          "light": "rgba(232, 236, 243, 0.84)",
          "dark": "rgba(20, 38, 86, 0.86)"
        },
        "--dsw-alias-card-fill-hover": {
          "light": "rgba(49, 74, 107, 0.11)",
          "dark": "rgba(235, 193, 98, 0.16)"
        },
        "--dsw-menu-surface-fill": {
          "light": "rgba(252, 250, 246, 0.96)",
          "dark": "rgba(12, 26, 60, 0.96)"
        },
        "--dsw-alias-border-l1": {
          "light": "rgba(29, 53, 94, 0.10)",
          "dark": "rgba(235, 193, 98, 0.16)"
        },
        "--dsw-alias-border-l2": {
          "light": "rgba(29, 53, 94, 0.22)",
          "dark": "rgba(235, 193, 98, 0.36)"
        },
        "--dsw-alias-border-selected": {
          "light": "rgba(184, 142, 68, 0.72)",
          "dark": "rgba(235, 193, 98, 0.72)"
        },
        "--dsw-alias-label-primary": {
          "light": "#162B52",
          "dark": "#F6F5EE"
        },
        "--dsw-alias-label-primary-foreground": {
          "light": "#FAF8F2",
          "dark": "#060D21"
        },
        "--dsw-alias-label-secondary": {
          "light": "#3B5175",
          "dark": "#B4C4E6"
        },
        "--dsw-alias-label-tertiary": {
          "light": "#637899",
          "dark": "#7084B4"
        },
        "--dsw-alias-brand-primary": {
          "light": "#26467A",
          "dark": "#EBC162"
        },
        "--dsw-alias-brand-text": {
          "light": "#1C3866",
          "dark": "#F6D88C"
        },
        "--dsw-alias-button-primary-fill": {
          "light": "#28456E",
          "dark": "#1E4296"
        },
        "--dsw-alias-button-primary-hover": {
          "light": "#1E3658",
          "dark": "#2A54B5"
        },
        "--dsw-alias-state-business-primary": {
          "light": "#26467A",
          "dark": "#EBC162"
        },
        "--dsw-alias-state-business-tertiary": {
          "light": "rgba(38, 70, 122, 0.14)",
          "dark": "rgba(235, 193, 98, 0.20)"
        },
        "--dsw-alias-state-done-primary": {
          "light": "#3B649E",
          "dark": "#6D9EF0"
        },
        "--dsw-alias-state-success-primary": {
          "light": "#237A74",
          "dark": "#62C8D8"
        },
        "--dsw-alias-state-success-tertiary": {
          "light": "rgba(35, 122, 116, 0.14)",
          "dark": "rgba(98, 200, 216, 0.18)"
        },
        "--dsw-alias-scrollbar-bg-l1": {
          "light": "rgba(49, 74, 107, 0.26)",
          "dark": "rgba(235, 193, 98, 0.26)"
        },
        "--dsw-alias-scrollbar-hover-l1": {
          "light": "rgba(49, 74, 107, 0.46)",
          "dark": "rgba(235, 193, 98, 0.48)"
        },
        "--dsw-specific-input-major": {
          "light": "rgba(252, 250, 245, 0.86)",
          "dark": "rgba(15, 30, 68, 0.88)"
        },
        "--dsw-specific-selector": {
          "light": "rgba(232, 236, 243, 0.84)",
          "dark": "rgba(20, 38, 86, 0.86)"
        },
        "--dsw-alias-interactive-bg-hover": {
          "light": "rgba(49, 74, 107, 0.11)",
          "dark": "rgba(235, 193, 98, 0.16)"
        },
        "--dsw-alias-interactive-bg-hover-solid": {
          "light": "#F0ECE2",
          "dark": "#0F1E46"
        },
        "--dsw-alias-button-info-fill": {
          "light": "#28456E",
          "dark": "#1E4296"
        },
        "--dsw-alias-button-info-hover": {
          "light": "#1E3658",
          "dark": "#2A54B5"
        },
        "--dsw-focus-ring-color": {
          "light": "rgba(184, 142, 68, 0.72)",
          "dark": "rgba(235, 193, 98, 0.72)"
        },
        "--dsw-alias-button-elevated-fill": {
          "light": "#FDFCFA",
          "dark": "#2E3549"
        },
        "--dsw-alias-button-floating-fill": {
          "light": "#FDFCFA",
          "dark": "#2E3549"
        },
        "--dsw-alias-button-floating-hover": {
          "light": "#E8EAED",
          "dark": "#54514E"
        },
        "--dsw-alias-border-l3": {
          "light": "rgba(29, 53, 94, 0.22)",
          "dark": "rgba(235, 193, 98, 0.36)"
        },
        "--dsw-specific-bubble": {
          "light": "#314A6B",
          "dark": "#142754"
        },
        "--dsw-specific-bubble-highlight": {
          "light": "#3A567C",
          "dark": "#1D3670"
        },
        "--dsw-alias-markdown-code-block": {
          "light": "#FAF8F4",
          "dark": "#08112B"
        },
        "--dsw-alias-markdown-code-block-banner": {
          "light": "#F4F1E9",
          "dark": "#0F1D43"
        },
        "--dsw-alias-markdown-inline-code": {
          "light": "#E0DFDA",
          "dark": "#313645"
        },
        "--dsw-alias-markdown-code-segment-selected": {
          "light": "#FBF9F3",
          "dark": "#152A5E"
        },
        "--dsw-alias-markdown-code-segment-unselected": {
          "light": "#F0ECE2",
          "dark": "#060D21"
        },
        "--dsw-alias-turn-trigger-bg": {
          "light": "#F4F1E9",
          "dark": "#0F1D43"
        },
        "--dsw-alias-markdown-citation": {
          "light": "#E0DFDA",
          "dark": "#313645"
        },
        "--dsw-alias-markdown-tag": {
          "light": "#E0DFDA",
          "dark": "#313645"
        },
        "--dsw-alias-link": {
          "light": "#234B82",
          "dark": "#E6C26E"
        },
        "--dsw-alias-label-deep-diving": {
          "light": "#234173",
          "dark": "#F0D088"
        },
        "--dsw-alias-label-deep-diving-shimmer": {
          "light": "#ADB9CC",
          "dark": "#F9EED3"
        },
        "--dsw-alias-label-shimmer": {
          "light": "rgba(38, 70, 122, 0.34)",
          "dark": "rgba(244, 221, 169, 0.46)"
        }
      }
    },
    "gemini": {
      "id": "gemini",
      "name": "星穹",
      "shortName": "星穹",
      "pluginId": "dsh-gemini-chan-starlight",
      "badgeGrad": "linear-gradient(135deg, #6b72ec, #c875f5)",
      "lightLabel": "星云猫咖",
      "darkLabel": "双子星海",
      "fxLabel": "幻彩流星雨",
      "iconSvg": "<svg width=\"24\" height=\"24\" viewBox=\"0 0 24 24\" fill=\"none\"><path d=\"M12 2.8c1 5.6 3.6 8.2 9.2 9.2-5.6 1-8.2 3.6-9.2 9.2-1-5.6-3.6-8.2-9.2-9.2 5.6-1 8.2-3.6 9.2-9.2z\" fill=\"currentColor\" fill-opacity=\"0.2\" stroke=\"currentColor\" stroke-width=\"1.7\" stroke-linejoin=\"round\"/><circle cx=\"18.2\" cy=\"5.8\" r=\"1.2\" fill=\"currentColor\"/></svg>",
      "tokenOverrides": {
        "--dsw-alias-bg-base": {
          "light": "#F8F6FF",
          "dark": "#120E24"
        },
        "--dsw-specific-sidebar-fill": {
          "light": "#F1ECFD",
          "dark": "#17122E"
        },
        "--dsw-alias-bg-layer-1": {
          "light": "#F4F0FE",
          "dark": "#1B1636"
        },
        "--dsw-alias-bg-layer-2": {
          "light": "#FEFCFF",
          "dark": "#1D1639"
        },
        "--dsw-alias-bg-layer-3": {
          "light": "#FFFFFF",
          "dark": "#2B2152"
        },
        "--dsw-alias-bg-module-platform": {
          "light": "rgba(232, 224, 252, 0.80)",
          "dark": "rgba(44, 34, 80, 0.82)"
        },
        "--dsw-alias-card-fill-hover": {
          "light": "rgba(139, 98, 240, 0.12)",
          "dark": "rgba(181, 122, 248, 0.14)"
        },
        "--dsw-menu-surface-fill": {
          "light": "rgba(255, 253, 255, 0.94)",
          "dark": "rgba(30, 22, 58, 0.94)"
        },
        "--dsw-alias-border-l1": {
          "light": "rgba(92, 68, 168, 0.08)",
          "dark": "rgba(202, 168, 255, 0.10)"
        },
        "--dsw-alias-border-l2": {
          "light": "rgba(128, 92, 224, 0.18)",
          "dark": "rgba(202, 168, 255, 0.20)"
        },
        "--dsw-alias-border-selected": {
          "light": "rgba(139, 98, 240, 0.48)",
          "dark": "rgba(196, 138, 255, 0.54)"
        },
        "--dsw-alias-label-primary": {
          "light": "#261D42",
          "dark": "#F5EEFF"
        },
        "--dsw-alias-label-primary-foreground": {
          "light": "#FFFFFF",
          "dark": "#130D24"
        },
        "--dsw-alias-label-secondary": {
          "light": "#5C4F85",
          "dark": "#C2B2E6"
        },
        "--dsw-alias-label-tertiary": {
          "light": "#8F82B8",
          "dark": "#8574B5"
        },
        "--dsw-alias-brand-primary": {
          "light": "#7C5CE6",
          "dark": "#B57AF8"
        },
        "--dsw-alias-brand-text": {
          "light": "#6847D4",
          "dark": "#D3AEFF"
        },
        "--dsw-alias-button-primary-fill": {
          "light": "#845EF2",
          "dark": "#A96DF4"
        },
        "--dsw-alias-button-primary-hover": {
          "light": "#7049E0",
          "dark": "#BF8DF8"
        },
        "--dsw-alias-state-business-primary": {
          "light": "#845EF2",
          "dark": "#C08BFF"
        },
        "--dsw-alias-state-business-tertiary": {
          "light": "rgba(164, 128, 248, 0.20)",
          "dark": "rgba(181, 122, 248, 0.20)"
        },
        "--dsw-alias-state-done-primary": {
          "light": "#D88D26",
          "dark": "#F5BF58"
        },
        "--dsw-alias-state-success-primary": {
          "light": "#CC5A9E",
          "dark": "#F07CB8"
        },
        "--dsw-alias-state-success-tertiary": {
          "light": "rgba(224, 108, 168, 0.16)",
          "dark": "rgba(240, 124, 184, 0.16)"
        },
        "--dsw-alias-scrollbar-bg-l1": {
          "light": "rgba(132, 94, 242, 0.22)",
          "dark": "rgba(181, 122, 248, 0.26)"
        },
        "--dsw-alias-scrollbar-hover-l1": {
          "light": "rgba(132, 94, 242, 0.40)",
          "dark": "rgba(181, 122, 248, 0.44)"
        },
        "--dsw-specific-input-major": {
          "light": "rgba(255, 253, 255, 0.84)",
          "dark": "rgba(32, 24, 62, 0.80)"
        },
        "--dsw-specific-selector": {
          "light": "rgba(232, 224, 252, 0.80)",
          "dark": "rgba(44, 34, 80, 0.82)"
        },
        "--dsw-alias-interactive-bg-hover": {
          "light": "rgba(139, 98, 240, 0.12)",
          "dark": "rgba(181, 122, 248, 0.14)"
        },
        "--dsw-alias-interactive-bg-hover-solid": {
          "light": "#F4F0FE",
          "dark": "#1B1636"
        },
        "--dsw-alias-button-info-fill": {
          "light": "#845EF2",
          "dark": "#A96DF4"
        },
        "--dsw-alias-button-info-hover": {
          "light": "#7049E0",
          "dark": "#BF8DF8"
        },
        "--dsw-focus-ring-color": {
          "light": "rgba(139, 98, 240, 0.48)",
          "dark": "rgba(196, 138, 255, 0.54)"
        },
        "--dsw-alias-button-elevated-fill": {
          "light": "#FFFEFF",
          "dark": "#352657"
        },
        "--dsw-alias-button-floating-fill": {
          "light": "#FFFEFF",
          "dark": "#352657"
        },
        "--dsw-alias-button-floating-hover": {
          "light": "#F2EEFD",
          "dark": "#4F3777"
        },
        "--dsw-alias-border-l3": {
          "light": "rgba(128, 92, 224, 0.18)",
          "dark": "rgba(202, 168, 255, 0.20)"
        },
        "--dsw-specific-bubble": {
          "light": "#F1EAFA",
          "dark": "#271A3C"
        },
        "--dsw-specific-bubble-highlight": {
          "light": "#E4D7F6",
          "dark": "#362452"
        },
        "--dsw-alias-markdown-code-block": {
          "light": "#FCFBFF",
          "dark": "#15102A"
        },
        "--dsw-alias-markdown-code-block-banner": {
          "light": "#F7F4FE",
          "dark": "#1C1638"
        },
        "--dsw-alias-markdown-inline-code": {
          "light": "#EAE4FC",
          "dark": "#352658"
        },
        "--dsw-alias-markdown-code-segment-selected": {
          "light": "#FEFCFF",
          "dark": "#2B2152"
        },
        "--dsw-alias-markdown-code-segment-unselected": {
          "light": "#F4F0FE",
          "dark": "#120E24"
        },
        "--dsw-alias-turn-trigger-bg": {
          "light": "#F7F4FE",
          "dark": "#1C1638"
        },
        "--dsw-alias-markdown-citation": {
          "light": "#EAE4FC",
          "dark": "#352658"
        },
        "--dsw-alias-markdown-tag": {
          "light": "#EAE4FC",
          "dark": "#352658"
        },
        "--dsw-alias-link": {
          "light": "#6D3EC4",
          "dark": "#C99BFF"
        },
        "--dsw-alias-label-deep-diving": {
          "light": "#6D51C8",
          "dark": "#C79AFA"
        },
        "--dsw-alias-label-deep-diving-shimmer": {
          "light": "#CDC1F6",
          "dark": "#EADAFD"
        },
        "--dsw-alias-label-shimmer": {
          "light": "rgba(124, 92, 230, 0.34)",
          "dark": "rgba(214, 182, 251, 0.46)"
        }
      },
      "sceneVars": {
        "light": {
          "--wave-box-base": "rgba(168, 134, 250, 0.22)",
          "--wave-glow": "rgba(146, 98, 242, 0.24)",
          "--wave-foam-stroke": "rgba(246, 198, 96, 0.92)",
          "--scene-sky-grad": "linear-gradient(168deg, #FAF7FF 0%, #F1EBFE 54%, #FAF5FF 100%)",
          "--scene-mesh-a": "rgba(164, 132, 248, 0.24)",
          "--scene-mesh-b": "rgba(242, 166, 214, 0.20)",
          "--scene-mesh-c": "rgba(248, 200, 112, 0.18)",
          "--scene-ink-strong": "rgba(118, 86, 218, 0.22)",
          "--scene-ink-soft": "rgba(132, 94, 242, 0.12)",
          "--scene-ink-faint": "rgba(132, 94, 242, 0.06)",
          "--scene-accent-line": "rgba(218, 146, 38, 0.42)",
          "--scene-accent-alt": "rgba(224, 108, 168, 0.42)",
          "--scene-fill-glass": "rgba(156, 122, 246, 0.09)",
          "--scene-grid-color": "rgba(124, 92, 230, 0.055)",
          "--scene-center-veil": "rgba(250, 247, 255, 0.56)",
          "--scene-grain-opacity": "0.026",
          "--scene-sparkle-a": "#e8b6ff",
          "--scene-sparkle-b": "#ffd87a",
          "--scene-stars-opacity": "0.32",
          "--art-layer-far": "rgba(176, 152, 246, 0.34)",
          "--art-layer-mid": "rgba(148, 114, 240, 0.36)",
          "--art-layer-near": "rgba(116, 82, 212, 0.36)",
          "--art-layer-front": "rgba(84, 56, 174, 0.38)",
          "--art-rim": "rgba(246, 194, 88, 0.88)",
          "--art-glow": "rgba(232, 134, 198, 0.56)",
          "--art-sand": "rgba(228, 214, 252, 0.72)",
          "--dsh-ag-glass-card": "rgba(255, 253, 255, 0.84)",
          "--dsh-ag-bubble-border": "rgba(128, 82, 186, 0.17)",
          "--dsh-ag-reasoning-accent": "#7C5CE6",
          "--dsh-ag-reasoning-bg": "rgba(124, 92, 230, 0.045)",
          "--dsh-ag-running-pill-bg": "rgba(124, 92, 230, 0.08)",
          "--dsh-ag-running-pill-border": "rgba(124, 92, 230, 0.22)",
          "--dsh-ag-link-hover-bg": "rgba(109, 62, 196, 0.09)",
          "--dsh-ag-agent-bubble-bg": "linear-gradient(155deg, rgba(253, 251, 255, 0.88) 0%, rgba(245, 239, 253, 0.86) 100%)",
          "--dsh-ag-agent-bubble-border": "rgba(128, 82, 186, 0.17)",
          "--dsh-ag-agent-bubble-highlight": "rgba(255, 252, 255, 0.78)",
          "--dsh-ag-agent-bubble-shadow": "rgba(58, 30, 96, 0.065)",
          "--dsh-ag-think-bubble-bg": "rgba(248, 243, 254, 0.64)",
          "--dsh-ag-think-bubble-border": "rgba(124, 92, 230, 0.14)",
          "--dsh-ag-step-bubble-bg": "rgba(249, 245, 255, 0.68)",
          "--dsh-ag-step-bubble-border": "rgba(124, 92, 230, 0.16)"
        },
        "dark": {
          "--wave-box-base": "rgba(126, 86, 226, 0.24)",
          "--wave-glow": "rgba(192, 126, 248, 0.28)",
          "--wave-foam-stroke": "rgba(248, 204, 108, 0.86)",
          "--scene-sky-grad": "linear-gradient(168deg, #0D091B 0%, #15102C 54%, #1D153D 100%)",
          "--scene-mesh-a": "rgba(148, 98, 244, 0.22)",
          "--scene-mesh-b": "rgba(240, 124, 184, 0.16)",
          "--scene-mesh-c": "rgba(245, 191, 88, 0.12)",
          "--scene-ink-strong": "rgba(202, 168, 255, 0.28)",
          "--scene-ink-soft": "rgba(181, 122, 248, 0.15)",
          "--scene-ink-faint": "rgba(181, 122, 248, 0.07)",
          "--scene-accent-line": "rgba(245, 191, 88, 0.48)",
          "--scene-accent-alt": "rgba(240, 124, 184, 0.48)",
          "--scene-fill-glass": "rgba(176, 126, 250, 0.085)",
          "--scene-grid-color": "rgba(202, 168, 255, 0.055)",
          "--scene-center-veil": "rgba(18, 14, 36, 0.50)",
          "--scene-grain-opacity": "0.036",
          "--scene-sparkle-a": "#e8b6ff",
          "--scene-sparkle-b": "#ffd87a",
          "--scene-stars-opacity": "0.84",
          "--art-layer-far": "rgba(48, 32, 98, 0.60)",
          "--art-layer-mid": "rgba(72, 46, 144, 0.54)",
          "--art-layer-near": "rgba(116, 72, 206, 0.44)",
          "--art-layer-front": "rgba(22, 15, 48, 0.86)",
          "--art-rim": "rgba(245, 191, 88, 0.86)",
          "--art-glow": "rgba(240, 124, 184, 0.62)",
          "--art-sand": "rgba(62, 42, 122, 0.68)",
          "--dsh-ag-glass-card": "rgba(32, 24, 62, 0.80)",
          "--dsh-ag-bubble-border": "rgba(196, 152, 248, 0.22)",
          "--dsh-ag-reasoning-accent": "#B57AF8",
          "--dsh-ag-reasoning-bg": "rgba(181, 122, 248, 0.07)",
          "--dsh-ag-running-pill-bg": "rgba(181, 122, 248, 0.14)",
          "--dsh-ag-running-pill-border": "rgba(181, 122, 248, 0.30)",
          "--dsh-ag-link-hover-bg": "rgba(201, 155, 255, 0.15)",
          "--dsh-ag-agent-bubble-bg": "linear-gradient(155deg, rgba(36, 25, 56, 0.80) 0%, rgba(25, 17, 42, 0.84) 100%)",
          "--dsh-ag-agent-bubble-border": "rgba(196, 152, 248, 0.23)",
          "--dsh-ag-agent-bubble-highlight": "rgba(224, 196, 255, 0.12)",
          "--dsh-ag-agent-bubble-shadow": "rgba(10, 5, 22, 0.36)",
          "--dsh-ag-think-bubble-bg": "rgba(30, 20, 48, 0.58)",
          "--dsh-ag-think-bubble-border": "rgba(181, 122, 248, 0.20)",
          "--dsh-ag-step-bubble-bg": "rgba(34, 23, 54, 0.64)",
          "--dsh-ag-step-bubble-border": "rgba(181, 122, 248, 0.22)"
        }
      },
      "art": {
        "vector": {
          "light": "\n        <svg class=\"scenery-art-svg\" viewBox=\"-80 0 1600 900\" preserveAspectRatio=\"xMidYMid slice\">\n          <defs>\n            <filter id=\"gm-vec-wash\" x=\"-25%\" y=\"-25%\" width=\"150%\" height=\"150%\"><feGaussianBlur stdDeviation=\"28\"/></filter>\n            <filter id=\"gm-vec-soft\" x=\"-25%\" y=\"-25%\" width=\"150%\" height=\"150%\"><feGaussianBlur stdDeviation=\"10\"/></filter>\n            <linearGradient id=\"gm-vec-milkyWayA\" x1=\"0\" y1=\"1\" x2=\"1\" y2=\"0\">\n              <stop offset=\"0%\" stop-color=\"var(--art-layer-near)\" stop-opacity=\"0\"/>\n              <stop offset=\"22%\" stop-color=\"var(--art-layer-near)\" stop-opacity=\"0.46\"/>\n              <stop offset=\"50%\" stop-color=\"var(--art-glow)\" stop-opacity=\"0.42\"/>\n              <stop offset=\"78%\" stop-color=\"var(--art-rim)\" stop-opacity=\"0.34\"/>\n              <stop offset=\"100%\" stop-color=\"var(--art-layer-near)\" stop-opacity=\"0\"/>\n            </linearGradient>\n            <linearGradient id=\"gm-vec-milkyWayB\" x1=\"0\" y1=\"1\" x2=\"1\" y2=\"0\">\n              <stop offset=\"0%\" stop-color=\"var(--art-glow)\" stop-opacity=\"0\"/>\n              <stop offset=\"45%\" stop-color=\"var(--art-rim)\" stop-opacity=\"0.28\"/>\n              <stop offset=\"100%\" stop-color=\"var(--art-layer-near)\" stop-opacity=\"0\"/>\n            </linearGradient>\n            <linearGradient id=\"gm-vec-meteorGrad\" x1=\"0\" y1=\"1\" x2=\"1\" y2=\"0\">\n              <stop offset=\"0%\" stop-color=\"var(--art-rim)\" stop-opacity=\"0.98\"/>\n              <stop offset=\"32%\" stop-color=\"var(--art-glow)\" stop-opacity=\"0.65\"/>\n              <stop offset=\"100%\" stop-color=\"var(--art-glow)\" stop-opacity=\"0\"/>\n            </linearGradient>\n            <radialGradient id=\"gm-vec-starCore\" cx=\"50%\" cy=\"50%\" r=\"50%\">\n              <stop offset=\"0%\" stop-color=\"var(--art-rim)\" stop-opacity=\"0.88\"/>\n              <stop offset=\"45%\" stop-color=\"var(--art-glow)\" stop-opacity=\"0.32\"/>\n              <stop offset=\"100%\" stop-color=\"var(--art-glow)\" stop-opacity=\"0\"/>\n            </radialGradient>\n            <linearGradient id=\"gm-vec-riverA\" x1=\"0\" y1=\"0.8\" x2=\"1\" y2=\"0.2\">\n              <stop offset=\"0%\" stop-color=\"#6384ff\" stop-opacity=\"0.06\"/>\n              <stop offset=\"28%\" stop-color=\"#b474ff\" stop-opacity=\"0.46\"/>\n              <stop offset=\"62%\" stop-color=\"#f288c4\" stop-opacity=\"0.42\"/>\n              <stop offset=\"86%\" stop-color=\"#f8ca68\" stop-opacity=\"0.36\"/>\n              <stop offset=\"100%\" stop-color=\"#6384ff\" stop-opacity=\"0.05\"/>\n            </linearGradient>\n            <linearGradient id=\"gm-vec-riverB\" x1=\"0\" y1=\"0.6\" x2=\"1\" y2=\"0.4\">\n              <stop offset=\"0%\" stop-color=\"#68d8ff\" stop-opacity=\"0.08\"/>\n              <stop offset=\"36%\" stop-color=\"#a972f8\" stop-opacity=\"0.40\"/>\n              <stop offset=\"72%\" stop-color=\"#fce09a\" stop-opacity=\"0.38\"/>\n              <stop offset=\"100%\" stop-color=\"#a972f8\" stop-opacity=\"0.04\"/>\n            </linearGradient>\n          </defs>\n\n          <!-- 1. 斜贯天穹的多层柔光水彩银河星云带 -->\n          <g class=\"art-ray-breathe\">\n            <path d=\"M-160 710 C280 518, 700 318, 1600 90 L1600 286 C740 492, 320 690, -160 860 Z\" fill=\"url(#gm-vec-milkyWayA)\" filter=\"url(#gm-vec-wash)\"/>\n            <path d=\"M-160 760 C320 580, 740 390, 1600 170 L1600 236 C740 450, 320 640, -160 818 Z\" fill=\"url(#gm-vec-milkyWayB)\" filter=\"url(#gm-vec-soft)\"/>\n          </g>\n          <ellipse cx=\"1205\" cy=\"188\" rx=\"280\" ry=\"200\" fill=\"url(#gm-vec-starCore)\" opacity=\"0.52\" filter=\"url(#gm-vec-wash)\"/>\n          <ellipse cx=\"220\" cy=\"700\" rx=\"310\" ry=\"130\" fill=\"var(--art-layer-near)\" opacity=\"0.24\" filter=\"url(#gm-vec-wash)\"/>\n\n          <!-- 2. 左上精密天文经纬标尺与双子星图坐标 -->\n          <g fill=\"none\" stroke=\"var(--scene-ink-soft)\" stroke-width=\"0.9\">\n            <path d=\"M44 120 V48 H156 M52 108 V56 H142\" stroke=\"var(--scene-ink-strong)\" stroke-width=\"0.95\" opacity=\"0.62\"/>\n            <path d=\"M156 48 H312\" stroke-dasharray=\"2 6\" opacity=\"0.58\"/>\n            <!-- 左上对称星图连线（卡斯托耳 & 波吕克斯双子星群写意） -->\n            <path d=\"M104 166 L176 124 L244 156 L298 106 M176 124 L212 204 L148 242\" stroke=\"var(--scene-accent-line)\" stroke-width=\"0.85\" stroke-dasharray=\"4 5\" opacity=\"0.66\"/>\n            <circle cx=\"104\" cy=\"166\" r=\"2.8\" fill=\"var(--art-glow)\" stroke=\"none\"/>\n            <circle cx=\"176\" cy=\"124\" r=\"3.6\" fill=\"var(--art-rim)\" stroke=\"none\"/>\n            <circle cx=\"244\" cy=\"156\" r=\"2.6\" fill=\"var(--art-glow)\" stroke=\"none\"/>\n            <circle cx=\"298\" cy=\"106\" r=\"2.4\" fill=\"var(--art-rim)\" stroke=\"none\"/>\n            <circle cx=\"212\" cy=\"204\" r=\"2.8\" fill=\"var(--art-glow)\" stroke=\"none\"/>\n            <circle cx=\"148\" cy=\"242\" r=\"2.2\" fill=\"var(--art-rim)\" stroke=\"none\"/>\n          </g>\n\n          <!-- 3. 右上灵魂核心：黄铜精密双子天文星盘（双环正反慢转 + 异色双子星） -->\n          <g transform=\"translate(1208, 186)\" fill=\"none\">\n            <circle r=\"168\" stroke=\"var(--scene-ink-faint)\" stroke-width=\"0.85\"/>\n            <circle r=\"144\" stroke=\"var(--scene-ink-soft)\" stroke-width=\"0.9\" stroke-dasharray=\"2 6\" class=\"art-spin-slow\"/>\n            <circle r=\"118\" stroke=\"var(--scene-accent-line)\" stroke-width=\"1.05\" opacity=\"0.72\"/>\n            <!-- 外圈细刻度线 -->\n            <g class=\"art-spin-slow\" stroke=\"var(--scene-accent-line)\" stroke-width=\"0.9\" opacity=\"0.65\">\n              <line x1=\"0\" y1=\"-156\" x2=\"0\" y2=\"-130\"/><line x1=\"0\" y1=\"130\" x2=\"0\" y2=\"156\"/>\n              <line x1=\"-156\" y1=\"0\" x2=\"-130\" y2=\"0\"/><line x1=\"130\" y1=\"0\" x2=\"156\" y2=\"0\"/>\n              <line x1=\"-108\" y1=\"-108\" x2=\"-92\" y2=\"-92\"/><line x1=\"92\" y1=\"92\" x2=\"108\" y2=\"108\"/>\n              <line x1=\"108\" y1=\"-108\" x2=\"92\" y2=\"-92\"/><line x1=\"-92\" y1=\"92\" x2=\"-108\" y2=\"108\"/>\n            </g>\n            <!-- 交织双子椭圆轨道（反向慢转） -->\n            <g class=\"art-spin-slow-rev\">\n              <ellipse rx=\"134\" ry=\"52\" transform=\"rotate(-28)\" stroke=\"var(--art-rim)\" stroke-width=\"1.05\" opacity=\"0.78\"/>\n              <ellipse rx=\"134\" ry=\"52\" transform=\"rotate(28)\" stroke=\"var(--scene-accent-line)\" stroke-width=\"0.95\" stroke-dasharray=\"6 5\" opacity=\"0.74\"/>\n              <circle cx=\"88\" cy=\"-48\" r=\"5\" fill=\"var(--art-rim)\" stroke=\"none\"/>\n              <circle cx=\"-88\" cy=\"48\" r=\"5\" fill=\"var(--art-glow)\" stroke=\"none\"/>\n            </g>\n            <!-- 星盘中心异色双子星芒 -->\n            <circle r=\"34\" fill=\"url(#gm-vec-starCore)\" stroke=\"none\"/>\n            <path d=\"M0 -30 L6 -6 L30 0 L6 6 L0 30 L-6 6 L-30 0 L-6 -6 Z\" fill=\"var(--art-rim)\" fill-opacity=\"0.72\" stroke=\"var(--scene-accent-line)\" stroke-width=\"0.9\"/>\n            <circle r=\"6\" fill=\"var(--art-glow)\" stroke=\"none\" opacity=\"0.88\"/>\n          </g>\n\n          <!-- 4. 银河斜带中闪烁的漫天星辰与四角棱晶亮星 -->\n          <g>\n            <g fill=\"var(--art-rim)\" class=\"art-twinkle\">\n              <circle cx=\"116\" cy=\"412\" r=\"1.7\"/><circle cx=\"192\" cy=\"524\" r=\"2.2\"/><circle cx=\"294\" cy=\"608\" r=\"1.5\"/>\n              <circle cx=\"426\" cy=\"562\" r=\"1.4\"/><circle cx=\"968\" cy=\"112\" r=\"1.6\"/><circle cx=\"1062\" cy=\"168\" r=\"2.1\"/>\n              <circle cx=\"1322\" cy=\"322\" r=\"1.8\"/><circle cx=\"1264\" cy=\"448\" r=\"2.1\"/><circle cx=\"1366\" cy=\"492\" r=\"1.5\"/>\n            </g>\n            <g fill=\"var(--art-glow)\" class=\"art-twinkle-alt\">\n              <circle cx=\"144\" cy=\"318\" r=\"1.6\"/><circle cx=\"256\" cy=\"472\" r=\"2.0\"/><circle cx=\"364\" cy=\"648\" r=\"1.7\"/>\n              <circle cx=\"1028\" cy=\"316\" r=\"1.5\"/><circle cx=\"1146\" cy=\"396\" r=\"2.0\"/><circle cx=\"1352\" cy=\"242\" r=\"1.7\"/>\n              <circle cx=\"886\" cy=\"206\" r=\"1.4\"/><circle cx=\"1178\" cy=\"528\" r=\"1.6\"/>\n            </g>\n            <!-- 四角棱晶大星芒（避开中央对话框） -->\n            <g class=\"scene-float-slow\">\n              <path d=\"M1044 268 L1048.5 282 L1062.5 286.5 L1048.5 291 L1044 305 L1039.5 291 L1025.5 286.5 L1039.5 282 Z\" fill=\"var(--art-rim)\" opacity=\"0.92\"/>\n              <path d=\"M214 348 L218 360 L230 364 L218 368 L214 380 L210 368 L198 364 L210 360 Z\" fill=\"var(--art-glow)\" opacity=\"0.88\"/>\n              <path d=\"M1292 406 L1295 415 L1304 418 L1295 421 L1292 430 L1289 421 L1280 418 L1289 415 Z\" fill=\"var(--art-rim)\" opacity=\"0.85\"/>\n              <path d=\"M138 566 L141 574 L149 577 L141 580 L138 588 L135 580 L127 577 L135 574 Z\" fill=\"var(--art-glow)\" opacity=\"0.84\"/>\n            </g>\n          </g>\n\n          <!-- 5. 灵魂动效：多道划破天际的优雅长尾流星雨 -->\n          <g stroke-linecap=\"round\">\n            <g class=\"art-meteor-long\">\n              <line x1=\"1264\" y1=\"112\" x2=\"1386\" y2=\"40\" stroke=\"url(#gm-vec-meteorGrad)\" stroke-width=\"2.2\"/>\n              <circle cx=\"1264\" cy=\"112\" r=\"2.8\" fill=\"var(--art-rim)\"/>\n            </g>\n            <g class=\"art-meteor-long\" style=\"animation-delay: 2.1s;\">\n              <line x1=\"398\" y1=\"124\" x2=\"502\" y2=\"64\" stroke=\"url(#gm-vec-meteorGrad)\" stroke-width=\"1.8\"/>\n              <circle cx=\"398\" cy=\"124\" r=\"2.2\" fill=\"var(--art-rim)\"/>\n            </g>\n            <g class=\"art-meteor-long\" style=\"animation-delay: 4.3s;\">\n              <line x1=\"1142\" y1=\"248\" x2=\"1240\" y2=\"190\" stroke=\"url(#gm-vec-meteorGrad)\" stroke-width=\"1.6\"/>\n              <circle cx=\"1142\" cy=\"248\" r=\"2.0\" fill=\"var(--art-glow)\"/>\n            </g>\n            <g class=\"art-meteor-long\" style=\"animation-delay: 6.2s;\">\n              <line x1=\"252\" y1=\"286\" x2=\"342\" y2=\"234\" stroke=\"url(#gm-vec-meteorGrad)\" stroke-width=\"1.45\"/>\n              <circle cx=\"252\" cy=\"286\" r=\"1.8\" fill=\"var(--art-rim)\"/>\n            </g>\n          </g>\n\n          <!-- 6. 底部流线型星河（轻盈丝绸银河丝带 + 交织星流轨线 + 璀璨星尘链） -->\n          <g>\n            <!-- 三条交织 S 型柔光水彩星河丝带（彻底通透轻盈，无厚重紫块） -->\n            <path d=\"M-160 864 C220 716, 480 838, 760 762 C1020 692, 1240 784, 1600 618 L1600 718 C1240 866, 1020 778, 760 848 C480 924, 220 806, -160 936 Z\" fill=\"url(#gm-vec-riverA)\" filter=\"url(#gm-vec-wash)\" opacity=\"0.86\"/>\n            <path d=\"M-160 892 C260 772, 520 868, 820 786 C1060 720, 1280 796, 1600 658 L1600 706 C1280 834, 1060 766, 820 832 C520 912, 260 820, -160 932 Z\" fill=\"url(#gm-vec-riverB)\" filter=\"url(#gm-vec-soft)\" opacity=\"0.72\"/>\n            <path d=\"M-160 822 C240 742, 460 792, 740 744 C980 702, 1220 748, 1600 598 L1600 626 C1220 774, 980 732, 740 774 C460 822, 240 772, -160 852 Z\" fill=\"url(#gm-vec-riverA)\" filter=\"url(#gm-vec-soft)\" opacity=\"0.46\"/>\n\n            <!-- 7 条疏密交错的流线星河纤细轨线（引导流动动势） -->\n            <g fill=\"none\" stroke-linecap=\"round\" class=\"art-silk-drift\">\n              <path d=\"M-160 872 C220 736, 480 848, 760 774 C1020 704, 1240 792, 1600 634\" stroke=\"var(--art-rim)\" stroke-width=\"1.3\" opacity=\"0.76\"/>\n              <path d=\"M-160 890 C240 762, 500 864, 790 790 C1050 724, 1260 804, 1600 656\" stroke=\"var(--art-glow)\" stroke-width=\"0.95\" opacity=\"0.68\"/>\n              <path d=\"M-160 854 C210 718, 470 832, 750 756 C1010 688, 1230 776, 1600 616\" stroke=\"var(--scene-accent-line)\" stroke-width=\"0.85\" stroke-dasharray=\"10 7\" opacity=\"0.66\"/>\n              <path d=\"M-160 836 C250 748, 490 804, 770 742 C1020 686, 1250 752, 1600 604\" stroke=\"#7dd8ff\" stroke-width=\"0.8\" stroke-dasharray=\"3 8\" opacity=\"0.64\"/>\n            </g>\n            <g fill=\"none\" stroke-linecap=\"round\" class=\"art-wave-glide\">\n              <path d=\"M-160 906 C260 788, 520 882, 820 804 C1080 736, 1280 818, 1600 676\" stroke=\"var(--art-rim)\" stroke-width=\"0.9\" stroke-dasharray=\"14 9\" opacity=\"0.58\"/>\n              <path d=\"M-160 812 C230 728, 460 788, 740 736 C990 690, 1210 738, 1600 588\" stroke=\"var(--scene-ink-soft)\" stroke-width=\"0.75\" opacity=\"0.65\"/>\n              <path d=\"M80 912 C340 816, 610 892, 920 818 C1150 762, 1340 822, 1600 704\" stroke=\"var(--art-glow)\" stroke-width=\"0.85\" stroke-dasharray=\"2 7\" opacity=\"0.68\"/>\n            </g>\n\n            <!-- 顺流铺洒的五彩星河璀璨星尘链 -->\n            <g class=\"art-twinkle\">\n              <circle cx=\"64\" cy=\"836\" r=\"2.1\" fill=\"#7dd8ff\"/><circle cx=\"148\" cy=\"798\" r=\"1.4\" fill=\"#ffffff\"/>\n              <circle cx=\"242\" cy=\"776\" r=\"2.4\" fill=\"var(--art-rim)\"/><circle cx=\"356\" cy=\"792\" r=\"1.5\" fill=\"#f082c8\"/>\n              <circle cx=\"478\" cy=\"816\" r=\"2.2\" fill=\"#b884ff\"/><circle cx=\"598\" cy=\"806\" r=\"1.4\" fill=\"#ffffff\"/>\n              <circle cx=\"716\" cy=\"778\" r=\"2.5\" fill=\"var(--art-rim)\"/><circle cx=\"834\" cy=\"756\" r=\"1.6\" fill=\"#7dd8ff\"/>\n              <circle cx=\"952\" cy=\"738\" r=\"2.2\" fill=\"#f082c8\"/><circle cx=\"1076\" cy=\"744\" r=\"1.5\" fill=\"#ffffff\"/>\n              <circle cx=\"1194\" cy=\"746\" r=\"2.4\" fill=\"var(--art-rim)\"/><circle cx=\"1312\" cy=\"722\" r=\"1.6\" fill=\"#b884ff\"/>\n              <circle cx=\"1418\" cy=\"672\" r=\"2.1\" fill=\"#7dd8ff\"/>\n            </g>\n            <g class=\"art-twinkle-alt\">\n              <circle cx=\"106\" cy=\"856\" r=\"1.4\" fill=\"#f082c8\"/><circle cx=\"198\" cy=\"812\" r=\"1.8\" fill=\"var(--art-glow)\"/>\n              <circle cx=\"308\" cy=\"788\" r=\"2.0\" fill=\"#ffffff\"/><circle cx=\"424\" cy=\"828\" r=\"1.5\" fill=\"#7dd8ff\"/>\n              <circle cx=\"542\" cy=\"832\" r=\"2.1\" fill=\"var(--art-rim)\"/><circle cx=\"662\" cy=\"798\" r=\"1.6\" fill=\"#f082c8\"/>\n              <circle cx=\"776\" cy=\"768\" r=\"1.9\" fill=\"#ffffff\"/><circle cx=\"894\" cy=\"746\" r=\"2.3\" fill=\"var(--art-glow)\"/>\n              <circle cx=\"1014\" cy=\"758\" r=\"1.4\" fill=\"#7dd8ff\"/><circle cx=\"1136\" cy=\"762\" r=\"2.0\" fill=\"#b884ff\"/>\n              <circle cx=\"1256\" cy=\"740\" r=\"1.6\" fill=\"#ffffff\"/><circle cx=\"1368\" cy=\"698\" r=\"2.2\" fill=\"var(--art-rim)\"/>\n            </g>\n            <!-- 沿星河脉络点缀的 6 颗四角棱晶亮星 -->\n            <g class=\"scene-float-slow\">\n              <path d=\"M188 796 L191.5 806 L201.5 809.5 L191.5 813 L188 823 L184.5 813 L174.5 809.5 L184.5 806 Z\" fill=\"var(--art-rim)\" opacity=\"0.92\"/>\n              <path d=\"M498 812 L500.5 819 L507.5 821.5 L500.5 824 L498 831 L495.5 824 L488.5 821.5 L495.5 819 Z\" fill=\"#7dd8ff\" opacity=\"0.88\"/>\n              <path d=\"M748 764 L751 773 L760 776 L751 779 L748 788 L745 779 L736 776 L745 773 Z\" fill=\"var(--art-glow)\" opacity=\"0.90\"/>\n              <path d=\"M994 734 L996.5 741 L1003.5 743.5 L996.5 746 L994 753 L991.5 746 L984.5 743.5 L991.5 741 Z\" fill=\"#ffffff\" opacity=\"0.88\"/>\n              <path d=\"M1238 728 L1241.5 738 L1251.5 741.5 L1241.5 745 L1238 755 L1234.5 745 L1224.5 741.5 L1234.5 738 Z\" fill=\"var(--art-rim)\" opacity=\"0.92\"/>\n              <path d=\"M1396 654 L1398.5 661 L1405.5 663.5 L1398.5 666 L1396 673 L1393.5 666 L1386.5 663.5 L1393.5 661 Z\" fill=\"#f082c8\" opacity=\"0.86\"/>\n            </g>\n          </g>\n        </svg>",
          "dark": "\n        <svg class=\"scenery-art-svg\" viewBox=\"-80 0 1600 900\" preserveAspectRatio=\"xMidYMid slice\">\n          <defs>\n            <filter id=\"gm-vec-wash\" x=\"-25%\" y=\"-25%\" width=\"150%\" height=\"150%\"><feGaussianBlur stdDeviation=\"28\"/></filter>\n            <filter id=\"gm-vec-soft\" x=\"-25%\" y=\"-25%\" width=\"150%\" height=\"150%\"><feGaussianBlur stdDeviation=\"10\"/></filter>\n            <linearGradient id=\"gm-vec-milkyWayA\" x1=\"0\" y1=\"1\" x2=\"1\" y2=\"0\">\n              <stop offset=\"0%\" stop-color=\"var(--art-layer-near)\" stop-opacity=\"0\"/>\n              <stop offset=\"22%\" stop-color=\"var(--art-layer-near)\" stop-opacity=\"0.46\"/>\n              <stop offset=\"50%\" stop-color=\"var(--art-glow)\" stop-opacity=\"0.42\"/>\n              <stop offset=\"78%\" stop-color=\"var(--art-rim)\" stop-opacity=\"0.34\"/>\n              <stop offset=\"100%\" stop-color=\"var(--art-layer-near)\" stop-opacity=\"0\"/>\n            </linearGradient>\n            <linearGradient id=\"gm-vec-milkyWayB\" x1=\"0\" y1=\"1\" x2=\"1\" y2=\"0\">\n              <stop offset=\"0%\" stop-color=\"var(--art-glow)\" stop-opacity=\"0\"/>\n              <stop offset=\"45%\" stop-color=\"var(--art-rim)\" stop-opacity=\"0.28\"/>\n              <stop offset=\"100%\" stop-color=\"var(--art-layer-near)\" stop-opacity=\"0\"/>\n            </linearGradient>\n            <linearGradient id=\"gm-vec-meteorGrad\" x1=\"0\" y1=\"1\" x2=\"1\" y2=\"0\">\n              <stop offset=\"0%\" stop-color=\"var(--art-rim)\" stop-opacity=\"0.98\"/>\n              <stop offset=\"32%\" stop-color=\"var(--art-glow)\" stop-opacity=\"0.65\"/>\n              <stop offset=\"100%\" stop-color=\"var(--art-glow)\" stop-opacity=\"0\"/>\n            </linearGradient>\n            <radialGradient id=\"gm-vec-starCore\" cx=\"50%\" cy=\"50%\" r=\"50%\">\n              <stop offset=\"0%\" stop-color=\"var(--art-rim)\" stop-opacity=\"0.88\"/>\n              <stop offset=\"45%\" stop-color=\"var(--art-glow)\" stop-opacity=\"0.32\"/>\n              <stop offset=\"100%\" stop-color=\"var(--art-glow)\" stop-opacity=\"0\"/>\n            </radialGradient>\n            <linearGradient id=\"gm-vec-riverA\" x1=\"0\" y1=\"0.8\" x2=\"1\" y2=\"0.2\">\n              <stop offset=\"0%\" stop-color=\"#6384ff\" stop-opacity=\"0.06\"/>\n              <stop offset=\"28%\" stop-color=\"#b474ff\" stop-opacity=\"0.46\"/>\n              <stop offset=\"62%\" stop-color=\"#f288c4\" stop-opacity=\"0.42\"/>\n              <stop offset=\"86%\" stop-color=\"#f8ca68\" stop-opacity=\"0.36\"/>\n              <stop offset=\"100%\" stop-color=\"#6384ff\" stop-opacity=\"0.05\"/>\n            </linearGradient>\n            <linearGradient id=\"gm-vec-riverB\" x1=\"0\" y1=\"0.6\" x2=\"1\" y2=\"0.4\">\n              <stop offset=\"0%\" stop-color=\"#68d8ff\" stop-opacity=\"0.08\"/>\n              <stop offset=\"36%\" stop-color=\"#a972f8\" stop-opacity=\"0.40\"/>\n              <stop offset=\"72%\" stop-color=\"#fce09a\" stop-opacity=\"0.38\"/>\n              <stop offset=\"100%\" stop-color=\"#a972f8\" stop-opacity=\"0.04\"/>\n            </linearGradient>\n          </defs>\n\n          <!-- 1. 斜贯天穹的多层柔光水彩银河星云带 -->\n          <g class=\"art-ray-breathe\">\n            <path d=\"M-160 710 C280 518, 700 318, 1600 90 L1600 286 C740 492, 320 690, -160 860 Z\" fill=\"url(#gm-vec-milkyWayA)\" filter=\"url(#gm-vec-wash)\"/>\n            <path d=\"M-160 760 C320 580, 740 390, 1600 170 L1600 236 C740 450, 320 640, -160 818 Z\" fill=\"url(#gm-vec-milkyWayB)\" filter=\"url(#gm-vec-soft)\"/>\n          </g>\n          <ellipse cx=\"1205\" cy=\"188\" rx=\"280\" ry=\"200\" fill=\"url(#gm-vec-starCore)\" opacity=\"0.52\" filter=\"url(#gm-vec-wash)\"/>\n          <ellipse cx=\"220\" cy=\"700\" rx=\"310\" ry=\"130\" fill=\"var(--art-layer-near)\" opacity=\"0.24\" filter=\"url(#gm-vec-wash)\"/>\n\n          <!-- 2. 左上精密天文经纬标尺与双子星图坐标 -->\n          <g fill=\"none\" stroke=\"var(--scene-ink-soft)\" stroke-width=\"0.9\">\n            <path d=\"M44 120 V48 H156 M52 108 V56 H142\" stroke=\"var(--scene-ink-strong)\" stroke-width=\"0.95\" opacity=\"0.62\"/>\n            <path d=\"M156 48 H312\" stroke-dasharray=\"2 6\" opacity=\"0.58\"/>\n            <!-- 左上对称星图连线（卡斯托耳 & 波吕克斯双子星群写意） -->\n            <path d=\"M104 166 L176 124 L244 156 L298 106 M176 124 L212 204 L148 242\" stroke=\"var(--scene-accent-line)\" stroke-width=\"0.85\" stroke-dasharray=\"4 5\" opacity=\"0.66\"/>\n            <circle cx=\"104\" cy=\"166\" r=\"2.8\" fill=\"var(--art-glow)\" stroke=\"none\"/>\n            <circle cx=\"176\" cy=\"124\" r=\"3.6\" fill=\"var(--art-rim)\" stroke=\"none\"/>\n            <circle cx=\"244\" cy=\"156\" r=\"2.6\" fill=\"var(--art-glow)\" stroke=\"none\"/>\n            <circle cx=\"298\" cy=\"106\" r=\"2.4\" fill=\"var(--art-rim)\" stroke=\"none\"/>\n            <circle cx=\"212\" cy=\"204\" r=\"2.8\" fill=\"var(--art-glow)\" stroke=\"none\"/>\n            <circle cx=\"148\" cy=\"242\" r=\"2.2\" fill=\"var(--art-rim)\" stroke=\"none\"/>\n          </g>\n\n          <!-- 3. 右上灵魂核心：黄铜精密双子天文星盘（双环正反慢转 + 异色双子星） -->\n          <g transform=\"translate(1208, 186)\" fill=\"none\">\n            <circle r=\"168\" stroke=\"var(--scene-ink-faint)\" stroke-width=\"0.85\"/>\n            <circle r=\"144\" stroke=\"var(--scene-ink-soft)\" stroke-width=\"0.9\" stroke-dasharray=\"2 6\" class=\"art-spin-slow\"/>\n            <circle r=\"118\" stroke=\"var(--scene-accent-line)\" stroke-width=\"1.05\" opacity=\"0.72\"/>\n            <!-- 外圈细刻度线 -->\n            <g class=\"art-spin-slow\" stroke=\"var(--scene-accent-line)\" stroke-width=\"0.9\" opacity=\"0.65\">\n              <line x1=\"0\" y1=\"-156\" x2=\"0\" y2=\"-130\"/><line x1=\"0\" y1=\"130\" x2=\"0\" y2=\"156\"/>\n              <line x1=\"-156\" y1=\"0\" x2=\"-130\" y2=\"0\"/><line x1=\"130\" y1=\"0\" x2=\"156\" y2=\"0\"/>\n              <line x1=\"-108\" y1=\"-108\" x2=\"-92\" y2=\"-92\"/><line x1=\"92\" y1=\"92\" x2=\"108\" y2=\"108\"/>\n              <line x1=\"108\" y1=\"-108\" x2=\"92\" y2=\"-92\"/><line x1=\"-92\" y1=\"92\" x2=\"-108\" y2=\"108\"/>\n            </g>\n            <!-- 交织双子椭圆轨道（反向慢转） -->\n            <g class=\"art-spin-slow-rev\">\n              <ellipse rx=\"134\" ry=\"52\" transform=\"rotate(-28)\" stroke=\"var(--art-rim)\" stroke-width=\"1.05\" opacity=\"0.78\"/>\n              <ellipse rx=\"134\" ry=\"52\" transform=\"rotate(28)\" stroke=\"var(--scene-accent-line)\" stroke-width=\"0.95\" stroke-dasharray=\"6 5\" opacity=\"0.74\"/>\n              <circle cx=\"88\" cy=\"-48\" r=\"5\" fill=\"var(--art-rim)\" stroke=\"none\"/>\n              <circle cx=\"-88\" cy=\"48\" r=\"5\" fill=\"var(--art-glow)\" stroke=\"none\"/>\n            </g>\n            <!-- 星盘中心异色双子星芒 -->\n            <circle r=\"34\" fill=\"url(#gm-vec-starCore)\" stroke=\"none\"/>\n            <path d=\"M0 -30 L6 -6 L30 0 L6 6 L0 30 L-6 6 L-30 0 L-6 -6 Z\" fill=\"var(--art-rim)\" fill-opacity=\"0.72\" stroke=\"var(--scene-accent-line)\" stroke-width=\"0.9\"/>\n            <circle r=\"6\" fill=\"var(--art-glow)\" stroke=\"none\" opacity=\"0.88\"/>\n          </g>\n\n          <!-- 4. 银河斜带中闪烁的漫天星辰与四角棱晶亮星 -->\n          <g>\n            <g fill=\"var(--art-rim)\" class=\"art-twinkle\">\n              <circle cx=\"116\" cy=\"412\" r=\"1.7\"/><circle cx=\"192\" cy=\"524\" r=\"2.2\"/><circle cx=\"294\" cy=\"608\" r=\"1.5\"/>\n              <circle cx=\"426\" cy=\"562\" r=\"1.4\"/><circle cx=\"968\" cy=\"112\" r=\"1.6\"/><circle cx=\"1062\" cy=\"168\" r=\"2.1\"/>\n              <circle cx=\"1322\" cy=\"322\" r=\"1.8\"/><circle cx=\"1264\" cy=\"448\" r=\"2.1\"/><circle cx=\"1366\" cy=\"492\" r=\"1.5\"/>\n            </g>\n            <g fill=\"var(--art-glow)\" class=\"art-twinkle-alt\">\n              <circle cx=\"144\" cy=\"318\" r=\"1.6\"/><circle cx=\"256\" cy=\"472\" r=\"2.0\"/><circle cx=\"364\" cy=\"648\" r=\"1.7\"/>\n              <circle cx=\"1028\" cy=\"316\" r=\"1.5\"/><circle cx=\"1146\" cy=\"396\" r=\"2.0\"/><circle cx=\"1352\" cy=\"242\" r=\"1.7\"/>\n              <circle cx=\"886\" cy=\"206\" r=\"1.4\"/><circle cx=\"1178\" cy=\"528\" r=\"1.6\"/>\n            </g>\n            <!-- 四角棱晶大星芒（避开中央对话框） -->\n            <g class=\"scene-float-slow\">\n              <path d=\"M1044 268 L1048.5 282 L1062.5 286.5 L1048.5 291 L1044 305 L1039.5 291 L1025.5 286.5 L1039.5 282 Z\" fill=\"var(--art-rim)\" opacity=\"0.92\"/>\n              <path d=\"M214 348 L218 360 L230 364 L218 368 L214 380 L210 368 L198 364 L210 360 Z\" fill=\"var(--art-glow)\" opacity=\"0.88\"/>\n              <path d=\"M1292 406 L1295 415 L1304 418 L1295 421 L1292 430 L1289 421 L1280 418 L1289 415 Z\" fill=\"var(--art-rim)\" opacity=\"0.85\"/>\n              <path d=\"M138 566 L141 574 L149 577 L141 580 L138 588 L135 580 L127 577 L135 574 Z\" fill=\"var(--art-glow)\" opacity=\"0.84\"/>\n            </g>\n          </g>\n\n          <!-- 5. 灵魂动效：多道划破天际的优雅长尾流星雨 -->\n          <g stroke-linecap=\"round\">\n            <g class=\"art-meteor-long\">\n              <line x1=\"1264\" y1=\"112\" x2=\"1386\" y2=\"40\" stroke=\"url(#gm-vec-meteorGrad)\" stroke-width=\"2.2\"/>\n              <circle cx=\"1264\" cy=\"112\" r=\"2.8\" fill=\"var(--art-rim)\"/>\n            </g>\n            <g class=\"art-meteor-long\" style=\"animation-delay: 2.1s;\">\n              <line x1=\"398\" y1=\"124\" x2=\"502\" y2=\"64\" stroke=\"url(#gm-vec-meteorGrad)\" stroke-width=\"1.8\"/>\n              <circle cx=\"398\" cy=\"124\" r=\"2.2\" fill=\"var(--art-rim)\"/>\n            </g>\n            <g class=\"art-meteor-long\" style=\"animation-delay: 4.3s;\">\n              <line x1=\"1142\" y1=\"248\" x2=\"1240\" y2=\"190\" stroke=\"url(#gm-vec-meteorGrad)\" stroke-width=\"1.6\"/>\n              <circle cx=\"1142\" cy=\"248\" r=\"2.0\" fill=\"var(--art-glow)\"/>\n            </g>\n            <g class=\"art-meteor-long\" style=\"animation-delay: 6.2s;\">\n              <line x1=\"252\" y1=\"286\" x2=\"342\" y2=\"234\" stroke=\"url(#gm-vec-meteorGrad)\" stroke-width=\"1.45\"/>\n              <circle cx=\"252\" cy=\"286\" r=\"1.8\" fill=\"var(--art-rim)\"/>\n            </g>\n          </g>\n\n          <!-- 6. 底部流线型星河（轻盈丝绸银河丝带 + 交织星流轨线 + 璀璨星尘链） -->\n          <g>\n            <!-- 三条交织 S 型柔光水彩星河丝带（彻底通透轻盈，无厚重紫块） -->\n            <path d=\"M-160 864 C220 716, 480 838, 760 762 C1020 692, 1240 784, 1600 618 L1600 718 C1240 866, 1020 778, 760 848 C480 924, 220 806, -160 936 Z\" fill=\"url(#gm-vec-riverA)\" filter=\"url(#gm-vec-wash)\" opacity=\"0.86\"/>\n            <path d=\"M-160 892 C260 772, 520 868, 820 786 C1060 720, 1280 796, 1600 658 L1600 706 C1280 834, 1060 766, 820 832 C520 912, 260 820, -160 932 Z\" fill=\"url(#gm-vec-riverB)\" filter=\"url(#gm-vec-soft)\" opacity=\"0.72\"/>\n            <path d=\"M-160 822 C240 742, 460 792, 740 744 C980 702, 1220 748, 1600 598 L1600 626 C1220 774, 980 732, 740 774 C460 822, 240 772, -160 852 Z\" fill=\"url(#gm-vec-riverA)\" filter=\"url(#gm-vec-soft)\" opacity=\"0.46\"/>\n\n            <!-- 7 条疏密交错的流线星河纤细轨线（引导流动动势） -->\n            <g fill=\"none\" stroke-linecap=\"round\" class=\"art-silk-drift\">\n              <path d=\"M-160 872 C220 736, 480 848, 760 774 C1020 704, 1240 792, 1600 634\" stroke=\"var(--art-rim)\" stroke-width=\"1.3\" opacity=\"0.76\"/>\n              <path d=\"M-160 890 C240 762, 500 864, 790 790 C1050 724, 1260 804, 1600 656\" stroke=\"var(--art-glow)\" stroke-width=\"0.95\" opacity=\"0.68\"/>\n              <path d=\"M-160 854 C210 718, 470 832, 750 756 C1010 688, 1230 776, 1600 616\" stroke=\"var(--scene-accent-line)\" stroke-width=\"0.85\" stroke-dasharray=\"10 7\" opacity=\"0.66\"/>\n              <path d=\"M-160 836 C250 748, 490 804, 770 742 C1020 686, 1250 752, 1600 604\" stroke=\"#7dd8ff\" stroke-width=\"0.8\" stroke-dasharray=\"3 8\" opacity=\"0.64\"/>\n            </g>\n            <g fill=\"none\" stroke-linecap=\"round\" class=\"art-wave-glide\">\n              <path d=\"M-160 906 C260 788, 520 882, 820 804 C1080 736, 1280 818, 1600 676\" stroke=\"var(--art-rim)\" stroke-width=\"0.9\" stroke-dasharray=\"14 9\" opacity=\"0.58\"/>\n              <path d=\"M-160 812 C230 728, 460 788, 740 736 C990 690, 1210 738, 1600 588\" stroke=\"var(--scene-ink-soft)\" stroke-width=\"0.75\" opacity=\"0.65\"/>\n              <path d=\"M80 912 C340 816, 610 892, 920 818 C1150 762, 1340 822, 1600 704\" stroke=\"var(--art-glow)\" stroke-width=\"0.85\" stroke-dasharray=\"2 7\" opacity=\"0.68\"/>\n            </g>\n\n            <!-- 顺流铺洒的五彩星河璀璨星尘链 -->\n            <g class=\"art-twinkle\">\n              <circle cx=\"64\" cy=\"836\" r=\"2.1\" fill=\"#7dd8ff\"/><circle cx=\"148\" cy=\"798\" r=\"1.4\" fill=\"#ffffff\"/>\n              <circle cx=\"242\" cy=\"776\" r=\"2.4\" fill=\"var(--art-rim)\"/><circle cx=\"356\" cy=\"792\" r=\"1.5\" fill=\"#f082c8\"/>\n              <circle cx=\"478\" cy=\"816\" r=\"2.2\" fill=\"#b884ff\"/><circle cx=\"598\" cy=\"806\" r=\"1.4\" fill=\"#ffffff\"/>\n              <circle cx=\"716\" cy=\"778\" r=\"2.5\" fill=\"var(--art-rim)\"/><circle cx=\"834\" cy=\"756\" r=\"1.6\" fill=\"#7dd8ff\"/>\n              <circle cx=\"952\" cy=\"738\" r=\"2.2\" fill=\"#f082c8\"/><circle cx=\"1076\" cy=\"744\" r=\"1.5\" fill=\"#ffffff\"/>\n              <circle cx=\"1194\" cy=\"746\" r=\"2.4\" fill=\"var(--art-rim)\"/><circle cx=\"1312\" cy=\"722\" r=\"1.6\" fill=\"#b884ff\"/>\n              <circle cx=\"1418\" cy=\"672\" r=\"2.1\" fill=\"#7dd8ff\"/>\n            </g>\n            <g class=\"art-twinkle-alt\">\n              <circle cx=\"106\" cy=\"856\" r=\"1.4\" fill=\"#f082c8\"/><circle cx=\"198\" cy=\"812\" r=\"1.8\" fill=\"var(--art-glow)\"/>\n              <circle cx=\"308\" cy=\"788\" r=\"2.0\" fill=\"#ffffff\"/><circle cx=\"424\" cy=\"828\" r=\"1.5\" fill=\"#7dd8ff\"/>\n              <circle cx=\"542\" cy=\"832\" r=\"2.1\" fill=\"var(--art-rim)\"/><circle cx=\"662\" cy=\"798\" r=\"1.6\" fill=\"#f082c8\"/>\n              <circle cx=\"776\" cy=\"768\" r=\"1.9\" fill=\"#ffffff\"/><circle cx=\"894\" cy=\"746\" r=\"2.3\" fill=\"var(--art-glow)\"/>\n              <circle cx=\"1014\" cy=\"758\" r=\"1.4\" fill=\"#7dd8ff\"/><circle cx=\"1136\" cy=\"762\" r=\"2.0\" fill=\"#b884ff\"/>\n              <circle cx=\"1256\" cy=\"740\" r=\"1.6\" fill=\"#ffffff\"/><circle cx=\"1368\" cy=\"698\" r=\"2.2\" fill=\"var(--art-rim)\"/>\n            </g>\n            <!-- 沿星河脉络点缀的 6 颗四角棱晶亮星 -->\n            <g class=\"scene-float-slow\">\n              <path d=\"M188 796 L191.5 806 L201.5 809.5 L191.5 813 L188 823 L184.5 813 L174.5 809.5 L184.5 806 Z\" fill=\"var(--art-rim)\" opacity=\"0.92\"/>\n              <path d=\"M498 812 L500.5 819 L507.5 821.5 L500.5 824 L498 831 L495.5 824 L488.5 821.5 L495.5 819 Z\" fill=\"#7dd8ff\" opacity=\"0.88\"/>\n              <path d=\"M748 764 L751 773 L760 776 L751 779 L748 788 L745 779 L736 776 L745 773 Z\" fill=\"var(--art-glow)\" opacity=\"0.90\"/>\n              <path d=\"M994 734 L996.5 741 L1003.5 743.5 L996.5 746 L994 753 L991.5 746 L984.5 743.5 L991.5 741 Z\" fill=\"#ffffff\" opacity=\"0.88\"/>\n              <path d=\"M1238 728 L1241.5 738 L1251.5 741.5 L1241.5 745 L1238 755 L1234.5 745 L1224.5 741.5 L1234.5 738 Z\" fill=\"var(--art-rim)\" opacity=\"0.92\"/>\n              <path d=\"M1396 654 L1398.5 661 L1405.5 663.5 L1398.5 666 L1396 673 L1393.5 666 L1386.5 663.5 L1393.5 661 Z\" fill=\"#f082c8\" opacity=\"0.86\"/>\n            </g>\n          </g>\n        </svg>"
        },
        "anime": {
          "light": "\n      <svg class=\"scenery-ambient-particles\" viewBox=\"0 0 1200 720\" preserveAspectRatio=\"xMidYMid slice\">\n        <defs>\n          <linearGradient id=\"anm-gemini-l-hd-aurora\" x1=\"0%\" y1=\"0%\" x2=\"100%\" y2=\"20%\">\n            <stop offset=\"0%\" stop-color=\"#e4c2ff\" stop-opacity=\"0\"/>\n            <stop offset=\"45%\" stop-color=\"#f7b8de\" stop-opacity=\"0.34\"/>\n            <stop offset=\"100%\" stop-color=\"#f5cf7b\" stop-opacity=\"0\"/>\n          </linearGradient>\n          <radialGradient id=\"anm-gemini-l-hd-gemhalo\" cx=\"50%\" cy=\"50%\" r=\"50%\">\n            <stop offset=\"0%\" stop-color=\"#fff0cf\" stop-opacity=\"0.46\"/>\n            <stop offset=\"100%\" stop-color=\"#f07cb8\" stop-opacity=\"0\"/>\n          </radialGradient>\n        </defs>\n        <path class=\"art-ray-breathe\" d=\"M0 190 C320 90 740 270 1200 120 L1200 225 C740 365 320 185 0 285 Z\" fill=\"url(#anm-gemini-l-hd-aurora)\"/>\n        <circle class=\"art-ray-breathe\" cx=\"1010\" cy=\"140\" r=\"170\" fill=\"url(#anm-gemini-l-hd-gemhalo)\"/>\n        <g stroke=\"#ffe6f4\" stroke-linecap=\"round\">\n          <line class=\"art-meteor-shoot\" x1=\"250\" y1=\"84\" x2=\"345\" y2=\"148\" stroke-width=\"2.1\"/>\n          <line class=\"art-meteor-long\" x1=\"955\" y1=\"74\" x2=\"1068\" y2=\"146\" stroke-width=\"2.2\"/>\n        </g>\n        <g fill=\"#fff7eb\">\n          <path class=\"art-twinkle\" d=\"M168 182 L171 191 L180 194 L171 197 L168 206 L165 197 L156 194 L165 191 Z\"/>\n          <path class=\"art-twinkle-alt\" d=\"M1040 165 L1043 173 L1051 176 L1043 179 L1040 187 L1037 179 L1029 176 L1037 173 Z\"/>\n          <circle class=\"art-dust-rise\" cx=\"215\" cy=\"585\" r=\"2.2\"/>\n          <circle class=\"art-twinkle\" cx=\"980\" cy=\"602\" r=\"2.4\"/>\n        </g>\n        <g stroke=\"#ffffff\" fill=\"none\" stroke-linecap=\"round\" opacity=\"0.56\">\n          <path class=\"art-wave-glide\" d=\"M220 656 Q315 648 410 656 T600 656\" stroke-width=\"1.4\"/>\n          <path class=\"art-wave-glide-rev\" d=\"M710 672 Q805 664 900 672 T1080 672\" stroke-width=\"1.3\"/>\n        </g>\n      </svg>",
          "dark": "\n      <svg class=\"scenery-ambient-particles\" viewBox=\"0 0 1200 720\" preserveAspectRatio=\"xMidYMid slice\">\n        <defs>\n          <linearGradient id=\"anm-gemini-d-hd-aurora\" x1=\"0%\" y1=\"0%\" x2=\"100%\" y2=\"20%\">\n            <stop offset=\"0%\" stop-color=\"#9a68ff\" stop-opacity=\"0\"/>\n            <stop offset=\"45%\" stop-color=\"#f07cb8\" stop-opacity=\"0.40\"/>\n            <stop offset=\"100%\" stop-color=\"#f5bf58\" stop-opacity=\"0\"/>\n          </linearGradient>\n          <radialGradient id=\"anm-gemini-d-hd-gemhalo\" cx=\"50%\" cy=\"50%\" r=\"50%\">\n            <stop offset=\"0%\" stop-color=\"#f5bf58\" stop-opacity=\"0.38\"/>\n            <stop offset=\"100%\" stop-color=\"#f07cb8\" stop-opacity=\"0\"/>\n          </radialGradient>\n        </defs>\n        <path class=\"art-ray-breathe\" d=\"M0 190 C320 90 740 270 1200 120 L1200 225 C740 365 320 185 0 285 Z\" fill=\"url(#anm-gemini-d-hd-aurora)\"/>\n        <circle class=\"art-ray-breathe\" cx=\"1010\" cy=\"140\" r=\"170\" fill=\"url(#anm-gemini-d-hd-gemhalo)\"/>\n        <g stroke=\"#ffe6f4\" stroke-linecap=\"round\">\n          <line class=\"art-meteor-shoot\" x1=\"250\" y1=\"84\" x2=\"345\" y2=\"148\" stroke-width=\"2.1\"/>\n          <line class=\"art-meteor-long\" x1=\"955\" y1=\"74\" x2=\"1068\" y2=\"146\" stroke-width=\"2.2\"/>\n        </g>\n        <g fill=\"#ffd9ec\">\n          <path class=\"art-twinkle\" d=\"M168 182 L171 191 L180 194 L171 197 L168 206 L165 197 L156 194 L165 191 Z\"/>\n          <path class=\"art-twinkle-alt\" d=\"M1040 165 L1043 173 L1051 176 L1043 179 L1040 187 L1037 179 L1029 176 L1037 173 Z\"/>\n          <circle class=\"art-dust-rise\" cx=\"215\" cy=\"585\" r=\"2.2\"/>\n          <circle class=\"art-twinkle\" cx=\"980\" cy=\"602\" r=\"2.4\"/>\n        </g>\n        <g stroke=\"#f7c2e2\" fill=\"none\" stroke-linecap=\"round\" opacity=\"0.56\">\n          <path class=\"art-wave-glide\" d=\"M220 656 Q315 648 410 656 T600 656\" stroke-width=\"1.4\"/>\n          <path class=\"art-wave-glide-rev\" d=\"M710 672 Q805 664 900 672 T1080 672\" stroke-width=\"1.3\"/>\n        </g>\n      </svg>"
        }
      },
      "fxHtml": "<div class=\"fx-warp-aurora\" style=\"opacity:0.78;\"></div>\n          <svg class=\"fx-mshower-svg\" viewBox=\"0 0 240 44\" preserveAspectRatio=\"none\">\n            <g stroke-linecap=\"round\">\n              <g class=\"fx-mini-meteor\"><line x1=\"168\" y1=\"18\" x2=\"210\" y2=\"4\" stroke=\"#7dd8ff\" stroke-width=\"1.9\"/><circle cx=\"168\" cy=\"18\" r=\"2.1\" fill=\"#ffffff\"/></g>\n              <g class=\"fx-mini-meteor\" style=\"animation-delay: 0.7s;\"><line x1=\"88\" y1=\"26\" x2=\"126\" y2=\"12\" stroke=\"#ff72ba\" stroke-width=\"1.8\"/><circle cx=\"88\" cy=\"26\" r=\"2\" fill=\"#ffe6f5\"/></g>\n              <g class=\"fx-mini-meteor\" style=\"animation-delay: 1.4s;\"><line x1=\"204\" y1=\"32\" x2=\"238\" y2=\"18\" stroke=\"#ffd166\" stroke-width=\"1.8\"/><circle cx=\"204\" cy=\"32\" r=\"2\" fill=\"#fff7d6\"/></g>\n              <g class=\"fx-mini-meteor\" style=\"animation-delay: 2.0s;\"><line x1=\"128\" y1=\"14\" x2=\"164\" y2=\"2\" stroke=\"#b884ff\" stroke-width=\"1.6\"/><circle cx=\"128\" cy=\"14\" r=\"1.8\" fill=\"#ffffff\"/></g>\n              <g class=\"fx-mini-meteor\" style=\"animation-delay: 2.6s;\"><line x1=\"48\" y1=\"22\" x2=\"86\" y2=\"8\" stroke=\"#46e5f5\" stroke-width=\"1.7\"/><circle cx=\"48\" cy=\"22\" r=\"1.8\" fill=\"#ffffff\"/></g>\n            </g>\n          </svg>"
    }
  }
};

  const PLUGIN_ID = '@local/dsh-huilian';
  const STORAGE_KEY = 'dsh-painted-realm:config:v1';
  const SUPPORT_URL = 'https://ifdian.net/a/2002ZZZ';
  const ASSET_VERSION = "1.1.0";

  const DEFAULT_CONFIG = {
    enabled: true,
    theme: 'deepseek',
    bgStyle: 'anime',
    sidebarGlass: 'floating',
    sidebarGlassOpacity: 0.48,
    sidebarGlassBlur: 16,
    readingVeil: 'veil',
    chatStyle: 'curated',
    radiusScale: 1.55,
    cornerExp: 1.65,
    wave: 'lively',
    beachOpacity: 1.00,
    showHeroMascot: true,
  };

  function clamp(num, min, max, fallback) {
    if (typeof num !== 'number' || !Number.isFinite(num)) return fallback;
    return Math.min(max, Math.max(min, Math.round(num * 100) / 100));
  }

  function normalizeConfig(raw) {
    const src = raw && typeof raw === 'object' ? raw : {};
    const theme = THEME_DATA.themes[src.theme] ? src.theme : DEFAULT_CONFIG.theme;
    const bgStyle = ['minimal', 'vector', 'anime', 'pixel'].includes(src.bgStyle)
      ? src.bgStyle
      : DEFAULT_CONFIG.bgStyle;
    let sidebarGlass = ['floating', 'docked'].includes(src.sidebarGlass)
      ? src.sidebarGlass
      : DEFAULT_CONFIG.sidebarGlass;
    let sidebarGlassOpacity = clamp(src.sidebarGlassOpacity, 0, 0.85, DEFAULT_CONFIG.sidebarGlassOpacity);
    let sidebarGlassBlur = typeof src.sidebarGlassBlur === 'number' && Number.isFinite(src.sidebarGlassBlur)
      ? Math.min(32, Math.max(0, Math.round(src.sidebarGlassBlur)))
      : DEFAULT_CONFIG.sidebarGlassBlur;
    if (src.sidebarGlass === 'transparent') {
      sidebarGlass = 'docked';
      sidebarGlassOpacity = 0;
      sidebarGlassBlur = 0;
    }
    const rawVeil = (src.readingVeil === 'soft' || src.readingVeil === 'scroll') ? 'veil' : src.readingVeil;
    const readingVeil = ['none', 'veil', 'blur', 'mist', 'halo', 'bubble'].includes(rawVeil)
      ? rawVeil
      : DEFAULT_CONFIG.readingVeil;
    let chatStyle = DEFAULT_CONFIG.chatStyle;
    if (src.chatStyle === 'curated' || src.chatStyle === 'native') {
      chatStyle = src.chatStyle;
    } else if (src.fontStyle === 'default') {
      chatStyle = 'native';
    } else if (src.fontStyle === 'editorial') {
      chatStyle = 'curated';
    }
    const wave = ['lively', 'gentle', 'off'].includes(src.wave)
      ? src.wave
      : DEFAULT_CONFIG.wave;
    return {
      enabled: typeof src.enabled === 'boolean' ? src.enabled : DEFAULT_CONFIG.enabled,
      theme,
      bgStyle,
      sidebarGlass,
      sidebarGlassOpacity,
      sidebarGlassBlur,
      readingVeil,
      chatStyle,
      radiusScale: clamp(src.radiusScale, 0.6, 2.2, DEFAULT_CONFIG.radiusScale),
      cornerExp: clamp(src.cornerExp, 1.0, 2.0, DEFAULT_CONFIG.cornerExp),
      wave,
      beachOpacity: clamp(src.beachOpacity, 0.25, 1.0, DEFAULT_CONFIG.beachOpacity),
      showHeroMascot: typeof src.showHeroMascot === 'boolean'
        ? src.showHeroMascot
        : DEFAULT_CONFIG.showHeroMascot,
    };
  }

  // 兼容 Electron 桌面端 (dsh-app://app/)、本地 Web 与反代子路径前缀
  function apiUrl(relPath) {
    const clean = String(relPath || '').replace(/^\/+/, '');
    const rel = `api/dsh-painted-realm/${clean}`;
    try {
      if (typeof document !== 'undefined' && document.baseURI && /^(https?|dsh-app):/i.test(document.baseURI)) {
        return new URL(rel, document.baseURI).toString();
      }
      if (typeof window !== 'undefined' && window.location && /^(https?|dsh-app):/i.test(window.location.protocol)) {
        return new URL(`/${rel}`, window.location.origin).toString();
      }
    } catch {
      // fall back to root-relative path
    }
    return `/${rel}`;
  }

  function assetUrl(relPath) {
    return apiUrl(`assets/${String(relPath || '').replace(/^\/+/, '')}`);
  }

  function isHostDark() {
    if (typeof document === 'undefined' || !document.body) return false;
    return document.body.hasAttribute('data-ds-dark-theme');
  }

  function resolveBgImageUrl(cfg, dark) {
    if (cfg.bgStyle !== 'anime' && cfg.bgStyle !== 'pixel') return '';
    const pal = dark ? 'dark' : 'light';
    return `${assetUrl(`bg/${cfg.bgStyle}/${cfg.theme}-${pal}.webp`)}?v=${ASSET_VERSION}`;
  }

  function buildStaticPluginCss() {
    const serifUrl = `${assetUrl('fonts/NotoSerifVariable.woff2')}?v=${ASSET_VERSION}`;
    const interUrl = `${assetUrl('fonts/InterVariable.woff2')}?v=${ASSET_VERSION}`;
    const monoUrl = `${assetUrl('fonts/JetBrainsMonoVariable.woff2')}?v=${ASSET_VERSION}`;

    return `
/* === 开源可变字体（SIL OFL 1.1 · Fontsource 官方上游：Noto Serif / Inter / JetBrains Mono） === */
@font-face {
  font-family: "DSH AG Noto Serif";
  src: url("${serifUrl}") format("woff2");
  font-style: normal;
  font-weight: 100 900;
  font-display: swap;
}
@font-face {
  font-family: "DSH AG Inter";
  src: url("${interUrl}") format("woff2");
  font-style: normal;
  font-weight: 100 900;
  font-display: swap;
}
@font-face {
  font-family: "DSH AG JetBrains Mono";
  src: url("${monoUrl}") format("woff2");
  font-style: normal;
  font-weight: 100 800;
  font-display: swap;
}

/* === DSH 五位 AI 娘高定主题核心样式（全量遵守零随机哈希类名红线） === */

/* Windows 桌面端紧贴填充布局：去掉右边与底边多余缝隙，保留左上角温润大圆角与饱满铺满感 */
html[data-windows-titlebar][data-painted-realm-active="1"] :has(> * > [data-slot="main"]) {
  margin: 0 !important;
  border: none !important;
  box-shadow: none !important;
  border-radius: var(--dsw-radius-panel, 22px) 0 0 0 !important;
  corner-shape: var(--dsh-ag-corner-shape, superellipse(1.65)) !important;
  overflow: hidden !important;
}

/* 全窗画布穿透（4 套画风均铺满整窗：顶栏+左栏+主画布一体化；极简风保持纯粹全透明无界，非极简风支持悬浮磨砂 / 贴边磨砂切换） */
.dsh-ag-full-canvas-slot {
  position: absolute;
  inset: 0;
  z-index: 0;
  pointer-events: none;
  overflow: hidden;
}

html[data-painted-realm-active="1"] [data-dsh-ag-full-frame="1"] {
  background: var(--dsw-alias-bg-base) !important;
}

/* 保持 Windows 顶部 40px 拖拽条透明可拖拽，不挡底层风景/流光 */
html[data-painted-realm-active="1"] [data-dsh-ag-full-frame="1"]::before {
  background: transparent !important;
}

/* 常规桌面平铺态下（非抽屉弹出态）：左侧边栏与中间主画布列抬起至背景层之上 */
html[data-painted-realm-active="1"] [data-dsh-ag-full-frame="1"]:not([data-sidebar-drawer]) > :has(> [data-slot="sidebar"]),
html[data-painted-realm-active="1"] [data-dsh-ag-full-frame="1"] > :has(> * > [data-slot="main"]) {
  position: relative;
}

html[data-painted-realm-active="1"] [data-dsh-ag-full-frame="1"]:not([data-sidebar-drawer]) > :has(> [data-slot="sidebar"]) {
  --dsw-specific-sidebar-fill: transparent;
  background: transparent !important;
  border-right: none !important;
}

html[data-painted-realm-active="1"] [data-dsh-ag-full-frame="1"] > :has(> * > [data-slot="main"]) {
  background: transparent !important;
  border: none !important;
  box-shadow: none !important;
  border-radius: 0 !important;
}

html[data-painted-realm-active="1"] [data-dsh-ag-full-frame="1"] [data-slot="main"] > *,
html[data-painted-realm-active="1"] [data-dsh-ag-full-frame="1"] [data-dsh-ag-stage="1"] {
  background: transparent !important;
}

/* 全窗模式下隐藏主画布内的局部背景槽，确保全窗仅有一层连贯画布，绝不双重叠加 */
html[data-painted-realm-active="1"] .dsh-ag-backdrop-slot {
  display: none !important;
}

/* 全 4 套画风通用侧栏底座（全透明 / 悬浮磨砂 / 贴边磨砂自由切换；绝不在祖先元素上设 backdrop-filter 或 overflow: hidden，
   确保 Windows 收起侧边栏时 position: fixed 的左上角展开按钮与新会话按钮永远存活可点！） */
html[data-painted-realm-active="1"] [data-dsh-ag-full-frame="1"]:not([data-sidebar-drawer]) [data-slot="sidebar"] {
  width: 100%;
  height: 100%;
  min-width: 0;
  box-sizing: border-box;
}

html[data-painted-realm-active="1"] [data-dsh-ag-full-frame="1"]:not([data-sidebar-drawer]):not([data-sidebar-collapsed="true"]) [data-slot="sidebar"] {
  position: relative;
}

html[data-painted-realm-active="1"] [data-dsh-ag-full-frame="1"]:not([data-sidebar-drawer]) [data-slot="sidebar"] > * {
  background: transparent !important;
  max-width: 100% !important;
  height: 100%;
  box-sizing: border-box !important;
}

/* 磨砂材质为全透明（0% 浓度 & 0px 模糊）：彻底隐藏侧栏磨砂层、边框、阴影与贴边竖线，实现纯粹无界全透明 */
html[data-painted-realm-active="1"][data-painted-realm-glass-clear="1"] [data-dsh-ag-full-frame="1"]:not([data-sidebar-drawer]) [data-slot="sidebar"] {
  padding: 0;
}

html[data-painted-realm-active="1"][data-painted-realm-glass-clear="1"] [data-dsh-ag-full-frame="1"]:not([data-sidebar-drawer]) > :has(> [data-slot="sidebar"])::before {
  display: none !important;
}

/* 侧栏磨砂玻璃独立承载层 ::before（仅在展开态且非全透明时显示，收起成 0px 时彻底隐藏，绝不劫持内部 fixed 按钮） */
html[data-painted-realm-active="1"]:not([data-painted-realm-glass-clear="1"]):is([data-painted-realm-sidebar="floating"], [data-painted-realm-sidebar="docked"]) [data-dsh-ag-full-frame="1"]:not([data-sidebar-drawer]):not([data-sidebar-collapsed="true"]) > :has(> [data-slot="sidebar"])::before {
  content: "";
  position: absolute;
  z-index: 0;
  pointer-events: none;
  transition: background-color 0.22s ease, border-color 0.22s ease, box-shadow 0.22s ease, backdrop-filter 0.22s ease;
}

/* 形状 A：悬浮卡（四周留白超椭圆浮卡） */
html[data-painted-realm-active="1"]:not([data-painted-realm-glass-clear="1"])[data-painted-realm-sidebar="floating"] [data-dsh-ag-full-frame="1"]:not([data-sidebar-drawer]):not([data-sidebar-collapsed="true"]) [data-slot="sidebar"] {
  padding: 4px 6px 10px 10px;
}

html[data-painted-realm-active="1"]:not([data-painted-realm-glass-clear="1"])[data-painted-realm-sidebar="floating"] [data-dsh-ag-full-frame="1"]:not([data-sidebar-drawer]):not([data-sidebar-collapsed="true"]) > :has(> [data-slot="sidebar"])::before {
  inset: 4px 6px 10px 10px;
  border-radius: var(--dsw-radius-lg, 18px);
  corner-shape: var(--dsh-ag-corner-shape, superellipse(1.65));
  background: color-mix(in srgb, var(--dsw-alias-bg-layer-2) var(--dsh-ag-sidebar-glass-alpha, 48%), transparent);
  backdrop-filter: blur(var(--dsh-ag-sidebar-glass-blur, 16px)) saturate(1.20);
  border: 1px solid color-mix(in srgb, var(--dsw-alias-border-l2) var(--dsh-ag-sidebar-glass-border-alpha, 54%), rgba(255, 255, 255, 0.36));
  box-shadow: 0 10px 28px var(--dsh-ag-sidebar-glass-shadow-light, rgba(15, 23, 42, 0.10)), inset 0 1px 0 rgba(255, 255, 255, 0.48);
}

html[data-painted-realm-active="1"]:not([data-painted-realm-glass-clear="1"])[data-painted-realm-sidebar="floating"] body[data-ds-dark-theme] [data-dsh-ag-full-frame="1"]:not([data-sidebar-drawer]):not([data-sidebar-collapsed="true"]) > :has(> [data-slot="sidebar"])::before {
  background: color-mix(in srgb, var(--dsw-alias-bg-layer-1) var(--dsh-ag-sidebar-glass-alpha-dark, 44%), transparent);
  backdrop-filter: blur(var(--dsh-ag-sidebar-glass-blur, 16px)) saturate(1.22);
  border: 1px solid color-mix(in srgb, var(--dsw-alias-border-l2) var(--dsh-ag-sidebar-glass-border-alpha, 54%), rgba(255, 255, 255, 0.12));
  box-shadow: 0 12px 32px var(--dsh-ag-sidebar-glass-shadow-dark, rgba(0, 0, 0, 0.30)), inset 0 1px 0 rgba(255, 255, 255, 0.09);
}

/* 形状 B：贴边栏（紧贴左缘通栏形态） */
html[data-painted-realm-active="1"][data-painted-realm-sidebar="docked"] [data-dsh-ag-full-frame="1"]:not([data-sidebar-drawer]):not([data-sidebar-collapsed="true"]) [data-slot="sidebar"] {
  padding: 0;
}

html[data-painted-realm-active="1"]:not([data-painted-realm-glass-clear="1"])[data-painted-realm-sidebar="docked"] [data-dsh-ag-full-frame="1"]:not([data-sidebar-drawer]):not([data-sidebar-collapsed="true"]) > :has(> [data-slot="sidebar"])::before {
  inset: 0;
  border-radius: 0;
  background: color-mix(in srgb, var(--dsw-alias-bg-layer-2) var(--dsh-ag-sidebar-glass-alpha, 48%), transparent);
  backdrop-filter: blur(var(--dsh-ag-sidebar-glass-blur, 16px)) saturate(1.18);
  border: none;
  box-shadow: inset -1px 0 0 color-mix(in srgb, var(--dsw-alias-border-l1) var(--dsh-ag-sidebar-glass-border-alpha, 54%), rgba(255, 255, 255, 0.32));
}

html[data-painted-realm-active="1"]:not([data-painted-realm-glass-clear="1"])[data-painted-realm-sidebar="docked"] body[data-ds-dark-theme] [data-dsh-ag-full-frame="1"]:not([data-sidebar-drawer]):not([data-sidebar-collapsed="true"]) > :has(> [data-slot="sidebar"])::before {
  background: color-mix(in srgb, var(--dsw-alias-bg-layer-1) var(--dsh-ag-sidebar-glass-alpha-dark, 44%), transparent);
  backdrop-filter: blur(var(--dsh-ag-sidebar-glass-blur, 16px)) saturate(1.20);
  box-shadow: inset -1px 0 0 rgba(255, 255, 255, 0.08);
}

/* 对话背景 6 方案（全部仅在对话态 [data-phase="active"] 生效，首页 hero 100% 保持纯净原图，绝不改动对话排版字体与用户/思考/工具规则） */
/* 方案 2（veil 轻纱）、方案 3（blur 景深）、方案 4（mist 柔雾）：整面全幅覆盖，完全自适应任意列宽与宽表格 */
html[data-painted-realm-active="1"]:is([data-painted-realm-veil="veil"], [data-painted-realm-veil="blur"], [data-painted-realm-veil="mist"]) [data-dsh-ag-stage="1"][data-phase="active"]::before {
  content: "";
  position: absolute;
  inset: 0;
  z-index: 0;
  pointer-events: none;
  transition: background-color 0.22s ease, backdrop-filter 0.22s ease;
}

html[data-painted-realm-active="1"][data-painted-realm-veil="veil"] [data-dsh-ag-stage="1"][data-phase="active"]::before {
  background: color-mix(in srgb, var(--dsw-alias-bg-layer-2) 34%, transparent);
}
html[data-painted-realm-active="1"][data-painted-realm-veil="veil"] body[data-ds-dark-theme] [data-dsh-ag-stage="1"][data-phase="active"]::before {
  background: color-mix(in srgb, var(--dsw-alias-bg-base) 38%, transparent);
}

html[data-painted-realm-active="1"][data-painted-realm-veil="blur"] [data-dsh-ag-stage="1"][data-phase="active"]::before {
  background: transparent;
  backdrop-filter: blur(10px) saturate(1.08);
}

html[data-painted-realm-active="1"][data-painted-realm-veil="mist"] [data-dsh-ag-stage="1"][data-phase="active"]::before {
  background: color-mix(in srgb, var(--dsw-alias-bg-layer-2) 26%, transparent);
  backdrop-filter: blur(8px) saturate(1.06);
}
html[data-painted-realm-active="1"][data-painted-realm-veil="mist"] body[data-ds-dark-theme] [data-dsh-ag-stage="1"][data-phase="active"]::before {
  background: color-mix(in srgb, var(--dsw-alias-bg-base) 30%, transparent);
  backdrop-filter: blur(8px) saturate(1.06);
}

/* 方案 5（halo 描边）：不动背景一像素，仅在 Agent 正文文字周围叠加细腻柔光托底（排除代码块与按钮） */
html[data-painted-realm-active="1"][data-painted-realm-veil="halo"] [data-dsh-ag-stage="1"][data-phase="active"] [data-chat-group-part="response"] {
  text-shadow: 0 0 8px rgba(255, 255, 255, 0.92), 0 0 18px rgba(255, 255, 255, 0.72), 0 1px 3px rgba(255, 255, 255, 0.85);
}
html[data-painted-realm-active="1"][data-painted-realm-veil="halo"] body[data-ds-dark-theme] [data-dsh-ag-stage="1"][data-phase="active"] [data-chat-group-part="response"] {
  text-shadow: 0 1px 6px rgba(0, 0, 0, 0.92), 0 0 16px rgba(0, 0, 0, 0.76), 0 0 2px rgba(0, 0, 0, 0.95);
}
html[data-painted-realm-active="1"][data-painted-realm-veil="halo"] [data-dsh-ag-stage="1"][data-phase="active"] [data-chat-group-part="response"] :is(.md-code-block, .md-code-block *, pre, pre *, code, button) {
  text-shadow: none !important;
}

/* 方案 7（bubble 气泡）：仅给 Agent 正文回答套用主题微润釉色磨砂气泡，100% 适配可调列宽且不碰字体风格规则 */
html[data-painted-realm-active="1"][data-painted-realm-veil="bubble"] [data-dsh-ag-stage="1"][data-phase="active"] :is(
  [data-chat-group-part="response"]:not([hidden]):not(:empty):not(:has(> [data-slot="conversation.chat.node"]:empty)),
  [data-chat-flow-kind="assistant-step"]:not([data-chat-group-part]):not([hidden]):not(:empty):not(:has(> [data-slot="conversation.chat.node"]:empty)):not(:has([data-variant="think"])):has(:is(p, pre, ul, ol, h1, h2, h3, blockquote, table))
) {
  background: var(--dsh-ag-agent-bubble-bg, rgba(255, 255, 255, 0.86)) !important;
  border: 1px solid var(--dsh-ag-agent-bubble-border, var(--dsw-alias-border-l2)) !important;
  border-radius: var(--dsw-radius-lg, 16px) !important;
  corner-shape: var(--dsh-ag-corner-shape, superellipse(1.65));
  padding: 13px 17px !important;
  backdrop-filter: blur(14px) saturate(1.12);
  box-shadow: 0 5px 20px var(--dsh-ag-agent-bubble-shadow, rgba(15, 23, 42, 0.06)), inset 0 1px 0 var(--dsh-ag-agent-bubble-highlight, rgba(255, 255, 255, 0.72));
  transition: background-color 0.2s ease, border-color 0.2s ease, box-shadow 0.2s ease;
}

html[data-painted-realm-active="1"][data-painted-realm-veil="bubble"] body[data-ds-dark-theme] [data-dsh-ag-stage="1"][data-phase="active"] :is(
  [data-chat-group-part="response"]:not([hidden]):not(:empty):not(:has(> [data-slot="conversation.chat.node"]:empty)),
  [data-chat-flow-kind="assistant-step"]:not([data-chat-group-part]):not([hidden]):not(:empty):not(:has(> [data-slot="conversation.chat.node"]:empty)):not(:has([data-variant="think"])):has(:is(p, pre, ul, ol, h1, h2, h3, blockquote, table))
) {
  box-shadow: 0 7px 24px var(--dsh-ag-agent-bubble-shadow, rgba(0, 0, 0, 0.30)), inset 0 1px 0 var(--dsh-ag-agent-bubble-highlight, rgba(255, 255, 255, 0.08));
}

html[data-painted-realm-active="1"][data-painted-realm-veil="bubble"] [data-dsh-ag-stage="1"][data-phase="active"] [data-chat-group-part="response"] .md-table-wide {
  width: 100% !important;
  max-width: 100% !important;
  margin-left: 0 !important;
  padding-left: 0 !important;
  padding-right: 0 !important;
  overflow-x: auto;
}

html[data-painted-realm-active="1"][data-painted-realm-veil="bubble"] [data-dsh-ag-stage="1"][data-phase="active"] :is(
  [data-chat-group-part="response"],
  [data-chat-flow-kind="assistant-step"]
)[hidden],
html[data-painted-realm-active="1"][data-painted-realm-veil="bubble"] [data-dsh-ag-stage="1"][data-phase="active"] [hidden] :is(
  [data-chat-group-part="response"],
  [data-chat-flow-kind="assistant-step"]
) {
  background: transparent !important;
  border: none !important;
  padding: 0 !important;
  margin: 0 !important;
  box-shadow: none !important;
  backdrop-filter: none !important;
}

/* 对话主舞台：通过官方 conversation.hero.frame HOC + Portal 将 7 层背景挂载在 [data-dsh-ag-stage="1"] 首子节点，
   让插画完整覆盖包括顶部 40px 工具栏在内的整块主画布，彻底消灭顶栏独立色带 */
html[data-painted-realm-active="1"] [data-dsh-ag-stage="1"] {
  position: relative;
  overflow: hidden;
  border-radius: inherit;
}

.dsh-ag-backdrop-slot {
  position: absolute;
  inset: 0;
  z-index: 0;
  pointer-events: none;
  border-radius: inherit;
  overflow: hidden;
}

/* 树序在 .dsh-ag-backdrop-slot 之后的 header 与 [data-conversation-content] 保持 z-index: auto，
   按 CSS Painting Order 必定绘制在 z-index: 0 背景之上且不产生新 stacking context；显式排除 .dsh-ag-mascot-dock 避免压住其 absolute 定位 */
html[data-painted-realm-active="1"] [data-dsh-ag-stage="1"] > :not(.dsh-ag-backdrop-slot):not(.dsh-ag-mascot-dock) {
  position: relative;
}

/* 清除对话框底栏在首页和对话页的实色渐变遮挡，使插画从顶到底连贯透出 */
html[data-painted-realm-active="1"] [data-dsh-ag-stage="1"] [data-composer-seat] {
  background: transparent !important;
}

/* 对话页输入框与聊天滚动区硬件物理隔离（纯 CSS、零 JS、0 像素破坏底部插画、彻底终结快速滚轮闪动漏字）：
   1. 滚动容器保持 position: static 并用 margin-bottom 让出输入框实时高度（--dsh-composer-height），
      由浏览器硬件 overflow-y: auto 在输入框顶边直接硬截断聊天内容；
   2. 输入框底座用 position: absolute 逃出滚动盒裁切框，贴在外层 position: relative 的对话容器底部；
   3. 聊天视图内将局部 --dsh-composer-height 归零，使「回到底部」按钮与右侧进度条自动精准归位。 */
html[data-painted-realm-active="1"] [data-dsh-ag-stage="1"][data-phase="active"] [data-conversation-content][data-content-phase="active"] [data-conversation-scroll]:not(:has([data-conversation-composer-overlay])) {
  position: static !important;
  margin-bottom: var(--dsh-composer-height, 152px);
}

html[data-painted-realm-active="1"] [data-dsh-ag-stage="1"][data-phase="active"] [data-conversation-content][data-content-phase="active"] [data-conversation-scroll]:not(:has([data-conversation-composer-overlay])) > [data-composer-seat] {
  position: absolute !important;
  left: 0 !important;
  right: var(--dsh-scrollbar-width, 0px) !important;
  bottom: 0 !important;
  margin-top: 0 !important;
  background: transparent !important;
}

html[data-painted-realm-active="1"] [data-dsh-ag-stage="1"][data-phase="active"] [data-conversation-content][data-content-phase="active"] [data-conversation-scroll]:not(:has([data-conversation-composer-overlay])) > [data-slot="conversation.session"] > * {
  --dsh-composer-height: 0px;
  padding-bottom: 8px;
}

/* 保护输入框内部编辑区与滚动区完全透明，严禁任何背景色块误染 */
html[data-painted-realm-active="1"] [data-composer-card] :where([data-input-scroll], [contenteditable]) {
  background: transparent !important;
}

/* 对话输入框采用海盐半透明磨砂玻璃（--dsh-ag-glass-card），保留 DSH 原版紧凑间距不撑散 */
html[data-painted-realm-active="1"] [data-composer-card] {
  background: var(--dsh-ag-glass-card, var(--dsw-specific-input-major)) !important;
  border: 1px solid var(--dsw-alias-border-l2) !important;
  box-shadow: 0 8px 28px rgba(10, 22, 48, 0.10), inset 0 1px 0 rgba(255, 255, 255, 0.24) !important;
}

/* 设置弹窗强制使用 100% 不透明实色，彻底杜绝看到下一层界面文字的透视问题 */
html[data-painted-realm-active="1"] [data-shortcut-modal="settings"] {
  background: var(--dsw-alias-bg-layer-2) !important;
}

/* 左侧栏底部微弱氛围光晕（保留左侧栏自身主题填充色，不破坏原生布局与对比度） */
html[data-painted-realm-active="1"] :has(> [data-slot="sidebar"]) {
  position: relative;
}

html[data-painted-realm-active="1"] :has(> [data-slot="sidebar"])::after {
  content: "";
  position: absolute;
  left: 0;
  right: 0;
  bottom: 0;
  height: 120px;
  background: radial-gradient(ellipse at 50% 100%, var(--wave-box-base, transparent) 0%, transparent 72%);
  pointer-events: none;
  z-index: 0;
  opacity: 0.65;
}

/* 全窗画布模式下关闭侧边栏底部截断光晕，保持整体干净无断层 */
html[data-painted-realm-active="1"] [data-dsh-ag-full-frame="1"]:not([data-sidebar-drawer]) :has(> [data-slot="sidebar"])::after {
  display: none !important;
}

/* 润色滚动条 */
html[data-painted-realm-active="1"] ::-webkit-scrollbar {
  width: 6px;
  height: 6px;
}
html[data-painted-realm-active="1"] ::-webkit-scrollbar-track {
  background: transparent;
}
html[data-painted-realm-active="1"] ::-webkit-scrollbar-thumb {
  background: var(--dsw-alias-scrollbar-bg-l1);
  border-radius: 999px;
}
html[data-painted-realm-active="1"] ::-webkit-scrollbar-thumb:hover {
  background: var(--dsw-alias-scrollbar-hover-l1);
}

/* ============== 1:1 复刻可视化原型的 7 层主画布氛围背景 ============== */
.dsh-ag-backdrop {
  position: absolute;
  inset: 0;
  z-index: 0;
  pointer-events: none;
  border-radius: inherit;
  corner-shape: inherit;
  overflow: hidden;
  opacity: var(--dsh-ag-opacity, 0.9);
  transition: opacity 0.25s ease;
}

.dsh-ag-sky {
  position: absolute;
  inset: 0;
  background: var(--scene-sky-grad);
  transition: background 0.3s ease;
}

.dsh-ag-mesh {
  position: absolute;
  inset: -8%;
  background:
    radial-gradient(ellipse 62% 52% at 14% 16%, var(--scene-mesh-a, transparent) 0%, transparent 68%),
    radial-gradient(ellipse 56% 48% at 86% 20%, var(--scene-mesh-b, transparent) 0%, transparent 66%),
    radial-gradient(ellipse 72% 46% at 54% 92%, var(--scene-mesh-c, transparent) 0%, transparent 72%);
  animation: artMeshBreathe 16s ease-in-out infinite;
  transition: opacity 0.28s ease;
}

.dsh-ag-img {
  position: absolute;
  inset: 0;
  background-size: cover;
  background-position: center;
  background-repeat: no-repeat;
  transition: opacity 0.32s ease, filter 0.32s ease;
}

.dsh-ag-svg {
  position: absolute;
  inset: 0;
  width: 100%;
  height: 100%;
  pointer-events: none;
}

.dsh-ag-svg .scenery-art-svg,
.dsh-ag-svg .scenery-ambient-particles {
  position: absolute;
  inset: 0;
  width: 100%;
  height: 100%;
  display: block;
}

.dsh-ag-svg .scenery-ambient-particles {
  opacity: 0.65;
}

.dsh-ag-stars {
  position: absolute;
  inset: 0;
  opacity: var(--scene-stars-opacity, 0);
  background-image:
    radial-gradient(1.5px 1.5px at 14% 18%, #fff 90%, transparent),
    radial-gradient(2px 2px at 28% 12%, var(--scene-sparkle-a, #bfe5ff) 90%, transparent),
    radial-gradient(1.5px 1.5px at 48% 24%, #fff 90%, transparent),
    radial-gradient(2px 2px at 68% 14%, var(--scene-sparkle-b, #ffe9b8) 90%, transparent),
    radial-gradient(1.5px 1.5px at 84% 28%, #fff 90%, transparent),
    radial-gradient(1.2px 1.2px at 36% 32%, #fff 90%, transparent),
    radial-gradient(1.5px 1.5px at 76% 36%, var(--scene-sparkle-a, #bfe5ff) 90%, transparent);
  transition: opacity 0.25s ease;
}

.dsh-ag-grain {
  position: absolute;
  inset: 0;
  opacity: var(--scene-grain-opacity, 0.028);
  background-image: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='160' height='160' viewBox='0 0 160 160'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.82' numOctaves='3' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='160' height='160' filter='url(%23n)' opacity='0.9'/%3E%3C/svg%3E");
  mix-blend-mode: overlay;
}

/* 1:1 还原原型护眼柔光罩（极简/二次元 0.24，矢量 0.34，像素 0.32；对话态略增中心保护） */
.dsh-ag-veil {
  position: absolute;
  inset: 0;
  background: radial-gradient(
    ellipse 58% 52% at 50% 48%,
    var(--scene-center-veil, rgba(255, 255, 255, 0.42)) 0%,
    transparent 100%
  );
  opacity: var(--dsh-ag-veil-op, 0.24);
  transition: opacity 0.25s ease;
}

[data-phase="active"] .dsh-ag-veil,
[data-dsh-ag-full-frame="1"]:has([data-phase="active"]) .dsh-ag-veil {
  opacity: calc(var(--dsh-ag-veil-op, 0.24) + 0.16);
}

/* 背景流派差异化微调（严格遵守：极简办公下彻底无星点；全窗穿透下完整保留天空渐变/三色流光/微颗粒/柔光罩） */
html[data-painted-realm-bg="minimal"] .dsh-ag-img,
html[data-painted-realm-bg="minimal"] .dsh-ag-svg,
html[data-painted-realm-bg="minimal"] .dsh-ag-stars {
  display: none !important;
}
html[data-painted-realm-bg="minimal"] .dsh-ag-backdrop { --dsh-ag-veil-op: 0.24; }

html[data-painted-realm-bg="vector"] .dsh-ag-img { display: none !important; }
html[data-painted-realm-bg="vector"] .dsh-ag-backdrop { --dsh-ag-veil-op: 0.34; }
html[data-painted-realm-bg="vector"] .dsh-ag-svg {
  --scene-ink-strong: color-mix(in srgb, var(--dsw-alias-brand-primary) 42%, transparent);
  --scene-ink-soft: color-mix(in srgb, var(--dsw-alias-brand-primary) 24%, transparent);
  --scene-ink-faint: color-mix(in srgb, var(--dsw-alias-brand-primary) 13%, transparent);
}

html[data-painted-realm-bg="anime"] .dsh-ag-backdrop { --dsh-ag-veil-op: 0.24; }
html[data-painted-realm-bg="anime"] .dsh-ag-mesh { opacity: 0.32; }

html[data-painted-realm-bg="pixel"] .dsh-ag-svg { display: none !important; }
html[data-painted-realm-bg="pixel"] .dsh-ag-backdrop { --dsh-ag-veil-op: 0.32; }
html[data-painted-realm-bg="pixel"] .dsh-ag-img { image-rendering: auto; }

html[data-painted-realm-active="1"][data-painted-realm-theme="qwen"][data-painted-realm-bg="minimal"]
  body:not([data-ds-dark-theme]) g[clip-path="url(#dsh-wordmark-badge-clip)"] > path,
html[data-painted-realm-active="1"][data-painted-realm-theme="qwen"][data-painted-realm-bg="vector"]
  body:not([data-ds-dark-theme]) g[clip-path="url(#dsh-wordmark-badge-clip)"] > path {
  fill: #0C2056 !important;
}

/* 15 组背景 SVG 动态动画类（1:1 迁自可视化原型） */
.dsh-ag-backdrop .beach-foam-wave,
.dsh-ag-backdrop .scene-float-slow {
  animation: shoreRipple 5.8s ease-in-out infinite;
  transform-origin: center;
}
.dsh-ag-backdrop .beach-foam-wave-2,
.dsh-ag-backdrop .scene-float-alt {
  animation: shoreRipple 7.4s ease-in-out infinite reverse;
  transform-origin: center;
}
.dsh-ag-backdrop .art-drift-slow {
  animation: artDriftSlow 18s ease-in-out infinite;
  transform-origin: center;
}
.dsh-ag-backdrop .art-spin-slow {
  animation: artSpinSlow 96s linear infinite;
  transform-box: fill-box;
  transform-origin: center;
}
.dsh-ag-backdrop .art-spin-slow-rev {
  animation: artSpinSlow 128s linear infinite reverse;
  transform-box: fill-box;
  transform-origin: center;
}
.dsh-ag-backdrop .art-lantern-sway {
  animation: artLanternSway 6.4s ease-in-out infinite;
  transform-box: fill-box;
  transform-origin: top center;
}
.dsh-ag-backdrop .art-twinkle {
  animation: artTwinkle 4.2s ease-in-out infinite;
}
.dsh-ag-backdrop .art-twinkle-alt {
  animation: artTwinkle 5.8s ease-in-out infinite reverse;
}
.dsh-ag-backdrop .art-silk-drift {
  animation: artSilkDrift 11s ease-in-out infinite;
}
.dsh-ag-backdrop .art-wave-glide {
  animation: artWaveGlide 14s ease-in-out infinite;
}
.dsh-ag-backdrop .art-wave-glide-rev {
  animation: artWaveGlide 19s ease-in-out infinite reverse;
}
.dsh-ag-backdrop .art-ray-breathe {
  animation: artRayBreathe 7.5s ease-in-out infinite;
}
.dsh-ag-backdrop .art-whale-float {
  animation: artWhaleFloat 9s ease-in-out infinite;
  transform-origin: center;
}
.dsh-ag-backdrop .art-ripple-expand {
  animation: artRippleExpand 5.4s ease-out infinite;
  transform-box: fill-box;
  transform-origin: center;
}
.dsh-ag-backdrop .art-meteor-shoot {
  animation: artMeteorShoot 6.8s cubic-bezier(0.2, 0.7, 0.3, 1) infinite;
  opacity: 0;
}
.dsh-ag-backdrop .art-meteor-long {
  animation: artMeteorLong 8.4s cubic-bezier(0.18, 0.72, 0.28, 1) infinite;
  opacity: 0;
}
.dsh-ag-backdrop .art-dust-rise {
  animation: artDustRise 8s ease-in-out infinite;
}

/* ============== 左侧栏选中会话专属激活特效（精准锁定左侧会话树，真实内联 DOM 驱动，不碰 border-inline） ============== */
html[data-painted-realm-active="1"] [data-dsh-ag-selected-row="1"] {
  position: relative;
  overflow: hidden;
  isolation: isolate;
  background-color: var(--wave-box-base, rgba(130, 198, 234, 0.22)) !important;
  box-shadow:
    inset 0 0 0 1px var(--dsw-alias-border-selected),
    0 3px 14px var(--wave-glow, rgba(74, 144, 217, 0.16)),
    inset 0 1px 0 rgba(255, 255, 255, 0.22) !important;
}

html[data-painted-realm-active="1"] [data-dsh-ag-selected-row="1"] > :not(.dsh-ag-fx-layer) {
  position: relative;
  z-index: 1;
}

.dsh-ag-fx-layer {
  position: absolute;
  inset: 0;
  z-index: 0;
  pointer-events: none;
  overflow: hidden;
  border-radius: inherit;
}

/* 1. DeepSeek 专属：三层海浪循环滚动 */
.dsh-ag-fx-layer .wave-bob {
  position: absolute;
  inset: 0;
  animation: fxBob var(--wave-bob-duration, 2.5s) ease-in-out infinite;
}
.dsh-ag-fx-layer .wave-track {
  position: absolute;
  left: 0;
  bottom: -2px;
  width: 200%;
  height: 100%;
  display: flex;
  animation: fxScrollX var(--wave-duration, 4.8s) linear infinite;
  will-change: transform;
}
.dsh-ag-fx-layer .wave-track.back {
  bottom: 0;
  opacity: 0.72;
  animation: fxScrollXRev calc(var(--wave-duration, 4.8s) * 1.45) linear infinite;
}
.dsh-ag-fx-layer .wave-track svg {
  width: 50%;
  height: 100%;
  flex-shrink: 0;
}

/* 2. Claude 专属：太阳光耀扫光 + 暖金辉光粒子 */
.dsh-ag-fx-layer .fx-sunrays {
  position: absolute;
  inset: 0;
  overflow: hidden;
}
.dsh-ag-fx-layer .fx-sunbeam {
  position: absolute;
  top: -40%;
  left: -45%;
  width: 55%;
  height: 180%;
  background: linear-gradient(90deg, transparent 0%, var(--fx-ray-core, rgba(255, 190, 96, 0.34)) 45%, var(--fx-ray-edge, rgba(255, 236, 178, 0.56)) 52%, transparent 100%);
  transform: skewX(-24deg);
  animation: fxSunSweep calc(var(--wave-duration, 4.8s) * 0.92) ease-in-out infinite;
}
.dsh-ag-fx-layer .fx-sunbeam.sub {
  width: 32%;
  opacity: 0.65;
  animation-duration: calc(var(--wave-duration, 4.8s) * 1.35);
  animation-delay: -1.4s;
}
.dsh-ag-fx-layer .fx-sunburst-svg {
  position: absolute;
  inset: 0;
  width: 100%;
  height: 100%;
  animation: fxPulseSoft calc(var(--wave-bob-duration, 2.5s) * 1.2) ease-in-out infinite;
}

/* 3. GPT 白龙专属：银白龙尾双轨盘绕游动 */
.dsh-ag-fx-layer .fx-dragon-aura {
  position: absolute;
  inset: 0;
  background: radial-gradient(ellipse at 75% 50%, var(--fx-dragon-glow, rgba(216, 228, 246, 0.30)), transparent 68%);
  animation: fxPulseSoft var(--wave-bob-duration, 2.5s) ease-in-out infinite;
}
.dsh-ag-fx-layer .fx-dragon-svg {
  position: absolute;
  left: 0;
  top: 0;
  width: 200%;
  height: 100%;
  display: flex;
  animation: fxScrollX calc(var(--wave-duration, 4.8s) * 1.1) linear infinite;
}
.dsh-ag-fx-layer .fx-dragon-svg.rev {
  opacity: 0.72;
  animation: fxScrollXRev calc(var(--wave-duration, 4.8s) * 1.5) linear infinite;
}
.dsh-ag-fx-layer .fx-dragon-svg svg {
  width: 50%;
  height: 100%;
  flex-shrink: 0;
}

/* 4. 千问专属：中式青花折扇扇折光泽流转 */
.dsh-ag-fx-layer .fx-fan-wrap {
  position: absolute;
  inset: 0;
}
.dsh-ag-fx-layer .fx-fan-svg {
  position: absolute;
  inset: 0;
  width: 100%;
  height: 100%;
  transform-origin: 90% 110%;
  animation: fxFanBreathe calc(var(--wave-duration, 4.8s) * 1.05) ease-in-out infinite;
}
.dsh-ag-fx-layer .fx-fan-sheen {
  position: absolute;
  inset: 0;
  background: linear-gradient(108deg, transparent 22%, var(--fx-fan-glow, rgba(214, 176, 98, 0.28)) 48%, transparent 74%);
  transform: translateX(-100%);
  animation: fxFanSheen calc(var(--wave-duration, 4.8s) * 0.95) ease-in-out infinite;
}

/* 5. 哈吉米 Gemini 专属：幻彩流星雨幕 */
.dsh-ag-fx-layer .fx-warp-aurora {
  position: absolute;
  inset: -35% -55%;
  background: linear-gradient(
    118deg,
    rgba(79, 140, 255, 0.30) 0%,
    rgba(184, 107, 255, 0.36) 24%,
    rgba(255, 114, 186, 0.32) 48%,
    rgba(70, 229, 245, 0.30) 72%,
    rgba(255, 209, 102, 0.28) 92%,
    rgba(79, 140, 255, 0.30) 100%
  );
  background-size: 260% 260%;
  animation: fxGalaxyFlow calc(var(--wave-duration, 4.8s) * 0.78) linear infinite;
}
.dsh-ag-fx-layer .fx-mshower-svg {
  position: absolute;
  inset: 0;
  width: 100%;
  height: 100%;
}
.dsh-ag-fx-layer .fx-mini-meteor {
  animation: fxMiniMeteor calc(var(--wave-duration, 4.8s) * 0.52) cubic-bezier(0.2, 0.7, 0.3, 1) infinite;
  opacity: 0;
}

/* 静止档位下暂停所有动效 */
html[data-painted-realm-wave="off"] .dsh-ag-mesh,
html[data-painted-realm-wave="off"] .dsh-ag-backdrop *,
html[data-painted-realm-wave="off"] .dsh-ag-fx-layer *,
html[data-painted-realm-wave="off"] .dsh-ag-hero-mascot-btn {
  animation-play-state: paused !important;
}

/* 输入框、菜单与卡片的顺滑超椭圆润色 */
html[data-painted-realm-active="1"] [data-composer-card] {
  border-radius: var(--dsw-radius-xl, 24px) !important;
  corner-shape: var(--dsh-ag-corner-shape, superellipse(1.65));
  backdrop-filter: blur(16px) saturate(1.1);
  transition: border-color 0.2s ease, box-shadow 0.2s ease;
}

html[data-painted-realm-active="1"] :where([role="treeitem"], [role="menuitem"], [role="option"]) {
  border-radius: var(--dsw-radius-sm, 12px) !important;
  corner-shape: var(--dsh-ag-corner-shape, superellipse(1.65));
}

html[data-painted-realm-active="1"] :where(.md-code-block, [data-action-card]) {
  border-radius: var(--dsw-radius-md, 16px) !important;
  corner-shape: var(--dsh-ag-corner-shape, superellipse(1.65));
}

html[data-painted-realm-active="1"] :where([role="menu"], [role="dialog"]) {
  border-radius: var(--dsw-radius-lg, 20px) !important;
  corner-shape: var(--dsh-ag-corner-shape, superellipse(1.65));
}

/* 仅首页显示的轻巧可点吉祥物（92px 紧凑比例，随输入框右上角自适应防遮挡） */
.dsh-ag-hero-mascot-layer {
  position: absolute;
  z-index: 12;
  pointer-events: none;
  width: 92px;
  height: 92px;
  transition: opacity 0.2s ease;
}

.dsh-ag-hero-mascot-btn {
  width: 100%;
  height: 100%;
  padding: 0;
  border: none !important;
  background: transparent !important;
  box-shadow: none !important;
  outline: none;
  pointer-events: auto;
  cursor: pointer;
  display: block;
  filter: drop-shadow(0 4px 10px rgba(18, 32, 68, 0.13));
  animation: dshAgMascotFloat 3.8s ease-in-out infinite;
  transition: transform 0.18s cubic-bezier(0.22, 1, 0.36, 1), opacity 0.2s ease;
}

.dsh-ag-hero-mascot-btn:hover {
  transform: translateY(-3px) scale(1.05);
}

.dsh-ag-hero-mascot-btn:active {
  transform: scale(0.95);
}

.dsh-ag-hero-mascot-btn img {
  width: 100%;
  height: 100%;
  object-fit: contain;
  display: block;
  user-select: none;
  -webkit-user-drag: none;
  transition: filter 0.22s ease;
}

/* 夜间模式下吉祥物柔光融合：压低刺眼白昼高光，投影化作主题夜色环境光 */
body[data-ds-dark-theme] .dsh-ag-hero-mascot-btn {
  filter: drop-shadow(0 8px 18px var(--wave-glow, rgba(8, 16, 36, 0.58)));
}
body[data-ds-dark-theme] .dsh-ag-hero-mascot-btn img {
  filter: brightness(0.76) saturate(0.92) contrast(1.03);
}
body[data-ds-dark-theme] .dsh-ag-hero-mascot-btn:hover img {
  filter: brightness(0.92) saturate(0.96) contrast(1.02);
}

/* 悬停吉祥物右上角淡出的极简收起小按钮 */
.dsh-ag-mascot-hide-btn {
  position: absolute;
  top: 2px;
  right: 2px;
  z-index: 2;
  width: 18px;
  height: 18px;
  padding: 0;
  border-radius: 999px;
  border: 1px solid var(--dsw-alias-border-l2);
  background: var(--dsw-alias-bg-layer-2);
  color: var(--dsw-alias-label-secondary);
  font-size: 13px;
  font-weight: 600;
  line-height: 1;
  display: grid;
  place-items: center;
  cursor: pointer;
  pointer-events: none;
  opacity: 0;
  transform: scale(0.86);
  box-shadow: 0 2px 8px rgba(10, 18, 36, 0.16);
  transition: opacity 0.16s ease, transform 0.16s ease, color 0.14s ease, border-color 0.14s ease;
}

.dsh-ag-hero-mascot-layer:hover .dsh-ag-mascot-hide-btn,
.dsh-ag-mascot-hide-btn:focus-visible {
  opacity: 0.92;
  pointer-events: auto;
  transform: scale(1);
}

.dsh-ag-mascot-hide-btn:hover {
  color: var(--dsw-alias-label-primary);
  border-color: var(--dsw-alias-border-selected);
}

/* 收起吉祥物及对话页常驻输入框右上角的极轻巧半透明主题微标（position: absolute !important 防止被父舞台规则顶掉） */
.dsh-ag-mascot-dock {
  position: absolute !important;
  z-index: 20;
  width: 24px;
  height: 24px;
  padding: 0;
  border-radius: 999px;
  border: 1px solid var(--dsw-alias-border-l2);
  background: var(--dsw-alias-bg-layer-2);
  color: var(--dsw-alias-brand-primary);
  display: grid;
  place-items: center;
  cursor: pointer;
  pointer-events: auto;
  opacity: 0.52;
  box-shadow: 0 2px 10px rgba(10, 18, 36, 0.14);
  transition: opacity 0.18s ease, transform 0.18s cubic-bezier(0.22, 1, 0.36, 1), border-color 0.16s ease;
}

.dsh-ag-mascot-dock:hover,
.dsh-ag-mascot-dock:focus-visible {
  opacity: 1;
  transform: translateY(-1px) scale(1.06);
  border-color: var(--dsw-alias-border-selected);
}

.dsh-ag-mascot-dock:active {
  transform: scale(0.94);
}

/* ============== 对话风格（回涟 vs 原版）严格隔离：切至「原版」时立即 100% 回归 DSH 原生字体与无框排版 ============== */
html[data-painted-realm-active="1"] {
  --dsh-ag-ui-font: "DSH AG Inter", "Noto Sans SC", "PingFang SC", "Hiragino Sans GB", "Microsoft YaHei", -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif;
  --dsh-ag-serif-font: "DSH AG Noto Serif", Georgia, "Noto Sans SC", "PingFang SC", "Hiragino Sans GB", "Microsoft YaHei", sans-serif;
  --dsh-ag-mono-font: "DSH AG JetBrains Mono", "Cascadia Code", "Cascadia Mono", ui-monospace, SFMono-Regular, Menlo, Consolas, "Noto Sans SC", "PingFang SC", "Hiragino Sans GB", "Microsoft YaHei", monospace;
}

html[data-painted-realm-active="1"][data-painted-realm-chat="curated"] {
  --dsw-font-family: var(--dsh-ag-ui-font);
  --ds-font-family-code: var(--dsh-ag-mono-font);
}

/* 在 body 上读取继承自 html 的 --dsh-code-font-size（避免 html 自引用循环），为代码块提供舒适保底字号 */
html[data-painted-realm-active="1"][data-painted-realm-chat="curated"] body {
  --dsh-ag-effective-code-size: max(13px, var(--dsh-code-font-size, 11px));
  --dsh-ag-effective-code-lh: calc(var(--dsh-ag-effective-code-size) * 1.62);
  --dsh-ag-effective-code-small-size: max(12.5px, var(--dsh-code-font-size, 11px));
  --dsh-ag-effective-code-small-lh: calc(var(--dsh-ag-effective-code-small-size) * 1.54);
  --dsw-font-markdown-code-block: var(--dsh-ag-effective-code-size) / var(--dsh-ag-effective-code-lh) var(--ds-font-family-code);
  --dsw-font-markdown-code-block-font-size: var(--dsh-ag-effective-code-size);
  --dsw-font-markdown-code-block-line-height: var(--dsh-ag-effective-code-lh);
  --dsw-font-markdown-code-block-small: var(--dsh-ag-effective-code-small-size) / var(--dsh-ag-effective-code-small-lh) var(--ds-font-family-code);
  --dsw-font-markdown-code-block-small-font-size: var(--dsh-ag-effective-code-small-size);
  --dsw-font-markdown-code-block-small-line-height: var(--dsh-ag-effective-code-small-lh);
}

html[data-painted-realm-active="1"][data-painted-realm-chat="curated"] .md-code-block {
  border: 0.5px solid color-mix(in srgb, var(--dsw-alias-border-l2) 72%, transparent);
}

/* 1. 用户聊天气泡（回涟模式：干净纯粹低饱和主题纸感/夜色琉璃块） */
html[data-painted-realm-active="1"][data-painted-realm-chat="curated"] [data-message-bubble] {
  background: var(--dsw-specific-bubble) !important;
  border: 1px solid var(--dsh-ag-bubble-border, var(--dsw-alias-border-l2)) !important;
  border-radius: var(--dsw-radius-lg, 16px) !important;
  corner-shape: var(--dsh-ag-corner-shape, superellipse(1.65));
  box-shadow: 0 2px 10px rgba(15, 23, 42, 0.045) !important;
  font-family: var(--dsh-ag-ui-font) !important;
  line-height: 1.62;
  transition: background-color 0.2s ease, border-color 0.2s ease, box-shadow 0.2s ease;
}

html[data-painted-realm-active="1"][data-painted-realm-chat="curated"] body[data-ds-dark-theme] [data-message-bubble] {
  box-shadow: 0 3px 14px rgba(0, 0, 0, 0.22), inset 0 1px 0 rgba(255, 255, 255, 0.05) !important;
}

/* 青釉日间用户气泡采用烟雨黛蓝（#314A6B）+ 暖白字，局部锁定文字令牌防止宣纸浅色模式将其染暗（仅回涟排版） */
html[data-painted-realm-active="1"][data-painted-realm-chat="curated"][data-painted-realm-theme="qwen"] body:not([data-ds-dark-theme]) [data-message-bubble] {
  --dsw-alias-label-primary: #F8F9FB;
  --dsw-alias-label-secondary: #D8E4F2;
  color: #F8F9FB !important;
  box-shadow: 0 4px 16px rgba(15, 28, 52, 0.22), inset 0 1px 0 rgba(205, 220, 238, 0.22) !important;
}
html[data-painted-realm-active="1"][data-painted-realm-chat="curated"][data-painted-realm-theme="qwen"] body:not([data-ds-dark-theme]) [data-message-bubble] a[href] {
  color: #F5DCA0 !important;
  text-decoration-color: rgba(245, 220, 160, 0.55) !important;
}
html[data-painted-realm-active="1"][data-painted-realm-chat="curated"][data-painted-realm-theme="qwen"] body:not([data-ds-dark-theme]) [data-message-bubble] code {
  background: rgba(255, 255, 255, 0.14) !important;
  color: #FFFFFF !important;
}

/* 2. Agent 思考气泡（思考一条框一条，轻雾云朵感；解除折叠态 24px size containment 防文字裁切；严格排除 [hidden]） */
html[data-painted-realm-active="1"][data-painted-realm-chat="curated"] [data-variant="think"]:not([hidden]):not(:empty) {
  background: var(--dsh-ag-think-bubble-bg, rgba(242, 246, 252, 0.64)) !important;
  border: 1px solid var(--dsh-ag-think-bubble-border, var(--dsw-alias-border-l2)) !important;
  border-left: 2.5px solid color-mix(in srgb, var(--dsh-ag-reasoning-accent, var(--dsw-alias-brand-primary)) 58%, transparent) !important;
  border-radius: var(--dsw-radius-md, 13px) !important;
  corner-shape: var(--dsh-ag-corner-shape, superellipse(1.65));
  padding: 5px 12px !important;
  backdrop-filter: blur(10px) saturate(1.08);
  color: var(--dsw-alias-label-secondary);
  height: auto !important;
  min-height: calc(32px + var(--dsh-content-font-delta, 0px));
  contain: layout style !important;
  box-shadow: 0 2px 10px rgba(15, 23, 42, 0.035);
}

html[data-painted-realm-active="1"][data-painted-realm-chat="curated"] [data-variant="think"][data-expanded] [data-disclosure-header] {
  background: transparent !important;
  border-radius: var(--dsw-radius-xs, 6px);
  padding-inline: 2px;
}

/* 3. Agent 工具调用 / 执行步骤气泡（步骤一组框一条，紧凑玻璃工程卡，严格排除 [hidden] 及空壳） */
html[data-painted-realm-active="1"][data-painted-realm-chat="curated"] :is(
  [data-step-process]:not([hidden]):not(:empty):has(> :not([hidden]):not(:empty)),
  [data-chat-flow-kind="tool-call"]:not([data-turn-process-member]):not([hidden]):not(:empty)
) {
  background: var(--dsh-ag-step-bubble-bg, rgba(244, 248, 254, 0.68)) !important;
  border: 1px solid var(--dsh-ag-step-bubble-border, var(--dsw-alias-border-l2)) !important;
  border-radius: var(--dsw-radius-md, 13px) !important;
  corner-shape: var(--dsh-ag-corner-shape, superellipse(1.65));
  padding: 7px 12px !important;
  backdrop-filter: blur(10px) saturate(1.08);
  box-shadow: 0 2px 12px rgba(15, 23, 42, 0.04);
}

/* 若思考气泡嵌套在工具步骤卡片内部，自动轻量化避免堆叠厚重感 */
html[data-painted-realm-active="1"][data-painted-realm-chat="curated"] [data-step-process] [data-variant="think"] {
  box-shadow: none;
  margin-block: 2px;
}

/* 彻底消灭 DSH hidden="until-found" 与已完成折叠组残留的扁扁空框（保留 Ctrl+F 折叠搜寻能力但将外壳背景/边框/内边距完全归零） */
html[data-painted-realm-active="1"][data-painted-realm-chat="curated"] :is(
  [data-step-process],
  [data-variant="think"],
  [data-chat-flow-kind="tool-call"]
)[hidden],
html[data-painted-realm-active="1"][data-painted-realm-chat="curated"] [hidden] :is(
  [data-step-process],
  [data-variant="think"],
  [data-chat-flow-kind="tool-call"]
),
html[data-painted-realm-active="1"][data-painted-realm-chat="curated"] [data-step-process][data-group-expanded-mode]:not(:has([data-step-process-content] > :not([hidden]):not(:empty))) {
  background: transparent !important;
  border: none !important;
  padding: 0 !important;
  margin: 0 !important;
  min-height: 0 !important;
  box-shadow: none !important;
  backdrop-filter: none !important;
}

/* 5. Claude 韵味混排字体与正文细节（仅回涟风格生效：西文 Noto Serif 衬线 + 中文无锯齿现代黑体） */
html[data-painted-realm-active="1"][data-painted-realm-chat="curated"] [data-chat-group-part="response"] {
  line-height: 1.74;
}

html[data-painted-realm-active="1"][data-painted-realm-chat="curated"] [data-chat-group-part="response"] :is(p, li, blockquote, h1, h2, h3, h4) {
  font-family: var(--dsh-ag-serif-font) !important;
}

html[data-painted-realm-active="1"][data-painted-realm-chat="curated"] [data-chat-group-part="response"] :is(h1, h2, h3, h4) {
  letter-spacing: -0.01em;
  color: var(--dsw-alias-label-primary);
}

html[data-painted-realm-active="1"][data-painted-realm-chat="curated"] [data-chat-group-part="response"] :is(h1, h2, h3) {
  font-weight: 500;
}

html[data-painted-realm-active="1"][data-painted-realm-chat="curated"] [data-phase="hero"] :has([data-dsh-ag-hero-mark="1"]) + span > span:first-child {
  font-family: var(--dsh-ag-serif-font) !important;
  font-weight: 400;
  letter-spacing: 0.01em;
}

html[data-painted-realm-active="1"][data-painted-realm-chat="curated"] [data-chat-group-part="response"] h2 {
  padding-bottom: 4px;
  border-bottom: 1px solid color-mix(in srgb, var(--dsw-alias-border-l1) 78%, transparent);
}

html[data-painted-realm-active="1"][data-painted-realm-chat="curated"] [data-chat-group-part="response"] h3 {
  color: var(--dsw-alias-brand-text, var(--dsw-alias-label-primary));
}

html[data-painted-realm-active="1"][data-painted-realm-chat="curated"] [data-chat-group-part="response"] strong {
  font-weight: 600;
  color: var(--dsw-alias-label-primary);
}

html[data-painted-realm-active="1"][data-painted-realm-chat="curated"] [data-chat-group-part="response"] hr {
  border: none;
  height: 1px;
  margin: 14px 0;
  background: linear-gradient(90deg, transparent, var(--dsw-alias-border-l2) 18%, var(--dsw-alias-border-l2) 82%, transparent);
}

html[data-painted-realm-active="1"][data-painted-realm-chat="curated"] [data-chat-group-part="response"] :is(ul, ol) > li::marker {
  color: color-mix(in srgb, var(--dsw-alias-brand-primary) 72%, var(--dsw-alias-label-secondary));
  font-weight: 600;
}

html[data-painted-realm-active="1"][data-painted-realm-chat="curated"] [data-chat-group-part="response"] blockquote {
  border-left: 2.5px solid var(--dsw-alias-brand-primary);
  background: var(--dsh-ag-reasoning-bg, transparent);
  padding: 6px 12px;
  margin: 6px 0;
  border-radius: 0 var(--dsw-radius-sm, 8px) var(--dsw-radius-sm, 8px) 0;
  color: var(--dsw-alias-label-secondary);
}

/* 超链接 / 网址全面美化：主题品牌链接色 + 精致半透明细下划线 + 悬停主题柔和底衬 */
html[data-painted-realm-active="1"][data-painted-realm-chat="curated"] :is([data-chat-group-part="response"], [data-chat-group-part="reasoning"], [data-message-bubble], [data-variant="think"]) a[href] {
  color: var(--dsw-alias-link) !important;
  text-decoration: underline !important;
  text-decoration-thickness: 1px !important;
  text-underline-offset: 3px !important;
  text-decoration-color: color-mix(in srgb, var(--dsw-alias-link) 38%, transparent) !important;
  border-radius: 4px;
  padding: 0 2px;
  margin: 0 -2px;
  transition: color 0.15s ease, background-color 0.15s ease, text-decoration-color 0.15s ease;
}

html[data-painted-realm-active="1"][data-painted-realm-chat="curated"] :is([data-chat-group-part="response"], [data-chat-group-part="reasoning"], [data-message-bubble], [data-variant="think"]) a[href]:hover {
  background-color: var(--dsh-ag-link-hover-bg, rgba(30, 96, 145, 0.10));
  text-decoration-color: var(--dsw-alias-link) !important;
}

html[data-painted-realm-active="1"][data-painted-realm-chat="curated"] [data-chat-group-part="response"] :not(pre) > code {
  font-family: var(--dsh-ag-mono-font) !important;
  font-size: 0.89em;
  padding: 1px 5px;
  border-radius: 5px;
  background: var(--dsw-alias-markdown-inline-code);
  border: 0.5px solid color-mix(in srgb, var(--dsw-alias-border-l2) 70%, transparent);
}

html[data-painted-realm-active="1"][data-painted-realm-chat="curated"] [data-chat-group-part="response"] :is(code, pre, kbd, samp) {
  font-family: var(--dsh-ag-mono-font) !important;
  font-variant-numeric: tabular-nums;
}

html[data-painted-realm-active="1"][data-painted-realm-chat="curated"] [data-chat-group-part="response"] :is([data-code-block-banner], button) {
  font-family: var(--dsh-ag-ui-font) !important;
}

html[data-painted-realm-active="1"][data-painted-realm-chat="curated"] [data-chat-group-part="response"] table {
  border-color: var(--dsw-alias-border-l2);
}

html[data-painted-realm-active="1"][data-painted-realm-chat="curated"] [data-chat-group-part="response"] th {
  background: var(--dsh-ag-reasoning-bg, var(--dsw-alias-bg-layer-1));
  color: var(--dsw-alias-label-primary);
}

/* 6. 「深度求索中，用时 X 秒 …」运行态胶囊重塑（回涟模式为渐隐细光丝 + 主题微光胶囊；原版模式还原原生样式但保持主题色令牌） */
html[data-painted-realm-active="1"][data-painted-realm-chat="curated"] [data-chat-running] > span[aria-hidden="true"]:first-of-type {
  background: linear-gradient(
    90deg,
    transparent 0%,
    color-mix(in srgb, var(--dsw-alias-brand-primary) 28%, transparent) 18%,
    color-mix(in srgb, var(--dsw-alias-border-l2) 55%, transparent) 60%,
    transparent 100%
  ) !important;
}

html[data-painted-realm-active="1"][data-painted-realm-chat="curated"] [data-chat-running] > span:last-of-type {
  padding: 0 12px 0 9px !important;
  border-radius: 999px !important;
  background: var(--dsh-ag-running-pill-bg, rgba(30, 96, 145, 0.08)) !important;
  border: 1px solid var(--dsh-ag-running-pill-border, rgba(30, 96, 145, 0.22)) !important;
  box-shadow: 0 2px 10px var(--wave-glow, rgba(30, 96, 145, 0.08)) !important;
  backdrop-filter: blur(8px);
  font-weight: 500;
  letter-spacing: 0.01em;
}

/* 7. 工具调用与代码块栏：等宽数字对齐 + 细腻主题框线 */
html[data-painted-realm-active="1"] :is([data-turn-process], [data-turn-process-tool-calls]) {
  font-variant-numeric: tabular-nums;
}

html[data-painted-realm-active="1"][data-painted-realm-chat="curated"] [data-code-block-banner] {
  font-family: var(--dsh-ag-ui-font);
  border-bottom: 0.5px solid var(--dsw-alias-border-l2);
}

/* ============== 右键吉祥物快捷换肤浮层 ============== */
.dsh-ag-quick-popover {
  position: fixed;
  z-index: 1200;
  width: 328px;
  max-width: calc(100vw - 24px);
  max-height: calc(100vh - 24px);
  overflow-y: auto;
  padding: 12px;
  border-radius: var(--dsw-radius-lg, 18px);
  corner-shape: var(--dsh-ag-corner-shape, superellipse(1.65));
  background: var(--dsw-menu-surface-fill, var(--dsw-alias-bg-layer-3));
  border: 1px solid var(--dsw-alias-border-l2);
  box-shadow: 0 18px 42px rgba(8, 16, 40, 0.28), 0 0 0 1px rgba(255, 255, 255, 0.08) inset;
  backdrop-filter: blur(18px) saturate(1.2);
  color: var(--dsw-alias-label-primary);
  display: flex;
  flex-direction: column;
  gap: 10px;
  font-family: inherit;
  animation: dshAgPopIn 0.16s cubic-bezier(0.22, 1, 0.36, 1);
}

.dsh-ag-qp-head {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 8px;
  flex-wrap: nowrap;
}

.dsh-ag-qp-title {
  display: flex;
  align-items: center;
  gap: 6px;
  font-size: 12.5px;
  font-weight: 700;
  min-width: 0;
  flex: 1;
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
}

.dsh-ag-qp-head-actions {
  display: flex;
  align-items: center;
  gap: 4px;
  flex-shrink: 0;
  flex-wrap: nowrap;
}

.dsh-ag-qp-iconbtn {
  appearance: none;
  border: 1px solid var(--dsw-alias-border-l2);
  background: var(--dsw-alias-bg-layer-2);
  color: var(--dsw-alias-label-secondary);
  border-radius: var(--dsw-radius-xs, 6px);
  height: 24px;
  padding: 0 8px;
  font-size: 11px;
  font-weight: 600;
  font-family: inherit;
  white-space: nowrap;
  flex-shrink: 0;
  cursor: pointer;
  display: inline-flex;
  align-items: center;
  justify-content: center;
}

.dsh-ag-qp-iconbtn:hover {
  color: var(--dsw-alias-label-primary);
  border-color: var(--dsw-alias-border-selected);
}

.dsh-ag-qp-iconbtn.is-active {
  background: var(--dsw-alias-button-primary-fill);
  color: var(--dsw-alias-label-primary-foreground);
  border-color: transparent;
}

.dsh-ag-qp-gear {
  display: inline-flex;
  align-items: center;
}

/* 快捷浮层 → 完整设置模态 */
.dsh-ag-fsm-backdrop {
  position: fixed;
  inset: 0;
  z-index: 1300;
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 24px;
  background: rgba(6, 12, 28, 0.42);
  animation: dshAgPopIn 0.16s cubic-bezier(0.22, 1, 0.36, 1);
}

.dsh-ag-fsm {
  width: min(840px, 100%);
  max-height: calc(100vh - 48px);
  display: flex;
  flex-direction: column;
  border-radius: var(--dsw-radius-lg, 18px);
  corner-shape: var(--dsh-ag-corner-shape, superellipse(1.65));
  background: var(--dsw-menu-surface-fill, var(--dsw-alias-bg-layer-3));
  border: 1px solid var(--dsw-alias-border-l2);
  box-shadow: 0 24px 64px rgba(8, 16, 40, 0.34);
  overflow: hidden;
  color: var(--dsw-alias-label-primary);
}

.dsh-ag-fsm-head {
  flex: 0 0 auto;
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 12px;
  padding: 12px 16px;
  border-bottom: 1px solid var(--dsw-alias-border-l1);
}

.dsh-ag-fsm-title {
  font-size: 13px;
  font-weight: 700;
}

.dsh-ag-fsm-body {
  flex: 1 1 auto;
  overflow-y: auto;
  padding: 14px 16px 20px;
}

/* 极简日间 / 夜间双图标分段切换开关 */
.dsh-ag-mode-switch {
  display: inline-flex;
  align-items: center;
  gap: 2px;
  padding: 2px;
  height: 24px;
  box-sizing: border-box;
  border-radius: 999px;
  border: 1px solid var(--dsw-alias-border-l2);
  background: var(--dsw-alias-bg-layer-2);
  flex-shrink: 0;
}

.dsh-ag-mode-btn {
  appearance: none;
  border: none;
  background: transparent;
  color: var(--dsw-alias-label-secondary);
  width: 24px;
  height: 18px;
  border-radius: 999px;
  padding: 0;
  cursor: pointer;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  transition: background 0.14s ease, color 0.14s ease;
}

.dsh-ag-mode-btn:hover {
  color: var(--dsw-alias-label-primary);
}

.dsh-ag-mode-btn.is-active {
  background: var(--dsw-alias-button-primary-fill);
  color: var(--dsw-alias-label-primary-foreground);
}

.dsh-ag-qp-block {
  display: flex;
  flex-direction: column;
  gap: 5px;
}

.dsh-ag-qp-label {
  font-size: 11px;
  font-weight: 600;
  color: var(--dsw-alias-label-secondary);
  display: flex;
  align-items: center;
  justify-content: space-between;
}

.dsh-ag-qp-themes {
  display: grid;
  grid-template-columns: repeat(5, minmax(0, 1fr));
  gap: 5px;
}

.dsh-ag-qp-girl {
  appearance: none;
  border: 1.5px solid var(--dsw-alias-border-l1);
  background: var(--dsw-alias-bg-layer-2);
  color: var(--dsw-alias-label-secondary);
  border-radius: var(--dsw-radius-sm, 10px);
  padding: 5px 2px 4px;
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 3px;
  cursor: pointer;
  font-family: inherit;
  transition: transform 0.12s ease, border-color 0.12s ease, background 0.12s ease;
}

.dsh-ag-qp-girl:hover {
  border-color: var(--dsw-alias-border-selected);
  color: var(--dsw-alias-label-primary);
  transform: translateY(-1px);
}

.dsh-ag-qp-girl.is-active {
  border-color: var(--dsw-alias-brand-primary);
  background: color-mix(in srgb, var(--dsw-alias-brand-primary) 14%, var(--dsw-alias-bg-layer-2));
  color: var(--dsw-alias-label-primary);
  font-weight: 700;
}

.dsh-ag-qp-girl-av {
  width: 28px;
  height: 28px;
  border-radius: 8px;
  padding: 2px;
  display: grid;
  place-items: center;
}

.dsh-ag-qp-girl-av img {
  width: 100%;
  height: 100%;
  object-fit: contain;
}

.dsh-ag-qp-girl-name {
  font-size: 10.5px;
  line-height: 1.1;
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
  max-width: 100%;
}

.dsh-ag-qp-chips {
  display: flex;
  flex-wrap: wrap;
  gap: 4px;
}

.dsh-ag-qp-chip {
  appearance: none;
  border: 1px solid var(--dsw-alias-border-l1);
  background: var(--dsw-alias-bg-layer-2);
  color: var(--dsw-alias-label-secondary);
  border-radius: var(--dsw-radius-xs, 7px);
  padding: 4px 8px;
  font-size: 11px;
  font-weight: 500;
  font-family: inherit;
  cursor: pointer;
  transition: all 0.12s ease;
}

.dsh-ag-qp-chip:hover {
  color: var(--dsw-alias-label-primary);
  border-color: var(--dsw-alias-border-selected);
}

.dsh-ag-qp-chip.is-active {
  background: var(--dsw-alias-button-primary-fill);
  color: var(--dsw-alias-label-primary-foreground);
  border-color: transparent;
  font-weight: 600;
}

.dsh-ag-qp-foot {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 6px;
  padding-top: 6px;
  border-top: 1px solid var(--dsw-alias-border-l1);
}

/* 品牌槽位图标 */
.dsh-ag-brand-mark {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  color: var(--dsw-alias-brand-primary);
  line-height: 0;
}

/* 设置页面板样式（全部采用 --dsw-* 原生令牌） */
.dsh-ag-settings {
  display: flex;
  flex-direction: column;
  gap: 16px;
  padding: 4px 2px 24px;
  color: var(--dsw-alias-label-primary);
}

.dsh-ag-banner {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 12px;
  padding: 14px 16px;
  border-radius: var(--dsw-radius-lg, 16px);
  border: 1px solid var(--dsw-alias-border-l2);
  background: var(--dsw-alias-bg-layer-2);
}

.dsh-ag-banner-left {
  display: flex;
  align-items: center;
  gap: 12px;
  min-width: 0;
}

.dsh-ag-banner-badge {
  width: 38px;
  height: 38px;
  border-radius: 11px;
  display: grid;
  place-items: center;
  color: #fff;
  flex-shrink: 0;
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.16);
}

.dsh-ag-banner-title {
  font-size: 14.5px;
  font-weight: 700;
  margin: 0;
}

.dsh-ag-banner-sub {
  font-size: 12px;
  color: var(--dsw-alias-label-secondary);
  margin: 2px 0 0;
}

.dsh-ag-banner-actions {
  display: flex;
  align-items: center;
  gap: 8px;
  flex-shrink: 0;
}

.dsh-ag-btn {
  appearance: none;
  border: 1px solid var(--dsw-alias-border-l2);
  background: var(--dsw-alias-bg-layer-3);
  color: var(--dsw-alias-label-primary);
  border-radius: var(--dsw-radius-sm, 8px);
  padding: 6px 12px;
  font-size: 12px;
  font-weight: 600;
  font-family: inherit;
  cursor: pointer;
  transition: border-color 0.15s ease, background 0.15s ease;
}

.dsh-ag-btn:hover {
  border-color: var(--dsw-alias-border-selected);
  background: var(--dsw-alias-card-fill-hover);
}

.dsh-ag-btn.is-primary {
  background: var(--dsw-alias-button-primary-fill);
  color: var(--dsw-alias-label-primary-foreground);
  border-color: transparent;
}

.dsh-ag-btn.is-primary:hover {
  background: var(--dsw-alias-button-primary-hover);
}

.dsh-ag-section {
  padding: 14px 16px;
  border-radius: var(--dsw-radius-lg, 16px);
  border: 1px solid var(--dsw-alias-border-l1);
  background: var(--dsw-alias-bg-layer-1);
  display: flex;
  flex-direction: column;
  gap: 12px;
}

.dsh-ag-section-title {
  font-size: 13px;
  font-weight: 700;
  color: var(--dsw-alias-label-primary);
  margin: 0;
  display: flex;
  align-items: center;
  justify-content: space-between;
}

.dsh-ag-section-hint {
  font-size: 11.5px;
  font-weight: 400;
  color: var(--dsw-alias-label-tertiary);
}

/* 支持作者区块：低调一行，不抢设置页其它控件 */
.dsh-ag-support-desc {
  margin: 0;
  font-size: 12.5px;
  line-height: 1.65;
  color: var(--dsw-alias-label-secondary);
}

.dsh-ag-support-link {
  align-self: flex-start;
  display: inline-flex;
  align-items: center;
  gap: 6px;
  padding: 7px 15px;
  border-radius: 999px;
  font-size: 12.5px;
  font-weight: 600;
  text-decoration: none;
  cursor: pointer;
  color: var(--dsw-alias-brand-text, var(--dsw-alias-brand-primary));
  border: 1px solid var(--dsw-alias-border-l1);
  background: var(--dsw-alias-bg-layer-2);
  transition: background 0.18s ease, border-color 0.18s ease;
}

.dsh-ag-support-link:hover {
  background: var(--dsw-alias-bg-layer-3);
  border-color: var(--dsw-alias-brand-primary);
}

.dsh-ag-support-note {
  margin: 0;
  font-size: 11px;
  line-height: 1.65;
  color: var(--dsw-alias-label-tertiary);
}

.dsh-ag-theme-grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(175px, 1fr));
  gap: 10px;
}

.dsh-ag-theme-card {
  appearance: none;
  text-align: left;
  padding: 10px 11px;
  border-radius: var(--dsw-radius-md, 12px);
  border: 1.5px solid var(--dsw-alias-border-l2);
  background: var(--dsw-alias-bg-layer-2);
  color: var(--dsw-alias-label-primary);
  display: flex;
  align-items: center;
  gap: 10px;
  cursor: pointer;
  font-family: inherit;
  transition: transform 0.14s ease, border-color 0.14s ease, box-shadow 0.14s ease;
}

.dsh-ag-theme-card:hover {
  border-color: var(--dsw-alias-border-selected);
  transform: translateY(-1px);
}

.dsh-ag-theme-card.is-active {
  border-color: var(--dsw-alias-brand-primary);
  box-shadow: 0 0 0 2px color-mix(in srgb, var(--dsw-alias-brand-primary) 22%, transparent);
}

.dsh-ag-theme-avatar {
  width: 40px;
  height: 40px;
  border-radius: 10px;
  padding: 3px;
  flex-shrink: 0;
  display: grid;
  place-items: center;
}

.dsh-ag-theme-avatar img {
  width: 100%;
  height: 100%;
  object-fit: contain;
}

.dsh-ag-theme-meta {
  min-width: 0;
  flex: 1;
}

.dsh-ag-theme-name {
  font-size: 12.5px;
  font-weight: 700;
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
}

.dsh-ag-theme-fx {
  font-size: 11px;
  color: var(--dsw-alias-label-secondary);
  margin-top: 2px;
  display: flex;
  align-items: center;
  gap: 5px;
}

.dsh-ag-seg {
  display: flex;
  flex-wrap: wrap;
  gap: 6px;
}

.dsh-ag-chip {
  appearance: none;
  border: 1px solid var(--dsw-alias-border-l2);
  background: var(--dsw-alias-bg-layer-2);
  color: var(--dsw-alias-label-secondary);
  border-radius: var(--dsw-radius-sm, 8px);
  padding: 6px 12px;
  font-size: 12px;
  font-weight: 500;
  font-family: inherit;
  cursor: pointer;
  transition: all 0.14s ease;
}

.dsh-ag-chip:hover {
  color: var(--dsw-alias-label-primary);
  border-color: var(--dsw-alias-border-selected);
}

.dsh-ag-chip.is-active {
  background: var(--dsw-alias-button-primary-fill);
  color: var(--dsw-alias-label-primary-foreground);
  border-color: transparent;
  font-weight: 600;
}

.dsh-ag-sliders {
  display: flex;
  flex-direction: column;
  gap: 10px;
}

.dsh-ag-slider-row {
  display: grid;
  grid-template-columns: 92px 1fr 52px;
  align-items: center;
  gap: 12px;
  font-size: 12.5px;
}

.dsh-ag-slider-row input[type="range"] {
  width: 100%;
  accent-color: var(--dsw-alias-brand-primary);
  cursor: pointer;
}

.dsh-ag-slider-val {
  text-align: right;
  font-variant-numeric: tabular-nums;
  color: var(--dsw-alias-brand-text, var(--dsw-alias-brand-primary));
  font-weight: 600;
}

.dsh-ag-switch-row {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 12px;
}

.dsh-ag-switch-desc {
  font-size: 11.5px;
  color: var(--dsw-alias-label-secondary);
  margin-top: 2px;
}

/* 动画关键帧（背景 SVG + 5 套会话激活特效 + 吉祥物） */
@keyframes dshAgMascotFloat {
  0%, 100% { transform: translateY(0); }
  50% { transform: translateY(-4px); }
}
@keyframes dshAgPopIn {
  from { opacity: 0; transform: translateY(4px) scale(0.96); }
  to { opacity: 1; transform: translateY(0) scale(1); }
}
@keyframes artMeshBreathe {
  0%, 100% { transform: scale(1) translate3d(0, 0, 0); }
  50% { transform: scale(1.035) translate3d(0.8%, -0.8%, 0); }
}
@keyframes artLanternSway {
  0%, 100% { transform: rotate(-2.2deg); }
  50% { transform: rotate(2.4deg); }
}
@keyframes artTwinkle {
  0%, 100% { opacity: 0.32; }
  50% { opacity: 0.96; }
}
@keyframes artSilkDrift {
  0%, 100% { transform: translate3d(0, 0, 0); }
  50% { transform: translate3d(10px, -6px, 0); }
}
@keyframes artMeteorLong {
  0% { transform: translate3d(40px, -24px, 0); opacity: 0; }
  6% { opacity: 0.95; }
  28% { transform: translate3d(-290px, 168px, 0); opacity: 0; }
  100% { transform: translate3d(-290px, 168px, 0); opacity: 0; }
}
@keyframes artDriftSlow {
  0%, 100% { transform: translateY(0px) translateX(0px); }
  50% { transform: translateY(-5px) translateX(6px); }
}
@keyframes artSpinSlow {
  from { transform: rotate(0deg); }
  to { transform: rotate(360deg); }
}
@keyframes artWaveGlide {
  0%, 100% { transform: translateX(0px) translateY(0px); }
  50% { transform: translateX(18px) translateY(-4px); }
}
@keyframes artRayBreathe {
  0%, 100% { opacity: 0.48; }
  50% { opacity: 0.92; }
}
@keyframes artWhaleFloat {
  0%, 100% { transform: translateY(0px) rotate(0deg); }
  50% { transform: translateY(-9px) rotate(-0.8deg); }
}
@keyframes artRippleExpand {
  0% { transform: scale(0.45); opacity: 0.72; }
  100% { transform: scale(1.45); opacity: 0; }
}
@keyframes artMeteorShoot {
  0% { transform: translate(0px, 0px); opacity: 0; }
  8% { opacity: 0.95; }
  32% { transform: translate(-220px, 128px); opacity: 0; }
  100% { transform: translate(-220px, 128px); opacity: 0; }
}
@keyframes artDustRise {
  0%, 100% { transform: translateY(6px); opacity: 0.35; }
  50% { transform: translateY(-12px); opacity: 0.88; }
}
@keyframes shoreRipple {
  0%, 100% { transform: translateY(0px) translateX(0px); }
  50% { transform: translateY(-6px) translateX(8px); }
}

@keyframes fxScrollX {
  0% { transform: translateX(0); }
  100% { transform: translateX(-50%); }
}
@keyframes fxScrollXRev {
  0% { transform: translateX(-50%); }
  100% { transform: translateX(0); }
}
@keyframes fxBob {
  0%, 100% { transform: translateY(1px); }
  50% { transform: translateY(-2px); }
}
@keyframes fxSunSweep {
  0% { left: -55%; opacity: 0.35; }
  50% { opacity: 1; }
  100% { left: 118%; opacity: 0.35; }
}
@keyframes fxPulseSoft {
  0%, 100% { opacity: 0.62; }
  50% { opacity: 1; }
}
@keyframes fxFanBreathe {
  0%, 100% { transform: scale(1) rotate(0deg); }
  50% { transform: scale(1.035) rotate(-1.6deg); }
}
@keyframes fxFanSheen {
  0% { transform: translateX(-110%); }
  100% { transform: translateX(120%); }
}
@keyframes fxMiniMeteor {
  0% { transform: translate3d(38px, -18px, 0); opacity: 0; }
  12% { opacity: 1; }
  70% { transform: translate3d(-128px, 46px, 0); opacity: 0; }
  100% { transform: translate3d(-128px, 46px, 0); opacity: 0; }
}
@keyframes fxGalaxyFlow {
  0% { background-position: 0% 50%; }
  100% { background-position: 200% 50%; }
}
`;
  }

  function usesPaperLightVariant(theme, cfg) {
    return Boolean(
      theme &&
      theme.tokenOverridesPaper &&
      (cfg.bgStyle === 'anime' || cfg.bgStyle === 'pixel')
    );
  }

  function buildDynamicVarsCss(cfg, dark) {
    const theme = THEME_DATA.themes[cfg.theme] || THEME_DATA.themes.deepseek;
    const mode = dark
      ? 'dark'
      : (usesPaperLightVariant(theme, cfg) && theme.sceneVars.lightPaper ? 'lightPaper' : 'light');
    const sceneVars = theme.sceneVars[mode] || {};
    const lines = [];

    for (const [k, v] of Object.entries(sceneVars)) {
      lines.push(`  ${k}: ${v};`);
    }

    for (const [k, base] of Object.entries(THEME_DATA.baseRadii)) {
      lines.push(`  --dsw-radius-${k}: ${Math.round(base * cfg.radiusScale)}px;`);
    }

    lines.push(`  --dsh-windows-content-radius: ${Math.round(14 * cfg.radiusScale)}px;`);
    lines.push(`  --dsh-ag-corner-shape: superellipse(${cfg.cornerExp.toFixed(2)});`);
    lines.push(`  --dsw-corner-shape: superellipse(${cfg.cornerExp.toFixed(2)});`);
    lines.push(`  --dsh-ag-opacity: ${cfg.beachOpacity.toFixed(2)};`);

    const glassPct = Math.round(cfg.sidebarGlassOpacity * 100);
    const glassDarkPct = Math.round(Math.max(0, cfg.sidebarGlassOpacity * 0.92) * 100);
    const glassBorderPct = Math.round(Math.min(0.85, 0.18 + cfg.sidebarGlassOpacity * 0.75) * 100);
    const glassLightShadow = (0.03 + cfg.sidebarGlassOpacity * 0.16).toFixed(3);
    const glassDarkShadow = (0.10 + cfg.sidebarGlassOpacity * 0.44).toFixed(3);
    lines.push(`  --dsh-ag-sidebar-glass-alpha: ${glassPct}%;`);
    lines.push(`  --dsh-ag-sidebar-glass-alpha-dark: ${glassDarkPct}%;`);
    lines.push(`  --dsh-ag-sidebar-glass-blur: ${cfg.sidebarGlassBlur}px;`);
    lines.push(`  --dsh-ag-sidebar-glass-border-alpha: ${glassBorderPct}%;`);
    lines.push(`  --dsh-ag-sidebar-glass-shadow-light: rgba(15, 23, 42, ${glassLightShadow});`);
    lines.push(`  --dsh-ag-sidebar-glass-shadow-dark: rgba(0, 0, 0, ${glassDarkShadow});`);

    const waveDuration = cfg.wave === 'lively' ? '4.8s' : cfg.wave === 'gentle' ? '9.2s' : '0s';
    const bobDuration = cfg.wave === 'lively' ? '2.5s' : cfg.wave === 'gentle' ? '4.5s' : '0s';
    lines.push(`  --wave-duration: ${waveDuration};`);
    lines.push(`  --wave-bob-duration: ${bobDuration};`);

    return `html[data-painted-realm-active="1"] {\n${lines.join('\n')}\n}\n`;
  }

  function createConfigStore() {
    let config = (() => {
      try {
        if (typeof localStorage !== 'undefined') {
          const raw = localStorage.getItem(STORAGE_KEY);
          if (raw) return normalizeConfig(JSON.parse(raw));
        }
      } catch {
        // ignore storage failure
      }
      return normalizeConfig(DEFAULT_CONFIG);
    })();

    const listeners = new Set();
    let saveTimer = null;

    function notify() {
      for (const fn of listeners) {
        try {
          fn(config);
        } catch {
          // ignore subscriber error
        }
      }
    }

    function persistLocal(next) {
      try {
        if (typeof localStorage !== 'undefined') {
          localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
        }
      } catch {
        // ignore storage quota errors
      }
    }

    function pushRemote(next) {
      if (typeof fetch !== 'function') return;
      if (saveTimer) clearTimeout(saveTimer);
      saveTimer = setTimeout(() => {
        saveTimer = null;
        fetch(apiUrl('config'), {
          method: 'PUT',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(next),
        }).catch(() => {});
      }, 220);
    }

    function setConfig(patchOrUpdater) {
      const patch = typeof patchOrUpdater === 'function' ? patchOrUpdater(config) : patchOrUpdater;
      config = normalizeConfig({ ...config, ...patch });
      persistLocal(config);
      pushRemote(config);
      notify();
      return config;
    }

    function resetConfig() {
      config = normalizeConfig(DEFAULT_CONFIG);
      persistLocal(config);
      pushRemote(config);
      notify();
      return config;
    }

    async function hydrateFromHost() {
      if (typeof fetch !== 'function') return;
      try {
        const res = await fetch(apiUrl('config'), { method: 'GET' });
        if (!res.ok) return;
        const data = await res.json();
        if (data && data.ok && data.config) {
          config = normalizeConfig({ ...config, ...data.config });
          persistLocal(config);
          notify();
        }
      } catch {
        // host route unavailable in mock/offline tests
      }
    }

    function subscribe(fn) {
      listeners.add(fn);
      return () => listeners.delete(fn);
    }

    function getSnapshot() {
      return config;
    }

    function dispose() {
      if (saveTimer) {
        clearTimeout(saveTimer);
        saveTimer = null;
      }
      listeners.clear();
    }

    return { getSnapshot, setConfig, resetConfig, subscribe, hydrateFromHost, dispose };
  }

  function createThemeEmitter() {
    let dark = isHostDark();
    const listeners = new Set();

    function refresh() {
      const next = isHostDark();
      if (next !== dark) {
        dark = next;
        for (const fn of listeners) {
          try {
            fn(dark);
          } catch {
            // ignore
          }
        }
      }
    }

    function subscribe(fn) {
      listeners.add(fn);
      return () => listeners.delete(fn);
    }

    function getSnapshot() {
      return dark;
    }

    return { getSnapshot, refresh, subscribe };
  }

  function resizeSvg(svgMarkup, size) {
    return svgMarkup.replace(/width="24"\s+height="24"/, `width="${size}" height="${size}"`);
  }

  const ART_THEME_META = {
    deepseek: { name: '海屿', note: 'DeepSeek', fxShort: '海浪' },
    claude: { name: '晨曦', note: 'Claude', fxShort: '晨光' },
    gpt: { name: '云穹', note: 'GPT', fxShort: '银纹' },
    qwen: { name: '青釉', note: '千问', fxShort: '折扇' },
    gemini: { name: '星穹', note: 'Gemini', fxShort: '流星' },
  };

  const BG_STYLE_OPTS = [
    { id: 'minimal', label: '极简' },
    { id: 'vector', label: '几何' },
    { id: 'anime', label: '插画' },
    { id: 'pixel', label: '像素' },
  ];

  const SIDEBAR_GLASS_OPTS = [
    { id: 'floating', label: '悬浮卡', hint: '四周留白圆角浮卡' },
    { id: 'docked', label: '贴边栏', hint: '紧贴左缘通栏形态' },
  ];

  const READING_VEIL_OPTS = [
    { id: 'none', label: '原生', hint: '100% 原图裸字 · 完全不处理' },
    { id: 'veil', label: '轻纱', hint: '对话区整面均匀柔光薄纱' },
    { id: 'blur', label: '景深', hint: '对话背景大光圈光学虚化' },
    { id: 'mist', label: '柔雾', hint: '轻微景深虚化 + 轻薄柔纱' },
    { id: 'halo', label: '描边', hint: '不动背景 · 纯文字柔光托底' },
    { id: 'bubble', label: '气泡', hint: '主题微润釉色 Agent 正文气泡' },
  ];

  const SIDEBAR_GLASS_PRESETS = [
    { id: 'clear', label: '全透明', opacity: 0, blur: 0, hint: '纯粹无界 · 0% 浓度 / 0px 模糊' },
    { id: 'crystal', label: '水晶清透', opacity: 0.18, blur: 6, hint: '清透看画 · 浓度 18% / 模糊 6px' },
    { id: 'balanced', label: '轻雾磨砂', opacity: 0.48, blur: 16, hint: '平衡质感 · 浓度 48% / 模糊 16px' },
    { id: 'frosted', label: '浓雾专注', opacity: 0.72, blur: 26, hint: '柔和护眼 · 浓度 72% / 模糊 26px' },
  ];

  function getActiveGlassPresetId(cfg) {
    if (cfg.sidebarGlassOpacity <= 0.001 && Math.round(cfg.sidebarGlassBlur) === 0) return 'clear';
    const hit = SIDEBAR_GLASS_PRESETS.find(
      (p) => Math.abs(cfg.sidebarGlassOpacity - p.opacity) < 0.015 && Math.round(cfg.sidebarGlassBlur) === p.blur,
    );
    return hit ? hit.id : '';
  }

  const CHAT_STYLE_OPTS = [
    { id: 'curated', label: '回涟', hint: '优化字体与对话样式' },
    { id: 'native', label: '原版', hint: 'DSH 系统默认排版' },
  ];

  const SUN_ICON_SVG = '<svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2 12h2M20 12h2M4.93 19.07l1.41-1.41M17.66 6.34l1.41-1.41"/></svg>';
  const MOON_ICON_SVG = '<svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 3a6 6 0 0 0 9 9 9 9 0 1 1-9-9Z"/></svg>';

  function createComponents(React, ReactDOM, store, darkEmitter, onSetHostTheme) {
    const { createElement: h, Fragment, useEffect, useLayoutEffect, useRef, useState, useSyncExternalStore } = React;
    const createPortal = ReactDOM && typeof ReactDOM.createPortal === 'function' ? ReactDOM.createPortal : null;

    // 齿轮图标：虚线齿圈 + 中心圆，与浮层其它图标的 1.75 描边风格保持一致
    const GEAR_ICON_SVG = '<svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round"><circle cx="12" cy="12" r="3.2"/><circle cx="12" cy="12" r="7.6" stroke-dasharray="2.4 3.4"/></svg>';

    // 肥宅快乐水图标：吸管冷饮杯 + 碳酸气泡
    const COLA_ICON_SVG = '<svg width="15" height="15" viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M14.5 2.5L12.6 7" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"/><path d="M14.5 2.5L17.5 3.4" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"/><path d="M6.5 7H17.5L16.1 20.2C16 21 15.3 21.5 14.5 21.5H9.5C8.7 21.5 8 21 7.9 20.2L6.5 7Z" fill="rgba(230,46,45,0.14)" stroke="currentColor" stroke-width="1.75" stroke-linejoin="round"/><path d="M5.5 7H18.5" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"/><path d="M7.6 12.2H16.4L15.8 17.2H8.2L7.6 12.2Z" fill="#E62E2D" opacity="0.88"/><circle cx="10.4" cy="9.8" r="0.85" fill="currentColor"/><circle cx="13.8" cy="10.2" r="0.7" fill="currentColor"/></svg>';

    function DayNightSwitch({ dark, onSetMode }) {
      return h('div', {
        className: 'dsh-ag-mode-switch',
        role: 'group',
        'aria-label': '日间 / 夜间模式切换',
      }, [
        h('button', {
          key: 'light',
          type: 'button',
          className: `dsh-ag-mode-btn ${!dark ? 'is-active' : ''}`,
          onClick: () => { if (typeof onSetMode === 'function') onSetMode('light'); },
          title: '日间模式',
          'aria-label': '日间模式',
          'aria-pressed': String(!dark),
          dangerouslySetInnerHTML: { __html: SUN_ICON_SVG },
        }),
        h('button', {
          key: 'dark',
          type: 'button',
          className: `dsh-ag-mode-btn ${dark ? 'is-active' : ''}`,
          onClick: () => { if (typeof onSetMode === 'function') onSetMode('dark'); },
          title: '夜间模式',
          'aria-label': '夜间模式',
          'aria-pressed': String(dark),
          dangerouslySetInnerHTML: { __html: MOON_ICON_SVG },
        }),
      ]);
    }

    function usePluginState() {
      const cfg = useSyncExternalStore(store.subscribe, store.getSnapshot, store.getSnapshot);
      const dark = useSyncExternalStore(darkEmitter.subscribe, darkEmitter.getSnapshot, darkEmitter.getSnapshot);
      return { cfg, dark };
    }

    function SidebarBrandMark({ size = 20, className = '' }) {
      const { cfg } = usePluginState();
      if (!cfg.enabled) return null;
      const theme = THEME_DATA.themes[cfg.theme] || THEME_DATA.themes.deepseek;
      return h('span', {
        className: `dsh-ag-brand-mark ${className}`.trim(),
        'aria-hidden': 'true',
        dangerouslySetInnerHTML: { __html: resizeSvg(theme.iconSvg, size) },
      });
    }

    function HeroBrandMark({ size = 28, className = '' }) {
      const { cfg } = usePluginState();
      if (!cfg.enabled) return null;
      const theme = THEME_DATA.themes[cfg.theme] || THEME_DATA.themes.deepseek;
      return h('span', {
        className: `dsh-ag-brand-mark ${className}`.trim(),
        'data-dsh-ag-hero-mark': '1',
        'aria-hidden': 'true',
        dangerouslySetInnerHTML: { __html: resizeSvg(theme.iconSvg, size) },
      });
    }

    function QuickSwitchPopover({ isHero, anchorPos, animated, onToggleAnimated, onClose }) {
      const { cfg, dark } = usePluginState();
      const popRef = useRef(null);
      const modalRef = useRef(null);
      const [fullSettings, setFullSettings] = useState(false);
      const activeTheme = THEME_DATA.themes[cfg.theme] || THEME_DATA.themes.deepseek;
      const activeMeta = ART_THEME_META[activeTheme.id] || { name: activeTheme.name, note: '', fxShort: activeTheme.fxLabel };
      const activeChatStyleMeta = CHAT_STYLE_OPTS.find((f) => f.id === cfg.chatStyle) || CHAT_STYLE_OPTS[0];
      const activeSidebarGlassMeta = SIDEBAR_GLASS_OPTS.find((s) => s.id === cfg.sidebarGlass) || SIDEBAR_GLASS_OPTS[0];
      const activeReadingVeilMeta = READING_VEIL_OPTS.find((v) => v.id === cfg.readingVeil) || READING_VEIL_OPTS[1];
      const activeGlassPresetId = getActiveGlassPresetId(cfg);
      const activeGlassPresetMeta = SIDEBAR_GLASS_PRESETS.find((p) => p.id === activeGlassPresetId);
      const glassHint = activeGlassPresetMeta
        ? activeGlassPresetMeta.hint
        : `自定义 · 浓度 ${Math.round(cfg.sidebarGlassOpacity * 100)}% / 模糊 ${Math.round(cfg.sidebarGlassBlur)}px`;

      const waveOpts = [
        { id: 'lively', label: '灵动' },
        { id: 'gentle', label: '轻柔' },
        { id: 'off', label: '静止' },
      ];

      useEffect(() => {
        if (typeof document === 'undefined') return undefined;
        const onPointerDown = (e) => {
          const target = e.target;
          if (!target) return;
          if (popRef.current && popRef.current.contains(target)) return;
          if (modalRef.current && modalRef.current.contains(target)) return;
          if (target.closest && (
            target.closest('[data-painted-realm-hero-mascot="true"]') ||
            target.closest('[data-painted-realm-mascot-dock="true"]')
          )) return;
          onClose();
        };
        const onKeyDown = (e) => {
          if (e.key === 'Escape') {
            if (fullSettings) setFullSettings(false);
            else onClose();
          }
        };
        document.addEventListener('pointerdown', onPointerDown, true);
        document.addEventListener('keydown', onKeyDown, true);
        return () => {
          document.removeEventListener('pointerdown', onPointerDown, true);
          document.removeEventListener('keydown', onKeyDown, true);
        };
      }, [onClose, fullSettings]);

      const vw = typeof window !== 'undefined' ? window.innerWidth : 1280;
      const vh = typeof window !== 'undefined' ? window.innerHeight : 800;
      const popW = 328;
      const popH = Math.min(500, vh - 24);
      const left = Math.max(12, Math.min(vw - popW - 12, anchorPos.left - popW + 32));
      const top = anchorPos.top > popH + 24
        ? Math.max(12, anchorPos.top - popH - 10)
        : Math.max(12, Math.min(vh - popH - 12, anchorPos.bottom + 8));

      const content = h('div', {
        ref: popRef,
        className: 'dsh-ag-quick-popover',
        'data-painted-realm-quick-popover': 'true',
        role: 'dialog',
        'aria-label': `${activeMeta.name} 主题与画风设置`,
        style: { left: `${Math.round(left)}px`, top: `${Math.round(top)}px` },
      }, [
        h('div', { key: 'head', className: 'dsh-ag-qp-head' }, [
          h('div', { key: 't', className: 'dsh-ag-qp-title' }, [
            h('span', {
              key: 'ico',
              className: 'dsh-ag-brand-mark',
              dangerouslySetInnerHTML: { __html: resizeSvg(activeTheme.iconSvg, 15) },
            }),
            h('span', { key: 'nm' }, activeMeta.name),
          ]),
          h('div', { key: 'act', className: 'dsh-ag-qp-head-actions' }, [
            h(DayNightSwitch, {
              key: 'mode',
              dark,
              onSetMode: onSetHostTheme,
            }),
            isHero && cfg.showHeroMascot
              ? h('button', {
                  key: 'gif',
                  type: 'button',
                  className: `dsh-ag-qp-iconbtn ${animated ? 'is-active' : ''}`,
                  onClick: onToggleAnimated,
                  title: '切换静态 / 动态',
                }, animated ? '动态' : '静态')
              : null,
            isHero
              ? h('button', {
                  key: 'mascot-vis',
                  type: 'button',
                  className: 'dsh-ag-qp-iconbtn',
                  onClick: () => store.setConfig({ showHeroMascot: !cfg.showHeroMascot }),
                  title: cfg.showHeroMascot ? '收起吉祥物（专注办公）' : '召回吉祥物',
                }, cfg.showHeroMascot ? '收起' : '召回')
              : null,
            h('button', {
              key: 'gear',
              type: 'button',
              className: 'dsh-ag-qp-iconbtn',
              onClick: () => setFullSettings(true),
              title: '打开完整设置',
              'aria-label': '打开完整设置',
            }, h('span', {
              className: 'dsh-ag-qp-gear',
              dangerouslySetInnerHTML: { __html: GEAR_ICON_SVG },
            })),
            h('button', {
              key: 'close',
              type: 'button',
              className: 'dsh-ag-qp-iconbtn',
              onClick: onClose,
              'aria-label': '关闭浮层',
            }, '×'),
          ]),
        ]),

        h('div', { key: 'themes', className: 'dsh-ag-qp-block' }, [
          h('div', { key: 'lbl', className: 'dsh-ag-qp-label' }, [
            h('span', { key: 'l' }, '主题'),
            h('span', { key: 'r', style: { fontWeight: 400, opacity: 0.78 } }, activeMeta.fxShort),
          ]),
          h('div', { key: 'grid', className: 'dsh-ag-qp-themes' },
            Object.values(THEME_DATA.themes).map((t) => {
              const meta = ART_THEME_META[t.id] || { name: t.shortName || t.name, note: '' };
              return h('button', {
                key: t.id,
                type: 'button',
                className: `dsh-ag-qp-girl ${cfg.theme === t.id ? 'is-active' : ''}`,
                onClick: () => store.setConfig({ theme: t.id, enabled: true }),
                title: meta.note ? `${meta.name} · ${meta.note}` : meta.name,
              }, [
                h('span', {
                  key: 'av',
                  className: 'dsh-ag-qp-girl-av',
                  style: { background: t.badgeGrad },
                }, h('img', { src: assetUrl(`mascots/${t.id}-chan.webp`), alt: meta.name })),
                h('span', { key: 'nm', className: 'dsh-ag-qp-girl-name' }, meta.name),
              ]);
            }),
          ),
        ]),

        h('div', { key: 'bg', className: 'dsh-ag-qp-block' }, [
          h('div', { key: 'lbl', className: 'dsh-ag-qp-label' }, '画风'),
          h('div', { key: 'chips', className: 'dsh-ag-qp-chips' },
            BG_STYLE_OPTS.map((s) =>
              h('button', {
                key: s.id,
                type: 'button',
                className: `dsh-ag-qp-chip ${cfg.bgStyle === s.id ? 'is-active' : ''}`,
                onClick: () => store.setConfig({ bgStyle: s.id, enabled: true }),
              }, s.label),
            ),
          ),
        ]),

        h('div', { key: 'sidebarGlass', className: 'dsh-ag-qp-block' }, [
          h('div', { key: 'lbl', className: 'dsh-ag-qp-label' }, [
            h('span', { key: 'l' }, '侧边栏样式'),
            h('span', { key: 'r', style: { fontWeight: 400, opacity: 0.78 } }, activeSidebarGlassMeta.hint),
          ]),
          h('div', { key: 'chips', className: 'dsh-ag-qp-chips' },
            SIDEBAR_GLASS_OPTS.map((s) =>
              h('button', {
                key: s.id,
                type: 'button',
                className: `dsh-ag-qp-chip ${cfg.sidebarGlass === s.id ? 'is-active' : ''}`,
                onClick: () => store.setConfig({ sidebarGlass: s.id, enabled: true }),
                title: s.hint,
              }, s.label),
            ),
          ),
        ]),

        h('div', { key: 'glassPreset', className: 'dsh-ag-qp-block' }, [
          h('div', { key: 'lbl', className: 'dsh-ag-qp-label' }, [
            h('span', { key: 'l' }, '侧边栏磨砂质感'),
            h('span', { key: 'r', style: { fontWeight: 400, opacity: 0.78 } }, glassHint),
          ]),
          h('div', { key: 'presets', className: 'dsh-ag-qp-chips' },
            SIDEBAR_GLASS_PRESETS.map((p) =>
              h('button', {
                key: p.id,
                type: 'button',
                className: `dsh-ag-qp-chip ${activeGlassPresetId === p.id ? 'is-active' : ''}`,
                onClick: () => store.setConfig({
                  sidebarGlassOpacity: p.opacity,
                  sidebarGlassBlur: p.blur,
                  enabled: true,
                }),
                title: p.hint,
              }, p.label),
            ),
          ),
        ]),

        h('div', { key: 'readingVeil', className: 'dsh-ag-qp-block' }, [
          h('div', { key: 'lbl', className: 'dsh-ag-qp-label' }, [
            h('span', { key: 'l' }, '对话背景'),
            h('span', { key: 'r', style: { fontWeight: 400, opacity: 0.78 } }, activeReadingVeilMeta.hint),
          ]),
          h('div', { key: 'chips', className: 'dsh-ag-qp-chips' },
            READING_VEIL_OPTS.map((v) =>
              h('button', {
                key: v.id,
                type: 'button',
                className: `dsh-ag-qp-chip ${cfg.readingVeil === v.id ? 'is-active' : ''}`,
                onClick: () => store.setConfig({ readingVeil: v.id, enabled: true }),
                title: v.hint,
              }, v.label),
            ),
          ),
        ]),

        h('div', { key: 'chatStyle', className: 'dsh-ag-qp-block' }, [
          h('div', { key: 'lbl', className: 'dsh-ag-qp-label' }, [
            h('span', { key: 'l' }, '对话排版'),
            h('span', { key: 'r', style: { fontWeight: 400, opacity: 0.78 } }, activeChatStyleMeta.hint),
          ]),
          h('div', { key: 'chips', className: 'dsh-ag-qp-chips' },
            CHAT_STYLE_OPTS.map((f) =>
              h('button', {
                key: f.id,
                type: 'button',
                className: `dsh-ag-qp-chip ${cfg.chatStyle === f.id ? 'is-active' : ''}`,
                onClick: () => store.setConfig({ chatStyle: f.id, enabled: true }),
                title: f.hint,
              }, f.label),
            ),
          ),
        ]),

        h('div', { key: 'foot', className: 'dsh-ag-qp-foot' }, [
          h('div', { key: 'waves', className: 'dsh-ag-qp-chips' },
            waveOpts.map((w) =>
              h('button', {
                key: w.id,
                type: 'button',
                className: `dsh-ag-qp-chip ${cfg.wave === w.id ? 'is-active' : ''}`,
                onClick: () => store.setConfig({ wave: w.id }),
              }, w.label),
            ),
          ),
          h('button', {
            key: 'off',
            type: 'button',
            className: 'dsh-ag-qp-iconbtn',
            onClick: () => {
              onClose();
              store.setConfig({ enabled: false });
            },
            title: '暂停美化，瞬间恢复 DSH 原版外观',
          }, '暂停美化'),
        ]),
      ]);

      const settingsModal = fullSettings
        ? h('div', {
            key: 'full-settings',
            ref: modalRef,
            'data-painted-realm-full-settings': 'true',
            className: 'dsh-ag-fsm-backdrop',
            onClick: () => setFullSettings(false),
          }, h('div', {
            className: 'dsh-ag-fsm',
            role: 'dialog',
            'aria-modal': 'true',
            'aria-label': `${activeMeta.name} · 回涟完整设置`,
            onClick: (e) => e.stopPropagation(),
          }, [
            h('div', { key: 'head', className: 'dsh-ag-fsm-head' }, [
              h('span', { key: 't', className: 'dsh-ag-fsm-title' }, `${activeMeta.name} · 回涟完整设置`),
              h('button', {
                key: 'x',
                type: 'button',
                className: 'dsh-ag-qp-iconbtn',
                onClick: () => setFullSettings(false),
                'aria-label': '关闭完整设置',
              }, '×'),
            ]),
            h('div', { key: 'body', className: 'dsh-ag-fsm-body' }, h(SettingsPanel)),
          ]))
        : null;

      const nodes = settingsModal ? [content, settingsModal] : content;
      return createPortal ? createPortal(nodes, document.body) : nodes;
    }

    // 纯 React 声明式首页右上角伴随吉祥物（仅在 hero=true 首页显示，进入对话或收起后自动卸载释放内存）
    function HeroMascot({ themeId, animated, onToggleAnimated, onOpenQuickMenu, onHideMascot }) {
      const wrapRef = useRef(null);
      const btnRef = useRef(null);
      const [fallbackStatic, setFallbackStatic] = useState(false);

      useEffect(() => {
        setFallbackStatic(false);
      }, [themeId, animated]);

      useEffect(() => {
        const wrap = wrapRef.current;
        if (!wrap || typeof window === 'undefined' || typeof document === 'undefined') return undefined;
        const host = wrap.closest('[data-conversation-content]') || wrap.closest('[data-phase]') || wrap.parentElement;
        if (!host) return undefined;

        function updatePosition() {
          const hostRect = host.getBoundingClientRect();
          const composer = host.querySelector('[data-composer-card]') || document.querySelector('[data-composer-card]');
          if (composer && typeof composer.getBoundingClientRect === 'function' && hostRect.width > 0) {
            const rect = composer.getBoundingClientRect();
            if (rect.width > 120 && rect.height > 20) {
              const boxSize = rect.width < 560 ? 76 : 92;
              const relLeft = Math.min(hostRect.width - boxSize - 6, Math.max(8, rect.right - hostRect.left - boxSize - 10));
              const relTop = Math.max(8, rect.top - hostRect.top - Math.round(boxSize * 0.80));
              wrap.style.width = `${boxSize}px`;
              wrap.style.height = `${boxSize}px`;
              wrap.style.left = `${Math.round(relLeft)}px`;
              wrap.style.top = `${Math.round(relTop)}px`;
              wrap.style.right = 'auto';
              wrap.style.bottom = 'auto';
              // 只裁切底边埋入输入框的重叠部分，左/上/右外扩 24px 绝不切平柔和阴影，彻底消除正方框感
              const absTop = hostRect.top + relTop;
              const overlapPx = Math.max(0, Math.min(boxSize, (absTop + boxSize) - rect.top));
              wrap.style.clipPath = overlapPx > 0 ? `inset(-24px -24px ${Math.round(overlapPx)}px -24px)` : 'none';
              return;
            }
          }
          wrap.style.width = '92px';
          wrap.style.height = '92px';
          wrap.style.clipPath = 'none';
          wrap.style.left = 'auto';
          wrap.style.top = 'auto';
          wrap.style.right = '24px';
          wrap.style.bottom = '24px';
        }

        updatePosition();

        let rafId = null;
        const schedulePos = () => {
          if (rafId !== null) return;
          rafId = typeof requestAnimationFrame === 'function'
            ? requestAnimationFrame(() => {
              rafId = null;
              updatePosition();
            })
            : setTimeout(() => {
              rafId = null;
              updatePosition();
            }, 16);
        };

        let ro = null;
        if (typeof ResizeObserver === 'function') {
          ro = new ResizeObserver(schedulePos);
          ro.observe(host);
          const composerEl = host.querySelector('[data-composer-card]');
          const seatEl = host.querySelector('[data-composer-seat]');
          if (composerEl) ro.observe(composerEl);
          if (seatEl) ro.observe(seatEl);
        }
        window.addEventListener('resize', schedulePos);
        window.addEventListener('scroll', schedulePos, true);
        document.addEventListener('transitionend', schedulePos, true);

        return () => {
          if (rafId !== null && typeof cancelAnimationFrame === 'function') {
            cancelAnimationFrame(rafId);
          }
          if (ro) ro.disconnect();
          window.removeEventListener('resize', schedulePos);
          window.removeEventListener('scroll', schedulePos, true);
          document.removeEventListener('transitionend', schedulePos, true);
        };
      }, [themeId]);

      const useGif = animated && !fallbackStatic;
      const src = assetUrl(useGif ? `mascots/${themeId}-chan.gif` : `mascots/${themeId}-chan.webp`);
      const themeName = ART_THEME_META[themeId]?.name || '回涟';

      return h('div', {
        ref: wrapRef,
        className: 'dsh-ag-hero-mascot-layer',
        'data-painted-realm-hero-mascot': 'true',
      }, [
        h('button', {
          key: 'mascot-btn',
          ref: btnRef,
          type: 'button',
          className: 'dsh-ag-hero-mascot-btn',
          'aria-pressed': String(useGif),
          title: useGif
            ? '动态中（左键静态 · 右键回涟设置）'
            : '静态中（左键动态 · 右键回涟设置）',
          onClick: (e) => {
            e.preventDefault();
            e.stopPropagation();
            onToggleAnimated();
          },
          onContextMenu: (e) => {
            e.preventDefault();
            e.stopPropagation();
            const rect = btnRef.current ? btnRef.current.getBoundingClientRect() : { left: e.clientX || 800, top: e.clientY || 320, bottom: (e.clientY || 320) + 116 };
            onOpenQuickMenu({ left: rect.left, top: rect.top, bottom: rect.bottom });
          },
        }, h('img', {
          src,
          alt: `${themeName}吉祥物`,
          onError: () => {
            if (useGif) setFallbackStatic(true);
          },
        })),
        h('button', {
          key: 'hide-btn',
          type: 'button',
          className: 'dsh-ag-mascot-hide-btn',
          title: '收起吉祥物（专注办公）',
          'aria-label': '收起吉祥物',
          onClick: (e) => {
            e.preventDefault();
            e.stopPropagation();
            onHideMascot();
          },
        }, '−'),
      ]);
    }

    // 24×24 半透明主题微标（首页收起吉祥物时可左键召回/右键换肤；对话页常驻输入框右上角，随时点击快切回涟）
    function HeroMascotDock({ themeId, isHero, portalContainer, onRestoreMascot, onOpenQuickMenu }) {
      const dockRef = useRef(null);
      const theme = THEME_DATA.themes[themeId] || THEME_DATA.themes.deepseek;

      useEffect(() => {
        const dock = dockRef.current;
        if (!dock || typeof window === 'undefined' || typeof document === 'undefined') return undefined;
        const host = portalContainer
          || dock.closest('[data-dsh-ag-stage="1"]')
          || dock.closest('[data-phase="hero"], [data-phase="active"], [data-phase="settling"]')
          || dock.closest('[data-conversation-content]')
          || dock.parentElement;
        if (!host) return undefined;

        function updatePosition() {
          const hostRect = host.getBoundingClientRect();
          const composer = host.querySelector('[data-composer-card]') || document.querySelector('[data-composer-card]');
          if (composer && typeof composer.getBoundingClientRect === 'function' && hostRect.width > 0) {
            const rect = composer.getBoundingClientRect();
            if (rect.width > 120 && rect.height > 20) {
              const dockSize = 24;
              if (isHero) {
                const relLeft = Math.min(hostRect.width - dockSize - 10, Math.max(8, rect.right - hostRect.left - dockSize - 12));
                const relTop = Math.max(8, rect.top - hostRect.top - dockSize - 6);
                dock.style.left = `${Math.round(relLeft)}px`;
                dock.style.top = `${Math.round(relTop)}px`;
              } else {
                // 对话页固定停靠在原生「回到底部」大圆按钮（34×34px）正右方，中间留 10px 间距并保持垂直居中对齐
                const seat = host.querySelector('[data-composer-seat]');
                const seatRect = seat && typeof seat.getBoundingClientRect === 'function' ? seat.getBoundingClientRect() : null;
                const anchorTop = seatRect && seatRect.height > 20 ? seatRect.top : rect.top;
                const toBottomSize = 34;
                const toBottomRight = rect.right - hostRect.left - 16;
                const toBottomCenterY = anchorTop - hostRect.top - 16 - toBottomSize / 2;
                const gap = 10;
                let relLeft = toBottomRight + gap;
                let relTop = toBottomCenterY - dockSize / 2;
                // 窄屏防出界兜底：若右侧空间不足，贴右侧边缘；若贴边后会侵入大圆按钮水平区域，则改放至大圆按钮正上方 8px 避免重叠
                if (relLeft + dockSize > hostRect.width - 8) {
                  relLeft = Math.max(8, hostRect.width - dockSize - 8);
                  if (relLeft < toBottomRight + 4) {
                    relLeft = Math.min(hostRect.width - dockSize - 8, Math.max(8, toBottomRight - dockSize - 2));
                    relTop = anchorTop - hostRect.top - 16 - toBottomSize - 8 - dockSize;
                  }
                }
                relTop = Math.max(8, relTop);
                dock.style.left = `${Math.round(relLeft)}px`;
                dock.style.top = `${Math.round(relTop)}px`;
              }
              dock.style.right = 'auto';
              dock.style.bottom = 'auto';
              return;
            }
          }
          dock.style.left = 'auto';
          dock.style.top = 'auto';
          dock.style.right = '24px';
          dock.style.bottom = '24px';
        }

        updatePosition();

        let rafId = null;
        const schedulePos = () => {
          if (rafId !== null) return;
          rafId = typeof requestAnimationFrame === 'function'
            ? requestAnimationFrame(() => {
              rafId = null;
              updatePosition();
            })
            : setTimeout(() => {
              rafId = null;
              updatePosition();
            }, 16);
        };

        let ro = null;
        if (typeof ResizeObserver === 'function') {
          ro = new ResizeObserver(schedulePos);
          ro.observe(host);
          const composerEl = host.querySelector('[data-composer-card]');
          const seatEl = host.querySelector('[data-composer-seat]');
          if (composerEl) ro.observe(composerEl);
          if (seatEl) ro.observe(seatEl);
        }
        window.addEventListener('resize', schedulePos);
        window.addEventListener('scroll', schedulePos, true);
        document.addEventListener('transitionend', schedulePos, true);

        return () => {
          if (rafId !== null && typeof cancelAnimationFrame === 'function') {
            cancelAnimationFrame(rafId);
          }
          if (ro) ro.disconnect();
          window.removeEventListener('resize', schedulePos);
          window.removeEventListener('scroll', schedulePos, true);
          document.removeEventListener('transitionend', schedulePos, true);
        };
      }, [themeId, isHero, portalContainer]);

      const openPopover = (e) => {
        const rect = dockRef.current ? dockRef.current.getBoundingClientRect() : { left: e.clientX || 800, top: e.clientY || 320, bottom: (e.clientY || 320) + 28 };
        onOpenQuickMenu({ left: rect.left, top: rect.top, bottom: rect.bottom });
      };

      const dockBtn = h('button', {
        ref: dockRef,
        type: 'button',
        className: 'dsh-ag-mascot-dock',
        'data-painted-realm-mascot-dock': 'true',
        title: isHero ? '左键召回吉祥物 · 右键回涟设置' : '点击打开回涟设置',
        'aria-label': isHero ? '召回吉祥物' : '打开回涟设置',
        onClick: (e) => {
          e.preventDefault();
          e.stopPropagation();
          if (isHero) onRestoreMascot();
          else openPopover(e);
        },
        onContextMenu: (e) => {
          e.preventDefault();
          e.stopPropagation();
          openPopover(e);
        },
        dangerouslySetInnerHTML: { __html: resizeSvg(theme.iconSvg, 14) },
      });

      return portalContainer && createPortal ? createPortal(dockBtn, portalContainer) : dockBtn;
    }

    // 官方 conversation.hero.frame HOC：定位对话舞台供首页吉祥物与全场景微标挂载（7 层全窗画布由 full-window-canvas 统一挂在 AppFrame）
    function HeroFrameLayer({ hero, children }) {
      const { cfg } = usePluginState();
      const anchorRef = useRef(null);
      const [stageEl, setStageEl] = useState(null);
      const [animated, setAnimated] = useState(false);
      const [menuOpen, setMenuOpen] = useState(false);
      const [menuAnchorPos, setMenuAnchorPos] = useState({ left: 800, top: 320, bottom: 436 });

      useEffect(() => {
        setAnimated(false);
      }, [cfg.theme]);

      useEffect(() => {
        if (!cfg.enabled) {
          setMenuOpen((prev) => (prev ? false : prev));
        }
      }, [cfg.enabled]);

      // 精准定位外层对话舞台 [data-phase="hero"|"active"|"settling"]（绝不误命中编辑器的 data-phase="idle"）
      useLayoutEffect(() => {
        const anchorEl = anchorRef.current;
        if (!cfg.enabled || !anchorEl || typeof document === 'undefined') {
          setStageEl(null);
          return undefined;
        }
        const stage = anchorEl.closest('[data-phase="hero"], [data-phase="active"], [data-phase="settling"]');
        if (!stage) {
          setStageEl(null);
          return undefined;
        }
        stage.setAttribute('data-dsh-ag-stage', '1');
        setStageEl(stage);

        return () => {
          stage.removeAttribute('data-dsh-ag-stage');
          setStageEl((prev) => (prev === stage ? null : prev));
        };
      }, [cfg.enabled]);

      if (!cfg.enabled) {
        return children;
      }

      return h(Fragment, null, [
        h('span', { key: 'dsh-ag-anchor', ref: anchorRef, 'data-dsh-ag-anchor': '1', style: { display: 'none' }, 'aria-hidden': 'true' }),
        hero && cfg.showHeroMascot
          ? h(HeroMascot, {
              key: 'dsh-ag-mascot',
              themeId: cfg.theme,
              animated,
              onToggleAnimated: () => setAnimated((prev) => !prev),
              onHideMascot: () => store.setConfig({ showHeroMascot: false }),
              onOpenQuickMenu: (pos) => {
                setMenuAnchorPos(pos);
                setMenuOpen((prev) => !prev);
              },
            })
          : null,
        !hero || !cfg.showHeroMascot
          ? h(HeroMascotDock, {
              key: 'dsh-ag-mascot-dock',
              themeId: cfg.theme,
              isHero: Boolean(hero),
              portalContainer: stageEl,
              onRestoreMascot: () => store.setConfig({ showHeroMascot: true }),
              onOpenQuickMenu: (pos) => {
                setMenuAnchorPos(pos);
                setMenuOpen((prev) => !prev);
              },
            })
          : null,
        children,
        menuOpen
          ? h(QuickSwitchPopover, {
              key: 'dsh-ag-qp',
              isHero: Boolean(hero),
              anchorPos: menuAnchorPos,
              animated,
              onToggleAnimated: () => setAnimated((prev) => !prev),
              onClose: () => setMenuOpen(false),
            })
          : null,
      ]);
    }

    function SettingsIcon({ size = 16 }) {
      const { cfg } = usePluginState();
      const theme = THEME_DATA.themes[cfg.theme] || THEME_DATA.themes.deepseek;
      return h('span', {
        className: 'dsh-ag-brand-mark',
        style: { width: `${size}px`, height: `${size}px` },
        'aria-hidden': 'true',
        dangerouslySetInnerHTML: { __html: resizeSvg(theme.iconSvg, size) },
      });
    }

    function SettingsPanel() {
      const { cfg, dark } = usePluginState();
      const activeTheme = THEME_DATA.themes[cfg.theme] || THEME_DATA.themes.deepseek;
      const activeMeta = ART_THEME_META[activeTheme.id] || { name: activeTheme.name, note: '', fxShort: activeTheme.fxLabel };

      const waveOpts = [
        { id: 'lively', label: '灵动' },
        { id: 'gentle', label: '轻柔' },
        { id: 'off', label: '静止' },
      ];

      return h('div', { className: 'dsh-ag-settings' }, [
        h('div', { key: 'banner', className: 'dsh-ag-banner' }, [
          h('div', { key: 'left', className: 'dsh-ag-banner-left' }, [
            h('div', {
              key: 'badge',
              className: 'dsh-ag-banner-badge',
              style: { background: activeTheme.badgeGrad },
              dangerouslySetInnerHTML: { __html: resizeSvg(activeTheme.iconSvg, 20) },
            }),
            h('div', { key: 'txt' }, [
              h('p', { key: 't', className: 'dsh-ag-banner-title' }, `${activeMeta.name} · 回涟`),
              h('p', { key: 's', className: 'dsh-ag-banner-sub' }, cfg.enabled ? '已启用外观定制' : '已暂停，当前为原版外观'),
            ]),
          ]),
          h('div', { key: 'act', className: 'dsh-ag-banner-actions' }, [
            h(DayNightSwitch, {
              key: 'mode',
              dark,
              onSetMode: onSetHostTheme,
            }),
            h('button', {
              key: 'toggle',
              type: 'button',
              className: `dsh-ag-btn ${cfg.enabled ? 'is-primary' : ''}`,
              onClick: () => store.setConfig({ enabled: !cfg.enabled }),
            }, cfg.enabled ? '已启用' : '启用'),
            h('button', {
              key: 'reset',
              type: 'button',
              className: 'dsh-ag-btn',
              onClick: () => store.resetConfig(),
            }, '恢复默认'),
          ]),
        ]),

        h('div', { key: 'themes', className: 'dsh-ag-section' }, [
          h('h4', { key: 'th', className: 'dsh-ag-section-title' }, [
            '主题',
            h('span', { key: 'hint', className: 'dsh-ag-section-hint' }, '实时切换 · 日夜自适应'),
          ]),
          h('div', { key: 'grid', className: 'dsh-ag-theme-grid' },
            Object.values(THEME_DATA.themes).map((t) => {
              const meta = ART_THEME_META[t.id] || { name: t.name, note: '', fxShort: t.fxLabel };
              return h('button', {
                key: t.id,
                type: 'button',
                className: `dsh-ag-theme-card ${cfg.theme === t.id ? 'is-active' : ''}`,
                onClick: () => store.setConfig({ theme: t.id, enabled: true }),
                title: meta.note ? `${meta.name} · ${meta.note}` : meta.name,
              }, [
                h('div', {
                  key: 'av',
                  className: 'dsh-ag-theme-avatar',
                  style: { background: t.badgeGrad },
                }, h('img', { src: assetUrl(`mascots/${t.id}-chan.webp`), alt: meta.name })),
                h('div', { key: 'meta', className: 'dsh-ag-theme-meta' }, [
                  h('div', { key: 'nm', className: 'dsh-ag-theme-name' }, meta.name),
                  h('div', { key: 'fx', className: 'dsh-ag-theme-fx' }, [
                    h('span', {
                      key: 'ico',
                      style: { display: 'inline-flex', color: 'var(--dsw-alias-brand-primary)' },
                      dangerouslySetInnerHTML: { __html: resizeSvg(t.iconSvg, 12) },
                    }),
                    meta.fxShort,
                  ]),
                ]),
              ]);
            }),
          ),
        ]),

        h('div', { key: 'bg', className: 'dsh-ag-section' }, [
          h('h4', { key: 'th', className: 'dsh-ag-section-title' }, [
            '画风',
            h('span', { key: 'hint', className: 'dsh-ag-section-hint' }, '全窗沉浸背景 · 实时无缝切换'),
          ]),
          h('div', { key: 'seg', className: 'dsh-ag-seg' },
            BG_STYLE_OPTS.map((s) =>
              h('button', {
                key: s.id,
                type: 'button',
                className: `dsh-ag-chip ${cfg.bgStyle === s.id ? 'is-active' : ''}`,
                onClick: () => store.setConfig({ bgStyle: s.id, enabled: true }),
              }, s.label),
            ),
          ),
          h('div', { key: 'sidebarGlass', className: 'dsh-ag-switch-row', style: { marginTop: '12px' } }, [
            h('div', { key: 'l' }, [
              h('div', { key: 't', style: { fontSize: '13px', fontWeight: 700 } }, '侧边栏样式'),
              h('div', { key: 'd', className: 'dsh-ag-switch-desc' }, '选择左侧栏的几何形态（悬浮留白或紧贴左缘）'),
            ]),
            h('div', { key: 'seg', className: 'dsh-ag-seg' },
              SIDEBAR_GLASS_OPTS.map((s) =>
                h('button', {
                  key: s.id,
                  type: 'button',
                  className: `dsh-ag-chip ${cfg.sidebarGlass === s.id ? 'is-active' : ''}`,
                  onClick: () => store.setConfig({ sidebarGlass: s.id, enabled: true }),
                  title: s.hint,
                }, s.label),
              ),
            ),
          ]),
          h('div', { key: 'sidebarGlassPresets', className: 'dsh-ag-switch-row', style: { marginTop: '10px' } }, [
            h('div', { key: 'l' }, [
              h('div', { key: 't', style: { fontSize: '13px', fontWeight: 700 } }, '侧边栏磨砂质感'),
              h('div', { key: 'd', className: 'dsh-ag-switch-desc' }, '选择全透明无界或三档磨砂预设，也可在下方滑杆微调'),
            ]),
            h('div', { key: 'seg', className: 'dsh-ag-seg' },
              SIDEBAR_GLASS_PRESETS.map((p) =>
                h('button', {
                  key: p.id,
                  type: 'button',
                  className: `dsh-ag-chip ${getActiveGlassPresetId(cfg) === p.id ? 'is-active' : ''}`,
                  onClick: () => store.setConfig({
                    sidebarGlassOpacity: p.opacity,
                    sidebarGlassBlur: p.blur,
                    enabled: true,
                  }),
                  title: p.hint,
                }, p.label),
              ),
            ),
          ]),
          h('div', { key: 'glassSliders', className: 'dsh-ag-sliders', style: { marginTop: '10px' } }, [
            h('label', { key: 'gOp', className: 'dsh-ag-slider-row' }, [
              h('span', { key: 'l' }, '玻璃浓度'),
              h('input', {
                key: 'i',
                type: 'range',
                min: 0,
                max: 0.85,
                step: 0.01,
                value: cfg.sidebarGlassOpacity,
                onChange: (e) => store.setConfig({
                  sidebarGlassOpacity: parseFloat(e.target.value),
                  enabled: true,
                }),
              }),
              h('span', { key: 'v', className: 'dsh-ag-slider-val' }, `${Math.round(cfg.sidebarGlassOpacity * 100)}%`),
            ]),
            h('label', { key: 'gBlur', className: 'dsh-ag-slider-row' }, [
              h('span', { key: 'l' }, '磨砂模糊'),
              h('input', {
                key: 'i',
                type: 'range',
                min: 0,
                max: 32,
                step: 1,
                value: cfg.sidebarGlassBlur,
                onChange: (e) => store.setConfig({
                  sidebarGlassBlur: parseInt(e.target.value, 10),
                  enabled: true,
                }),
              }),
              h('span', { key: 'v', className: 'dsh-ag-slider-val' }, `${Math.round(cfg.sidebarGlassBlur)}px`),
            ]),
          ]),
        ]),

        h('div', { key: 'sliders', className: 'dsh-ag-section' }, [
          h('h4', { key: 'th', className: 'dsh-ag-section-title' }, '界面精调'),
          h('div', { key: 'list', className: 'dsh-ag-sliders' }, [
            h('label', { key: 'rad', className: 'dsh-ag-slider-row' }, [
              h('span', { key: 'l' }, '界面圆角'),
              h('input', {
                key: 'i',
                type: 'range',
                min: 0.6,
                max: 2.2,
                step: 0.05,
                value: cfg.radiusScale,
                onChange: (e) => store.setConfig({ radiusScale: parseFloat(e.target.value) }),
              }),
              h('span', { key: 'v', className: 'dsh-ag-slider-val' }, `${cfg.radiusScale.toFixed(2)}x`),
            ]),
            h('label', { key: 'crn', className: 'dsh-ag-slider-row' }, [
              h('span', { key: 'l' }, '边角柔和度'),
              h('input', {
                key: 'i',
                type: 'range',
                min: 1.0,
                max: 2.0,
                step: 0.05,
                value: cfg.cornerExp,
                onChange: (e) => store.setConfig({ cornerExp: parseFloat(e.target.value) }),
              }),
              h('span', { key: 'v', className: 'dsh-ag-slider-val' }, cfg.cornerExp.toFixed(2)),
            ]),
            h('label', { key: 'op', className: 'dsh-ag-slider-row' }, [
              h('span', { key: 'l' }, '背景浓度'),
              h('input', {
                key: 'i',
                type: 'range',
                min: 0.25,
                max: 1.0,
                step: 0.05,
                value: cfg.beachOpacity,
                onChange: (e) => store.setConfig({ beachOpacity: parseFloat(e.target.value) }),
              }),
              h('span', { key: 'v', className: 'dsh-ag-slider-val' }, `${Math.round(cfg.beachOpacity * 100)}%`),
            ]),
          ]),
        ]),

        h('div', { key: 'misc', className: 'dsh-ag-section' }, [
          h('div', { key: 'readingVeil', style: { display: 'flex', flexDirection: 'column', gap: '8px', paddingBottom: '12px', borderBottom: '1px solid var(--dsw-alias-border-l1)' } }, [
            h('div', { key: 'head', style: { display: 'flex', alignItems: 'baseline', justifyContent: 'space-between', gap: '12px' } }, [
              h('div', { key: 't', style: { fontSize: '13px', fontWeight: 700 } }, '对话背景'),
              h('div', { key: 'd', className: 'dsh-ag-switch-desc' }, (READING_VEIL_OPTS.find((v) => v.id === cfg.readingVeil) || READING_VEIL_OPTS[1]).hint),
            ]),
            h('div', { key: 'seg', className: 'dsh-ag-seg' },
              READING_VEIL_OPTS.map((v) =>
                h('button', {
                  key: v.id,
                  type: 'button',
                  className: `dsh-ag-chip ${cfg.readingVeil === v.id ? 'is-active' : ''}`,
                  onClick: () => store.setConfig({ readingVeil: v.id, enabled: true }),
                  title: v.hint,
                }, v.label),
              ),
            ),
          ]),
          h('div', { key: 'chatStyle', className: 'dsh-ag-switch-row' }, [
            h('div', { key: 'l' }, [
              h('div', { key: 't', style: { fontSize: '13px', fontWeight: 700 } }, '对话排版'),
              h('div', { key: 'd', className: 'dsh-ag-switch-desc' }, '回涟：优化字体与对话样式；原版：DSH 系统默认排版'),
            ]),
            h('div', { key: 'seg', className: 'dsh-ag-seg' },
              CHAT_STYLE_OPTS.map((f) =>
                h('button', {
                  key: f.id,
                  type: 'button',
                  className: `dsh-ag-chip ${cfg.chatStyle === f.id ? 'is-active' : ''}`,
                  onClick: () => store.setConfig({ chatStyle: f.id, enabled: true }),
                  title: f.hint,
                }, f.label),
              ),
            ),
          ]),
          h('div', { key: 'wave', className: 'dsh-ag-switch-row' }, [
            h('div', { key: 'l' }, [
              h('div', { key: 't', style: { fontSize: '13px', fontWeight: 700 } }, '选中动效'),
              h('div', { key: 'd', className: 'dsh-ag-switch-desc' }, `左侧选中会话动效 · 当前：${activeMeta.fxShort}`),
            ]),
            h('div', { key: 'seg', className: 'dsh-ag-seg' },
              waveOpts.map((w) =>
                h('button', {
                  key: w.id,
                  type: 'button',
                  className: `dsh-ag-chip ${cfg.wave === w.id ? 'is-active' : ''}`,
                  onClick: () => store.setConfig({ wave: w.id }),
                }, w.label),
              ),
            ),
          ]),
          h('div', { key: 'mascot', className: 'dsh-ag-switch-row' }, [
            h('div', { key: 'l' }, [
              h('div', { key: 't', style: { fontSize: '13px', fontWeight: 700 } }, '首页吉祥物'),
              h('div', { key: 'd', className: 'dsh-ag-switch-desc' }, '左键切换眨眼动效 · 右键打开快捷菜单'),
            ]),
            h('button', {
              key: 'btn',
              type: 'button',
              className: `dsh-ag-btn ${cfg.showHeroMascot ? 'is-primary' : ''}`,
              onClick: () => store.setConfig({ showHeroMascot: !cfg.showHeroMascot }),
            }, cfg.showHeroMascot ? '显示' : '已收起'),
          ]),
        ]),

        h('div', { key: 'support', className: 'dsh-ag-section' }, [
          h('h4', { key: 'th', className: 'dsh-ag-section-title' }, [
            h('span', { key: 't' }, '支持作者'),
            h('span', { key: 'hint', className: 'dsh-ag-section-hint' }, '纯自愿 · 不影响任何功能'),
          ]),
          h('p', { key: 'desc', className: 'dsh-ag-support-desc' },
            '如果这个插件让你的日常环境顺眼了一些，欢迎请我喝杯肥宅快乐水。'),
          h('a', {
            key: 'link',
            href: SUPPORT_URL,
            target: '_blank',
            rel: 'noopener noreferrer',
            className: 'dsh-ag-support-link',
            onClick: (e) => {
              if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button !== 0) return;
              e.preventDefault();
              if (typeof window !== 'undefined' && typeof window.open === 'function') {
                window.open(SUPPORT_URL, '_blank', 'noopener,noreferrer');
              }
            },
          }, [
            '前往爱发电',
            h('span', {
              key: 'ico',
              style: { display: 'inline-flex', alignItems: 'center' },
              dangerouslySetInnerHTML: { __html: COLA_ICON_SVG },
            }),
          ]),
          h('p', { key: 'note', className: 'dsh-ag-support-note' },
            '本项目角色形象遵循 CC BY-NC-SA 4.0，赞赏不构成任何商业授权或交易。'),
        ]),
      ,
      (typeof window !== "undefined" && typeof window.__huilianPanel === "function")
        ? (window.__huilianPanelConsumed = true, window.__huilianPanel(h))
        : null
    ]);
    }

    return { SidebarBrandMark, HeroBrandMark, HeroFrameLayer, SettingsIcon, SettingsPanel };
  }

  
/* ===== 回涟内联模块（原 @local/dsh-huilian 的客户端，合并进同一模块 id） ===== */
const __hlFactory = (require) => {
    const React = require('react');
    const h = React.createElement;

    /* 画境（painted-realm）已整包内置：重叠功能一律以画境为准，
       回涟只保留「自定义壁纸」与「思考态动图」两项。 */
    /* 画境已卸载：回涟改回独立插件，自己提供设置页与主题能力。
       若日后重新安装画境，把这里改回 true 即可让重叠功能交给画境。 */
    /* true = 配色 / 侧边栏 / 对话气泡交给外观内核 @local/dsh-realm；
       回涟只保留壁纸、思考态动图、会话状态标志三项，避免两边各刷一套。 */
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
      /* 气泡由外观内核负责，回涟不再开启自己的气泡层 */
      if (!PAINTED && settings.bubble) root.setAttribute('data-hl-bubble', '1');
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
          /* 设置页只有一页：由外观内核 @local/dsh-realm 承载。
             内核在它设置页末尾调用 window.__huilianPanel，把壁纸/思考态/会话状态标志并进去。
             内核缺席时仍可从「插件 → 回涟」详情页的配置卡访问全部设置。 */
          try {
            window.__huilianPanel = () => h(ConfigCard, { view: 'page' });
          } catch (e) { /* ignore */ }

          ctx.slots.inject('plugins.bundle.config', () => ctx.slots.register(
            { name: 'plugins.bundle.config', key: PKG },
            ConfigCard,
          ));

          return () => {
            try { delete window.__huilianPanel; } catch (e) { /* ignore */ }
          };
        });
      },
    };
};

loader.load({
    id: PLUGIN_ID,
    factory: (require) => {
      const React = require('react');
      let ReactDOM = null;
      try {
        ReactDOM = require('react-dom');
      } catch {
        // optional in pure unit test environments
      }
      const exports = {};
      Object.defineProperty(exports, Symbol.toStringTag, { value: 'Module' });
      exports.inject = ['theme', 'slots'];

      exports.apply = function apply(ctx) {
        if (typeof document === 'undefined' || !document.documentElement) return;

        const store = createConfigStore();
        const darkEmitter = createThemeEmitter();

        function setHostTheme(mode) {
          const nextMode = mode === 'dark' || mode === 'light'
            ? mode
            : (darkEmitter.getSnapshot() ? 'light' : 'dark');
          if (ctx.theme && typeof ctx.theme.setTheme === 'function') {
            ctx.theme.setTheme(nextMode);
          } else if (typeof document !== 'undefined' && document.body) {
            if (nextMode === 'dark') document.body.setAttribute('data-ds-dark-theme', '');
            else document.body.removeAttribute('data-ds-dark-theme');
            darkEmitter.refresh();
          }
        }

        const {
          SidebarBrandMark,
          HeroBrandMark,
          HeroFrameLayer,
          SettingsIcon,
          SettingsPanel,
        } = createComponents(React, ReactDOM, store, darkEmitter, setHostTheme);

        // 1. 静态全局样式表（生命周期托管）
        ctx.effect(() => {
          const tag = document.createElement('style');
          tag.dataset.plugin = PLUGIN_ID;
          tag.dataset.role = 'static';
          tag.textContent = buildStaticPluginCss();
          document.head.appendChild(tag);
          return () => tag.remove();
        }, `${PLUGIN_ID}:static-css`);

        // 2. 动态主题变量样式表与 HTML 状态属性（生命周期托管，关闭总开关或卸载时 100% 清理）
        ctx.effect(() => {
          const dynTag = document.createElement('style');
          dynTag.dataset.plugin = PLUGIN_ID;
          dynTag.dataset.role = 'dynamic';
          document.head.appendChild(dynTag);

          const root = document.documentElement;

          function syncVars() {
            const cfg = store.getSnapshot();
            const dark = darkEmitter.getSnapshot();
            if (!cfg.enabled) {
              root.removeAttribute('data-painted-realm-active');
              root.removeAttribute('data-painted-realm-theme');
              root.removeAttribute('data-painted-realm-bg');
              root.removeAttribute('data-painted-realm-sidebar');
              root.removeAttribute('data-painted-realm-glass-clear');
              root.removeAttribute('data-painted-realm-veil');
              root.removeAttribute('data-painted-realm-wave');
              root.removeAttribute('data-painted-realm-chat');
              dynTag.textContent = '';
              return;
            }
            const isGlassClear = cfg.sidebarGlassOpacity <= 0.001 && Math.round(cfg.sidebarGlassBlur) === 0;
            root.setAttribute('data-painted-realm-active', '1');
            root.setAttribute('data-painted-realm-theme', cfg.theme);
            root.setAttribute('data-painted-realm-bg', cfg.bgStyle);
            root.setAttribute('data-painted-realm-sidebar', cfg.sidebarGlass);
            root.setAttribute('data-painted-realm-glass-clear', isGlassClear ? '1' : '0');
            root.setAttribute('data-painted-realm-veil', cfg.readingVeil);
            root.setAttribute('data-painted-realm-wave', cfg.wave);
            root.setAttribute('data-painted-realm-chat', cfg.chatStyle);
            dynTag.textContent = buildDynamicVarsCss(cfg, dark);
          }

          syncVars();
          const unsubStore = store.subscribe(syncVars);
          const unsubDark = darkEmitter.subscribe(syncVars);

          return () => {
            unsubStore();
            unsubDark();
            dynTag.remove();
            root.removeAttribute('data-painted-realm-active');
            root.removeAttribute('data-painted-realm-theme');
            root.removeAttribute('data-painted-realm-bg');
            root.removeAttribute('data-painted-realm-sidebar');
            root.removeAttribute('data-painted-realm-glass-clear');
            root.removeAttribute('data-painted-realm-veil');
            root.removeAttribute('data-painted-realm-wave');
            root.removeAttribute('data-painted-realm-chat');
          };
        }, `${PLUGIN_ID}:dynamic-vars`);

        // 3. 左侧栏选中会话行内联激活特效同步器（精准锁定左侧会话树，绝不误伤右侧栏/顶部按钮，100% 零残留）
        ctx.effect(() => {
          const SIDEBAR_SELECTED_SELECTOR = [
            '[data-slot="sidebar"] [role="tree"] [role="treeitem"][aria-selected="true"]',
            '[data-row-key^="session:"][aria-selected="true"]',
          ].join(', ');

          let rafId = null;

          function clearFx(row) {
            row.removeAttribute('data-dsh-ag-selected-row');
            const layer = row.querySelector(':scope > [data-painted-realm-fx="1"]');
            if (layer) layer.remove();
          }

          function syncSessionFx() {
            const cfg = store.getSnapshot();
            if (!cfg.enabled) {
              for (const el of document.querySelectorAll('[data-dsh-ag-selected-row="1"]')) {
                clearFx(el);
              }
              for (const orphan of document.querySelectorAll('[data-painted-realm-fx="1"]')) {
                orphan.remove();
              }
              return;
            }

            const theme = THEME_DATA.themes[cfg.theme] || THEME_DATA.themes.deepseek;
            const selectedRows = new Set(document.querySelectorAll(SIDEBAR_SELECTED_SELECTOR));

            for (const prev of document.querySelectorAll('[data-dsh-ag-selected-row="1"]')) {
              if (!selectedRows.has(prev)) clearFx(prev);
            }

            for (const row of selectedRows) {
              row.setAttribute('data-dsh-ag-selected-row', '1');
              let layer = row.querySelector(':scope > [data-painted-realm-fx="1"]');
              if (!layer) {
                layer = document.createElement('div');
                layer.className = 'dsh-ag-fx-layer';
                layer.setAttribute('data-painted-realm-fx', '1');
                layer.setAttribute('aria-hidden', 'true');
                row.prepend(layer);
              }
              if (layer.getAttribute('data-fx-theme') !== cfg.theme) {
                layer.setAttribute('data-fx-theme', cfg.theme);
                layer.innerHTML = theme.fxHtml || '';
              }
            }
          }

          const scheduleSync = () => {
            if (rafId !== null) return;
            if (typeof requestAnimationFrame === 'function') {
              rafId = requestAnimationFrame(() => {
                rafId = null;
                syncSessionFx();
              });
            } else {
              rafId = setTimeout(() => {
                rafId = null;
                syncSessionFx();
              }, 16);
            }
          };

          syncSessionFx();
          const unsubStore = store.subscribe(syncSessionFx);

          let observer = null;
          const target = document.body || document.documentElement;
          if (typeof MutationObserver === 'function' && target) {
            observer = new MutationObserver(scheduleSync);
            observer.observe(target, {
              subtree: true,
              childList: true,
              attributes: true,
              attributeFilter: ['aria-selected', 'data-row-key'],
            });
          }

          return () => {
            unsubStore();
            if (observer) observer.disconnect();
            if (rafId !== null) {
              if (typeof cancelAnimationFrame === 'function') cancelAnimationFrame(rafId);
              else clearTimeout(rafId);
            }
            for (const el of document.querySelectorAll('[data-dsh-ag-selected-row="1"]')) {
              clearFx(el);
            }
            for (const orphan of document.querySelectorAll('[data-painted-realm-fx="1"]')) {
              orphan.remove();
            }
          };
        }, `${PLUGIN_ID}:session-fx`);

        // 3.5. 全窗 7 层画布穿透：将完整 7 层背景直接挂入最外层 AppFrame 首子节点，覆盖顶栏、左栏与主画布（极简风保持纯粹全透明无界，非极简风支持悬浮/贴边磨砂）
        ctx.effect(() => {
          if (typeof document === 'undefined') return undefined;

          let mountedFrame = null;
          let slotEl = null;
          let imgLayer = null;
          let svgLayer = null;
          let starsLayer = null;
          let observer = null;

          function findAppFrame() {
            const sidebarSlot = document.querySelector('[data-slot="sidebar"]');
            const mainSlot = document.querySelector('[data-slot="main"]');
            if (!sidebarSlot || !mainSlot) return null;
            let node = sidebarSlot.parentElement;
            while (node && node !== document.body && node !== document.documentElement) {
              if (node.contains(mainSlot)) return node;
              node = node.parentElement;
            }
            return null;
          }

          function teardownFullCanvas() {
            if (slotEl) {
              slotEl.remove();
              slotEl = null;
            }
            imgLayer = null;
            svgLayer = null;
            starsLayer = null;
            if (mountedFrame) {
              mountedFrame.removeAttribute('data-dsh-ag-full-frame');
              mountedFrame = null;
            }
          }

          function updateFullCanvasLayers(cfg) {
            if (!slotEl) return;
            const dark = darkEmitter.getSnapshot();
            const mode = dark ? 'dark' : 'light';
            const theme = THEME_DATA.themes[cfg.theme] || THEME_DATA.themes.deepseek;

            if (imgLayer) {
              const showImg = cfg.bgStyle === 'anime' || cfg.bgStyle === 'pixel';
              const bgUrl = showImg ? resolveBgImageUrl(cfg, dark) : '';
              if (showImg && bgUrl) {
                const targetBg = `url("${bgUrl}")`;
                if (imgLayer.style.backgroundImage !== targetBg) {
                  imgLayer.style.backgroundImage = targetBg;
                }
                imgLayer.style.display = '';
              } else {
                imgLayer.style.backgroundImage = 'none';
                imgLayer.style.display = 'none';
              }
            }

            if (svgLayer) {
              const showSvg = cfg.bgStyle === 'vector' || cfg.bgStyle === 'anime';
              if (showSvg) {
                const artKey = `${cfg.theme}:${cfg.bgStyle}:${mode}`;
                if (svgLayer.dataset.artKey !== artKey) {
                  svgLayer.dataset.artKey = artKey;
                  svgLayer.innerHTML = theme.art?.[cfg.bgStyle]?.[mode] || '';
                }
                svgLayer.style.display = '';
              } else {
                if (svgLayer.dataset.artKey) {
                  delete svgLayer.dataset.artKey;
                  svgLayer.innerHTML = '';
                }
                svgLayer.style.display = 'none';
              }
            }

            if (starsLayer) {
              starsLayer.style.display = cfg.bgStyle === 'minimal' ? 'none' : '';
            }
          }

          function ensureFullCanvas() {
            const cfg = store.getSnapshot();
            if (!cfg.enabled) {
              teardownFullCanvas();
              return;
            }
            const frame = findAppFrame();
            if (!frame) return;
            if (!(mountedFrame === frame && slotEl && slotEl.isConnected && frame.firstElementChild === slotEl)) {
              teardownFullCanvas();
              slotEl = document.createElement('div');
              slotEl.className = 'dsh-ag-full-canvas-slot';
              slotEl.setAttribute('data-dsh-ag-full-canvas-slot', 'true');
              slotEl.setAttribute('aria-hidden', 'true');

              const backdrop = document.createElement('div');
              backdrop.className = 'dsh-ag-backdrop dsh-ag-full-backdrop';
              backdrop.setAttribute('data-painted-realm-backdrop', 'true');
              backdrop.setAttribute('aria-hidden', 'true');

              const sky = document.createElement('div');
              sky.className = 'dsh-ag-sky';
              const mesh = document.createElement('div');
              mesh.className = 'dsh-ag-mesh';
              imgLayer = document.createElement('div');
              imgLayer.className = 'dsh-ag-img';
              svgLayer = document.createElement('div');
              svgLayer.className = 'dsh-ag-svg';
              starsLayer = document.createElement('div');
              starsLayer.className = 'dsh-ag-stars';
              const grain = document.createElement('div');
              grain.className = 'dsh-ag-grain';
              const veil = document.createElement('div');
              veil.className = 'dsh-ag-veil';

              backdrop.append(sky, mesh, imgLayer, svgLayer, starsLayer, grain, veil);
              slotEl.appendChild(backdrop);

              frame.setAttribute('data-dsh-ag-full-frame', '1');
              frame.prepend(slotEl);
              mountedFrame = frame;
            }
            updateFullCanvasLayers(cfg);
          }

          function syncFullCanvas() {
            const cfg = store.getSnapshot();
            if (cfg.enabled) {
              ensureFullCanvas();
              if (!observer && typeof MutationObserver === 'function' && document.body) {
                observer = new MutationObserver(() => ensureFullCanvas());
                observer.observe(document.body, { childList: true, subtree: true });
              }
            } else {
              if (observer) {
                observer.disconnect();
                observer = null;
              }
              teardownFullCanvas();
            }
          }

          syncFullCanvas();
          const unsubStore = store.subscribe(syncFullCanvas);
          const unsubDark = darkEmitter.subscribe(syncFullCanvas);
          return () => {
            unsubStore();
            unsubDark();
            if (observer) {
              observer.disconnect();
              observer = null;
            }
            teardownFullCanvas();
            for (const orphan of document.querySelectorAll('[data-dsh-ag-full-canvas-slot="true"]')) {
              orphan.remove();
            }
            for (const frame of document.querySelectorAll('[data-dsh-ag-full-frame="1"]')) {
              frame.removeAttribute('data-dsh-ag-full-frame');
            }
          };
        }, `${PLUGIN_ID}:full-window-canvas`);

        // 4. 官方主题令牌覆盖层（ctx.theme.overrideTokens，禁用/关闭总开关即刻撤回）
        ctx.effect(() => {
          const themeSvc = ctx.theme;
          if (!themeSvc || typeof themeSvc.overrideTokens !== 'function') return undefined;

          let disposeTokens = null;
          let appliedKey = null;

          function syncTokens() {
            const cfg = store.getSnapshot();
            const theme = cfg.enabled ? THEME_DATA.themes[cfg.theme] : null;
            const usePaper = usesPaperLightVariant(theme, cfg);
            const nextKey = cfg.enabled ? `${cfg.theme}:${usePaper ? 'paper' : 'base'}` : '__off__';
            if (nextKey === appliedKey) return;

            if (typeof disposeTokens === 'function') {
              disposeTokens();
              disposeTokens = null;
            }
            appliedKey = nextKey;

            if (!cfg.enabled || !theme) return;
            const overrides = usePaper ? theme.tokenOverridesPaper : theme.tokenOverrides;
            const d = themeSvc.overrideTokens(`${PLUGIN_ID}:palette`, overrides);
            if (typeof d === 'function') disposeTokens = d;
          }

          syncTokens();
          const unsub = store.subscribe(syncTokens);
          return () => {
            unsub();
            if (typeof disposeTokens === 'function') {
              disposeTokens();
              disposeTokens = null;
            }
          };
        }, `${PLUGIN_ID}:theme-tokens`);

        // 5. 监听宿主明暗模式切换（同时监听 theme/change 事件与 body[data-ds-dark-theme]）
        ctx.effect(() => {
          const onHostThemeChange = () => darkEmitter.refresh();
          const offEvent = typeof ctx.on === 'function' ? ctx.on('theme/change', onHostThemeChange) : null;

          let observer = null;
          if (typeof MutationObserver === 'function' && document.body) {
            observer = new MutationObserver(onHostThemeChange);
            observer.observe(document.body, { attributes: true, attributeFilter: ['data-ds-dark-theme'] });
          }

          return () => {
            if (typeof offEvent === 'function') offEvent();
            if (observer) observer.disconnect();
          };
        }, `${PLUGIN_ID}:dark-observer`);

        // 6. 注册官方公开 Slot（按 slot-catalog.ts 契约严格传参：hoc 必填 id + order）
        const slots = ctx.slots;
        if (slots && typeof slots.inject === 'function' && typeof slots.register === 'function') {
          const safeInject = (slotName, registerOpts, component) => {
            try {
              return slots.inject(slotName, () => slots.register(registerOpts, component));
            } catch (err) {
              console.warn(`[${PLUGIN_ID}] failed to inject slot ${slotName}:`, err);
              return null;
            }
          };

          ctx.effect(() => {
            const disposers = [
              safeInject('conversation.hero.frame', {
                name: 'conversation.hero.frame',
                id: `${PLUGIN_ID}.hero-frame`,
                order: 0,
              }, HeroFrameLayer),
              safeInject('sidebar.brand.mark', {
                name: 'sidebar.brand.mark',
                priority: -100,
              }, SidebarBrandMark),
              safeInject('conversation.hero.brand.mark', {
                name: 'conversation.hero.brand.mark',
                priority: -100,
              }, HeroBrandMark),
              safeInject('settings.section', {
                name: 'settings.section',
                id: `${PLUGIN_ID}.settings`,
                order: 45,
                label: () => '回涟',
              }, SettingsPanel),
              safeInject('settings.section.icon', {
                name: 'settings.section.icon',
                id: `${PLUGIN_ID}.settings`,
                order: 45,
                label: () => '回涟',
              }, SettingsIcon),
            ];
            return () => {
              for (const d of disposers.reverse()) {
                if (typeof d === 'function') d();
              }
            };
          }, `${PLUGIN_ID}:slots`);
        }

        // 7. 拉取宿主持久化配置并绑定 store 生命周期清理
        store.hydrateFromHost();
        ctx.effect(() => () => store.dispose(), `${PLUGIN_ID}:store`);
      };

      /* 回涟：共用同一个模块，先跑内核再跑回涟 */
      try {
        const __hl = __hlFactory(require);
        const __prevApply = exports.apply;
        exports.apply = (ctx) => {
          if (typeof __prevApply === 'function') __prevApply(ctx);
          try {
            if (__hl && typeof __hl.apply === 'function') __hl.apply(ctx);
          } catch (e) { /* ignore */ }
        };
        exports.inject = Array.from(new Set([].concat(exports.inject || [], (__hl && __hl.inject) || [])));
      } catch (e) { /* ignore */ }

      return exports;
    },
  });
})(typeof globalThis !== 'undefined' ? globalThis : window);

/* 供回涟判断外观内核是否在场 */
try { if (typeof window !== 'undefined') window.__dshRealmLoaded = true; } catch (e) { /* ignore */ }
