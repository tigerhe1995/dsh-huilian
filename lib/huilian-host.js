/**
 * Host half of 回涟 (Hui Lian).
 *
 * Two file-backed resources, both served same-origin:
 *   /huilian/bg                      ← the custom wallpaper
 *     GET/HEAD → current (404 when none) · POST → replace · DELETE → remove
 *   /huilian/thinking                ← the thinking indicator asset
 *     GET/HEAD → current (404 when none) · POST → replace · DELETE → remove
 *   /huilian/thinking/default        ← the bundled default mascot
 */
import { appendFileSync, createReadStream, existsSync, mkdirSync, readdirSync, statSync, unlinkSync, writeFileSync, renameSync } from 'node:fs';
import { homedir } from 'node:os';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';
/* 画境以独立插件形式提供宿主路由，这里不再重复注册 */

export const inject = ['webServer'];

const ROOT = '/huilian';
const DEFAULT_THINKING = fileURLToPath(new URL('../assets/default-whale.gif', import.meta.url));

const KINDS = {
  bg: {
    maxBytes: 20 * 1024 * 1024,
    prefix: 'bg-',
    fileRe: /^bg-[a-z0-9]{4,16}\.(png|jpg|webp|gif)$/,
    extByType: {
      'image/png': 'png',
      'image/jpeg': 'jpg',
      'image/jpg': 'jpg',
      'image/webp': 'webp',
      'image/gif': 'gif',
    },
    typeByExt: { png: 'image/png', jpg: 'image/jpeg', webp: 'image/webp', gif: 'image/gif' },
    tooLarge: '壁纸文件过大（上限 20 MB）',
    badType: '不支持的格式（仅支持 PNG / JPEG / WebP / GIF）',
  },
  thinking: {
    maxBytes: 15 * 1024 * 1024,
    prefix: 'thinking-',
    fileRe: /^thinking-[a-z0-9]{4,16}\.(gif|png|webp)$/,
    extByType: { 'image/gif': 'gif', 'image/png': 'png', 'image/webp': 'webp' },
    typeByExt: { gif: 'image/gif', png: 'image/png', webp: 'image/webp' },
    tooLarge: '动图过大（上限 15 MB）',
    badType: '不支持的格式（仅支持 GIF / PNG / WebP）',
  },
  spin: {
    maxBytes: 8 * 1024 * 1024,
    prefix: 'spin-',
    fileRe: /^spin-[a-z0-9]{4,16}\.(gif|png|webp)$/,
    extByType: { 'image/gif': 'gif', 'image/png': 'png', 'image/webp': 'webp' },
    typeByExt: { gif: 'image/gif', png: 'image/png', webp: 'image/webp' },
    tooLarge: '思考标志动图过大（上限 8 MB）',
    badType: '不支持的格式（仅支持 GIF / PNG / WebP）',
  },
  dot: {
    maxBytes: 8 * 1024 * 1024,
    prefix: 'dot-',
    fileRe: /^dot-[a-z0-9]{4,16}\.(gif|png|webp)$/,
    extByType: { 'image/gif': 'gif', 'image/png': 'png', 'image/webp': 'webp' },
    typeByExt: { gif: 'image/gif', png: 'image/png', webp: 'image/webp' },
    tooLarge: '完成标志图片过大（上限 8 MB）',
    badType: '不支持的格式（仅支持 GIF / PNG / WebP）',
  },
};

function resolveDataDir(ctx) {
  let base = '';
  try {
    if (ctx && typeof ctx.baseDir === 'string' && ctx.baseDir) base = ctx.baseDir;
  } catch { /* ignore */ }
  if (!base) base = process.env.DSH_HOME || join(homedir(), '.dsh');
  const dir = join(base, 'dsh-huilian');
  mkdirSync(dir, { recursive: true });
  return dir;
}

function current(dir, kind) {
  let names = [];
  try { names = readdirSync(dir); } catch { return ''; }
  const hits = names.filter((name) => KINDS[kind].fileRe.test(name)).sort();
  return hits.length ? join(dir, hits[hits.length - 1]) : '';
}

function json(res, code, payload) {
  const body = JSON.stringify(payload);
  res.statusCode = code;
  res.setHeader('Content-Type', 'application/json; charset=utf-8');
  res.setHeader('Content-Length', Buffer.byteLength(body));
  res.setHeader('Cache-Control', 'no-store');
  res.end(body);
}

function sendFile(res, method, path, contentType, immutable) {
  let size = 0;
  try { size = statSync(path).size; } catch { json(res, 404, { error: 'not-found' }); return; }
  res.statusCode = 200;
  res.setHeader('Content-Type', contentType);
  res.setHeader('Content-Length', String(size));
  res.setHeader('Cache-Control', immutable ? 'private, max-age=31536000, immutable' : 'no-store');
  if (method === 'HEAD') { res.end(); return; }
  const stream = createReadStream(path);
  stream.on('error', () => { try { res.destroy(); } catch { /* ignore */ } });
  stream.pipe(res);
}

function readBody(req, maxBytes, onDone, onFail, tooLarge) {
  const chunks = [];
  let size = 0;
  let settled = false;
  const fail = (code, message) => {
    if (settled) return;
    settled = true;
    onFail(code, message);
  };
  req.on('data', (chunk) => {
    if (settled) return;
    size += chunk.length;
    if (size > maxBytes) { fail(413, tooLarge); return; }
    chunks.push(chunk);
  });
  req.on('end', () => {
    if (settled) return;
    settled = true;
    onDone(Buffer.concat(chunks));
  });
  req.on('error', () => fail(400, '请求读取失败'));
}

function stamp() {
  return Date.now().toString(36) + Math.random().toString(36).slice(2, 6);
}

function handleAsset(req, res, method, dir, kind) {
  const spec = KINDS[kind];

  if (method === 'GET' || method === 'HEAD') {
    const file = current(dir, kind);
    if (!file) { json(res, 404, { error: 'not-set' }); return; }
    const ext = file.slice(file.lastIndexOf('.') + 1).toLowerCase();
    sendFile(res, method, file, spec.typeByExt[ext] || 'application/octet-stream', true);
    return;
  }

  if (method === 'DELETE') {
    const file = current(dir, kind);
    let removed = false;
    if (file) { try { unlinkSync(file); removed = true; } catch { /* ignore */ } }
    json(res, 200, { ok: true, removed });
    return;
  }

  if (method !== 'POST') { json(res, 405, { error: 'method not allowed' }); return; }

  const ctype = String(req.headers['content-type'] || '').split(';')[0].trim().toLowerCase();
  const ext = spec.extByType[ctype];
  if (!ext) { json(res, 415, { error: spec.badType }); return; }

  readBody(req, spec.maxBytes, (body) => {
    if (!body.length) { json(res, 400, { error: '空文件' }); return; }
    for (const name of readdirSync(dir)) {
      if (!spec.fileRe.test(name)) continue;
      try { unlinkSync(join(dir, name)); } catch { /* ignore */ }
    }
    const name = spec.prefix + stamp() + '.' + ext;
    const target = join(dir, name);
    const temp = target + '.tmp';
    try {
      writeFileSync(temp, body);
      renameSync(temp, target);
    } catch {
      try { unlinkSync(temp); } catch { /* ignore */ }
      json(res, 500, { error: '写入失败' });
      return;
    }
    json(res, 200, { ok: true, name, bytes: body.length });
  }, (code, message) => json(res, code, { error: message }), spec.tooLarge);
}

export function apply(ctx) {
  const root = resolveDataDir(ctx);
  const dirs = {
    bg: join(root, 'bg'),
    thinking: join(root, 'thinking'),
    spin: join(root, 'spin'),
    dot: join(root, 'dot'),
  };
  mkdirSync(dirs.bg, { recursive: true });
  mkdirSync(dirs.thinking, { recursive: true });
  mkdirSync(dirs.spin, { recursive: true });
  mkdirSync(dirs.dot, { recursive: true });

  ctx.effect(() => ctx.webServer.register({
    kind: 'prefix',
    path: ROOT,
    handler: (req, res) => {
      const method = String(req.method || 'GET').toUpperCase();
      let pathname = '';
      try { pathname = new URL(req.url || '/', 'http://x').pathname; } catch { /* ignore */ }

      if (pathname === ROOT + '/thinking/default') {
        if (method !== 'GET' && method !== 'HEAD') { json(res, 405, { error: 'method not allowed' }); return; }
        if (!existsSync(DEFAULT_THINKING)) { json(res, 404, { error: 'no-default' }); return; }
        sendFile(res, method, DEFAULT_THINKING, 'image/gif', true);
        return;
      }

      if (pathname === ROOT + '/thinking') { handleAsset(req, res, method, dirs.thinking, 'thinking'); return; }
      if (pathname === ROOT + '/bg') { handleAsset(req, res, method, dirs.bg, 'bg'); return; }
      if (pathname === ROOT + '/spin') { handleAsset(req, res, method, dirs.spin, 'spin'); return; }
      if (pathname === ROOT + '/dot') { handleAsset(req, res, method, dirs.dot, 'dot'); return; }

      if (pathname === ROOT + '/report') {
        if (method !== 'POST') { json(res, 405, { error: 'method not allowed' }); return; }
        readBody(req, 1024 * 1024, (body) => {
          try {
            appendFileSync(join(root, 'report.log'), body.toString('utf8').trim() + '\n');
          } catch { /* ignore */ }
          json(res, 200, { ok: true });
        }, (code, message) => json(res, code, { error: message }), '报告过大');
        return;
      }

      json(res, 404, { error: 'not-found' });
    },
  }));
}