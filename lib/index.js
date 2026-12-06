/**
 * 回涟 / Hui Lian —— 合并后的唯一宿主入口。
 *
 * 本包内含两部分：
 *   1) 外观内核（内置画境 painted-realm 1.1.0 构建产物）：主题、画风、侧边栏、对话背景、吉祥物
 *   2) 回涟自有：自定义壁纸、思考态动图、会话状态标志
 *
 * 之所以合并：DSH 一个包只能有一个 ./client 客户端入口，
 * 两个能力要共用一个模块 id 就必须内联，这里同理合并宿主。
 */
import * as realm from './realm-host.js';
import * as huilian from './huilian-host.js';

export const name = '@local/dsh-huilian';

export const inject = Array.from(new Set([].concat(realm.inject || [], huilian.inject || [])));

export function apply(ctx) {
  /* 回涟先起：壁纸/思考态/状态标志的路由与数据目录 */
  try {
    huilian.apply(ctx);
  } catch (e) {
    ctx.logger?.warn?.('[huilian] own host failed: ' + String((e && e.message) || e));
  }
  /* 内核随后：主题配置与素材路由 */
  try {
    realm.apply(ctx);
  } catch (e) {
    ctx.logger?.warn?.('[huilian] realm host failed: ' + String((e && e.message) || e));
  }
}
