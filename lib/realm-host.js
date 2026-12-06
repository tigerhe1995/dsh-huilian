/*
 * DSH 画境 / Painted Realm (dsh-painted-realm)
 * Copyright (c) 2026 DSH 画境 Contributors
 * SPDX-License-Identifier: MIT
 */
import { createReadStream, existsSync, mkdirSync, readFileSync, renameSync, statSync, writeFileSync } from 'node:fs';
import { homedir } from 'node:os';
import { dirname, extname, isAbsolute, join, relative, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import { createRequire } from 'node:module';

export const name = 'dsh-painted-realm';
export const inject = ['webServer'];

const API_BASE = '/api/dsh-painted-realm';
const ASSETS_PREFIX = `${API_BASE}/assets`;
const CONFIG_PATH = `${API_BASE}/config`;
const MAX_CONFIG_BYTES = 16 * 1024;

const __dirname = dirname(fileURLToPath(import.meta.url));

/**
 * 素材根目录解析。
 * 本仓库不随包分发画境的插画/背景/字体（许可独立于 MIT），
 * 改为把 dsh-painted-realm 声明为依赖，由 npm 从原作者处取；
 * 这里按顺序找第一个真正含有素材的目录。
 */
function resolveAssetsRoot() {
  const candidates = [
    /* 1. 包内自带（开发者本机有完整素材时优先用） */
    resolve(__dirname, '../assets'),
    /* 2. 依赖安装位置：node_modules/dsh-painted-realm/assets */
    resolve(__dirname, '../../../dsh-painted-realm/assets'),
    resolve(__dirname, '../../dsh-painted-realm/assets'),
    resolve(__dirname, '../node_modules/dsh-painted-realm/assets'),
    resolve(process.cwd(), 'node_modules/dsh-painted-realm/assets'),
    resolve(process.cwd(), '../../node_modules/dsh-painted-realm/assets'),
  ];
  try {
    const req = createRequire(import.meta.url);
    const pkgJson = req.resolve('dsh-painted-realm/package.json');
    candidates.unshift(resolve(dirname(pkgJson), 'assets'));
  } catch { /* 依赖未安装时忽略 */ }
  for (const dir of candidates) {
    try {
      if (existsSync(join(dir, 'mascots')) || existsSync(join(dir, 'bg'))) return dir;
    } catch { /* ignore */ }
  }
  return resolve(__dirname, '../assets');
}

const ASSETS_ROOT = resolveAssetsRoot();

const MIME_MAP = {
  '.webp': 'image/webp',
  '.gif': 'image/gif',
  '.png': 'image/png',
  '.woff2': 'font/woff2',
};

const VALID_THEMES = new Set(['deepseek', 'claude', 'gpt', 'qwen', 'gemini']);
const VALID_BG_STYLES = new Set(['minimal', 'vector', 'anime', 'pixel']);
const VALID_SIDEBAR_GLASS = new Set(['floating', 'docked']);
const VALID_READING_VEIL = new Set(['none', 'veil', 'blur', 'mist', 'halo', 'bubble']);
const VALID_WAVES = new Set(['lively', 'gentle', 'off']);
const VALID_CHAT_STYLES = new Set(['curated', 'native']);

function getDshHome() {
  return process.env.DSH_HOME || join(homedir(), '.dsh');
}

function getConfigFilePath() {
  return join(getDshHome(), 'dsh-painted-realm', 'config.json');
}

function resolveSafeAssetPath(urlPathname) {
  const rest = urlPathname.slice(ASSETS_PREFIX.length).replace(/^\/+/, '');
  if (!rest) return null;
  let decoded;
  try {
    decoded = decodeURIComponent(rest);
  } catch {
    return null;
  }
  if (!decoded || decoded.includes('\0') || decoded.includes('\\')) return null;

  const segments = decoded.split('/');
  if (segments.some((s) => !s || s === '.' || s === '..')) return null;

  const allowedPrefix =
    (segments.length === 2 && segments[0] === 'mascots') ||
    (segments.length === 2 && segments[0] === 'fonts') ||
    (segments.length === 3 && segments[0] === 'bg' && (segments[1] === 'anime' || segments[1] === 'pixel'));
  if (!allowedPrefix) return null;

  const ext = extname(segments[segments.length - 1]).toLowerCase();
  if (segments[0] === 'fonts' && ext !== '.woff2') return null;
  if (!MIME_MAP[ext]) return null;

  const abs = resolve(ASSETS_ROOT, ...segments);
  const rel = relative(ASSETS_ROOT, abs);
  if (!rel || rel.startsWith('..') || isAbsolute(rel)) return null;
  return { abs, mime: MIME_MAP[ext] };
}

function sendJson(res, status, data) {
  const body = JSON.stringify(data);
  res.writeHead(status, {
    'Content-Type': 'application/json; charset=utf-8',
    'Cache-Control': 'no-store',
  });
  res.end(body);
}

function sanitizeConfig(raw) {
  if (!raw || typeof raw !== 'object' || Array.isArray(raw)) return null;
  const out = {};
  if (typeof raw.enabled === 'boolean') out.enabled = raw.enabled;
  if (typeof raw.theme === 'string' && VALID_THEMES.has(raw.theme)) out.theme = raw.theme;
  if (typeof raw.bgStyle === 'string' && VALID_BG_STYLES.has(raw.bgStyle)) out.bgStyle = raw.bgStyle;
  if (typeof raw.sidebarGlassOpacity === 'number' && Number.isFinite(raw.sidebarGlassOpacity)) {
    out.sidebarGlassOpacity = Math.min(0.85, Math.max(0, Math.round(raw.sidebarGlassOpacity * 100) / 100));
  }
  if (typeof raw.sidebarGlassBlur === 'number' && Number.isFinite(raw.sidebarGlassBlur)) {
    out.sidebarGlassBlur = Math.min(32, Math.max(0, Math.round(raw.sidebarGlassBlur)));
  }
  if (raw.sidebarGlass === 'transparent') {
    out.sidebarGlass = 'docked';
    out.sidebarGlassOpacity = 0;
    out.sidebarGlassBlur = 0;
  } else if (typeof raw.sidebarGlass === 'string' && VALID_SIDEBAR_GLASS.has(raw.sidebarGlass)) {
    out.sidebarGlass = raw.sidebarGlass;
  }
  if (raw.readingVeil === 'soft' || raw.readingVeil === 'scroll') {
    out.readingVeil = 'veil';
  } else if (typeof raw.readingVeil === 'string' && VALID_READING_VEIL.has(raw.readingVeil)) {
    out.readingVeil = raw.readingVeil;
  }
  if (typeof raw.chatStyle === 'string' && VALID_CHAT_STYLES.has(raw.chatStyle)) {
    out.chatStyle = raw.chatStyle;
  } else if (typeof raw.fontStyle === 'string') {
    if (raw.fontStyle === 'default') out.chatStyle = 'native';
    else if (raw.fontStyle === 'editorial') out.chatStyle = 'curated';
  }
  if (typeof raw.radiusScale === 'number' && Number.isFinite(raw.radiusScale)) {
    out.radiusScale = Math.min(2.2, Math.max(0.6, Math.round(raw.radiusScale * 100) / 100));
  }
  if (typeof raw.cornerExp === 'number' && Number.isFinite(raw.cornerExp)) {
    out.cornerExp = Math.min(2.0, Math.max(1.0, Math.round(raw.cornerExp * 100) / 100));
  }
  if (typeof raw.wave === 'string' && VALID_WAVES.has(raw.wave)) out.wave = raw.wave;
  if (typeof raw.beachOpacity === 'number' && Number.isFinite(raw.beachOpacity)) {
    out.beachOpacity = Math.min(1.0, Math.max(0.25, Math.round(raw.beachOpacity * 100) / 100));
  }
  if (typeof raw.showHeroMascot === 'boolean') out.showHeroMascot = raw.showHeroMascot;
  return out;
}

function readJsonBody(req) {
  return new Promise((resolveBody, rejectBody) => {
    const chunks = [];
    let total = 0;
    req.on('data', (chunk) => {
      total += chunk.length;
      if (total > MAX_CONFIG_BYTES) {
        rejectBody(new Error('PAYLOAD_TOO_LARGE'));
        req.destroy();
        return;
      }
      chunks.push(chunk);
    });
    req.on('end', () => {
      try {
        const text = Buffer.concat(chunks).toString('utf8');
        resolveBody(text ? JSON.parse(text) : {});
      } catch {
        rejectBody(new Error('INVALID_JSON'));
      }
    });
    req.on('error', (err) => rejectBody(err));
  });
}

export function apply(ctx) {
  const webServer = ctx?.webServer;
  if (!webServer || typeof webServer.register !== 'function') return;

  ctx.effect(() => {
    const disposeAssets = webServer.register({
      kind: 'prefix',
      path: ASSETS_PREFIX,
      handler: (req, res) => {
        const method = (req.method || 'GET').toUpperCase();
        if (method !== 'GET' && method !== 'HEAD') {
          res.writeHead(405, { Allow: 'GET, HEAD' });
          res.end();
          return;
        }
        let url;
        try {
          url = new URL(req.url || '/', 'http://127.0.0.1');
        } catch {
          res.writeHead(400, { 'Cache-Control': 'no-store' });
          res.end('bad url');
          return;
        }

        const resolved = resolveSafeAssetPath(url.pathname);
        if (!resolved || !existsSync(resolved.abs)) {
          res.writeHead(404, { 'Cache-Control': 'no-store' });
          res.end('not found');
          return;
        }

        let stat;
        try {
          stat = statSync(resolved.abs);
          if (!stat.isFile()) {
            res.writeHead(404, { 'Cache-Control': 'no-store' });
            res.end('not found');
            return;
          }
        } catch {
          res.writeHead(404, { 'Cache-Control': 'no-store' });
          res.end('not found');
          return;
        }

        const cacheControl = resolved.mime === 'font/woff2'
          ? 'public, max-age=31536000, immutable'
          : 'public, max-age=86400';

        const etag = `"${stat.size.toString(16)}-${Math.trunc(stat.mtimeMs).toString(16)}"`;
        if (req.headers['if-none-match'] === etag) {
          res.writeHead(304, {
            ETag: etag,
            'Cache-Control': cacheControl,
          });
          res.end();
          return;
        }

        res.writeHead(200, {
          'Content-Type': resolved.mime,
          'Content-Length': String(stat.size),
          ETag: etag,
          'Cache-Control': cacheControl,
        });
        if (method === 'HEAD') {
          res.end();
          return;
        }
        createReadStream(resolved.abs).pipe(res);
      },
    }, 'dsh-painted-realm: assets route');

    const disposeConfig = webServer.register({
      kind: 'exact',
      path: CONFIG_PATH,
      handler: async (req, res) => {
        const method = (req.method || 'GET').toUpperCase();
        const cfgFile = getConfigFilePath();

        if (method === 'GET') {
          try {
            if (!existsSync(cfgFile)) {
              sendJson(res, 200, { ok: true, config: null });
              return;
            }
            const parsed = JSON.parse(readFileSync(cfgFile, 'utf8'));
            sendJson(res, 200, { ok: true, config: sanitizeConfig(parsed) });
          } catch {
            sendJson(res, 200, { ok: true, config: null });
          }
          return;
        }

        if (method === 'PUT' || method === 'POST') {
          let body;
          try {
            body = await readJsonBody(req);
          } catch (err) {
            const status = err?.message === 'PAYLOAD_TOO_LARGE' ? 413 : 400;
            sendJson(res, status, { ok: false, error: err?.message || 'BAD_REQUEST' });
            return;
          }

          const clean = sanitizeConfig(body);
          if (!clean) {
            sendJson(res, 400, { ok: false, error: 'INVALID_CONFIG' });
            return;
          }

          try {
            const dir = dirname(cfgFile);
            mkdirSync(dir, { recursive: true });
            const tmp = `${cfgFile}.${process.pid}.tmp`;
            writeFileSync(tmp, JSON.stringify(clean, null, 2), 'utf8');
            renameSync(tmp, cfgFile);
            sendJson(res, 200, { ok: true, config: clean });
          } catch (err) {
            sendJson(res, 500, { ok: false, error: err?.message || 'WRITE_FAILED' });
          }
          return;
        }

        res.writeHead(405, { Allow: 'GET, PUT, POST' });
        res.end();
      },
    }, 'dsh-painted-realm: config route');

    return () => {
      if (typeof disposeAssets === 'function') disposeAssets();
      if (typeof disposeConfig === 'function') disposeConfig();
    };
  }, 'dsh-painted-realm: webServer routes');
}
